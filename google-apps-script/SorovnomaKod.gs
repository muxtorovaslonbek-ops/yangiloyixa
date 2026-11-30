/**
 * EduUni — 1-jadval: Talabalar so‘rovnomasi uchun Google Apps Script (SorovnomaKod.gs)
 *
 * O‘rnatish tartibi (MUHIM — har bir qadamni bajaring):
 * 1. Google Sheets'da "Talabalar so‘rovnomasi" nomli 1-alohida jadval oching.
 * 2. Menyudan: Extensions (Расширения) -> Apps Script bo‘limini oching.
 * 3. Ushbu kodni to‘liq joylashtiring va saqlang (Ctrl+S).
 * 4. Yuqoridagi funksiyalar ro‘yxatidan `ruxsatBerishVaSinash` ni tanlab Run (Выполнить) bosing
 *    va Google Sheets + Gmail ruxsatlarini tasdiqlang (Advanced -> Go to project -> Allow).
 * 5. Deploy (Начать развертывание) -> New deployment (Новое развертывание) -> Web app:
 *    - Execute as: Me (Я)
 *    - Who has access: Anyone (Все)
 * 6. Olingan /exec bilan tugaydigan Web App URL ni Vercel muhit o‘zgaruvchilariga
 *    VITE_SOROVNOMA_SCRIPT_URL nomi bilan qo‘shing va Vercel'da Redeploy qiling.
 */

const RECIPIENT_EMAIL = "murojatadmin@gmail.com";
// Agar Apps Script'ni Google Sheets ichidan (Extensions -> Apps Script) ochgan bo‘lsangiz, bo‘sh qoldiring.
// Agar alohida script.google.com dan ochgan bo‘lsangiz, jadval URL'idagi ID ni shu yerga qo‘ying:
const SPREADSHEET_ID = "";
const HEADERS = ["Sana", "Ism-familiya", "Universitet", "Fakultet", "Yo‘nalish", "Kurs"];
const TIMEZONE = "Asia/Tashkent";

/**
 * 1-marta ishga tushirish uchun test va ruxsat berish funksiyasi.
 * Apps Script muharririda shu funksiyani tanlab Run (Выполнить) bosing!
 */
function ruxsatBerishVaSinash() {
  const ss = getTargetSpreadsheet();
  if (!ss) {
    throw new Error(
      "Google Sheets jadvali topilmadi! Apps Script'ni jadval ichidan (Extensions -> Apps Script) oching yoki SPREADSHEET_ID ni kiriting.",
    );
  }

  const testResult = processSorovnoma({
    fullName: "Test Talaba",
    region: "Toshkent shahri",
    university: "Test Universiteti",
    faculty: "Biologiya fakulteti",
    direction: "Biologiya",
    course: "1-kurs",
  });

  Logger.log(JSON.stringify(testResult));
  return testResult;
}

/**
 * Web App havolasini brauzerda ochib tekshirish uchun.
 */
function doGet() {
  const ss = getTargetSpreadsheet();
  return createJsonResponse({
    ok: Boolean(ss),
    service: "sorovnoma",
    recipientEmail: RECIPIENT_EMAIL,
    hasSpreadsheet: Boolean(ss),
    spreadsheetName: ss ? ss.getName() : null,
    message: ss
      ? "EduUni Talabalar so‘rovnomasi API faol holatda."
      : "Google Sheets jadvali topilmadi. SPREADSHEET_ID ni kiriting yoki jadval ichidan Apps Script oching.",
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(15000);
    const data = parseRequestData(e);
    const result = processSorovnoma(data);
    return createJsonResponse(result);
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

function processSorovnoma(data) {
  const fullName = cleanText(data.fullName);
  const region = cleanText(data.region);
  const university = cleanText(data.university);
  const faculty = cleanText(data.faculty);
  const direction = cleanText(data.direction);
  const course = cleanText(data.course);

  if (!fullName || !region || !university || !faculty || !direction || !course) {
    return {
      ok: false,
      message: "Barcha maydonlar to‘ldirilishi shart.",
    };
  }

  const formattedDate = Utilities.formatDate(new Date(), TIMEZONE, "dd.MM.yyyy HH:mm:ss");
  const sheetName = sanitizeSheetName(region);

  let sheetSaved = false;
  let sheetError = "";
  let emailSent = false;
  let emailError = "";

  // 1. 1-jadval ichida tanlangan viloyat nomi bilan alohida varaqqa yozish
  try {
    const ss = getTargetSpreadsheet();
    if (!ss) {
      throw new Error(
        "Google Sheets jadvali topilmadi (Apps Script jadvalga bog‘lanmagan). Jadval ichidan Extensions -> Apps Script orqali oching yoki SPREADSHEET_ID kiriting.",
      );
    }

    let sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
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
    }

    sheet.appendRow([formattedDate, fullName, university, faculty, direction, course]);
    SpreadsheetApp.flush();
    sheetSaved = true;
  } catch (err) {
    sheetError = err && err.message ? err.message : String(err);
  }

  // 2. Faqat murojatadmin@gmail.com pochtasiga xat yuborish
  try {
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
    emailSent = true;
  } catch (err) {
    emailError = err && err.message ? err.message : String(err);
  }

  if (!sheetSaved || !emailSent) {
    const errors = [];
    if (!sheetSaved) errors.push("Jadval xatosi: " + sheetError);
    if (!emailSent) errors.push("Gmail xatosi: " + emailError);
    return {
      ok: false,
      sheet: sheetName,
      sheetSaved: sheetSaved,
      emailSent: emailSent,
      message: errors.join(" | "),
    };
  }

  return {
    ok: true,
    sheet: sheetName,
    sheetSaved: true,
    emailSent: true,
    message: "Ma’lumotlaringiz muvaffaqiyatli saqlandi!",
  };
}

function getTargetSpreadsheet() {
  try {
    if (SPREADSHEET_ID) {
      return SpreadsheetApp.openById(SPREADSHEET_ID);
    }
    return SpreadsheetApp.getActiveSpreadsheet();
  } catch (_) {
    return null;
  }
}

function parseRequestData(e) {
  if (e && e.parameter && Object.keys(e.parameter).length > 0) {
    return e.parameter;
  }
  if (e && e.postData && e.postData.contents) {
    const raw = String(e.postData.contents).trim();
    if (raw.charAt(0) === "{") {
      try {
        return JSON.parse(raw);
      } catch (_) {
        // ignore JSON parse error
      }
    }
  }
  return {};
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
    "<tr>" +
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
