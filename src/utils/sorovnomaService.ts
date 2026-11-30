export const UZBEKISTAN_REGIONS = [
  "Andijon viloyati",
  "Buxoro viloyati",
  "Farg‘ona viloyati",
  "Jizzax viloyati",
  "Namangan viloyati",
  "Navoiy viloyati",
  "Qashqadaryo viloyati",
  "Qoraqalpog‘iston Respublikasi",
  "Samarqand viloyati",
  "Sirdaryo viloyati",
  "Surxondaryo viloyati",
  "Toshkent viloyati",
  "Toshkent shahri",
  "Xorazm viloyati",
] as const;

export type UzbekistanRegion = (typeof UZBEKISTAN_REGIONS)[number];

export const COURSE_OPTIONS = ["1-kurs", "2-kurs", "3-kurs", "4-kurs"] as const;

export type CourseOption = (typeof COURSE_OPTIONS)[number];

export interface SorovnomaFormData {
  fullName: string;
  region: string;
  university: string;
  faculty: string;
  direction: string;
  course: string;
}

export type SorovnomaFieldErrors = Partial<Record<keyof SorovnomaFormData, string>>;

export interface SorovnomaSubmitResult {
  ok: boolean;
  message: string;
  sheet?: string;
}

export function getSorovnomaScriptUrl(): string {
  const url = import.meta.env.VITE_SOROVNOMA_SCRIPT_URL;
  return typeof url === "string" ? url.trim().replace(/^["']+|["']+$/g, "") : "";
}

export function validateSorovnomaForm(data: SorovnomaFormData): SorovnomaFieldErrors {
  const errors: SorovnomaFieldErrors = {};

  const fullName = data.fullName.trim();
  if (!fullName) {
    errors.fullName = "Ism-familiyangizni kiriting.";
  } else if (fullName.length < 3) {
    errors.fullName = "Ism-familiya kamida 3 ta belgidan iborat bo‘lishi kerak.";
  }

  if (!UZBEKISTAN_REGIONS.includes(data.region as UzbekistanRegion)) {
    errors.region = "Ro‘yxatdan hududingizni tanlang.";
  }

  const university = data.university.trim();
  if (!university) {
    errors.university = "Universitet nomini kiriting.";
  } else if (university.length < 2) {
    errors.university = "Universitet nomi kamida 2 ta belgidan iborat bo‘lishi kerak.";
  }

  const faculty = data.faculty.trim();
  if (!faculty) {
    errors.faculty = "Fakultet nomini kiriting.";
  } else if (faculty.length < 2) {
    errors.faculty = "Fakultet nomi kamida 2 ta belgidan iborat bo‘lishi kerak.";
  }

  const direction = data.direction.trim();
  if (!direction) {
    errors.direction = "O‘quv yo‘nalishingizni kiriting.";
  } else if (direction.length < 2) {
    errors.direction = "O‘quv yo‘nalishi kamida 2 ta belgidan iborat bo‘lishi kerak.";
  }

  if (!COURSE_OPTIONS.includes(data.course as CourseOption)) {
    errors.course = "Kursingizni (1–4) tanlang.";
  }

  return errors;
}

export async function submitSorovnoma(
  data: SorovnomaFormData,
  scriptUrlOverride?: string,
): Promise<SorovnomaSubmitResult> {
  const rawUrl = scriptUrlOverride ?? getSorovnomaScriptUrl();
  const scriptUrl = rawUrl.trim().replace(/^["']+|["']+$/g, "");

  if (!scriptUrl) {
    return {
      ok: false,
      message:
        "Google Apps Script havolasi sozlanmagan. Vercel yoki .env faylida VITE_SOROVNOMA_SCRIPT_URL o‘zgaruvchisini kiriting.",
    };
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(scriptUrl);
  } catch {
    return {
      ok: false,
      message: "Google Apps Script havolasi noto‘g‘ri formatda kiritilgan.",
    };
  }

  if (parsedUrl.protocol !== "https:") {
    return {
      ok: false,
      message: "Google Apps Script havolasi HTTPS protokoli bilan boshlanishi shart.",
    };
  }

  if (parsedUrl.hostname === "docs.google.com") {
    return {
      ok: false,
      message:
        "Google Sheets jadval havolasi emas, Apps Script'dan Deploy -> Web app orqali olingan /exec havolasini kiriting.",
    };
  }

  if (parsedUrl.hostname === "script.google.com" && parsedUrl.pathname.endsWith("/dev")) {
    return {
      ok: false,
      message:
        "Sinov (/dev) havolasi emas, Deploy -> New deployment orqali olingan /exec bilan tugaydigan Web App havolasini kiriting.",
    };
  }

  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    return {
      ok: false,
      message: "Internet aloqasi uzilgan. Internetga ulanib qayta urinib ko‘ring.",
    };
  }

  const formBody = new URLSearchParams({
    fullName: data.fullName.trim(),
    region: data.region.trim(),
    university: data.university.trim(),
    faculty: data.faculty.trim(),
    direction: data.direction.trim(),
    course: data.course.trim(),
    submittedAt: new Date().toISOString(),
  });

  try {
    // URLSearchParams sends application/x-www-form-urlencoded (a CORS simple request with
    // zero preflight) and populates e.parameter directly in Google Apps Script doPost(e).
    // Using mode: "cors" verifies the real JSON { ok: true } confirmation so misconfigured
    // deployments or missing Sheet/Gmail permissions are surfaced instead of hidden.
    const response = await fetch(scriptUrl, {
      method: "POST",
      mode: "cors",
      credentials: "omit",
      redirect: "follow",
      body: formBody,
    });

    if (!response.ok) {
      return {
        ok: false,
        message: `Apps Script xatosi (HTTP ${response.status}). Deploy -> New deployment (Who has access: Anyone) holatini tekshiring.`,
      };
    }

    const rawText = await response.text();
    let json: { ok?: boolean; message?: string; sheet?: string };
    try {
      json = JSON.parse(rawText) as { ok?: boolean; message?: string; sheet?: string };
    } catch {
      return {
        ok: false,
        message:
          "Apps Script kutilgan JSON javobini qaytarmadi (Google login yoki xato sahifasi qaytdi). Apps Script'da 'ruxsatBerishVaSinash' ni ishga tushirib, Who has access: Anyone qilib yangi deploy oling.",
      };
    }

    if (json.ok !== true) {
      return {
        ok: false,
        message: json.message || "Ma’lumotni saqlashda Apps Script xatosi yuz berdi.",
      };
    }

    return {
      ok: true,
      message: json.message || "Ma’lumotlaringiz muvaffaqiyatli saqlandi!",
      sheet: json.sheet || data.region.trim(),
    };
  } catch {
    return {
      ok: false,
      message:
        "Apps Script so‘rovni qabul qilmadi. Tekshiring: 1) Apps Script'da 'ruxsatBerishVaSinash' ni Run qilib Sheet + Gmail ruxsatini bering; 2) Deploy -> New deployment -> Web app (Execute as: Me, Who has access: Anyone); 3) Yangi /exec havolasini Vercel'da VITE_SOROVNOMA_SCRIPT_URL ga qo‘yib Redeploy qiling.",
    };
  }
}
