import { useMemo, useState } from "react";
import type { ElementType } from "react";
import {
  ArrowLeft,
  Atom,
  Binary,
  BookOpen,
  Download,
  Dna,
  ExternalLink,
  FileText,
  FlaskConical,
  Leaf,
  Library,
  Microscope,
  Search,
  Waves,
  X,
} from "lucide-react";
import { PdfSlideViewer } from "./PdfSlideViewer";
import {
  LIBRARY_CATEGORIES,
  LIBRARY_ITEMS,
  LIBRARY_SUBJECT_GROUPS,
  type LibraryCategory,
  type LibraryItem,
  type LibrarySubjectCategory,
} from "@/data/libraryCatalog";

interface KutubxonaSectionProps {
  onBack: () => void;
  onOpenDarslik?: () => void;
}

const SUBJECT_ICONS: Record<LibrarySubjectCategory, ElementType> = {
  Biologiya: Dna,
  Botanika: Leaf,
  Genetika: Dna,
  Mikrobiologiya: Microscope,
  Biokimyo: FlaskConical,
  Gidrobiologiya: Waves,
  Biotexnologiya: Atom,
  Bioinformatika: Binary,
};

interface BookThemeStyle {
  coverBg: string;
  spineBg: string;
  accentText: string;
  shelfAccent: string;
  shortTag: string;
}

const SUBJECT_BOOK_THEMES: Record<LibrarySubjectCategory, BookThemeStyle> = {
  Biologiya: {
    coverBg: "from-sky-700 via-blue-700 to-indigo-800",
    spineBg: "bg-sky-950/35",
    accentText: "text-blue-700 dark:text-sky-400",
    shelfAccent: "bg-blue-600/12 text-blue-700 dark:bg-sky-500/15 dark:text-sky-300",
    shortTag: "DTM",
  },
  Botanika: {
    coverBg: "from-emerald-700 via-teal-700 to-emerald-900",
    spineBg: "bg-emerald-950/35",
    accentText: "text-emerald-700 dark:text-emerald-400",
    shelfAccent: "bg-emerald-600/12 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    shortTag: "BOT",
  },
  Genetika: {
    coverBg: "from-indigo-700 via-violet-700 to-indigo-900",
    spineBg: "bg-indigo-950/35",
    accentText: "text-indigo-700 dark:text-indigo-400",
    shelfAccent: "bg-indigo-600/12 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300",
    shortTag: "GEN",
  },
  Mikrobiologiya: {
    coverBg: "from-rose-700 via-red-700 to-rose-900",
    spineBg: "bg-rose-950/35",
    accentText: "text-rose-700 dark:text-rose-400",
    shelfAccent: "bg-rose-600/12 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
    shortTag: "MIK",
  },
  Biokimyo: {
    coverBg: "from-amber-600 via-orange-700 to-amber-900",
    spineBg: "bg-amber-950/35",
    accentText: "text-amber-700 dark:text-amber-400",
    shelfAccent: "bg-amber-600/12 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
    shortTag: "BIO",
  },
  Gidrobiologiya: {
    coverBg: "from-cyan-700 via-sky-700 to-cyan-900",
    spineBg: "bg-cyan-950/35",
    accentText: "text-cyan-700 dark:text-cyan-400",
    shelfAccent: "bg-cyan-600/12 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300",
    shortTag: "GID",
  },
  Biotexnologiya: {
    coverBg: "from-teal-700 via-emerald-700 to-slate-800",
    spineBg: "bg-teal-950/35",
    accentText: "text-teal-700 dark:text-teal-400",
    shelfAccent: "bg-teal-600/12 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300",
    shortTag: "BTX",
  },
  Bioinformatika: {
    coverBg: "from-violet-700 via-purple-700 to-slate-900",
    spineBg: "bg-violet-950/35",
    accentText: "text-violet-700 dark:text-violet-400",
    shelfAccent: "bg-violet-600/12 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300",
    shortTag: "INF",
  },
};

function getBookVolumeLabel(topicLabel: string, fallbackIndex: number): string {
  const numMatch = topicLabel.match(/\d+/);
  if (numMatch) {
    return numMatch[0].padStart(2, "0");
  }
  return String(fallbackIndex + 1).padStart(2, "0");
}

export function KutubxonaSection({ onBack, onOpenDarslik }: KutubxonaSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<LibraryCategory>("Barchasi");
  const [searchQuery, setSearchQuery] = useState("");
  const [readingItem, setReadingItem] = useState<LibraryItem | null>(null);

  const filteredGroups = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

    return LIBRARY_SUBJECT_GROUPS.filter(
      (group) => selectedCategory === "Barchasi" || group.category === selectedCategory,
    )
      .map((group) => {
        if (tokens.length === 0) return group;
        const matchedItems = group.items.filter((item) =>
          tokens.every((token) => item.searchText.includes(token)),
        );
        return {
          ...group,
          items: matchedItems,
        };
      })
      .filter((group) => group.items.length > 0);
  }, [selectedCategory, searchQuery]);

  const totalFilteredCount = useMemo(
    () => filteredGroups.reduce((sum, group) => sum + group.items.length, 0),
    [filteredGroups],
  );

  if (readingItem) {
    return (
      <div className="mx-auto max-w-[1440px] space-y-5 px-3 pb-16 sm:space-y-6 sm:px-6 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-3.5 pt-2 sm:gap-4 sm:pb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setReadingItem(null)}
              className="flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-muted sm:px-4 sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4 text-primary" />
              <span>Kutubxonaga qaytish</span>
            </button>
            <div className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
              <span>EduUni</span>
              <span>/</span>
              <span>Kutubxona</span>
              <span>/</span>
              <span>{readingItem.subjectName}</span>
              <span>/</span>
              <span className="max-w-xs truncate font-semibold text-foreground">
                {readingItem.title}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={readingItem.pdfUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-bold text-foreground transition-colors hover:bg-muted"
            >
              <ExternalLink className="h-3.5 w-3.5 text-primary" />
              <span>Yangi oynada</span>
            </a>
            <a
              href={readingItem.pdfUrl}
              download
              className="flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Yuklab olish</span>
            </a>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground">{readingItem.meta}</p>
          <h1 className="text-xl font-extrabold tracking-tight text-foreground md:text-2xl">
            {readingItem.title}
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {readingItem.description}
          </p>
        </div>

        <PdfSlideViewer url={readingItem.pdfUrl} title={readingItem.title} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] space-y-5 px-3 pb-16 sm:space-y-6 sm:px-6 md:px-8">
      {/* Breadcrumb Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-3.5 pt-2 sm:gap-4 sm:pb-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-muted sm:px-4 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4 text-primary" />
            <span>Bosh sahifaga qaytish</span>
          </button>
          <div className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
            <span>EduUni</span>
            <span>/</span>
            <span className="font-semibold text-foreground">Kutubxona</span>
          </div>
        </div>

        <span className="text-xs font-semibold text-muted-foreground tabular-nums">
          {LIBRARY_ITEMS.length} ta kitob va PDF manba · {LIBRARY_SUBJECT_GROUPS.length} ta fan
        </span>
      </div>

      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-sidebar-grad p-5 text-navy-foreground shadow-card sm:p-6 md:p-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-cyan/25 blob" />
        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan">
              <Library className="h-4 w-4" />
              <span>EduUni Elektron Kutubxonasi</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-balance md:text-4xl">
              Elektron <span className="text-shine">Kutubxona</span> va O‘quv Manbalari
            </h1>
            <p className="text-sm leading-relaxed text-navy-foreground/85">
              Biologiya Milliy sertifikat test to‘plami hamda barcha 7 ta darslikning ma’ruza
              qismidagi PDF materiallari o‘z fanlari bo‘yicha javonlarga tartiblangan — shu yerning
              o‘zida o‘qing yoki yuklab oling.
            </p>
          </div>

          {onOpenDarslik && (
            <button
              type="button"
              onClick={onOpenDarslik}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20 lg:self-center"
            >
              <BookOpen className="h-4 w-4 text-cyan" />
              <span>Darsliklar bo‘limiga o‘tish</span>
            </button>
          )}
        </div>
      </section>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3.5 rounded-2xl border border-border bg-card p-3.5 shadow-sm sm:p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="menu-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {LIBRARY_CATEGORIES.map((category) => {
            const count =
              category === "Barchasi"
                ? LIBRARY_ITEMS.length
                : (LIBRARY_SUBJECT_GROUPS.find((g) => g.category === category)?.items.length ?? 0);
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold tabular-nums transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted/70 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        <div className="relative w-full shrink-0 lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Darslik, fan yoki mavzu nomini qidiring..."
            className="min-h-[42px] w-full rounded-xl border border-border bg-background py-2 pl-9 pr-8 text-sm text-foreground outline-none transition-colors focus:border-primary sm:text-xs"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Qidiruvni tozalash"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Grouped Subject Bookshelves */}
      {filteredGroups.length > 0 ? (
        <div className="space-y-8">
          <div className="flex items-center justify-between text-xs font-medium text-muted-foreground tabular-nums">
            <span>
              Ko‘rsatilmoqda: <strong className="text-foreground">{totalFilteredCount}</strong> ta
              kitob va PDF manba
            </span>
            {selectedCategory !== "Barchasi" && (
              <button
                type="button"
                onClick={() => setSelectedCategory("Barchasi")}
                className="font-semibold text-primary hover:underline"
              >
                Barcha fanlarni ko‘rsatish
              </button>
            )}
          </div>

          {filteredGroups.map((group) => {
            const SubjectIcon = SUBJECT_ICONS[group.category];
            const theme = SUBJECT_BOOK_THEMES[group.category];
            return (
              <section
                key={group.category}
                className="space-y-4 rounded-3xl border border-border/75 bg-card/45 p-4 shadow-xs sm:p-5 md:p-6"
              >
                {/* Bookshelf Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${theme.shelfAccent}`}
                    >
                      <SubjectIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-base font-extrabold tracking-tight text-foreground sm:text-lg">
                        {group.subjectTitle}
                      </h2>
                      <p className="text-xs text-muted-foreground">{group.subtitle}</p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 text-xs font-extrabold tabular-nums ${theme.accentText}`}
                  >
                    {group.items.length} ta kitob / PDF
                  </span>
                </div>

                {/* Book Folio Grid */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {group.items.map((item, idx) => {
                    const volumeNumber = getBookVolumeLabel(item.topicLabel, idx);
                    return (
                      <article
                        key={item.id}
                        className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-3.5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md sm:p-4"
                      >
                        <div className="flex items-start gap-3.5">
                          {/* Tactile Hardcover Mini Book Cover */}
                          <div
                            aria-hidden="true"
                            className={`relative flex aspect-[3/4] w-[74px] shrink-0 flex-col justify-between overflow-hidden rounded-r-lg rounded-l-[3px] bg-gradient-to-br ${theme.coverBg} p-2 text-white shadow-sm ring-1 ring-black/10 transition-transform duration-200 group-hover:-translate-y-0.5 sm:w-[82px]`}
                          >
                            {/* Left book spine crease */}
                            <div
                              className={`absolute inset-y-0 left-0 w-2 border-r border-white/15 ${theme.spineBg}`}
                            />
                            {/* Right paper-page edge */}
                            <div className="pointer-events-none absolute inset-y-1 right-0 w-[3px] rounded-l-xs bg-white/70" />

                            <div className="relative pl-1.5">
                              <span className="block font-mono text-[9px] font-bold tracking-wider text-white/75 uppercase">
                                {theme.shortTag}
                              </span>
                              <span className="mt-0.5 block font-mono text-lg font-extrabold leading-none tracking-tight tabular-nums text-white">
                                {volumeNumber}
                              </span>
                            </div>

                            <div className="relative flex items-center justify-between pl-1.5 pr-1">
                              <SubjectIcon className="h-3.5 w-3.5 text-white/90" />
                              <span className="font-mono text-[9px] font-bold text-white/80">
                                PDF
                              </span>
                            </div>
                          </div>

                          {/* Book Metadata & Title */}
                          <div className="min-w-0 flex-1 space-y-1.5">
                            <p className="text-[11px] font-semibold text-muted-foreground tabular-nums">
                              <span className={`font-bold ${theme.accentText}`}>
                                {item.subjectName}
                              </span>{" "}
                              · {item.topicLabel} ·{" "}
                              {item.category === "Biologiya" ? "To‘plam" : "Ma’ruza"}
                            </p>

                            <h3 className="line-clamp-2 text-sm font-extrabold leading-snug text-foreground sm:text-[15px]">
                              {item.title}
                            </h3>

                            <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                              {item.description}
                            </p>
                          </div>
                        </div>

                        {/* Book Action Bar */}
                        <div className="mt-3.5 flex items-center gap-2 border-t border-border/70 pt-3">
                          <button
                            type="button"
                            onClick={() => setReadingItem(item)}
                            className="flex min-h-[42px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-primary px-3.5 py-2 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90"
                          >
                            <FileText className="h-3.5 w-3.5" />
                            <span>O‘qish</span>
                          </button>
                          <a
                            href={item.pdfUrl}
                            download
                            className="flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-border bg-background px-3.5 py-2 text-xs font-bold text-foreground transition-colors hover:bg-muted"
                          >
                            <Download className="h-3.5 w-3.5 text-primary" />
                            <span>Yuklab olish</span>
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center">
          <Library className="mx-auto h-10 w-10 text-muted-foreground/60" />
          <p className="mt-3 text-sm font-bold text-foreground">
            "{searchQuery}" bo‘yicha kutubxona manbasi topilmadi
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Boshqa kalit so‘zni kiriting yoki barcha bo‘limlarni tanlang.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("Barchasi");
            }}
            className="mt-4 min-h-[40px] rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground"
          >
            Barcha manbalarni ko‘rsatish
          </button>
        </div>
      )}
    </div>
  );
}
