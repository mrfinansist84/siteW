import { useEffect, useState } from "react";
import { weddingDate } from "../content.js";
import CardFrame from "./CardFrame.jsx";

const target = new Date(weddingDate).getTime();

function parts(now) {
  const diff = Math.max(0, target - now);
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    done: diff <= 0,
  };
}

const units = [
  { key: "days", label: "днів" },
  { key: "hours", label: "годин" },
  { key: "minutes", label: "хвилин" },
  { key: "seconds", label: "секунд" },
];

export default function Countdown() {
  const [time, setTime] = useState(() => parts(Date.now()));

  useEffect(() => {
    const id = setInterval(() => setTime(parts(Date.now())), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="screen" id="countdown" aria-labelledby="count-title">
      <CardFrame>
        <h2 id="count-title" className="script" data-reveal="ink">
          До нашого дня залишилось:
        </h2>
        <div className="counts" role="timer">
          {units.map((unit, index) => (
            <div className="count-slot" key={unit.key} data-reveal="pop">
              {index > 0 && (
                <span className="count-dash" aria-hidden="true">
                  –
                </span>
              )}
              <div className="count">
                <span className="count-num">{time[unit.key]}</span>
                <span className="count-label">{unit.label}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="await" data-reveal="rise">
          {time.done
            ? "Цей день уже настав. Раді бачити вас!"
            : "З нетерпінням чекаємо на зустріч із вами!"}
        </p>
        <p className="date-soft" data-reveal="rise">28 серпня 2027 року</p>
      </CardFrame>
    </section>
  );
}
