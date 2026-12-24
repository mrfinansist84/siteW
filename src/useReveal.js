import { useEffect } from "react";

export default function useReveal() {
  useEffect(() => {
    const items = [...document.querySelectorAll("[data-reveal]")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      items.forEach((item) => item.classList.add("is-in"));
      return undefined;
    }

    const seen = new IntersectionObserver(
      (entries) => {
        let step = 0;
        entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
          if (isIntersecting) {
            target.style.setProperty("--rd", `${Math.min(step++ * 0.1, 0.7)}s`);
            target.classList.remove("is-instant");
            target.classList.add("is-in");
          } else if (boundingClientRect.top > window.innerHeight) {
            target.style.setProperty("--rd", "0s");
            target.classList.remove("is-in", "is-instant");
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );

    const replay = (hash) => {
      const section = hash?.length > 1 ? document.querySelector(hash) : null;
      const els = [...(section?.querySelectorAll("[data-reveal]") ?? [])];
      els.forEach((el) => {
        seen.unobserve(el);
        el.style.setProperty("--rd", "0s");
        el.classList.add("is-instant");
        el.classList.remove("is-in");
      });
      requestAnimationFrame(() =>
        requestAnimationFrame(() => els.forEach((el) => seen.observe(el))),
      );
    };

    const onClick = (event) => {
      const link = event.target.closest?.('a[href^="#"]');
      if (link) replay(link.getAttribute("href"));
    };

    let alive = true;
    const start = () => {
      if (!alive) return;
      document.documentElement.classList.add("reveal-ready");
      requestAnimationFrame(() => {
        if (alive) items.forEach((item) => seen.observe(item));
      });
    };

    document.addEventListener("click", onClick, true);
    if (document.fonts?.ready) document.fonts.ready.then(start);
    else start();

    return () => {
      alive = false;
      seen.disconnect();
      document.removeEventListener("click", onClick, true);
    };
  }, []);
}
