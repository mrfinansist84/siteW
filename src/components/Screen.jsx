import { useEffect, useRef } from "react";
import { edgeRow, matchEdge, matchTone } from "../seams.js";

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
const priority = (bg) => (bg === order[0] ? "high" : "low");

const pixels = {};
const loadPixels = (bg) =>
  (pixels[bg] ??= (async () => {
    const img = new Image();
    img.fetchPriority = priority(bg);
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

// Scales the image to the canvas width (or to the viewport height when that is larger, cropping
// the sides evenly) and absorbs the remaining height in the plain silk rows [a, b].
function drawWarped(canvas, img, [a, b], viewport = 0, squeeze = 0.3) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.round(canvas.clientWidth * dpr);
  const h = Math.round(canvas.clientHeight * dpr);
  if (!w || !h) return null;

  const sw = img.naturalWidth || img.width;
  const sh = img.naturalHeight || img.height;
  const k = Math.max(w / sw, (viewport * dpr) / sh);
  const dx = (w - sw * k) / 2;
  const extra = Math.max(-squeeze * k * (b - a), h - sh * k);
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
    ctx.drawImage(img, 0, s0, sw, Math.max(s1 - s0, 0.01), dx, row, sw * k, 1);
    s0 = s1;
  }
  return ctx;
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
    const reset = () => {
      size = "";
      schedule();
    };

    const ro = new ResizeObserver(schedule);
    ro.observe(canvas);
    mq.addEventListener("change", reset);

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      ro.disconnect();
      mq.removeEventListener("change", reset);
    };
  }, [ref, bg]);
}

const WIDE = "(min-width: 768px)";
const WIDE_DEPTH = 80;
const WIDE_RADIUS = 3;
const WIDE_SQUEEZE = 0.7;
const layers = new Map();
let timer = 0;
let run = 0;

// Source rows of plain silk in the desktop backgrounds (1024px wide).
const widePlain = {
  cover: [290, 420],
  location: [270, 420],
  timing: [60, 220],
  dress: [210, 400],
  wishlist: [180, 440],
  countdown: [130, 500],
  rsvp: [20, 220],
};

const wideImgs = {};
const loadWide = (bg) =>
  (wideImgs[bg] ??= (async () => {
    const img = new Image();
    img.fetchPriority = priority(bg);
    img.src = `/backgrounds/desktop/${files[bg]}.jpg`;
    await img.decode();
    return img;
  })().catch(() => {
    delete wideImgs[bg];
    return null;
  }));

const touches = (a, b) =>
  Math.abs(a.getBoundingClientRect().bottom - b.getBoundingClientRect().top) < 1;

// Draws every wide background at one scale taken from the viewport, so all sections crop the
// sides the same way and corner flowers line up; taller sections stretch only plain silk.
// Then the strips at the edges of touching sections are evened out in tone.
async function paintWide() {
  const id = ++run;
  if (!window.matchMedia(WIDE).matches) return;
  const names = order.filter((bg) => layers.has(bg));
  const canvases = names.map((bg) => layers.get(bg));
  const sections = canvases.map((canvas) => canvas.parentElement);
  const linked = sections.map((s, i) => i > 0 && touches(sections[i - 1], s));
  const used = sections.map((_, i) => linked[i] || linked[i + 1]);
  const imgs = await Promise.all(names.map((bg, i) => used[i] && loadWide(bg)));
  if (id !== run || !window.matchMedia(WIDE).matches) return;
  if (imgs.some((img, i) => used[i] && !img)) setTimeout(scheduleWide, 1000);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const strips = canvases.map((canvas, i) => {
    const ctx =
      imgs[i] && drawWarped(canvas, imgs[i], widePlain[names[i]], window.innerHeight, WIDE_SQUEEZE);
    if (!ctx) {
      sections[i].classList.remove("is-warped");
      return null;
    }
    const { width: w, height: h } = canvas;
    const d = Math.min(Math.round(WIDE_DEPTH * dpr), h >> 1);
    const top = ctx.getImageData(0, 0, w, d);
    const bottom = ctx.getImageData(0, h - d, w, d);
    return { ctx, w, h, d, top, bottom, edgeTop: edgeRow(top, true), edgeBottom: edgeRow(bottom, false) };
  });

  const radius = Math.round(WIDE_RADIUS * dpr);
  strips.forEach((strip, i) => {
    if (!strip) return;
    const { ctx, w, h, d, top, bottom } = strip;
    const prev = linked[i] && strips[i - 1];
    const next = linked[i + 1] && strips[i + 1];
    if (prev?.w === w) {
      matchTone(top, prev.edgeBottom, true, d, radius);
      ctx.putImageData(top, 0, 0);
    }
    if (next?.w === w) {
      matchTone(bottom, next.edgeTop, false, d, radius);
      ctx.putImageData(bottom, 0, h - d);
    }
    sections[i].classList.add("is-warped");
  });
}

const scheduleWide = () => {
  clearTimeout(timer);
  timer = setTimeout(paintWide, 120);
};

function useWideSeams(ref, bg) {
  useEffect(() => {
    const canvas = ref.current;
    const mq = window.matchMedia(WIDE);
    layers.set(bg, canvas);
    const ro = new ResizeObserver(scheduleWide);
    ro.observe(canvas);
    mq.addEventListener("change", scheduleWide);
    window.addEventListener("resize", scheduleWide);

    return () => {
      layers.delete(bg);
      ro.disconnect();
      mq.removeEventListener("change", scheduleWide);
      window.removeEventListener("resize", scheduleWide);
    };
  }, [ref, bg]);
}

export default function Screen({ id, bg, labelId, children }) {
  const file = files[bg];
  const canvas = useRef(null);
  useWarp(canvas, bg);
  useWideSeams(canvas, bg);

  return (
    <section id={id} className={`screen screen-${bg}`} aria-labelledby={labelId}>
      <picture className="screen-bg" aria-hidden="true">
        <source media="(min-width: 768px)" srcSet={`/backgrounds/desktop/${file}.jpg`} />
        <img
          src={mobileSrc(bg)}
          alt=""
          fetchPriority={priority(bg)}
          loading={bg === order[0] ? "eager" : "lazy"}
        />
      </picture>
      <canvas ref={canvas} className="screen-warp" aria-hidden="true" />
      {children}
    </section>
  );
}
