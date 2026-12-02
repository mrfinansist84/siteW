import CardFrame from "./CardFrame.jsx";

export default function Invite() {
  return (
    <section className="screen" id="about" aria-labelledby="about-title">
      <CardFrame>
        <h1 id="about-title" className="script">
          Запрошення на весілля
        </h1>
        <p className="names">Ігор & Ксенія</p>
        <p className="date-line">28.08.2027 • 14:00</p>
        <p className="place">Садиба біля річки</p>
      </CardFrame>
      <p className="cta-row">
        <a className="btn" href="#rsvp">
          Підтвердити присутність
        </a>
      </p>
    </section>
  );
}
