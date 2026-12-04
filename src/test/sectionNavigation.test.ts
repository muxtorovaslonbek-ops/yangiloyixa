import { describe, expect, it } from "vitest";
import {
  NAV_STORAGE_KEY,
  SECTION_SLUG_BY_TAB,
  buildUrlWithNavState,
  parseNavStateFromSearch,
  readPersistedNavState,
  writePersistedNavState,
} from "@/utils/sectionNavigation";

describe("sectionNavigation — F5 sahifa yangilanganda faol bo‘limni saqlash", () => {
  it("barcha 12 ta asosiy menyu bo‘limlari URL slugiga va teskari tab indeksiga to‘g‘ri bog‘langan", () => {
    for (const [tabStr, slug] of Object.entries(SECTION_SLUG_BY_TAB)) {
      const tab = Number(tabStr);
      const url = buildUrlWithNavState("https://eduuni.local/", { active: tab, openSubject: null });
      if (tab === 0) {
        expect(url).toBe("/");
      } else {
        expect(url).toBe(`/?bolim=${slug}`);
        expect(parseNavStateFromSearch(`?bolim=${slug}`)).toEqual({
          active: tab,
          openSubject: null,
        });
      }
    }
  });

  it("Darsliklar ichidagi ochiq fan (?bolim=darsliklar&fan=genetika) F5 dan keyin ham tiklanadi", () => {
    const nextUrl = buildUrlWithNavState("https://eduuni.local/", {
      active: 1,
      openSubject: "genetika",
    });
    expect(nextUrl).toBe("/?bolim=darsliklar&fan=genetika");
    expect(readPersistedNavState("?bolim=darsliklar&fan=genetika", null)).toEqual({
      active: 1,
      openSubject: "genetika",
    });
  });

  it("URL parametri bo‘lmasa sessionStorage dagi oxirgi bo‘limni tiklaydi, Bosh sahifaga qaytganda tozalaydi", () => {
    const store = new Map<string, string>();
    const mockStorage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        store.set(k, v);
      },
      removeItem: (k: string) => {
        store.delete(k);
      },
    };

    writePersistedNavState({ active: 4, openSubject: null }, mockStorage);
    expect(store.get(NAV_STORAGE_KEY)).toBeTruthy();
    expect(readPersistedNavState("", mockStorage)).toEqual({
      active: 4,
      openSubject: null,
    });

    writePersistedNavState({ active: 0, openSubject: null }, mockStorage);
    expect(store.has(NAV_STORAGE_KEY)).toBe(false);
    expect(readPersistedNavState("", mockStorage)).toEqual({
      active: 0,
      openSubject: null,
    });
  });
});
