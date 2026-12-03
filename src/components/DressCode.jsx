import { useLayoutEffect, useRef, useState } from "react";
import { palette } from "../content.js";
import CardFrame from "./CardFrame.jsx";
import { IconBottle } from "./Icons.jsx";

export default function DressCode() {
  const row = useRef(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);

  useLayoutEffect(() => {
    const el = row.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    setArmed(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const rowClass = `swatches${armed && !shown ? " is-armed" : ""}${shown ? " is-shown" : ""}`;

  return (
    <section className="screen" id="dress" aria-labelledby="dress-title">
      <CardFrame>
        <h2 id="dress-title" className="script" data-reveal="ink">
          Дрес-код & Побажання
        </h2>
        <div className="dress-top">
          <div>
            <p className="lead" data-reveal="rise">Дрес-код: Forest Elegance</p>
            <p data-reveal="rise">
              Ми будемо безмежно раді, якщо ви підтримаєте кольорову гаму нашого
              свята. Нам дуже подобаються будь-які вбрання за природні відтінки:
              бордовий, помаранчевий, оливковий, теплий бежевий та золото.
            </p>
            <p className="note" data-reveal="rise">
              (Ці кольори є лише побажанням, тому, будь ласка, приходьте у тому,
              в чому почуваєтеся найкомфортніше.)
            </p>
          </div>
          <ul className={rowClass} ref={row}>
            {palette.map((color, index) => (
              <li key={color.name} style={{ "--i": index }}>
                <span
                  className="swatch"
                  style={{ background: color.hex }}
                  title={color.name}
                />
                <span className="visually-hidden">{color.name}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="wish-note">
          <div>
            <h3 className="script script-sm" data-reveal="ink">Будемо раді, якщо...</h3>
            <p data-reveal="rise">
              Будь ласка, не турбуйтеся про квіти. Замість них ми будемо раді
              отримати пляшку ігристого вина (солодке або напівсолодке) чи
              іншого напою. На весіллі ми підпишемо її разом із вами, щоб
              відкрити на одну з наших майбутніх річниць.
            </p>
          </div>
          <IconBottle data-reveal="draw" />
        </div>
      </CardFrame>
    </section>
  );
}
