import { useEffect, useState } from "react";
import { lightSections, nav } from "../content.js";
import Music from "./Music.jsx";

export default function Nav() {
  const [current, setCurrent] = useState("#about");
  const [open, setOpen] = useState(false);
  const light = lightSections.has(current);
  const theme = {
    "#about": "cover",
    "#location": "location",
    "#timing": "timing",
    "#dress": "cream",
    "#wishlist": "wine",
    "#countdown": "countdown",
    "#rsvp": "rsvp",
  }[current] || "cream";

  useEffect(() => {
    const bar = document.querySelector(".nav");
    if (!bar) return undefined;

    const setOffset = () => {
      document.documentElement.style.setProperty("--nav-offset", `${bar.offsetHeight}px`);
    };

    setOffset();
    const resize = new ResizeObserver(setOffset);
    resize.observe(bar);

    const sections = [...document.querySelectorAll(".screen")];
    const pick = () => {
      const line = Math.min(window.innerHeight * 0.38, bar.offsetHeight + 48);
      let active = sections[0];
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= line && rect.bottom > line) active = section;
      }
      if (active?.id) setCurrent(`#${active.id}`);
      document.documentElement.classList.toggle("past-top", window.scrollY > window.innerHeight);
    };

    pick();
    const seen = new IntersectionObserver(pick, { threshold: [0, 0.2, 0.45, 0.7, 1] });
    sections.forEach((section) => seen.observe(section));
    window.addEventListener("scroll", pick, { passive: true });
    window.addEventListener("hashchange", pick);

    return () => {
      resize.disconnect();
      seen.disconnect();
      window.removeEventListener("scroll", pick);
      window.removeEventListener("hashchange", pick);
    };
  }, []);

  return (
    <header className={light ? `nav nav-light nav-${theme}` : `nav nav-${theme}`}>
      <button
        className="nav-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="nav-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="nav-burger" aria-hidden="true" />
        <span className="visually-hidden">{open ? "Закрити меню" : "Відкрити меню"}</span>
      </button>
      <a className="nav-brand" href="#about" onClick={() => setOpen(false)}>
        <span className="nav-mark">I&K</span>
        <span className="nav-names">Ігор & Ксенія</span>
        <span className="nav-date">28 серпня 2027</span>
      </a>
      <nav
        id="nav-menu"
        className={open ? "nav-links open" : "nav-links"}
        aria-label="Розділи запрошення"
      >
        {nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            aria-current={item.href === current ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            <span className="nav-label">{item.label}</span>
            {item.wide && <span className="nav-label-wide">{item.wide}</span>}
          </a>
        ))}
      </nav>
      <Music />
    </header>
  );
}
