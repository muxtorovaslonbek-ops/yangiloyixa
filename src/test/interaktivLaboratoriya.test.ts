import { describe, expect, it } from "vitest";
import { BIOINFORMATIKA_LAB_TOPICS } from "@/data/bioinformatikaLabTopics";
import {
  BIOINFORMATIKA_LAB_SIMULATIONS,
  getDefaultParamsForLab,
  RESOLVED_BIOINFORMATIKA_LAB_SIMULATIONS,
} from "@/data/bioinformatikaLabSimulations";

describe("Interaktiv Laboratoriya — 10 ta Bioinformatika 3D Simulyatori (10 bosqichli)", () => {
  it("barcha 10 ta Bioinformatika laboratoriyasi bilan 1-ga-1 bog‘langan va har birida PDF mavjud", () => {
    expect(BIOINFORMATIKA_LAB_SIMULATIONS).toHaveLength(10);
    expect(RESOLVED_BIOINFORMATIKA_LAB_SIMULATIONS).toHaveLength(10);
    expect(BIOINFORMATIKA_LAB_TOPICS).toHaveLength(10);

    const uniqueScenes = new Set(BIOINFORMATIKA_LAB_SIMULATIONS.map((s) => s.sceneType));
    expect(uniqueScenes.size).toBe(10);

    RESOLVED_BIOINFORMATIKA_LAB_SIMULATIONS.forEach(({ topic, config }, index) => {
      expect(config.order).toBe(index + 1);
      expect(config.labId).toBe(topic.id);
      expect(topic.pdfUrl).toBeTruthy();
      expect(topic.pdfUrl?.endsWith(".pdf")).toBe(true);
    });
  });

  it("har bir laboratoriyada 10 ta chuqur reaksiya bosqichi (jami 100 ta), mexanizm, formula, 3D ko‘rsatma va legenda mavjud", () => {
    let totalSteps = 0;
    for (const config of BIOINFORMATIKA_LAB_SIMULATIONS) {
      expect(config.steps).toHaveLength(10);
      totalSteps += config.steps.length;
      expect(config.steps[0].visualStage).toBeCloseTo(0.1, 2);
      expect(config.steps[9].visualStage).toBe(1);
      expect(config.legend).toHaveLength(4);
      expect(config.conclusion.length).toBeGreaterThan(20);
      expect(config.modes.length).toBeGreaterThanOrEqual(3);
      expect(config.modes.some((m) => m.id === config.defaultMode)).toBe(true);
      expect(config.params).toHaveLength(3);

      for (const p of config.params) {
        expect(p.defaultValue).toBeGreaterThanOrEqual(p.min);
        expect(p.defaultValue).toBeLessThanOrEqual(p.max);
      }

      const defaults = getDefaultParamsForLab(config);
      for (let i = 0; i < config.steps.length; i++) {
        const step = config.steps[i];
        expect(step.index).toBe(i + 1);
        expect(step.mechanism.length).toBeGreaterThan(20);
        expect(step.formulaOrRule.length).toBeGreaterThan(5);
        expect(step.visualCue.length).toBeGreaterThan(15);
        expect(step.resultMessage.length).toBeGreaterThan(10);

        const metrics = config.computeMetrics(step.visualStage, defaults, config.defaultMode);
        expect(metrics).toHaveLength(4);
        for (const m of metrics) {
          expect(m.label.length).toBeGreaterThan(0);
          expect(m.value.length).toBeGreaterThan(0);
        }
      }
    }
    expect(totalSteps).toBe(100);
  });

  it("8-laboratoriyada yuqori harorat (>75°C) issiqlik denaturatsiyasini keltirib chiqaradi", () => {
    const lab8 = BIOINFORMATIKA_LAB_SIMULATIONS.find((l) => l.labId === "bioinf-lab-8");
    expect(lab8).toBeDefined();
    const defaults = getDefaultParamsForLab(lab8!);

    const normalMetrics = lab8!.computeMetrics(1, { ...defaults, temperature: 37 }, "alphafold");
    const hotMetrics = lab8!.computeMetrics(1, { ...defaults, temperature: 88 }, "alphafold");

    expect(Number(normalMetrics[0].value)).toBeGreaterThan(Number(hotMetrics[0].value));
    expect(hotMetrics[3].status).toBe("warning");
  });

  it("10-laboratoriyada (AutoDock) optimal doking ΔG ni pasaytiradi va RMSD < 2.0 Å ga tushiradi", () => {
    const lab10 = BIOINFORMATIKA_LAB_SIMULATIONS.find((l) => l.labId === "bioinf-lab-10");
    expect(lab10).toBeDefined();
    const defaults = getDefaultParamsForLab(lab10!);

    const docked = lab10!.computeMetrics(1, { ...defaults, ligandAngle: 0 }, "redocking");
    const rotated = lab10!.computeMetrics(1, { ...defaults, ligandAngle: 85 }, "redocking");

    expect(Number(docked[0].value)).toBeLessThan(-8.0);
    expect(Number(docked[2].value)).toBeLessThan(2.0);
    expect(Number(docked[0].value)).toBeLessThan(Number(rotated[0].value));
  });

  it("ovozli tushuntirish matni to‘liq sof o‘zbekcha shakllanadi va barcha 100 ta statik MP3 fayl mavjud", async () => {
    const fs = await import("node:fs");
    const path = await import("node:path");
    const { buildLabStepNarrationScript, getStaticStepAudioPath, normalizeUzbekBioTextForSpeech } =
      await import("@/lib/labNarration");

    const lab2 = BIOINFORMATIKA_LAB_SIMULATIONS.find((l) => l.labId === "bioinf-lab-2");
    expect(lab2).toBeDefined();
    const script = buildLabStepNarrationScript(lab2!.steps[1]);
    expect(script).toContain("Ikkinchi bosqich:");
    expect(script).toContain("Ko‘rsatma:");
    expect(script).toContain("dast va seg");

    const normalized = normalizeUzbekBioTextForSpeech(
      "O'zbekcha 5′→3′ DNK, mRNK, Query, Subject, Two-Hit Seed, FASTA, k-mer, Fe²⁺, O₂, ΔG (5.4 Å), Ångstremda",
    );
    expect(normalized).toContain("O‘zbekcha");
    expect(normalized).toContain("besh shtrixdan uch shtrixga");
    expect(normalized).toContain("di en ey");
    expect(normalized).toContain("em ar en ey");
    expect(normalized).toContain("so‘rov");
    expect(normalized).toContain("baza");
    expect(normalized).toContain("ikki moslikli aniq urug‘");
    expect(normalized).not.toMatch(/\b(Query|Subject|Two-Hit|Seed|DNK|mRNK)\b/);
    expect(normalized).toContain("fasta");
    expect(normalized).toContain("key mer");
    expect(normalized).toContain("temir ikki plyus");
    expect(normalized).toContain("5.4 angstrem");
    expect(normalized).toContain("angstremda");

    // Verify all 100 pre-recorded static Uzbek MP3 files exist (zero runtime API key usage)
    let audioCount = 0;
    for (const lab of BIOINFORMATIKA_LAB_SIMULATIONS) {
      for (const step of lab.steps) {
        const publicRel = getStaticStepAudioPath(lab.labId, step.id);
        expect(publicRel).toBe(`/audio/lab-steps/${lab.labId}/${step.id}.mp3`);
        const fullPath = path.join(process.cwd(), "public", publicRel.replace(/^\//, ""));
        expect(fs.existsSync(fullPath)).toBe(true);
        const stat = fs.statSync(fullPath);
        expect(stat.size).toBeGreaterThan(3000);
        audioCount++;
      }
    }
    expect(audioCount).toBe(100);
  });
});
