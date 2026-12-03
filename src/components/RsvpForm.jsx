import { useState } from "react";
import {
  attendanceOptions,
  drinkOptions,
  transferOptions,
} from "../content.js";
import { sendToGoogleSheets } from "../googleSheets.js";
import CardFrame from "./CardFrame.jsx";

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
    <section className="screen" id="rsvp" aria-labelledby="rsvp-title">
      <CardFrame>
        <form className="rsvp" onSubmit={handleSubmit} noValidate>
          <h2 id="rsvp-title" className="script" data-reveal="ink">
            Анкета гостя
          </h2>
          <p className="intro" data-reveal="rise">
            Будь ласка, заповніть форму до 1 серпня 2027 року, щоб ми могли
            краще підготуватися до зустрічі з вами!
          </p>

          <label className="field" data-reveal="rise">
            <span>1. Ваше ім’я та прізвище (або імена, якщо ви парою):</span>
            <input
              value={form.name}
              onChange={(event) => setField("name", event.target.value)}
              placeholder="Введіть ваше ім’я..."
              autoComplete="name"
            />
          </label>

          <fieldset className="q-row" data-reveal="rise">
            <legend>2. Чи зможете ви розділити цей день із нами?</legend>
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
          </fieldset>

          <div className="field" data-reveal="rise">
            <div className="drink-line">
              <span>3. Свій варіант:</span>
              <input
                value={form.drinkNote}
                onChange={(event) => setField("drinkNote", event.target.value)}
                placeholder="Ваш варіант напою..."
              />
            </div>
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
          </div>

          <label className="field" data-reveal="rise">
            <span>4. Чи є у вас алергія або особливі побажання щодо їжі?</span>
            <textarea
              rows="3"
              value={form.food}
              onChange={(event) => setField("food", event.target.value)}
              placeholder="Ваша відповідь..."
            />
          </label>

          <fieldset className="q-row" data-reveal="rise">
            <legend>5. Чи потрібен вам трансфер до садиби та назад?</legend>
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
          </fieldset>

          <div className="cta-row cta-in" data-reveal="rise">
            <button className="btn" type="submit" disabled={status === "sending"}>
              Надіслати відповідь
            </button>
          </div>
          <p className="form-status" role="status">
            {messages[status] || ""}
          </p>
        </form>
      </CardFrame>
    </section>
  );
}
