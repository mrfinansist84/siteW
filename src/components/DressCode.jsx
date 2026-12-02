import { palette } from "../content.js";
import CardFrame from "./CardFrame.jsx";
import { IconBottle } from "./Icons.jsx";

export default function DressCode() {
  return (
    <section className="screen" id="dress" aria-labelledby="dress-title">
      <CardFrame>
        <h2 id="dress-title" className="script">
          Дрес-код & Побажання
        </h2>
        <div className="dress-top">
          <div>
            <p className="lead">Дрес-код: Forest Elegance</p>
            <p>
              Ми будемо безмежно раді, якщо ви підтримаєте кольорову гаму нашого
              свята. Нам дуже подобаються будь-які вбрання за природні відтінки:
              бордовий, помаранчевий, оливковий, теплий бежевий та золото.
            </p>
            <p className="note">
              (Ці кольори є лише побажанням, тому, будь ласка, приходьте у тому,
              в чому почуваєтеся найкомфортніше.)
            </p>
          </div>
          <ul className="swatches">
            {palette.map((color) => (
              <li key={color.name}>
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
            <h3 className="script script-sm">Будемо раді, якщо...</h3>
            <p>
              Будь ласка, не турбуйтеся про квіти. Замість них ми будемо раді
              отримати пляшку ігристого вина (солодке або напівсолодке) чи
              іншого напою. На весіллі ми підпишемо її разом із вами, щоб
              відкрити на одну з наших майбутніх річниць.
            </p>
          </div>
          <IconBottle />
        </div>
      </CardFrame>
    </section>
  );
}
