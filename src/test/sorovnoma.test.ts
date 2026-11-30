import { afterEach, describe, expect, it, vi } from "vitest";
import {
  COURSE_OPTIONS,
  UZBEKISTAN_REGIONS,
  submitSorovnoma,
  validateSorovnomaForm,
  type SorovnomaFormData,
} from "@/utils/sorovnomaService";

const VALID_DATA: SorovnomaFormData = {
  fullName: "Karimov Sardor Alisherovich",
  region: "Navoiy viloyati",
  university: "Navoiy davlat universiteti",
  faculty: "Tabiiy fanlar va tibbiyot",
  direction: "Biologiya",
  course: "3-kurs",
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

  it("sends a CORS-simple text/plain POST request to Google Apps Script", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ ok: true, sheet: "Navoiy viloyati" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    const result = await submitSorovnoma(
      VALID_DATA,
      "https://script.google.com/macros/s/TEST_DEPLOY_ID/exec",
    );

    expect(result.ok).toBe(true);
    expect(result.sheet).toBe("Navoiy viloyati");
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://script.google.com/macros/s/TEST_DEPLOY_ID/exec");
    expect(init?.method).toBe("POST");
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

  it("returns clear error when script URL is missing", async () => {
    const result = await submitSorovnoma(VALID_DATA, "");
    expect(result.ok).toBe(false);
    expect(result.message).toContain("VITE_SOROVNOMA_SCRIPT_URL");
  });
});
