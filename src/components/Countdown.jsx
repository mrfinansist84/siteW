import { useEffect, useState } from "react";
import { weddingDate } from "../content.js";
import Screen from "./Screen.jsx";

const target = new Date(weddingDate).getTime();

function parts(now) {
  const diff = Math.max(0, target - now);
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

const units = [
  { key: "days", label: "днів", pad: false },
  { key: "hours", label: "годин", pad: true },
  { key: "minutes", label: "хвилин", pad: true },
  { key: "seconds", label: "секунд", pad: true },
];

function show(value, pad) {
  return pad ? String(value).padStart(2, "0") : String(value);
}

export default function Countdown() {
  const [time, setTime] = useState(() => parts(Date.now()));

  useEffect(() => {
    const id = setInterval(() => setTime(parts(Date.now())), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <Screen id="countdown" bg="countdown" labelId="count-title">
      <div className="screen-inner countdown-copy">
        <span className="glasses-ink" data-reveal="pop" />
        <img loading="lazy" className="age" src="/images/age-18.png" alt="18+" data-reveal="pop" />
        <h2 id="count-title" className="visually-hidden">
          Весілля у форматі 18+
        </h2>
        <p className="prose" data-reveal="rise">
          Ми дуже хочемо, щоб цей вечір став для вас можливістю відпочити та насолодитися святом.
        </p>
        <span className="count-split" aria-hidden="true" />
        <p className="prose" data-reveal="rise">
          Оскільки на локації не передбачено окремої дитячої зони, наше весілля відбудеться{" "}
          <em>у форматі 18+</em>.
        </p>
        <p className="prose" data-reveal="rise">Будемо вдячні за ваше розуміння.</p>
        <div className="count-divider" aria-hidden="true">
          <span />
          <img loading="lazy" className="count-heart" src="/images/heart-count.png" alt="" width="24" height="24" />
          <span />
        </div>
        <p className="kicker kicker-wide" data-reveal="ink">
          До нашого весілля
          <br />
          залишилось
        </p>
        <div className="counts" role="timer" aria-atomic="true">
          {units.map((unit, index) => (
            <div className="count-slot" key={unit.key} data-reveal="pop">
              {index > 0 && <span className="count-colon" aria-hidden="true">:</span>}
              <div>
                <div className="count">
                  <span className="count-num">
                    {show(time[unit.key], unit.pad)}
                  </span>
                </div>
                <span className="count-label">{unit.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <img loading="lazy" className="bouquet" src="/images/bouquet.png" alt="" data-reveal="rise" />
    </Screen>
  );
}
