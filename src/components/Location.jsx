import { mapUrl, placeName, placeNote } from "../content.js";
import { IconMap } from "./Icons.jsx";
import Screen from "./Screen.jsx";

export default function Location() {
  return (
    <Screen id="location" bg="location" labelId="location-title">
      <div className="screen-inner location-head">
        <h2 id="location-title" className="kicker" data-reveal="ink">
          Локація
        </h2>
        <span className="rule" data-reveal="rise" />
      </div>
      <img
        loading="lazy"
        className="venue"
        src="/images/venue.jpg"
        alt="Святковий стіл садиби Любимівка біля води"
        data-reveal="photo"
      />
      <div className="screen-inner">
        <p className="script-title with-rules" data-reveal="ink">
          <span className="rule" />
          {placeName}
          <span className="rule" />
        </p>
        <p className="place-note" data-reveal="rise">{placeNote}</p>
        <p className="cta-row" data-reveal="rise">
          <a className="btn btn-ghost" href={mapUrl} target="_blank" rel="noreferrer">
            <IconMap />
            Переглянути на карті
            <span aria-hidden="true">→</span>
          </a>
        </p>
      </div>
    </Screen>
  );
}
