import { BOTANIKA_TOPICS } from "./botanikaTopics";
import { GENETIKA_TOPICS } from "./genetikaTopics";
import { MIKROBIOLOGIYA_TOPICS } from "./mikrobiologiyaTopics";
import { BIOKIMYO_TOPICS } from "./biokimyoTopics";
import { GIDROBIOLOGIYA_TOPICS } from "./gidrobiologiyaTopics";
import { BIOTEXNOLOGIYA_TOPICS } from "./biotexnologiyaTopics";
import { BIOINFORMATIKA_LECTURE_TOPICS } from "./bioinformatikaTopics";

export type LibrarySubjectCategory =
  | "Biologiya"
  | "Botanika"
  | "Genetika"
  | "Mikrobiologiya"
  | "Biokimyo"
  | "Gidrobiologiya"
  | "Biotexnologiya"
  | "Bioinformatika";

export type LibraryCategory = "Barchasi" | LibrarySubjectCategory;

export interface LibraryItem {
  id: string;
  title: string;
  category: LibrarySubjectCategory;
  subjectName: string;
  topicLabel: string;
  meta: string;
  pdfTitle?: string;
  description: string;
  pdfUrl: string;
  searchText: string;
}

export interface LibrarySubjectGroup {
  category: LibrarySubjectCategory;
  subjectTitle: string;
  subtitle: string;
  items: LibraryItem[];
}

interface LectureTopicSource {
  id: string;
  topicLabel: string;
  title: string;
  overview: string;
  pdfUrl: string;
  pdfTitle: string;
  keyTerms?: string[];
  module?: string;
  semester?: string;
}

function mapLectureTopicsToLibrary(
  category: Exclude<LibrarySubjectCategory, "Biologiya">,
  subjectName: string,
  topics: readonly LectureTopicSource[],
): LibraryItem[] {
  return topics
    .filter((topic) => Boolean(topic.pdfUrl))
    .map((topic) => {
      const sectionContext = topic.module ?? topic.semester ?? "Ma’ruza qismi";
      const title = `${topic.topicLabel}: ${topic.title}`;
      const meta = `${subjectName} · ${topic.topicLabel} · Ma’ruza PDF`;
      const description = topic.overview || topic.pdfTitle;
      const searchText = [
        category,
        subjectName,
        topic.topicLabel,
        topic.title,
        topic.pdfTitle,
        sectionContext,
        description,
        ...(topic.keyTerms ?? []),
      ]
        .join(" ")
        .toLowerCase();

      return {
        id: `lib-${category.toLowerCase()}-${topic.id}`,
        title,
        category,
        subjectName,
        topicLabel: topic.topicLabel,
        meta,
        pdfTitle: topic.pdfTitle,
        description,
        pdfUrl: topic.pdfUrl,
        searchText,
      };
    });
}

const BIOLOGY_LIBRARY_ITEM: LibraryItem = {
  id: "lib-bio-30-variant",
  title: "Biologiya fanidan Milliy sertifikat — 30 ta rasmiy test varianti",
  category: "Biologiya",
  subjectName: "Biologiya (Milliy sertifikat)",
  topicLabel: "30 ta variant",
  meta: "Biologiya · DTM standarti · 900 savol · PDF",
  description:
    "Sitologiya, genetika, molekulyar biologiya, botanika, zoologiya va odam anatomiyasi bo‘yicha 30 ta to‘liq imtihon varianti jamlanmasi.",
  pdfUrl: "/assets/aistudio/30_Variant_sertifikat_042325ac.pdf",
  searchText:
    "biologiya milliy sertifikat 30 ta rasmiy test varianti dtm standarti 900 savol sitologiya genetika molekulyar biologiya botanika zoologiya odam anatomiyasi",
};

export const LIBRARY_SUBJECT_GROUPS: LibrarySubjectGroup[] = [
  {
    category: "Botanika",
    subjectTitle: "Botanika darsligi",
    subtitle: "O‘simliklar anatomiyasi, morfologiyasi va sistematikasi · Ma’ruza PDF",
    items: mapLectureTopicsToLibrary("Botanika", "Botanika darsligi", BOTANIKA_TOPICS),
  },
  {
    category: "Genetika",
    subjectTitle: "Genetika darsligi",
    subtitle: "Irsiyat va o‘zgaruvchanlik qonuniyatlari · Ma’ruza PDF",
    items: mapLectureTopicsToLibrary("Genetika", "Genetika darsligi", GENETIKA_TOPICS),
  },
  {
    category: "Mikrobiologiya",
    subjectTitle: "Mikrobiologiya darsligi",
    subtitle: "Mikroorganizmlar biologiyasi va virusologiya · Ma’ruza PDF",
    items: mapLectureTopicsToLibrary(
      "Mikrobiologiya",
      "Mikrobiologiya darsligi",
      MIKROBIOLOGIYA_TOPICS,
    ),
  },
  {
    category: "Biokimyo",
    subjectTitle: "Biokimyo darsligi",
    subtitle: "Tirik organizmlar kimyoviy tarkibi va metabolizmi · Ma’ruza PDF",
    items: mapLectureTopicsToLibrary("Biokimyo", "Biokimyo darsligi", BIOKIMYO_TOPICS),
  },
  {
    category: "Gidrobiologiya",
    subjectTitle: "Gidrobiologiya darsligi",
    subtitle: "Suv ekotizimlari va gidrobiontlar biologiyasi · Ma’ruza PDF",
    items: mapLectureTopicsToLibrary(
      "Gidrobiologiya",
      "Gidrobiologiya darsligi",
      GIDROBIOLOGIYA_TOPICS,
    ),
  },
  {
    category: "Biotexnologiya",
    subjectTitle: "Biotexnologiya darsligi",
    subtitle: "Gen muhandisligi va zamonaviy bioprotsesslar · Ma’ruza PDF",
    items: mapLectureTopicsToLibrary(
      "Biotexnologiya",
      "Biotexnologiya darsligi",
      BIOTEXNOLOGIYA_TOPICS,
    ),
  },
  {
    category: "Bioinformatika",
    subjectTitle: "Bioinformatika darsligi",
    subtitle: "Bioinformatika fanining ma’ruza qismi (1–10-mavzular) · Ma’ruza PDF",
    items: mapLectureTopicsToLibrary(
      "Bioinformatika",
      "Bioinformatika darsligi",
      BIOINFORMATIKA_LECTURE_TOPICS,
    ),
  },
  {
    category: "Biologiya",
    subjectTitle: "Biologiya (Milliy sertifikat)",
    subtitle: "DTM standarti bo‘yicha 30 ta rasmiy test varianti PDF to‘plami",
    items: [BIOLOGY_LIBRARY_ITEM],
  },
];

export const LIBRARY_ITEMS: LibraryItem[] = LIBRARY_SUBJECT_GROUPS.flatMap((group) => group.items);

export const LIBRARY_CATEGORIES: LibraryCategory[] = [
  "Barchasi",
  ...LIBRARY_SUBJECT_GROUPS.map((group) => group.category),
];
