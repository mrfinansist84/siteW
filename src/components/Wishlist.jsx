import { useState } from "react";
import { wishes } from "../content.js";
import { HeartRule, IconGiftLine } from "./Icons.jsx";
import Screen from "./Screen.jsx";

export default function Wishlist() {
  const [open, setOpen] = useState(false);

  return (
    <Screen id="wishlist" bg="wishlist" labelId="wish-title">
      <div className="screen-inner wish-layout">
        <div className="wish-col">
          <img className="gift" src="/images/gift.png" alt="" data-reveal="pop" />
          <IconGiftLine />
          <h2 id="wish-title" className="kicker" data-reveal="ink">
            Вішлист
          </h2>
          <p className="prose" data-reveal="rise">
            Найцінніший подарунок для нас — можливість розділити цей день із вами.
          </p>
          <p className="prose" data-reveal="rise">
            А якщо ви захочете порадувати нас чимось особливим, ми підготували невеликий
            список наших бажань, який допоможе вам із вибором подарунка.
          </p>
          <p className="cta-row" data-reveal="rise">
            <button
              type="button"
              className="btn btn-cream"
              aria-expanded={open}
              aria-controls="wish-list"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? "Згорнути вішлист" : "Переглянути вішлист"}
              <span aria-hidden="true">{open ? "↑" : "→"}</span>
            </button>
          </p>
          <div id="wish-list" className={open ? "wish-panel is-open" : "wish-panel"}>
            <div>
              <ul className="wish-groups">
                {wishes.map((group) => (
                  <li key={group.title}>
                    <h3>{group.title}</h3>
                    <p>{group.items.join(" · ")}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <HeartRule />
        <div className="wish-col">
          <img className="glasses" src="/images/glasses.png" alt="" data-reveal="pop" />
          <span className="glasses glasses-tint" aria-hidden="true" data-reveal="pop" />
          <p className="script-title" data-reveal="ink">Замість квітів — спогади</p>
          <p className="prose" data-reveal="rise">
            Будь ласка, не турбуйтеся про квіти. Замість букета ми будемо раді отримати
            пляшку солодкого або напівсолодкого ігристого напою.
          </p>
          <p className="prose" data-reveal="rise">
            У день весілля ми підпишемо її разом із вами, щоб відкрити на одну з наших
            майбутніх річниць і з теплом згадати цей особливий день.
          </p>
        </div>
      </div>
    </Screen>
  );
}
