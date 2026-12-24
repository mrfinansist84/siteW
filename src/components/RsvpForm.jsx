import { useState } from "react";
import {
  attendanceOptions,
  contactName,
  phoneDisplay,
  phoneHref,
  transferOptions,
} from "../content.js";
import { sendToGoogleSheets } from "../googleSheets.js";
import { AssetIcon, Seal } from "./Icons.jsx";
import Screen from "./Screen.jsx";

const empty = {
  name_surname: "",
  presence: "",
  beverage: "",
  alergic: "",
  transfer: "",
};

const messages = {
  invalid: "Вкажіть ім’я та чи зможете ви прийти.",
  sending: "Надсилаємо...",
  sent: "Відповідь надіслано. Дякуємо!",
  error: "Не вдалося надіслати. Спробуйте ще раз.",
};

export default function RsvpForm() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("");

  function setField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.name_surname.trim() || !form.presence) {
      setStatus("invalid");
      return;
    }

    setStatus("sending");
    const result = await sendToGoogleSheets(event.currentTarget);

    if (result === "missing") {
      setStatus("");
      return;
    }

    setStatus(result);
    if (result === "sent") setForm(empty);
  }

  return (
    <Screen id="rsvp" bg="rsvp" labelId="rsvp-title">
      <div className="screen-inner">
        <p className="nav-echo" data-reveal="rise">Ігор & Ксенія</p>
        <p className="date-line with-rules" data-reveal="rise">
          <span className="rule" />
          28 серпня 2027
          <span className="rule" />
        </p>
        <h2 id="rsvp-title" className="script-title script-burgundy" data-reveal="ink">
          <span className="title-initial">Анкета гостя</span>
        </h2>
        <p className="prose intro" data-reveal="rise">
          Заповніть форму до 1 серпня 2027 року,
        </p>
        <p className="prose intro" data-reveal="rise">
          щоб ми підготувалися до зустрічі!
        </p>
        <p className="leaf-row" data-reveal="rise">
          <span className="rule" />
          <img loading="lazy" src="/images/leaf-rsvp.png" alt="" />
          <span className="rule" />
        </p>
        <form className="rsvp" id="bookingForm" onSubmit={handleSubmit} noValidate>
          <input
            className="hp-field"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <label className="q q-name" data-reveal="rise">
            <AssetIcon file="07-rsvp-guest" />
            <span className="q-body">
              <span>Ваше ім’я та прізвище (або імена, якщо ви парою):</span>
              <input
                name="name_surname"
                value={form.name_surname}
                onChange={(event) => setField("name_surname", event.target.value)}
                placeholder="Введіть ваше ім’я..."
                autoComplete="name"
              />
            </span>
          </label>

          <fieldset className="q q-attend" data-reveal="rise">
            <legend className="visually-hidden">Чи зможете ви розділити цей день із нами?</legend>
            <AssetIcon file="08-rsvp-calendar" />
            <span className="q-body">
              <span>Чи зможете ви розділити цей день із нами?</span>
              <div className="choices">
                {attendanceOptions.map((option) => (
                  <label className="choice" key={option}>
                    <input
                      type="radio"
                      name="presence"
                      value={option}
                      checked={form.presence === option}
                      onChange={() => setField("presence", option)}
                    />
                    {option}
                  </label>
                ))}
              </div>
            </span>
          </fieldset>

          <label className="q q-drinks" data-reveal="rise">
            <AssetIcon file="09-rsvp-drinks" />
            <span className="q-body">
              <span>Ваші побажання щодо напоїв:</span>
              <input
                name="beverage"
                value={form.beverage}
                onChange={(event) => setField("beverage", event.target.value)}
                placeholder="Ваша відповідь..."
              />
            </span>
          </label>

          <label className="q q-food" data-reveal="rise">
            <AssetIcon file="10-rsvp-food" />
            <span className="q-body">
              <span>Чи є у вас алергія або особливі побажання щодо їжі?</span>
              <input
                name="alergic"
                value={form.alergic}
                onChange={(event) => setField("alergic", event.target.value)}
                placeholder="Ваша відповідь..."
              />
            </span>
          </label>

          <fieldset className="q q-transfer" data-reveal="rise">
            <legend className="visually-hidden">Чи потрібен вам трансфер до садиби та назад?</legend>
            <AssetIcon file="11-rsvp-car" />
            <span className="q-body">
              <span>Чи потрібен вам трансфер до садиби та назад?</span>
              <div className="choices">
                {transferOptions.map((option) => (
                  <label className="choice" key={option}>
                    <input
                      type="radio"
                      name="transfer"
                      value={option}
                      checked={form.transfer === option}
                      onChange={() => setField("transfer", option)}
                    />
                    {option}
                  </label>
                ))}
              </div>
            </span>
          </fieldset>

          <div className="cta-row" data-reveal="rise">
            <button className="btn btn-fill" type="submit" disabled={status === "sending"}>
              Надіслати відповідь
              <span aria-hidden="true">→</span>
            </button>
          </div>
          <p className="form-status" id="formMessage" role="status">
            {messages[status] || ""}
          </p>
        </form>
        <Seal />
        <p className="contacts">
          З питань у день весілля — {contactName}:{" "}
          <a href={phoneHref}>{phoneDisplay}</a>
        </p>
      </div>
    </Screen>
  );
}
