import CardFrame from "./CardFrame.jsx";

export default function Invite() {
  return (
    <section className="screen" id="about" aria-labelledby="about-title">
      <CardFrame>
        <h1 id="about-title" className="script" data-reveal="ink">
          Запрошення на весілля
        </h1>
        <p className="names" data-reveal="zoom">Ігор & Ксенія</p>
        <p className="date-line" data-reveal="rise">28.08.2027 • 14:00</p>
        <p className="place" data-reveal="rise">Садиба біля річки</p>
      </CardFrame>
      <p className="cta-row" data-reveal="rise">
        <a className="btn" href="#rsvp">
          Підтвердити присутність
        </a>
      </p>
    </section>
  );
}
