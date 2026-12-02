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
          {LIBRARY_ITEMS.length} ta PDF manba · {LIBRARY_SUBJECT_GROUPS.length} ta fan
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
              qismidagi PDF materiallari o‘z fanlari bo‘yicha tartiblangan — shu yerning o‘zida
              o‘qing yoki yuklab oling.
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

      {/* Grouped Subject Sections */}
      {filteredGroups.length > 0 ? (
        <div className="space-y-8">
          <div className="flex items-center justify-between text-xs font-medium text-muted-foreground tabular-nums">
            <span>
              Ko‘rsatilmoqda: <strong className="text-foreground">{totalFilteredCount}</strong> ta
              PDF manba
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
            return (
              <section key={group.category} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 pb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                      <SubjectIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-base font-extrabold tracking-tight text-foreground sm:text-lg">
                        {group.subjectTitle}
                      </h2>
                      <p className="text-xs text-muted-foreground">{group.subtitle}</p>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-bold text-primary tabular-nums">
                    {group.items.length} ta PDF
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {group.items.map((item) => (
                    <article
                      key={item.id}
                      className="flex flex-col justify-between rounded-2xl border border-border bg-card p-4 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 sm:p-5"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start gap-3">
                          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                            <SubjectIcon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold text-primary">{item.subjectName}</p>
                            <p className="text-[11px] font-medium text-muted-foreground tabular-nums">
                              {item.topicLabel} ·{" "}
                              {item.category === "Biologiya" ? "PDF to‘plam" : "Ma’ruza PDF"}
                            </p>
                          </div>
                        </div>

                        <h3 className="text-sm font-extrabold leading-snug text-foreground sm:text-base">
                          {item.title}
                        </h3>

                        <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border/70 pt-3.5">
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
                  ))}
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
