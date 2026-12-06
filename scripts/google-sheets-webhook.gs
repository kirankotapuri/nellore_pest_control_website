/**
 * NELLORE PEST CONTROL — Google Sheets + Owner Notification Webhook
 * -------------------------------------------------------------------
 * Setup (3 minutes):
 * 1. Create a new Google Sheet (e.g., "Nellore Pest Control Leads").
 * 2. Open Extensions -> Apps Script, delete any code, and paste this file.
 * 3. Update OWNER_EMAIL below to the owner's Gmail address.
 * 4. Click Deploy -> New deployment -> Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 5. Copy the Web App URL and paste it into your .env file:
 *      VITE_N8N_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_ID/exec
 */

const OWNER_EMAIL = 'nellorepestcontrol.official@gmail.com';
const SHEET_ID = '1gN3_Hfeq-Ras_dFEslBRZjvBVclKQROCU3AivfyNVmU';
const SHEET_NAME = 'Leads';

// Optional instant mobile push alerts (leave '' to skip):
// 1. Free ntfy.sh app (install ntfy app on owner's phone & subscribe to your secret topic)
const NTFY_TOPIC = '';
// 2. Or Telegram Bot (create via @BotFather & get chat ID via @userinfobot)
const TELEGRAM_BOT_TOKEN = '';
const TELEGRAM_CHAT_ID = '';

function doPost(e) {
  try {
    const ss = SpreadsheetApp.openById(SHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        'Submitted At',
        'Name',
        'Phone',
        'Location',
        'Property Type',
        'Service',
        'Area (Sq.Ft)',
        'Floors',
        'Notes',
        'Language',
        'Status',
      ]);
      sheet.getRange(1, 1, 1, 11).setFontWeight('bold');
    }

    const data = JSON.parse(e.postData.contents || '{}');

    sheet.appendRow([
      data.submittedAt || new Date().toISOString(),
      data.name || '',
      "'" + (data.phone || ''), // preserve leading +91 / digits
      data.location || '',
      data.property || '',
      data.service || '',
      data.area || '',
      data.floors || '',
      data.notes || '',
      (data.lang || 'te').toUpperCase(),
      'NEW',
    ]);

    // Instant email notification to owner with 1-tap Call & WhatsApp links
    const cleanPhone = String(data.phone || '').replace(/\D/g, '').slice(-10);
    const subject = `New Lead: ${data.service || 'Pest Control'} - ${data.name || 'Customer'}`;
    const body = [
      `New enquiry received on Nellore Pest Control website:`,
      ``,
      `Name: ${data.name || '-'}`,
      `Phone: ${data.phone || '-'}`,
      `Service: ${data.service || '-'}`,
      `Property: ${data.property || '-'}`,
      `Location: ${data.location || '-'}`,
      data.area ? `Built-up Area: ${data.area} sq.ft. (${data.floors || 1} floor/s)` : '',
      data.notes ? `Notes: ${data.notes}` : '',
      `Language: ${(data.lang || 'te').toUpperCase()}`,
      ``,
      `Quick Call: tel:+91${cleanPhone}`,
      `Quick WhatsApp: https://wa.me/91${cleanPhone}`,
    ]
      .filter(Boolean)
      .join('\n');

    if (OWNER_EMAIL) {
      MailApp.sendEmail(OWNER_EMAIL, subject, body);
    }

    // Instant mobile push via ntfy.sh (if configured)
    if (NTFY_TOPIC) {
      UrlFetchApp.fetch(`https://ntfy.sh/${NTFY_TOPIC}`, {
        method: 'post',
        headers: {
          Title: subject,
          Priority: 'high',
          Tags: 'bell,telephone_receiver',
        },
        payload: body,
        muteHttpExceptions: true,
      });
    }

    // Instant mobile push via Telegram Bot (if configured)
    if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
      UrlFetchApp.fetch(
        `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: 'post',
          contentType: 'application/json',
          payload: JSON.stringify({
            chat_id: TELEGRAM_CHAT_ID,
            text: `${subject}\n\n${body}`,
          }),
          muteHttpExceptions: true,
        }
      );
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
