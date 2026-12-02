const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL || "";

export async function sendToGoogleSheets(formData) {
  const url = GOOGLE_SCRIPT_URL.trim();

  if (!url || url.includes("YOUR_GOOGLE_APPS_SCRIPT_URL")) {
    return "missing";
  }

  try {
    await fetch(url, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(formData),
    });

    return "sent";
  } catch (error) {
    console.error("Submission error:", error);
    return "error";
  }
}
