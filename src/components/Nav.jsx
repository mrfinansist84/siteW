import { useEffect, useState } from "react";
import { nav } from "../content.js";

export default function Nav() {
  const [current, setCurrent] = useState("#about");
  const [open, setOpen] = useState(false);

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
    const seen = new IntersectionObserver(
      (entries) => {
        const active = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (active?.target.id) setCurrent(`#${active.target.id}`);
      },
      { rootMargin: "-12% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((section) => seen.observe(section));

    return () => {
      resize.disconnect();
      seen.disconnect();
    };
  }, []);

  return (
    <header className="nav">
      <button
        className="nav-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="nav-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="nav-burger" aria-hidden="true" />
        <span className="visually-hidden">
          {open ? "Закрити меню" : "Відкрити меню"}
        </span>
      </button>
      <a className="nav-brand" href="#about" onClick={() => setOpen(false)}>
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
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
