/**
 * EduUni — 2-jadval: Adminga murojaat va takliflar uchun Google Apps Script (MurojaatKod.gs)
 *
 * O‘rnatish tartibi (MUHIM — har bir qadamni bajaring):
 * 1. Google Sheets'da "Adminga murojaat va takliflar" nomli 2-alohida jadval oching.
 * 2. Menyudan: Extensions (Расширения) -> Apps Script bo‘limini oching.
 * 3. Ushbu kodni to‘liq joylashtiring va saqlang (Ctrl+S).
 * 4. Yuqoridagi funksiyalar ro‘yxatidan `ruxsatBerishVaSinash` ni tanlab Run (Выполнить) bosing
 *    va Google Sheets + Gmail ruxsatlarini tasdiqlang (Advanced -> Go to project -> Allow).
 * 5. Deploy (Начать развертывание) -> New deployment (Новое развертывание) -> Web app:
 *    - Execute as: Me (Я)
 *    - Who has access: Anyone (Все)
 * 6. Olingan /exec bilan tugaydigan Web App URL ni Vercel muhit o‘zgaruvchilariga
 *    VITE_MUROJAAT_SCRIPT_URL nomi bilan qo‘shing va Vercel'da Redeploy qiling.
 */

const RECIPIENT_EMAIL = "murojatadmin@gmail.com";
// Agar Apps Script'ni Google Sheets ichidan (Extensions -> Apps Script) ochgan bo‘lsangiz, bo‘sh qoldiring.
// Agar alohida script.google.com dan ochgan bo‘lsangiz, 2-jadval URL'idagi ID ni shu yerga qo‘ying:
const SPREADSHEET_ID = "";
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

/**
 * 1-marta ishga tushirish uchun test va ruxsat berish funksiyasi.
 * Apps Script muharririda shu funksiyani tanlab Run (Выполнить) bosing!
 */
function ruxsatBerishVaSinash() {
  const ss = getTargetSpreadsheet();
  if (!ss) {
    throw new Error(
      "Google Sheets jadvali topilmadi! Apps Script'ni 2-jadval ichidan (Extensions -> Apps Script) oching yoki SPREADSHEET_ID ni kiriting.",
    );
  }

  const testResult = processMurojaat({
    name: "Test Foydalanuvchi",
    contact: "+998 90 123 45 67",
    appealType: "Taklif",
    message: "Bu Apps Script va Gmail ulanishini tekshirish uchun sinov xabari.",
    region: "Toshkent shahri",
    university: "Test Universiteti",
    faculty: "Tabiiy fanlar",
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
    service: "murojaat",
    recipientEmail: RECIPIENT_EMAIL,
    hasSpreadsheet: Boolean(ss),
    spreadsheetName: ss ? ss.getName() : null,
    message: ss
      ? "EduUni Adminga murojaat API faol holatda."
      : "Google Sheets jadvali topilmadi. SPREADSHEET_ID ni kiriting yoki jadval ichidan Apps Script oching.",
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(15000);
    const data = parseRequestData(e);
    const result = processMurojaat(data);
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

function processMurojaat(data) {
  const name = cleanText(data.name || data.fullName);
  const contact = cleanText(data.contact || data.phone || data.telegram);
  const appealType = cleanText(data.appealType || data.type);
  const message = cleanText(data.message);
  const region = cleanText(data.region);
  const university = cleanText(data.university);
  const faculty = cleanText(data.faculty);
  const course = cleanText(data.course);

  if (!name || !contact || !appealType || !message) {
    return {
      ok: false,
      message: "Ism, Telefon/Telegram, Murojaat turi va Xabar matni to‘ldirilishi shart.",
    };
  }

  const formattedDate = Utilities.formatDate(new Date(), TIMEZONE, "dd.MM.yyyy HH:mm:ss");

  let sheetSaved = false;
  let sheetError = "";
  let emailSent = false;
  let emailError = "";

  // 1. 2-jadval ichidagi 'Murojaatlar' varag‘iga yozish
  try {
    const ss = getTargetSpreadsheet();
    if (!ss) {
      throw new Error(
        "Google Sheets jadvali topilmadi (Apps Script jadvalga bog‘lanmagan). 2-jadval ichidan Extensions -> Apps Script orqali oching yoki SPREADSHEET_ID kiriting.",
      );
    }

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
    SpreadsheetApp.flush();
    sheetSaved = true;
  } catch (err) {
    sheetError = err && err.message ? err.message : String(err);
  }

  // 2. Faqat murojatadmin@gmail.com pochtasiga xat yuborish
  try {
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
      sheet: SHEET_NAME,
      sheetSaved: sheetSaved,
      emailSent: emailSent,
      message: errors.join(" | "),
    };
  }

  return {
    ok: true,
    sheet: SHEET_NAME,
    sheetSaved: true,
    emailSent: true,
    message: "Murojaatingiz muvaffaqiyatli yuborildi!",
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
