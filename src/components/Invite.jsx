import { IconClock } from "./Icons.jsx";
import Screen from "./Screen.jsx";

export default function Invite() {
  return (
    <Screen id="about" bg="cover" labelId="about-title">
      <div className="screen-inner cover-copy">
        <p className="kicker">
          Запрошення
          <br />
          на весілля
        </p>
        <span className="rule" />
        <h1 id="about-title" className="cover-names">
          <span className="serif">Iгор</span>
          <span className="ta">та</span>
          <span className="script">Ксенія</span>
        </h1>

        <div className="cover-when">
          <span className="rule" />
          <p className="date-spaced">28.08.2027</p>
          <p className="time-row">
            <span className="rule" />
            <IconClock />
            <span className="sep" aria-hidden="true">|</span>
            <span>14:00</span>
            <span className="rule" />
          </p>
        </div>
      </div>
    </Screen>
  );
}
