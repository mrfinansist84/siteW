import { useEffect, useRef } from "react";

const files = {
  cover: "01-cover",
  location: "02-location",
  timing: "03-timing",
  dress: "04-dress-code",
  wishlist: "05-wishlist",
  countdown: "06-countdown",
  rsvp: "07-rsvp",
};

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

  const sw = img.naturalWidth;
  const sh = img.naturalHeight;
  const k = w / sw;
  const extra = Math.max(0, h - sh * k);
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

function useWarp(ref, src, range) {
  useEffect(() => {
    const canvas = ref.current;
    const mq = window.matchMedia("(max-width: 767px)");
    const img = new Image();
    let frame = 0;
    let size = "";

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next = `${canvas.clientWidth}x${canvas.clientHeight}`;
        if (!mq.matches || !img.naturalWidth || next === size) return;
        size = next;
        drawWarped(canvas, img, range);
      });
    };

    img.onload = schedule;
    img.src = src;
    const ro = new ResizeObserver(schedule);
    ro.observe(canvas);
    mq.addEventListener("change", schedule);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      mq.removeEventListener("change", schedule);
    };
  }, [ref, src, range]);
}

export default function Screen({ id, bg, labelId, children }) {
  const file = files[bg];
  const mobile = `/backgrounds/mobile/${file}.${bg === "countdown" ? "png" : "jpg"}`;
  const canvas = useRef(null);
  useWarp(canvas, mobile, plain[bg]);

  return (
    <section id={id} className={`screen screen-${bg}`} aria-labelledby={labelId}>
      <picture className="screen-bg" aria-hidden="true">
        <source media="(min-width: 1100px)" srcSet={`/backgrounds/desktop/${file}.jpg`} />
        <source media="(min-width: 768px)" srcSet={`/backgrounds/tablet/${file}.png`} />
        <img src={mobile} alt="" />
      </picture>
      <canvas ref={canvas} className="screen-warp" aria-hidden="true" />
      {children}
    </section>
  );
}
