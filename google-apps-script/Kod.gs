/**
 * EduUni — Talabalar so‘rovnomasi uchun Google Apps Script (Код.gs)
 *
 * O‘rnatish tartibi:
 * 1. Google Sheets'da yangi jadval oching.
 * 2. Menyudan: Расширения (Extensions) -> Apps Script bo‘limini oching.
 * 3. Ushbu kodni Код.gs fayliga to‘liq joylashtiring va saqlang (Ctrl+S).
 * 4. Начать развертывание (Deploy) -> Новое развертывание (New deployment) -> Веб-приложение (Web app):
 *    - Запуск от имени (Execute as): Я (Me)
 *    - У кого есть доступ (Who has access): Все (Anyone)
 * 5. Ruxsat so‘raganda Google hisobingizdan tasdiqlang va olingan Web App URL ni
 *    Vercel loyihangizda VITE_SOROVNOMA_SCRIPT_URL muhit o‘zgaruvchisiga qo‘ying.
 */

const RECIPIENT_EMAIL = "nazokatxalimova238@gmail.com";
const HEADERS = ["Sana", "Ism-familiya", "Universitet", "Fakultet", "Yo‘nalish", "Kurs"];
const TIMEZONE = "Asia/Tashkent";

/**
 * Web App ishlayotganini brauzerda tekshirish uchun GET javobi.
 */
function doGet() {
  return createJsonResponse({
    ok: true,
    message: "EduUni So‘rovnoma API faol holatda.",
  });
}

/**
 * Saytdan yuborilgan so‘rovnoma ma’lumotlarini qabul qiladi,
 * viloyat nomi bo‘yicha alohida varaqqa yozadi va Gmail'ga xabar yuboradi.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(15000);

    const data = parseRequestData(e);

    const fullName = cleanText(data.fullName);
    const region = cleanText(data.region);
    const university = cleanText(data.university);
    const faculty = cleanText(data.faculty);
    const direction = cleanText(data.direction);
    const course = cleanText(data.course);

    if (!fullName || !region || !university || !faculty || !direction || !course) {
      return createJsonResponse({
        ok: false,
        message: "Barcha maydonlar to‘ldirilishi shart.",
      });
    }

    const formattedDate = Utilities.formatDate(new Date(), TIMEZONE, "dd.MM.yyyy HH:mm:ss");

    // 1. Google Sheets'ga viloyat nomi bilan varaq ochish / topish va yozish
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheetName = sanitizeSheetName(region);
    let sheet = ss.getSheetByName(sheetName);

    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
    }

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
      headerRange
        .setFontWeight("bold")
        .setBackground("#1E3A8A")
        .setFontColor("#FFFFFF")
        .setHorizontalAlignment("center");
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([formattedDate, fullName, university, faculty, direction, course]);

    // 2. Gmail pochtasiga darhol chiroyli xat yuborish
    const subject = "Yangi so‘rovnoma — " + region + " (" + fullName + ")";

    const plainBody = [
      "Yangi talaba so‘rovnomasi qabul qilindi:",
      "",
      "Sana: " + formattedDate,
      "Viloyat: " + region,
      "Ism-familiya: " + fullName,
      "Universitet: " + university,
      "Fakultet: " + faculty,
      "O‘quv yo‘nalishi: " + direction,
      "Kurs: " + course,
      "",
      "Ma’lumot Google Sheets jadvalidagi «" + sheetName + "» varag‘iga avtomatik yozildi.",
    ].join("\n");

    const htmlBody = [
      '<div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; color: #0F172A; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden;">',
      '  <div style="background: #1E3A8A; color: #FFFFFF; padding: 20px 24px;">',
      '    <h2 style="margin: 0; font-size: 18px;">Yangi so‘rovnoma — ' + escapeHtml(region) + "</h2>",
      '    <p style="margin: 6px 0 0; font-size: 13px; opacity: 0.85;">EduUni talabalar platformasi · ' + escapeHtml(formattedDate) + "</p>",
      "  </div>",
      '  <div style="padding: 24px; background: #FFFFFF;">',
      '    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">',
      buildEmailRow("Ism-familiya", fullName),
      buildEmailRow("Viloyat", region),
      buildEmailRow("Universitet", university),
      buildEmailRow("Fakultet", faculty),
      buildEmailRow("O‘quv yo‘nalishi", direction),
      buildEmailRow("Kurs", course),
      buildEmailRow("Yuborilgan vaqt", formattedDate),
      "    </table>",
      '    <p style="margin: 20px 0 0; font-size: 12px; color: #475569;">',
      "      Ushbu ma’lumot Google Sheets ichidagi <strong>" + escapeHtml(sheetName) + "</strong> varag‘iga avtomatik saqlandi.",
      "    </p>",
      "  </div>",
      "</div>",
    ].join("");

    MailApp.sendEmail({
      to: RECIPIENT_EMAIL,
      subject: subject,
      body: plainBody,
      htmlBody: htmlBody,
    });

    return createJsonResponse({
      ok: true,
      sheet: sheetName,
      message: "Ma’lumotlaringiz muvaffaqiyatli saqlandi!",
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

/**
 * text/plain (JSON) yoki form-urlencoded so‘rovlarini xatosiz o‘qish.
 */
function parseRequestData(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (_) {
      // JSON bo‘lmasa parameterlarga tushadi
    }
  }
  return (e && e.parameter) || {};
}

function cleanText(value) {
  if (value === null || value === undefined) return "";
  return String(value).trim();
}

function sanitizeSheetName(name) {
  return cleanText(name).replace(/[:\\/?*[\]]/g, " ").slice(0, 100) || "Boshqa";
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
    '<tr>' +
    '<td style="padding: 10px 12px; border-bottom: 1px solid #E2E8F0; color: #475569; width: 38%; font-weight: 600;">' +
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
