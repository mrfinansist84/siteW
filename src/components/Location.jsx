import { mapUrl, schedule } from "../content.js";
import CardFrame from "./CardFrame.jsx";
import { ScheduleIcon } from "./Icons.jsx";

export default function Location() {
  return (
    <section className="screen" id="location" aria-labelledby="location-title">
      <CardFrame>
        <h2 id="location-title" className="script">
          Локація & Таймінг
        </h2>
        <div className="location-grid">
          <div className="location-place">
            <p className="place-name">Садиба біля річки</p>
            <p className="address">(Київська область, с. Веселе, вул. Лісна, 12)</p>
            <a className="btn" href={mapUrl} target="_blank" rel="noreferrer">
              Прокласти маршрут
            </a>
          </div>
          <ol id="timing" className="timeline">
            {schedule.map((item) => (
              <li key={item.time}>
                <ScheduleIcon name={item.icon} />
                <span className="when">{item.time}</span>
                <span>{item.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </CardFrame>
    </section>
  );
}
