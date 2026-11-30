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
  return typeof url === "string" ? url.trim() : "";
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
  const scriptUrl = (scriptUrlOverride ?? getSorovnomaScriptUrl()).trim();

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

  const payload = {
    fullName: data.fullName.trim(),
    region: data.region.trim(),
    university: data.university.trim(),
    faculty: data.faculty.trim(),
    direction: data.direction.trim(),
    course: data.course.trim(),
    submittedAt: new Date().toISOString(),
  };

  try {
    // Use text/plain;charset=utf-8 to send a CORS simple request (no OPTIONS preflight),
    // which is required for Google Apps Script Web Apps called from Vercel/static SPAs.
    const response = await fetch(scriptUrl, {
      method: "POST",
      mode: "cors",
      redirect: "follow",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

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
          message: json.message || "Ma’lumotni saqlashda xatolik yuz berdi.",
        };
      }
      return {
        ok: true,
        message: json.message || "Ma’lumotlaringiz muvaffaqiyatli yuborildi!",
        sheet: json.sheet || payload.region,
      };
    } catch {
      return {
        ok: true,
        message: "Ma’lumotlaringiz muvaffaqiyatli yuborildi!",
        sheet: payload.region,
      };
    }
  } catch {
    return {
      ok: false,
      message:
        "Tarmoq xatosi yuz berdi. Internet aloqasini va Apps Script ruxsatlarini (Anyone / Barcha uchun ochiq) tekshiring.",
    };
  }
}
