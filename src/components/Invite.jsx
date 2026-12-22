import { IconClock } from "./Icons.jsx";
import Screen from "./Screen.jsx";

export default function Invite() {
  return (
    <Screen id="about" bg="cover" labelId="about-title">
      <div className="screen-inner cover-copy">
        <p className="kicker" data-reveal="ink">
          Запрошення
          <br />
          на весілля
        </p>
        <span className="rule" data-reveal="rise" />
        <h1 id="about-title" className="cover-names">
          <span className="serif" data-reveal="zoom">Iгор</span>
          <span className="ta" data-reveal="pop">та</span>
          <span className="script" data-reveal="zoom">Ксенія</span>
        </h1>
        
        <div className="cover-when">
          <span className="rule" data-reveal="rise" />
          <p className="date-spaced" data-reveal="rise">28.08.2027</p>
          <p className="time-row" data-reveal="rise">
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
