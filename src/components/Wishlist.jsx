import { useState } from "react";
import { wishes } from "../content.js";
import CardFrame from "./CardFrame.jsx";
import { ScheduleIcon } from "./Icons.jsx";

export default function Wishlist() {
  const [open, setOpen] = useState(false);

  return (
    <section className="screen" aria-labelledby="wish-title" id="wishlist">
      <CardFrame>
        <h2 id="wish-title" className="script" data-reveal="ink">
          Вішлист Наші побажання
        </h2>
        <p data-reveal="rise">
          Найбільший подарунок для нас — ваша присутність у цей особливий день!
          Проте, якщо ви хочете порадувати нас чимось особливим, ми підготували
          список речей, які стануть у пригоді для нашої нової родини.
        </p>
        <ul className="wish-grid">
          {wishes.map((group) => (
            <li key={group.title} data-reveal="flip">
              <ScheduleIcon name={group.icon} />
              <h3>{group.title}</h3>
              {open ? (
                <ul className="wish-items">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>{group.line}</p>
              )}
            </li>
          ))}
        </ul>
        <div className="cta-row cta-in" data-reveal="rise">
          <button
            type="button"
            className="btn"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Згорнути список" : "Відкрити повний список"}
          </button>
        </div>
      </CardFrame>
    </section>
  );
}
