/**
 * Paste into Extensions → Apps Script.
 * Deploy → New deployment → Web app.
 * Execute as: Me. Who has access: Anyone.
 * Copy the /exec URL into .env as VITE_GOOGLE_SCRIPT_URL.
 *
 * The first empty sheet gets this header row, then each RSVP is appended:
 * Час | Ім'я | Присутність | Напої | Свій напій | Алергії та їжа | Трансфер
 */
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    const data = JSON.parse(e.postData.contents);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Час",
        "Ім'я",
        "Присутність",
        "Напої",
        "Свій напій",
        "Алергії та їжа",
        "Трансфер",
      ]);
    }

    sheet.appendRow([
      new Date(),
      data.name || "",
      data.attendance || "",
      data.drinks || "",
      data.drinkNote || "",
      data.food || "",
      data.transfer || "",
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ success: true }),
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: error.message }),
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
