const DEPTH = 48;

const SAME_HUE = 0.04;
const OTHER_HUE = 0.08;

// Distance between colours with brightness removed: folds of one silk differ only in light,
// a flower or twig on the silk differs in hue. Hue of near-black pixels is noise, so it counts less.
const hueGap = (a, b, x) => {
  const i = x * 4;
  const sa = a[i] + a[i + 1] + a[i + 2] || 1;
  const sb = b[i] + b[i + 1] + b[i + 2] || 1;
  const gap = Math.abs(a[i] / sa - b[i] / sb) + Math.abs(a[i + 1] / sa - b[i + 1] / sb);
  return gap * Math.min(1, Math.max(sa, sb) / 300);
};

export const edgeRow = ({ data, width, height }, top) => {
  const start = top ? 0 : (height - 1) * width * 4;
  return data.slice(start, start + width * 4);
};

// Shifts colour near one edge halfway towards the neighbour's edge. The shift is exact on the
// edge row, then gets smoother and fades out with depth, so image detail is kept.
export function matchEdge({ data, width, height }, neighbour, top, depth = DEPTH) {
  const own = edgeRow({ data, width, height }, top);

  for (let c = 0; c < 3; c++) {
    const sum = new Float64Array(width + 1);
    for (let x = 0; x < width; x++) {
      sum[x + 1] = sum[x] + (neighbour[x * 4 + c] - own[x * 4 + c]) / 2;
    }
    for (let d = 0; d < depth; d++) {
      const weight = (1 - d / depth) ** 2;
      const row = (top ? d : height - 1 - d) * width;
      for (let x = 0; x < width; x++) {
        const from = Math.max(0, x - d);
        const to = Math.min(width, x + d + 1);
        data[(row + x) * 4 + c] += (weight * (sum[to] - sum[from])) / (to - from);
      }
    }
  }
}

// Like matchEdge, but only evens out light on the same material: columns where the edges differ
// in hue (a flower, leaf or twig meeting silk) get no shift, so nothing is smeared across.
export function matchTone({ data, width, height }, neighbour, top, depth, radius) {
  const own = edgeRow({ data, width, height }, top);
  const delta = [0, 1, 2].map(() => new Float64Array(width));
  for (let x = 0; x < width; x++) {
    const gap = hueGap(own, neighbour, x);
    const keep = Math.min(1, Math.max(0, (OTHER_HUE - gap) / (OTHER_HUE - SAME_HUE)));
    for (let c = 0; c < 3; c++) delta[c][x] = (keep * (neighbour[x * 4 + c] - own[x * 4 + c])) / 2;
  }

  for (let c = 0; c < 3; c++) {
    const sum = new Float64Array(width + 1);
    for (let x = 0; x < width; x++) sum[x + 1] = sum[x] + delta[c][x];
    const shift = new Float64Array(width);
    for (let x = 0; x < width; x++) {
      const from = Math.max(0, x - radius);
      const to = Math.min(width, x + radius + 1);
      shift[x] = (sum[to] - sum[from]) / (to - from);
    }
    for (let d = 0; d < depth; d++) {
      const weight = (1 - d / depth) ** 2;
      const row = (top ? d : height - 1 - d) * width;
      for (let x = 0; x < width; x++) data[(row + x) * 4 + c] += weight * shift[x];
    }
  }
}
