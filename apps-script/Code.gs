// ============================================================
//  GOOGLE APPS SCRIPT — Lola XV
//  Backend para recibir confirmaciones y sugerencias de música
//
//  INSTRUCCIONES:
//  1. Crear un Google Spreadsheet con dos hojas:
//     - "Confirmaciones"  (columnas: Timestamp | Nombre | Asistencia | Mensaje)
//     - "Canciones"       (columnas: Timestamp | Nombre | Canción | Artista | Link)
//  2. Pegar este código en Extensions → Apps Script
//  3. Reemplazar SPREADSHEET_ID con el ID de tu planilla
//     (está en la URL: docs.google.com/spreadsheets/d/ESTE_ES_EL_ID/edit)
//  4. Deployar: Deploy → New deployment → Web app
//     - Execute as: Me
//     - Who has access: Anyone
//  5. Copiar la URL del deployment y pegarla en index.html
//     donde dice REPLACE_CON_URL_DE_APPS_SCRIPT
// ============================================================

// REPLACE: ID de tu Google Spreadsheet
const SPREADSHEET_ID = '1VkIMRpIXoktA6F1QxUfzXM1OAQApO2A4p5IptHIj6QA';

function handleData(data) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

  if (data.form_type === 'rsvp') {
    const sheet = ss.getSheetByName('Confirmaciones');
    sheet.appendRow([
      data.timestamp  || new Date().toISOString(),
      data.name       || '',
      data.asistencia || '',
      data.message    || '',
    ]);
  } else if (data.form_type === 'music') {
    const sheet = ss.getSheetByName('Canciones');
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.name      || '',
      data.song      || '',
      data.artist    || '',
      data.link      || '',
    ]);
  }

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Recibe los datos via GET param "data" (evita pérdida de body en redirect 302)
function doGet(e) {
  try {
    if (e && e.parameter && e.parameter.data) {
      const data = JSON.parse(e.parameter.data);
      return handleData(data);
    }
    return ContentService
      .createTextOutput('OK')
      .setMimeType(ContentService.MimeType.TEXT);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', msg: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Fallback por si el POST llega con body intacto
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    return handleData(data);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', msg: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
