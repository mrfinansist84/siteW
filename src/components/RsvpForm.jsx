import { useState } from "react";
import {
  attendanceOptions,
  coordinatorHandle,
  drinkOptions,
  phoneDisplay,
  phoneHref,
  transferOptions,
} from "../content.js";
import { sendToGoogleSheets } from "../googleSheets.js";
import { AssetIcon, Seal } from "./Icons.jsx";
import Screen from "./Screen.jsx";

const empty = {
  name: "",
  attendance: "",
  drinks: [],
  drinkNote: "",
  food: "",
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

  function toggleDrink(drink) {
    setForm((current) => {
      const has = current.drinks.includes(drink);
      return {
        ...current,
        drinks: has
          ? current.drinks.filter((item) => item !== drink)
          : [...current.drinks, drink],
      };
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.attendance) {
      setStatus("invalid");
      return;
    }

    setStatus("sending");
    const result = await sendToGoogleSheets({
      name: form.name.trim(),
      attendance: form.attendance,
      drinks: form.drinks.join(", "),
      drinkNote: form.drinkNote.trim(),
      food: form.food.trim(),
      transfer: form.transfer,
    });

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
          Анкета гостя
        </h2>
        <p className="prose intro" data-reveal="rise">
          Будь ласка, заповніть форму до 1 серпня 2027 року,
        </p>
        <p className="prose intro" data-reveal="rise">
          щоб ми могли краще підготуватися до зустрічі з вами!
        </p>
        <p className="leaf-row" data-reveal="rise">
          <span className="rule" />
          <img src="/images/leaf-rsvp.png" alt="" />
          <span className="rule" />
        </p>
        <form className="rsvp" onSubmit={handleSubmit} noValidate>
          <label className="q q-name" data-reveal="rise">
            <AssetIcon file="07-rsvp-guest" />
            <span className="q-body">
              <span>Ваше ім’я та прізвище (або імена, якщо ви парою):</span>
              <input
                value={form.name}
                onChange={(event) => setField("name", event.target.value)}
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
                      name="attendance"
                      value={option}
                      checked={form.attendance === option}
                      onChange={() => setField("attendance", option)}
                    />
                    {option}
                  </label>
                ))}
              </div>
            </span>
          </fieldset>

          <div className="q q-drinks" data-reveal="rise">
            <AssetIcon file="09-rsvp-drinks" />
            <div className="q-body">
              <span>Ваші побажання щодо напоїв:</span>
              <div className="choices drinks">
                {drinkOptions.map((option) => (
                  <label className="choice" key={option}>
                    <input
                      type="checkbox"
                      checked={form.drinks.includes(option)}
                      onChange={() => toggleDrink(option)}
                    />
                    {option}
                  </label>
                ))}
              </div>
              <input
                value={form.drinkNote}
                onChange={(event) => setField("drinkNote", event.target.value)}
                placeholder="Ваша відповідь..."
                aria-label="Свій варіант напою"
              />
            </div>
          </div>

          <label className="q q-food" data-reveal="rise">
            <AssetIcon file="10-rsvp-food" />
            <span className="q-body">
              <span>Чи є у вас алергія або особливі побажання щодо їжі?</span>
              <input
                value={form.food}
                onChange={(event) => setField("food", event.target.value)}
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
          <p className="form-status" role="status">
            {messages[status] || ""}
          </p>
        </form>
        <Seal />
        <p className="contacts" data-reveal="rise">
          З питань у день весілля — Марина:{" "}
          <a href={phoneHref}>{phoneDisplay}</a>
          <span> {coordinatorHandle}</span>
        </p>
      </div>
    </Screen>
  );
}
