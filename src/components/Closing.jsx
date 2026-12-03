import { coordinatorHandle, phoneDisplay, phoneHref } from "../content.js";
import CardFrame from "./CardFrame.jsx";
import { IconBranch } from "./Icons.jsx";

export default function Closing() {
  return (
    <section className="screen" id="closing" aria-labelledby="close-title">
      <CardFrame>
        <h2 id="close-title" className="script" data-reveal="ink">
          З любов’ю,
        </h2>
        <p className="names names-sm" data-reveal="zoom">Ігор & Ксенія</p>
        <p data-reveal="rise">
          Дякуємо, що ви є в нашому житті.
          <br />
          З нетерпінням чекаємо на зустріч із вами!
        </p>
        <p className="date-soft" data-reveal="rise">28 серпня 2027 року</p>
        <IconBranch data-reveal="draw" />
        <h3 className="contacts-title" data-reveal="rise">Контакти & Допомога</h3>
        <p data-reveal="rise">
          З будь-яких питань у день весілля, будь ласка, звертайтеся до нашої
          координаторки Марини:
        </p>
        <p className="contacts" data-reveal="rise">
          <a href={phoneHref}>{phoneDisplay}</a>
          <span aria-hidden="true"> | </span>
          <span>{coordinatorHandle}</span>
        </p>
      </CardFrame>
    </section>
  );
}
