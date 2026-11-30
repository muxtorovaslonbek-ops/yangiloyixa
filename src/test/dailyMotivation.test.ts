import { describe, expect, it } from "vitest";
import {
  DAILY_MOTIVATION_QUOTES,
  getDailyMotivationIndex,
  getDailyMotivationQuote,
} from "@/utils/dailyMotivation";

describe("dailyMotivation", () => {
  it("contains all 10 motivational quotes in exact order", () => {
    expect(DAILY_MOTIVATION_QUOTES).toHaveLength(10);
    expect(DAILY_MOTIVATION_QUOTES[0]).toContain("To‘xtama!");
    expect(DAILY_MOTIVATION_QUOTES[9]).toContain(
      "Bir kun kelib natijalaring sen haqingda gapiradi.",
    );
  });

  it("rotates sequentially one quote per day across 10 consecutive days and wraps on day 11", () => {
    const start = new Date(2026, 10, 29, 9, 0, 0);
    const seen = new Set<string>();
    const indices: number[] = [];

    for (let offset = 0; offset < 10; offset += 1) {
      const date = new Date(
        start.getFullYear(),
        start.getMonth(),
        start.getDate() + offset,
        12,
        0,
        0,
      );
      const quote = getDailyMotivationQuote(date);
      seen.add(quote.text);
      indices.push(quote.index);
    }

    expect(seen.size).toBe(10);

    for (let i = 1; i < indices.length; i += 1) {
      const prev = indices[i - 1] ?? 0;
      const curr = indices[i] ?? 0;
      expect(curr).toBe((prev + 1) % 10);
    }

    const day11 = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 10, 12, 0, 0);
    expect(getDailyMotivationIndex(day11)).toBe(indices[0]);
  });
});
