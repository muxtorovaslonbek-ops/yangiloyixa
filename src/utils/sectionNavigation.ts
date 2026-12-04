import type { SubjectKey } from "@/components/DarsliklarSection";

export const NAV_STORAGE_KEY = "eduuni:active-section:v1";

export const SECTION_SLUG_BY_TAB: Record<number, string> = {
  0: "bosh-sahifa",
  1: "darsliklar",
  2: "kurs-ishi",
  3: "mustaqil-ish",
  4: "kutubxona",
  5: "ingliz-tili",
  6: "biologiya",
  7: "ai-teacher",
  8: "biz-haqimizda",
  9: "sorovnoma",
  10: "murojaat",
  11: "laboratoriya",
};

const TAB_BY_SECTION_SLUG: Record<string, number> = Object.fromEntries(
  Object.entries(SECTION_SLUG_BY_TAB).map(([tab, slug]) => [slug, Number(tab)]),
);

const VALID_SUBJECT_KEYS = new Set<SubjectKey>([
  "botanika",
  "genetika",
  "mikrobiologiya",
  "biokimyo",
  "gidrobiologiya",
  "biotexnologiya",
  "bioinformatika",
]);

export interface PersistedNavState {
  active: number;
  openSubject: SubjectKey | null;
}

export function isValidSubjectKey(value: string | null | undefined): value is SubjectKey {
  return Boolean(value && VALID_SUBJECT_KEYS.has(value as SubjectKey));
}

export function parseNavStateFromSearch(search: string): PersistedNavState | null {
  const params = new URLSearchParams(search);
  const bolim = params.get("bolim")?.trim().toLowerCase() ?? "";
  const fan = params.get("fan")?.trim().toLowerCase() ?? "";

  const openSubject = isValidSubjectKey(fan) ? fan : null;

  if (!bolim) {
    if (openSubject) {
      return { active: 1, openSubject };
    }
    return null;
  }

  if (bolim in TAB_BY_SECTION_SLUG) {
    return {
      active: TAB_BY_SECTION_SLUG[bolim],
      openSubject: TAB_BY_SECTION_SLUG[bolim] === 1 ? openSubject : null,
    };
  }

  return null;
}

export function readPersistedNavState(
  search: string,
  storage?: Pick<Storage, "getItem"> | null,
): PersistedNavState {
  const fromUrl = parseNavStateFromSearch(search);
  if (fromUrl) {
    return fromUrl;
  }

  if (storage) {
    try {
      const raw = storage.getItem(NAV_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedNavState>;
        const active =
          typeof parsed.active === "number" && parsed.active in SECTION_SLUG_BY_TAB
            ? parsed.active
            : 0;
        const openSubject =
          active === 1 && isValidSubjectKey(parsed.openSubject) ? parsed.openSubject : null;
        return { active, openSubject };
      }
    } catch {
      // Ignore invalid sessionStorage data
    }
  }

  return { active: 0, openSubject: null };
}

export function buildUrlWithNavState(currentHref: string, state: PersistedNavState): string {
  const url = new URL(currentHref, "https://eduuni.local");
  const slug = SECTION_SLUG_BY_TAB[state.active];

  if (!slug || state.active === 0) {
    url.searchParams.delete("bolim");
    url.searchParams.delete("fan");
  } else {
    url.searchParams.set("bolim", slug);
    if (state.active === 1 && state.openSubject) {
      url.searchParams.set("fan", state.openSubject);
    } else {
      url.searchParams.delete("fan");
    }
  }

  return `${url.pathname}${url.search}${url.hash}`;
}

export function writePersistedNavState(
  state: PersistedNavState,
  storage?: Pick<Storage, "setItem" | "removeItem"> | null,
): void {
  if (!storage) return;
  try {
    if (state.active === 0 && !state.openSubject) {
      storage.removeItem(NAV_STORAGE_KEY);
    } else {
      storage.setItem(NAV_STORAGE_KEY, JSON.stringify(state));
    }
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}
