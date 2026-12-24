/**
 * Paste into Extensions → Apps Script.
 * Deploy → New deployment → Web app.
 * Execute as: Me.
 * Who has access: Anyone.
 * Copy the /exec URL into .env as VITE_GOOGLE_SCRIPT_URL.
 *
 * After changing access or code: Deploy → Manage deployments → Edit → New version.
 * The /exec URL must open without a Google login page.
 *
 * The first empty sheet gets this header row, then each RSVP is appended:
 * Час | Ім'я та прізвище | Присутність | Напої | Алергія | Трансфер
 */
function doGet() {
  return ContentService.createTextOutput("RSVP endpoint is working");
}

function readData(e) {
  if (e.parameter && (e.parameter.name_surname || e.parameter.presence || e.parameter.website)) {
    return e.parameter;
  }

  if (e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (error) {
      return e.parameter || {};
    }
  }

  return e.parameter || {};
}

function doPost(e) {
  try {
    const data = readData(e);

    if (data.website) {
      return ContentService.createTextOutput(
        JSON.stringify({ success: true }),
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Час",
        "Ім'я та прізвище",
        "Присутність",
        "Напої",
        "Алергія",
        "Трансфер",
      ]);
    }

    sheet.appendRow([
      new Date(),
      data.name_surname || "",
      data.presence || "",
      data.beverage || "",
      data.alergic || "",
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
