import { useEffect, useRef, useState } from "react";

const VOLUME = 0.8;
const FADE_MS = 2500;

export default function Music() {
  const audio = useRef(null);
  const fade = useRef(0);
  const wanted = useRef(true);
  const [on, setOn] = useState(true);

  const setVolume = (value) => {
    try {
      audio.current.volume = value;
    } catch {
      /* iOS Safari ignores programmatic volume */
    }
  };

  const fadeIn = () => {
    clearInterval(fade.current);
    const start = performance.now();
    fade.current = setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / FADE_MS);
      setVolume(VOLUME * t);
      if (t === 1) clearInterval(fade.current);
    }, 50);
  };

  const play = (instant = false) => {
    const el = audio.current;
    if (!el || !wanted.current) return Promise.resolve();
    el.muted = false;
    if (el.paused) setVolume(instant ? VOLUME : 0);
    return el.play().then(() => {
      if (!wanted.current) return el.pause();
      if (instant) {
        clearInterval(fade.current);
        setVolume(VOLUME);
      } else {
        fadeIn();
      }
    });
  };

  useEffect(() => {
    const el = audio.current;
    el.setAttribute("webkit-playsinline", "");

    const events = ["pointerdown", "touchend", "keydown"];
    const unlock = (event) => {
      if (event.target.closest?.(".music")) return;
      play().catch(() => {});
    };
    const disarm = () => events.forEach((e) => window.removeEventListener(e, unlock));
    const fail = () => {
      wanted.current = false;
      setOn(false);
      disarm();
    };
    const onVisibility = () => {
      if (document.hidden) el.pause();
      else if (wanted.current) play(true).catch(() => {});
    };

    el.addEventListener("playing", disarm);
    el.addEventListener("error", fail);
    document.addEventListener("visibilitychange", onVisibility);
    play().catch(() => events.forEach((e) => window.addEventListener(e, unlock)));

    return () => {
      disarm();
      clearInterval(fade.current);
      el.removeEventListener("playing", disarm);
      el.removeEventListener("error", fail);
      document.removeEventListener("visibilitychange", onVisibility);
      el.pause();
    };
  }, []);

  const toggle = () => {
    const el = audio.current;
    clearInterval(fade.current);
    if (wanted.current && !el.paused) {
      wanted.current = false;
      setOn(false);
      el.pause();
      return;
    }
    wanted.current = true;
    setOn(true);
    play(true).catch(() => {});
  };

  return (
    <>
      <audio ref={audio} src="/audio/song.mp3" loop preload="auto" playsInline />
      <button
        className={on ? "music is-on" : "music"}
        type="button"
        onClick={toggle}
        aria-pressed={on}
        aria-label={on ? "Вимкнути музику" : "Увімкнути музику"}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M9 18V6l10-2v12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="6.5" cy="18" r="2.5" fill="currentColor" />
          <circle cx="16.5" cy="16" r="2.5" fill="currentColor" />
          {!on && <path d="M4 4l16 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}
        </svg>
        <span className="music-bars" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
    </>
  );
}
