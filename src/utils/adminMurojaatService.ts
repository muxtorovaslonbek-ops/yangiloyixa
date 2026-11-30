import {
  COURSE_OPTIONS,
  UZBEKISTAN_REGIONS,
  type CourseOption,
  type UzbekistanRegion,
} from "./sorovnomaService";

export const APPEAL_TYPES = ["Savol", "Taklif", "Muammo"] as const;

export type AppealType = (typeof APPEAL_TYPES)[number];

export interface AdminMurojaatFormData {
  fullName: string;
  contact: string;
  region: string;
  university: string;
  faculty: string;
  course: string;
  appealType: string;
  message: string;
}

export type AdminMurojaatFieldErrors = Partial<Record<keyof AdminMurojaatFormData, string>>;

export interface AdminMurojaatSubmitResult {
  ok: boolean;
  message: string;
  sheet?: string;
}

export function getAdminMurojaatScriptUrl(): string {
  const url = import.meta.env.VITE_MUROJAAT_SCRIPT_URL;
  return typeof url === "string" ? url.trim().replace(/^["']+|["']+$/g, "") : "";
}

export function validateAdminMurojaatForm(data: AdminMurojaatFormData): AdminMurojaatFieldErrors {
  const errors: AdminMurojaatFieldErrors = {};

  const fullName = data.fullName.trim();
  if (!fullName) {
    errors.fullName = "Ism-familiyangizni kiriting.";
  } else if (fullName.length < 3) {
    errors.fullName = "Ism-familiya kamida 3 ta belgidan iborat bo‘lishi kerak.";
  }

  const contact = data.contact.trim();
  if (!contact) {
    errors.contact = "Telefon raqamingiz yoki Telegram username kiriting.";
  } else if (contact.length < 4) {
    errors.contact = "Telefon yoki Telegram manzili kamida 4 ta belgidan iborat bo‘lishi kerak.";
  }

  if (!UZBEKISTAN_REGIONS.includes(data.region as UzbekistanRegion)) {
    errors.region = "Ro‘yxatdan viloyatingizni tanlang.";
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

  if (!COURSE_OPTIONS.includes(data.course as CourseOption)) {
    errors.course = "Kursingizni (1–4) tanlang.";
  }

  if (!APPEAL_TYPES.includes(data.appealType as AppealType)) {
    errors.appealType = "Murojaat turini (Savol, Taklif yoki Muammo) tanlang.";
  }

  const message = data.message.trim();
  if (!message) {
    errors.message = "Xabar matnini yozing.";
  } else if (message.length < 5) {
    errors.message = "Xabar matni kamida 5 ta belgidan iborat bo‘lishi kerak.";
  }

  return errors;
}

export async function submitAdminMurojaat(
  data: AdminMurojaatFormData,
  scriptUrlOverride?: string,
): Promise<AdminMurojaatSubmitResult> {
  const rawUrl = scriptUrlOverride ?? getAdminMurojaatScriptUrl();
  const scriptUrl = rawUrl.trim().replace(/^["']+|["']+$/g, "");

  if (!scriptUrl) {
    return {
      ok: false,
      message:
        "Adminga murojaat uchun Google Apps Script havolasi sozlanmagan. Vercel yoki .env faylida VITE_MUROJAAT_SCRIPT_URL o‘zgaruvchisini kiriting.",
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

  const cleanName = data.fullName.trim();
  const payload = {
    name: cleanName,
    fullName: cleanName,
    contact: data.contact.trim(),
    region: data.region.trim(),
    university: data.university.trim(),
    faculty: data.faculty.trim(),
    course: data.course.trim(),
    appealType: data.appealType.trim(),
    message: data.message.trim(),
    submittedAt: new Date().toISOString(),
  };

  try {
    // Google Apps Script Web Apps redirect POST responses via script.googleusercontent.com,
    // which causes browsers to throw a CORS TypeError under mode: "cors" even when doPost succeeds.
    // Sending a no-cors simple POST with text/plain delivers the JSON payload cleanly without CORS errors.
    const response = await fetch(scriptUrl, {
      method: "POST",
      mode: "no-cors",
      credentials: "omit",
      redirect: "follow",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    if (response.type === "opaque") {
      return {
        ok: true,
        message: "Murojaatingiz muvaffaqiyatli yuborildi!",
        sheet: "Murojaatlar",
      };
    }

    if (!response.ok) {
      return {
        ok: false,
        message: `Server bilan aloqa xatosi (HTTP ${response.status}). Qayta urinib ko‘ring.`,
      };
    }

    const rawText = await response.text();
    try {
      const json = JSON.parse(rawText) as { ok?: boolean; message?: string; sheet?: string };
      if (json.ok === false) {
        return {
          ok: false,
          message: json.message || "Murojaatni yuborishda xatolik yuz berdi.",
        };
      }
      return {
        ok: true,
        message: json.message || "Murojaatingiz muvaffaqiyatli yuborildi!",
        sheet: json.sheet || "Murojaatlar",
      };
    } catch {
      return {
        ok: true,
        message: "Murojaatingiz muvaffaqiyatli yuborildi!",
        sheet: "Murojaatlar",
      };
    }
  } catch {
    return {
      ok: false,
      message:
        "Tarmoq xatosi yuz berdi. Internet aloqasini va Vercel'dagi VITE_MUROJAAT_SCRIPT_URL havolasini tekshiring.",
    };
  }
}
