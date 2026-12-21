import { schedule } from "../content.js";
import { AssetIcon } from "./Icons.jsx";
import Screen from "./Screen.jsx";

export default function Timing() {
  return (
    <Screen id="timing" bg="timing" labelId="timing-title">
      <div className="screen-inner">
        <div className="timing-head">
          <h2 id="timing-title" className="kicker" data-reveal="ink">
            Таймінг дня
          </h2>
          <span className="rule" data-reveal="rise" />
        </div>
        <div className="timeline">
          <span className="timeline-line" data-reveal="line" />
          <ol>
          {schedule.map((item) => (
            <li key={item.time} data-reveal="left">
              <AssetIcon file={item.icon} />
              <span className="dot" aria-hidden="true" />
              <span className="when">{item.time}</span>
              <span>{item.text}</span>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </Screen>
  );
}
