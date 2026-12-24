const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL || "";

const fields = [
  "name_surname",
  "presence",
  "beverage",
  "alergic",
  "transfer",
  "website",
];

export async function sendToGoogleSheets(form) {
  const url = GOOGLE_SCRIPT_URL.trim();

  if (!url || url.includes("YOUR_GOOGLE_SCRIPT_URL") || url.includes("YOUR_GOOGLE_APPS_SCRIPT_URL")) {
    return "missing";
  }

  try {
    const formData = new FormData(form);
    const params = new URLSearchParams();

    fields.forEach((field) => {
      params.append(field, formData.get(field) || "");
    });

    await fetch(url, {
      method: "POST",
      mode: "no-cors",
      body: params,
    });

    return "sent";
  } catch (error) {
    console.error(error);
    return "error";
  }
}
