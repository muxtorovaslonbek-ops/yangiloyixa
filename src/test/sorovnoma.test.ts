import { afterEach, describe, expect, it, vi } from "vitest";
import {
  COURSE_OPTIONS,
  UZBEKISTAN_REGIONS,
  submitSorovnoma,
  validateSorovnomaForm,
  type SorovnomaFormData,
} from "@/utils/sorovnomaService";

import {
  APPEAL_TYPES,
  submitAdminMurojaat,
  validateAdminMurojaatForm,
  type AdminMurojaatFormData,
} from "@/utils/adminMurojaatService";

const VALID_DATA: SorovnomaFormData = {
  fullName: "Karimov Sardor Alisherovich",
  region: "Navoiy viloyati",
  university: "Navoiy davlat universiteti",
  faculty: "Tabiiy fanlar va tibbiyot",
  direction: "Biologiya",
  course: "3-kurs",
};

const VALID_APPEAL: AdminMurojaatFormData = {
  fullName: "Karimov Sardor Alisherovich",
  contact: "+998 90 123 45 67",
  region: "Navoiy viloyati",
  university: "Navoiy davlat universiteti",
  faculty: "Tabiiy fanlar va tibbiyot",
  course: "3-kurs",
  appealType: "Taklif",
  message: "Bioinformatika bo‘limiga qo‘shimcha testlar qo‘shilsa yaxshi bo‘lar edi.",
};

describe("sorovnomaService", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("includes all 12 regions, Karakalpakstan, and Tashkent city (14 total)", () => {
    expect(UZBEKISTAN_REGIONS).toHaveLength(14);
    expect(UZBEKISTAN_REGIONS).toContain("Qoraqalpog‘iston Respublikasi");
    expect(UZBEKISTAN_REGIONS).toContain("Toshkent shahri");
    expect(UZBEKISTAN_REGIONS).toContain("Navoiy viloyati");
    expect(COURSE_OPTIONS).toEqual(["1-kurs", "2-kurs", "3-kurs", "4-kurs"]);
  });

  it("validates required fields and accepts valid student submissions", () => {
    expect(validateSorovnomaForm(VALID_DATA)).toEqual({});

    const errors = validateSorovnomaForm({
      fullName: " ",
      region: "Noma'lum hudud",
      university: "",
      faculty: "F",
      direction: "",
      course: "5-kurs",
    });

    expect(errors.fullName).toBeDefined();
    expect(errors.region).toBeDefined();
    expect(errors.university).toBeDefined();
    expect(errors.faculty).toBeDefined();
    expect(errors.direction).toBeDefined();
    expect(errors.course).toBeDefined();
  });

  it("sends a no-cors text/plain POST request to Google Apps Script and handles opaque responses", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue({ type: "opaque", ok: false, status: 0 } as unknown as Response);

    const result = await submitSorovnoma(
      VALID_DATA,
      '"https://script.google.com/macros/s/TEST_DEPLOY_ID/exec"',
    );

    expect(result.ok).toBe(true);
    expect(result.sheet).toBe("Navoiy viloyati");
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://script.google.com/macros/s/TEST_DEPLOY_ID/exec");
    expect(init?.method).toBe("POST");
    expect(init?.mode).toBe("no-cors");
    expect(init?.credentials).toBe("omit");
    expect(init?.headers).toEqual({ "Content-Type": "text/plain;charset=utf-8" });
    expect(JSON.parse(String(init?.body))).toMatchObject({
      fullName: VALID_DATA.fullName,
      region: VALID_DATA.region,
      university: VALID_DATA.university,
      faculty: VALID_DATA.faculty,
      direction: VALID_DATA.direction,
      course: VALID_DATA.course,
    });
  });

  it("rejects Google Sheets URL or /dev URL with a clear message", async () => {
    const devResult = await submitSorovnoma(
      VALID_DATA,
      "https://script.google.com/macros/s/TEST_DEPLOY_ID/dev",
    );
    expect(devResult.ok).toBe(false);
    expect(devResult.message).toContain("/exec");

    const sheetResult = await submitSorovnoma(
      VALID_DATA,
      "https://docs.google.com/spreadsheets/d/12345/edit",
    );
    expect(sheetResult.ok).toBe(false);
    expect(sheetResult.message).toContain("/exec");
  });

  it("returns clear error when script URL is missing", async () => {
    const result = await submitSorovnoma(VALID_DATA, "");
    expect(result.ok).toBe(false);
    expect(result.message).toContain("VITE_SOROVNOMA_SCRIPT_URL");
  });
});

describe("adminMurojaatService", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("exposes Savol, Taklif, and Muammo appeal types and validates form fields", () => {
    expect(APPEAL_TYPES).toEqual(["Savol", "Taklif", "Muammo"]);
    expect(validateAdminMurojaatForm(VALID_APPEAL)).toEqual({});

    const errors = validateAdminMurojaatForm({
      fullName: "",
      contact: "12",
      region: "",
      university: "",
      faculty: "",
      course: "",
      appealType: "Boshqa",
      message: "qisq",
    });

    expect(errors.fullName).toBeDefined();
    expect(errors.contact).toBeDefined();
    expect(errors.region).toBeDefined();
    expect(errors.university).toBeDefined();
    expect(errors.faculty).toBeDefined();
    expect(errors.course).toBeDefined();
    expect(errors.appealType).toBeDefined();
    expect(errors.message).toBeDefined();
  });

  it("sends a no-cors text/plain POST request for Admin ga murojaat and handles opaque responses", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue({ type: "opaque", ok: false, status: 0 } as unknown as Response);

    const result = await submitAdminMurojaat(
      VALID_APPEAL,
      "https://script.google.com/macros/s/TEST_MUROJAAT_DEPLOY_ID/exec",
    );

    expect(result.ok).toBe(true);
    expect(result.sheet).toBe("Murojaatlar");
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://script.google.com/macros/s/TEST_MUROJAAT_DEPLOY_ID/exec");
    expect(init?.method).toBe("POST");
    expect(init?.mode).toBe("no-cors");
    expect(init?.credentials).toBe("omit");
    expect(init?.headers).toEqual({ "Content-Type": "text/plain;charset=utf-8" });
    expect(JSON.parse(String(init?.body))).toMatchObject({
      name: VALID_APPEAL.fullName,
      fullName: VALID_APPEAL.fullName,
      contact: VALID_APPEAL.contact,
      region: VALID_APPEAL.region,
      university: VALID_APPEAL.university,
      faculty: VALID_APPEAL.faculty,
      course: VALID_APPEAL.course,
      appealType: VALID_APPEAL.appealType,
      message: VALID_APPEAL.message,
    });
  });

  it("returns clear error when murojaat script URL is missing", async () => {
    const result = await submitAdminMurojaat(VALID_APPEAL, "");
    expect(result.ok).toBe(false);
    expect(result.message).toContain("VITE_MUROJAAT_SCRIPT_URL");
  });
});
