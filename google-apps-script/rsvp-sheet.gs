// Google Apps Script for Vrunda & Swapneel Wedding RSVP Sheet
// Sheet: https://docs.google.com/spreadsheets/d/1-DSdgV_bBKLfPGRYBDoffrv9ur9KyY5Qo132Gpe6iMA/edit?gid=0#gid=0
//
// Setup (takes ~1 minute):
// 1. Open your Google Sheet above -> click "Extensions" -> "Apps Script".
// 2. Replace everything in Code.gs with this script and click Save.
// 3. Click "Deploy" -> "New deployment" (or "Manage deployments" -> Edit -> New version).
// 4. Select type "Web app", "Execute as": Me, "Who has access": Anyone -> click "Deploy".

const SPREADSHEET_ID = '1-DSdgV_bBKLfPGRYBDoffrv9ur9KyY5Qo132Gpe6iMA';

function appendRsvpRow(data) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheets()[0];

  // Add headers automatically if the sheet is empty
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Timestamp (IST)',
      'Full Name',
      'Phone / Email',
      'Response',
      'Number of Guests',
      'Ceremonies Attending',
      'Dietary / Arrival Note',
    ]);
    sheet.getRange(1, 1, 1, 7).setFontWeight('bold');
  }

  sheet.appendRow([
    data.timestamp || new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    data.fullName || '',
    data.contact || '-',
    data.attending || '',
    data.guests || '-',
    data.ceremonies || '-',
    data.notes || '-',
  ]);
}

function doPost(e) {
  try {
    let data = {};
    if (e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    appendRsvpRow(data);

    return ContentService.createTextOutput(
      JSON.stringify({ status: 'ok' })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  if (e && e.parameter && e.parameter.fullName) {
    appendRsvpRow(e.parameter);
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'ok' })
    ).setMimeType(ContentService.MimeType.JSON);
  }
  return ContentService.createTextOutput('Vrunda & Swapneel RSVP endpoint is active.');
}
