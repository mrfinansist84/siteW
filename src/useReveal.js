import { useEffect } from "react";

export default function useReveal(selector) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const items = [...document.querySelectorAll(`${selector}, [data-reveal]`)];
    const seen = new IntersectionObserver(
      (entries) => {
        let cards = 0;
        let parts = 0;
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }) => {
            if (target.matches(selector)) {
              target.style.transitionDelay = `${cards++ * 0.18}s`;
              target.classList.add("is-visible");
            } else {
              target.style.setProperty("--rd", `${0.1 + parts++ * 0.12}s`);
              target.classList.add("is-in");
            }
            seen.unobserve(target);
          });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );

    // Anchor scrolling measures the transformed box, so show the target card instantly first.
    const showNow = (hash) => {
      const card = hash.length > 1 && document.querySelector(hash)?.closest(selector);
      if (!card) return;
      card.classList.add("is-visible", "is-instant");
      seen.unobserve(card);
    };
    const onClick = (event) => {
      const link = event.target.closest?.('a[href^="#"]');
      if (link) showNow(link.getAttribute("href"));
    };

    document.documentElement.classList.add("reveal-ready");
    showNow(window.location.hash);
    document.addEventListener("click", onClick, true);

    // Observing before images and fonts load sees a collapsed layout and reveals lower cards off-screen.
    let alive = true;
    const loaded = new Promise((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", resolve, { once: true });
    });
    Promise.all([loaded, document.fonts?.ready]).then(() => {
      requestAnimationFrame(() => {
        if (alive) items.forEach((item) => seen.observe(item));
      });
    });

    return () => {
      alive = false;
      seen.disconnect();
      document.removeEventListener("click", onClick, true);
    };
  }, [selector]);
}
