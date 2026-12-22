import { useEffect, useRef } from "react";
import { edgeRow, matchEdge } from "../seams.js";

const files = {
  cover: "01-cover",
  location: "02-location",
  timing: "03-timing",
  dress: "04-dress-code",
  wishlist: "05-wishlist",
  countdown: "06-countdown",
  rsvp: "07-rsvp",
};

const order = Object.keys(files);
const mobileSrc = (bg) => `/backgrounds/mobile/${files[bg]}.${bg === "countdown" ? "png" : "jpg"}`;

const pixels = {};
const loadPixels = (bg) =>
  (pixels[bg] ??= (async () => {
    const img = new Image();
    img.src = mobileSrc(bg);
    await img.decode();
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0);
    const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
    return { canvas, ctx, image, top: edgeRow(image, true), bottom: edgeRow(image, false) };
  })());

async function loadSeamless(bg) {
  const i = order.indexOf(bg);
  const near = (name) => (name ? loadPixels(name).catch(() => null) : null);
  const [own, prev, next] = await Promise.all([
    loadPixels(bg),
    near(order[i - 1]),
    near(order[i + 1]),
  ]);
  if (!own.done) {
    if (prev) matchEdge(own.image, prev.bottom, true);
    if (next) matchEdge(own.image, next.top, false);
    own.ctx.putImageData(own.image, 0, 0);
    own.done = true;
  }
  return own.canvas;
}

// Source rows of plain silk that may be lengthened when a section is taller than the screen.
const plain = {
  cover: [460, 924],
  location: [380, 724],
  timing: [210, 694],
  dress: [240, 624],
  wishlist: [150, 964],
  countdown: [170, 964],
  rsvp: [40, 594],
};

const RAMP = 0.3;
const AREA = 1 - RAMP;
const ramp = (u) => u / 2 - (RAMP / (2 * Math.PI)) * Math.sin((Math.PI * u) / RAMP);
const share = (u) => {
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  if (u < RAMP) return ramp(u) / AREA;
  if (u > 1 - RAMP) return 1 - ramp(1 - u) / AREA;
  return (RAMP / 2 + u - RAMP) / AREA;
};

function drawWarped(canvas, img, [a, b]) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.round(canvas.clientWidth * dpr);
  const h = Math.round(canvas.clientHeight * dpr);
  if (!w || !h) return;

  const sw = img.width;
  const sh = img.height;
  const k = w / sw;
  const extra = Math.max(-0.3 * k * (b - a), h - sh * k);
  const y = (s) => k * s + extra * share((s - a) / (b - a));
  const inv = (t) => {
    let lo = 0;
    let hi = sh;
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2;
      if (y(mid) < t) lo = mid;
      else hi = mid;
    }
    return (lo + hi) / 2;
  };

  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  let s0 = 0;
  for (let row = 0; row < h; row++) {
    const s1 = Math.min(sh, inv(row + 1));
    ctx.drawImage(img, 0, s0, sw, Math.max(s1 - s0, 0.01), 0, row, w, 1);
    s0 = s1;
  }
}

function useWarp(ref, bg) {
  useEffect(() => {
    const canvas = ref.current;
    const mq = window.matchMedia("(max-width: 767px)");
    let alive = true;
    let frame = 0;
    let size = "";

    const paint = async () => {
      if (!mq.matches) return;
      const img = await loadSeamless(bg).catch(() => null);
      const next = `${canvas.clientWidth}x${canvas.clientHeight}`;
      if (!alive || !img || !mq.matches || next === size) return;
      size = next;
      drawWarped(canvas, img, plain[bg]);
      canvas.parentElement.classList.add("is-warped");
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    };

    const ro = new ResizeObserver(schedule);
    ro.observe(canvas);
    mq.addEventListener("change", schedule);

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      ro.disconnect();
      mq.removeEventListener("change", schedule);
    };
  }, [ref, bg]);
}

export default function Screen({ id, bg, labelId, children }) {
  const file = files[bg];
  const canvas = useRef(null);
  useWarp(canvas, bg);

  return (
    <section id={id} className={`screen screen-${bg}`} aria-labelledby={labelId}>
      <picture className="screen-bg" aria-hidden="true">
        <source media="(min-width: 1100px)" srcSet={`/backgrounds/desktop/${file}.jpg`} />
        <source media="(min-width: 768px)" srcSet={`/backgrounds/tablet/${file}.png`} />
        <img src={mobileSrc(bg)} alt="" />
      </picture>
      <canvas ref={canvas} className="screen-warp" aria-hidden="true" />
      {children}
    </section>
  );
}
