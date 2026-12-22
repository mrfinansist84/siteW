const DEPTH = 48;

export const edgeRow = ({ data, width, height }, top) => {
  const start = top ? 0 : (height - 1) * width * 4;
  return data.slice(start, start + width * 4);
};

// Shifts colour near one edge halfway towards the neighbour's edge. The shift is exact on the
// edge row, then gets smoother and fades out with depth, so image detail is kept.
export function matchEdge({ data, width, height }, neighbour, top) {
  const own = edgeRow({ data, width, height }, top);

  for (let c = 0; c < 3; c++) {
    const sum = new Float64Array(width + 1);
    for (let x = 0; x < width; x++) {
      sum[x + 1] = sum[x] + (neighbour[x * 4 + c] - own[x * 4 + c]) / 2;
    }
    for (let d = 0; d < DEPTH; d++) {
      const weight = (1 - d / DEPTH) ** 2;
      const row = (top ? d : height - 1 - d) * width;
      for (let x = 0; x < width; x++) {
        const from = Math.max(0, x - d);
        const to = Math.min(width, x + d + 1);
        data[(row + x) * 4 + c] += (weight * (sum[to] - sum[from])) / (to - from);
      }
    }
  }
}
