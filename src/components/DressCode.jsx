import { useLayoutEffect, useRef } from "react";
import { palette } from "../content.js";
import Screen from "./Screen.jsx";

export default function DressCode() {
  const row = useRef(null);

  useLayoutEffect(() => {
    const el = row.current;
    if (!el) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-shown");
      return undefined;
    }
    el.classList.add("is-armed");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add("is-shown");
        observer.disconnect();
      },
      { threshold: 0.45 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Screen id="dress" bg="dress" labelId="dress-title">
      <div className="screen-inner">
        <h2 id="dress-title" className="kicker" data-reveal="ink">
          Дрес-код
        </h2>
        <span className="rule" data-reveal="rise" />
        <p className="elegance" data-reveal="rise">Forest Elegance</p>
        <p className="prose" data-reveal="rise">
          Наше весілля — це затишний літній вечір серед природи в колі найближчих.
          Будемо раді, якщо у своїх образах ви підтримаєте кольорову палітру нашого свята.
        </p>
        <div className="figures">
          <img loading="lazy" className="figure figure-dress" src="/images/dress.png" alt="Бордова сукня" data-reveal="rise" />
          <img loading="lazy" className="figure figure-suit" src="/images/suit.png" alt="Оливковий костюм" data-reveal="rise" />
        </div>
        <div className="swatch-row">
          <span className="rule" />
          <ul className="swatches" ref={row}>
            {palette.map((color, index) => (
              <li key={color.name} style={{ "--i": index }}>
                <img loading="lazy" src={`/images/${color.file}`} alt="" />
                <span className="visually-hidden">{color.name}</span>
              </li>
            ))}
          </ul>
          <span className="rule" />
        </div>
        <p className="note" data-reveal="rise">
          Ці кольори — лише побажання, а не обов’язкова умова.
          <br />
          Найважливіше для нас — ваша присутність.
        </p>
      </div>
    </Screen>
  );
}
