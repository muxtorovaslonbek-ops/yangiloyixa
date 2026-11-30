/**
 * EduUni — 2-jadval: Adminga murojaat va takliflar uchun Google Apps Script (MurojaatKod.gs)
 *
 * O‘rnatish tartibi:
 * 1. Google Sheets'da "Adminga murojaat va takliflar" nomli 2-alohida jadval oching.
 * 2. Menyudan: Extensions (Расширения) -> Apps Script bo‘limini oching.
 * 3. Ushbu kodni to‘liq joylashtiring va saqlang (Ctrl+S).
 * 4. Deploy (Начать развертывание) -> New deployment (Новое развертывание) -> Web app:
 *    - Execute as: Me (Я)
 *    - Who has access: Anyone (Все)
 * 5. Olingan Web App URL ni Vercel muhit o‘zgaruvchilariga
 *    VITE_MUROJAAT_SCRIPT_URL nomi bilan qo‘shing.
 */

const RECIPIENT_EMAIL = "murojatadmin@gmail.com";
const SHEET_NAME = "Murojaatlar";
const HEADERS = [
  "Sana",
  "Ism",
  "Telefon/Telegram",
  "Murojaat turi",
  "Xabar matni",
  "Viloyat",
  "Universitet",
  "Fakultet",
  "Kurs",
];
const TIMEZONE = "Asia/Tashkent";

function doGet() {
  return createJsonResponse({
    ok: true,
    message: "EduUni Adminga murojaat API faol holatda.",
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(15000);

    const data = parseRequestData(e);

    const name = cleanText(data.name || data.fullName);
    const contact = cleanText(data.contact || data.phone || data.telegram);
    const appealType = cleanText(data.appealType || data.type);
    const message = cleanText(data.message);
    const region = cleanText(data.region);
    const university = cleanText(data.university);
    const faculty = cleanText(data.faculty);
    const course = cleanText(data.course);

    if (!name || !contact || !appealType || !message) {
      return createJsonResponse({
        ok: false,
        message: "Ism, Telefon/Telegram, Murojaat turi va Xabar matni to‘ldirilishi shart.",
      });
    }

    const formattedDate = Utilities.formatDate(new Date(), TIMEZONE, "dd.MM.yyyy HH:mm:ss");

    // 1. 2-jadval ichidagi 'Murojaatlar' varag‘iga yozish
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = getOrCreateMurojaatSheet(ss);
    sheet.appendRow([
      formattedDate,
      name,
      contact,
      appealType,
      message,
      region || "—",
      university || "—",
      faculty || "—",
      course || "—",
    ]);

    // 2. Faqat murojatadmin@gmail.com pochtasiga darhol chiroyli xat yuborish
    const subject = "Yangi murojaat [" + appealType + "] — " + name;

    const plainLines = [
      "Adminga yangi murojaat qabul qilindi:",
      "",
      "Sana: " + formattedDate,
      "Murojaat turi: " + appealType,
      "Ism: " + name,
      "Telefon/Telegram: " + contact,
    ];
    if (region) plainLines.push("Viloyat: " + region);
    if (university) plainLines.push("Universitet: " + university);
    if (faculty) plainLines.push("Fakultet: " + faculty);
    if (course) plainLines.push("Kurs: " + course);
    plainLines.push(
      "",
      "Xabar matni:",
      message,
      "",
      "Ma’lumot Google Sheets jadvalidagi «" + SHEET_NAME + "» varag‘iga avtomatik yozildi.",
    );

    const emailRows = [
      buildEmailRow("Murojaat turi", appealType),
      buildEmailRow("Ism", name),
      buildEmailRow("Telefon / Telegram", contact),
    ];
    if (region) emailRows.push(buildEmailRow("Viloyat", region));
    if (university) emailRows.push(buildEmailRow("Universitet", university));
    if (faculty) emailRows.push(buildEmailRow("Fakultet", faculty));
    if (course) emailRows.push(buildEmailRow("Kurs", course));
    emailRows.push(buildEmailRow("Yuborilgan vaqt", formattedDate));

    const htmlBody = [
      '<div style="font-family: Arial, Helvetica, sans-serif; max-width: 620px; margin: 0 auto; color: #0F172A; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden;">',
      '  <div style="background: #1E3A8A; color: #FFFFFF; padding: 20px 24px;">',
      '    <h2 style="margin: 0; font-size: 18px;">Adminga murojaat: ' + escapeHtml(appealType) + "</h2>",
      '    <p style="margin: 6px 0 0; font-size: 13px; opacity: 0.85;">EduUni platformasi · ' + escapeHtml(formattedDate) + "</p>",
      "  </div>",
      '  <div style="padding: 24px; background: #FFFFFF;">',
      '    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">',
      emailRows.join(""),
      "    </table>",
      '    <div style="margin-top: 20px; padding: 16px; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 10px;">',
      '      <p style="margin: 0 0 8px; font-size: 12px; font-weight: 700; color: #475569; text-transform: uppercase;">Xabar matni</p>',
      '      <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #0F172A; white-space: pre-wrap;">' + escapeHtml(message) + "</p>",
      "    </div>",
      '    <p style="margin: 18px 0 0; font-size: 12px; color: #475569;">',
      "      Ushbu murojaat Google Sheets ichidagi <strong>" + escapeHtml(SHEET_NAME) + "</strong> varag‘iga avtomatik saqlandi.",
      "    </p>",
      "  </div>",
      "</div>",
    ].join("");

    MailApp.sendEmail({
      to: RECIPIENT_EMAIL,
      subject: subject,
      body: plainLines.join("\n"),
      htmlBody: htmlBody,
    });

    return createJsonResponse({
      ok: true,
      sheet: SHEET_NAME,
      message: "Murojaatingiz muvaffaqiyatli yuborildi!",
    });
  } catch (err) {
    return createJsonResponse({
      ok: false,
      message: "Server xatosi: " + (err && err.message ? err.message : String(err)),
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (_) {
      // ignore
    }
  }
}

function getOrCreateMurojaatSheet(ss) {
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet
      .getRange(1, 1, 1, HEADERS.length)
      .setFontWeight("bold")
      .setBackground("#1E3A8A")
      .setFontColor("#FFFFFF")
      .setHorizontalAlignment("center");
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(5, 360);
  }
  return sheet;
}

function parseRequestData(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (_) {
      // fallback to e.parameter
    }
  }
  return (e && e.parameter) || {};
}

function cleanText(value) {
  if (value === null || value === undefined) return "";
  return String(value).trim();
}

function escapeHtml(text) {
  return cleanText(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailRow(label, value) {
  return (
    "<tr>" +
    '<td style="padding: 10px 12px; border-bottom: 1px solid #E2E8F0; color: #475569; width: 36%; font-weight: 600;">' +
    escapeHtml(label) +
    "</td>" +
    '<td style="padding: 10px 12px; border-bottom: 1px solid #E2E8F0; color: #0F172A; font-weight: 700;">' +
    escapeHtml(value) +
    "</td>" +
    "</tr>"
  );
}

function createJsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
