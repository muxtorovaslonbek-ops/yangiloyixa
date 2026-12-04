import { describe, expect, it } from "vitest";
import { LIBRARY_CATEGORIES, LIBRARY_ITEMS, LIBRARY_SUBJECT_GROUPS } from "@/data/libraryCatalog";
import { BOTANIKA_TOPICS } from "@/data/botanikaTopics";
import { GENETIKA_TOPICS } from "@/data/genetikaTopics";
import { MIKROBIOLOGIYA_TOPICS } from "@/data/mikrobiologiyaTopics";
import { BIOKIMYO_TOPICS } from "@/data/biokimyoTopics";
import { GIDROBIOLOGIYA_TOPICS } from "@/data/gidrobiologiyaTopics";
import { BIOTEXNOLOGIYA_TOPICS } from "@/data/biotexnologiyaTopics";
import { BIOINFORMATIKA_LECTURE_TOPICS } from "@/data/bioinformatikaTopics";

describe("libraryCatalog", () => {
  it("preserves the existing Biology National Certificate PDF unchanged", () => {
    const bioItem = LIBRARY_ITEMS.find((item) => item.id === "lib-bio-30-variant");
    expect(bioItem).toBeDefined();
    expect(bioItem?.title).toBe("Biologiya fanidan Milliy sertifikat — 30 ta rasmiy test varianti");
    expect(bioItem?.category).toBe("Biologiya");
    expect(bioItem?.pdfUrl).toBe("/assets/aistudio/30_Variant_sertifikat_042325ac.pdf");
  });

  it("includes every lecture PDF from all 7 textbooks grouped under its matching subject", () => {
    const expectedCounts: Record<string, number> = {
      Biologiya: 1,
      Botanika: BOTANIKA_TOPICS.length,
      Genetika: GENETIKA_TOPICS.length,
      Mikrobiologiya: MIKROBIOLOGIYA_TOPICS.length,
      Biokimyo: BIOKIMYO_TOPICS.length,
      Gidrobiologiya: GIDROBIOLOGIYA_TOPICS.length,
      Biotexnologiya: BIOTEXNOLOGIYA_TOPICS.length,
      Bioinformatika: BIOINFORMATIKA_LECTURE_TOPICS.length,
    };

    expect(LIBRARY_CATEGORIES).toEqual([
      "Barchasi",
      "Botanika",
      "Genetika",
      "Mikrobiologiya",
      "Biokimyo",
      "Gidrobiologiya",
      "Biotexnologiya",
      "Bioinformatika",
      "Biologiya",
    ]);
    expect(LIBRARY_SUBJECT_GROUPS.at(-1)?.category).toBe("Biologiya");

    for (const group of LIBRARY_SUBJECT_GROUPS) {
      expect(group.items).toHaveLength(expectedCounts[group.category]);
      for (const item of group.items) {
        expect(item.category).toBe(group.category);
        expect(item.subjectName).toBe(group.subjectTitle);
        expect(item.pdfUrl).toMatch(/^\/assets\/aistudio\/.*\.pdf$/);
        expect(item.title.length).toBeGreaterThan(5);
      }
    }
  });
});
