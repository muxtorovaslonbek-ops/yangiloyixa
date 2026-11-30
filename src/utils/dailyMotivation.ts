export const DAILY_MOTIVATION_QUOTES: readonly string[] = [
  "To‘xtama! Chunki buyuk natijalar hech qachon taslim bo‘lmagan insonlarga nasib etadi.",
  "Orzu qilma, harakat qil! Orzular faqat qat’iyat va mehnat bilan haqiqatga aylanadi.",
  "Bugungi mashaqqat — ertangi g‘alabangning narxi.",
  "Hech kim ishonmasa ham, o‘zingga ishon. Eng buyuk g‘alabalar avval insonning o‘ziga bo‘lgan ishonchidan boshlanadi.",
  "Sekin yurishing mumkin, ammo ortga qaytma!",
  "Bahona izlagan imkoniyatni yo‘qotadi, harakat qilgan esa imkoniyat yaratadi.",
  "Maqsading katta bo‘lsa, sabring ham, harakating ham undan katta bo‘lsin!",
  "Muvaffaqiyat tasodif emas — u har kuni takrorlangan intizomning natijasidir.",
  "Yiqilish mag‘lubiyat emas, qayta turmaslik mag‘lubiyatdir.",
  "Bir kun kelib natijalaring sen haqingda gapiradi. Ungacha jim tur va tinimsiz mehnat qil!",
] as const;

const MS_PER_DAY = 86_400_000;

/**
 * Returns the 0-based index (0..9) for the given local calendar date.
 * Advances sequentially by 1 each calendar day and cycles through all 10 quotes every 10 days.
 */
export function getDailyMotivationIndex(date: Date = new Date()): number {
  const localDayNumber = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / MS_PER_DAY,
  );
  const count = DAILY_MOTIVATION_QUOTES.length;
  return ((localDayNumber % count) + count) % count;
}

export function getDailyMotivationQuote(date: Date = new Date()): {
  index: number;
  number: number;
  total: number;
  text: string;
} {
  const index = getDailyMotivationIndex(date);
  return {
    index,
    number: index + 1,
    total: DAILY_MOTIVATION_QUOTES.length,
    text: DAILY_MOTIVATION_QUOTES[index] ?? DAILY_MOTIVATION_QUOTES[0] ?? "",
  };
}
