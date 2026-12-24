import { wishUrl } from "../content.js";
import { HeartRule, IconGiftLine } from "./Icons.jsx";
import Screen from "./Screen.jsx";

export default function Wishlist() {
  return (
    <Screen id="wishlist" bg="wishlist" labelId="wish-title">
      <div className="screen-inner wish-layout">
        <div className="wish-col">
          <img loading="lazy" className="gift" src="/images/gift.png" alt="" data-reveal="pop" />
          <IconGiftLine />
          <h2 id="wish-title" className="kicker" data-reveal="ink">
            Вішліст
          </h2>
          <p className="prose" data-reveal="rise">
            Найцінніший подарунок для нас — можливість розділити цей день із вами.
          </p>
          <p className="prose" data-reveal="rise">
            А якщо ви захочете порадувати нас чимось особливим, ми підготували невеликий
            список наших бажань, який допоможе вам із вибором подарунка.
          </p>
          <p className="cta-row" data-reveal="rise">
            <a className="btn btn-cream" href={wishUrl} target="_blank" rel="noreferrer">
              Переглянути вішліст
              <span aria-hidden="true">→</span>
            </a>
          </p>
        </div>
        <HeartRule />
        <div className="wish-col">
          <img loading="lazy" className="glasses" src="/images/glasses.png" alt="" data-reveal="pop" />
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
