import {
  BIOINFORMATIKA_LAB_TOPICS,
  type BioinformatikaTopic,
} from "@/data/bioinformatikaLabTopics";

export type LabSceneType =
  | "insdc-hub"
  | "blast-alignment"
  | "orf-helix"
  | "orf-finder-map"
  | "msa-phylogeny"
  | "macromolecule-3d"
  | "pdb-homology"
  | "protein-folding"
  | "rasmol-chimera"
  | "molecular-docking";

export interface LabReactionStep {
  id: string;
  index: number;
  title: string;
  actionLabel: string;
  reagentOrTool: string;
  description: string;
  /** Deep scientific explanation of why and how this step happens */
  mechanism: string;
  /** Key formula, command, codon, or statistical criterion */
  formulaOrRule: string;
  /** Direct pointer to what changes in the 3D viewport */
  visualCue: string;
  resultMessage: string;
  /** Target normalized reaction progress (0..1) animated smoothly in the 3D scene */
  visualStage: number;
}

export interface LabSimParam {
  key: string;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  helpText: string;
}

export interface LabSimModeOption {
  id: string;
  label: string;
  shortDesc: string;
}

export interface LabLegendItem {
  color: string;
  label: string;
  meaning: string;
}

export interface LabSimMetric {
  label: string;
  value: string;
  unit: string;
  status: "optimal" | "active" | "warning";
}

export interface BioLabSimulationConfig {
  labId: string;
  order: number;
  code: string;
  shortTitle: string;
  sceneType: LabSceneType;
  reactionTitle: string;
  reactionSummary: string;
  equipmentLabel: string;
  inspectHint: string;
  modesLabel: string;
  modes: LabSimModeOption[];
  defaultMode: string;
  legend: LabLegendItem[];
  conclusion: string;
  params: LabSimParam[];
  steps: LabReactionStep[];
  computeMetrics: (stage: number, params: Record<string, number>, mode: string) => LabSimMetric[];
}

export interface ResolvedBioLabSimulation {
  topic: BioinformatikaTopic;
  config: BioLabSimulationConfig;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export const BIOINFORMATIKA_LAB_SIMULATIONS: BioLabSimulationConfig[] = [
  /* ==========================================================================
   * LAB 1 — INSDC, NCBI Entrez, UniProt, PDB va PubMed
   * ========================================================================== */
  {
    labId: "bioinf-lab-1",
    order: 1,
    code: "L01",
    shortTitle: "INSDC va Entrez qidiruv",
    sceneType: "insdc-hub",
    reactionTitle: "Biologik ma’lumotlar bazalarida Entrez va INSDC integratsiyasi",
    reactionSummary:
      "GenBank, ENA, DDBJ, UniProtKB, wwPDB va PubMed tugunlari o‘rtasidagi kunlik ma’lumot almashinuvini, Boolean (AND/OR/NOT) filtrlashni va gen→oqsil→3D struktura kross-bog‘lanishini 6 bosqichda o‘rganing.",
    equipmentLabel: "NCBI Entrez • INSDC 3D Tarmoq Stendi",
    inspectHint: "Istalgan 3D baza tugunini (GenBank, ENA, DDBJ, UniProt, PDB, PubMed) bosing.",
    modesLabel: "Boolean qidiruv operatori",
    modes: [
      {
        id: "AND",
        label: "AND (Kesishma)",
        shortDesc: "Har ikkala shartni bir vaqtda qanoatlantiruvchi aniq yozuvlar",
      },
      {
        id: "OR",
        label: "OR (Birlashma)",
        shortDesc: "Kamida bitta shartga mos keluvchi keng qamrovli to‘plam",
      },
      {
        id: "NOT",
        label: "NOT (Istisno)",
        shortDesc: "Keraksiz organizm yoki shovqinli yozuvlarni chiqarib tashlash",
      },
    ],
    defaultMode: "AND",
    legend: [
      {
        color: "#38BDF8",
        label: "Entrez yadrosi",
        meaning: "Markaziy qidiruv va indekslash dvigateli",
      },
      {
        color: "#14B8A6",
        label: "GenBank / ENA / DDBJ",
        meaning: "INSDC birlamchi nukleotid arxivlari",
      },
      {
        color: "#A855F7",
        label: "UniProtKB • PDB",
        meaning: "Ikkilamchi oqsil annotatsiyasi va 3D kristall",
      },
      { color: "#10B981", label: "Boolean halqasi", meaning: "MeSH va mantiqiy filtr to‘lqini" },
    ],
    conclusion:
      "Siz birlamchi nukleotid bazalari (INSDC: GenBank–ENA–DDBJ), ikkilamchi oqsil bazasi (UniProtKB), 3D struktura bazasi (wwPDB) va bibliografik PubMed o‘rtasidagi to‘liq bioinformatik zanjirni muvaffaqiyatli bajardingiz.",
    params: [
      {
        key: "syncRate",
        label: "INSDC sinxronlash tezligi",
        unit: "Mb/s",
        min: 10,
        max: 100,
        step: 5,
        defaultValue: 65,
        helpText: "GenBank, ENA va DDBJ serverlari o‘rtasida paketlar oqimi tezligi.",
      },
      {
        key: "filterDepth",
        label: "MeSH filtr aniqligi",
        unit: "%",
        min: 20,
        max: 100,
        step: 5,
        defaultValue: 80,
        helpText: "Qidiruv so‘rovining spetsifiklik va aniqlik darajasi.",
      },
      {
        key: "crossLinks",
        label: "Faol kross-havolalar",
        unit: "baza",
        min: 2,
        max: 6,
        step: 1,
        defaultValue: 6,
        helpText: "Entrez orqali bir vaqtda bog‘lanadigan ma’lumotlar bazalari soni.",
      },
    ],
    steps: [
      {
        id: "l1-s1",
        index: 1,
        title: "Entrez so‘rovini shakllantirish",
        actionLabel: "INS[Gene] so‘rovini kiritish",
        reagentOrTool: "NCBI Entrez Query",
        description: "Inson insulin geni (INS) uchun birlamchi qidiruv sintaksisi tuziladi.",
        mechanism:
          "Entrez tizimi maydon teglari ([Gene], [Organism], [Filter]) orqali matnli so‘rovni indekslangan biologik identifikatorlarga o‘giradi.",
        formulaOrRule: 'INS[Gene] AND "Homo sapiens"[Organism]',
        visualCue:
          "Markaziy moviy Entrez yadrosi yorishadi va giroskopik halqalar aylanishni tezlashtiradi.",
        resultMessage:
          "Entrez yadrosi faollashdi: inson INS geni uchun birlamchi qidiruv indeksi tayyor.",
        visualStage: 0.16,
      },
      {
        id: "l1-s2",
        index: 2,
        title: "GenBank birlamchi yozuvini olish",
        actionLabel: "NM_000207 yozuvini ochish",
        reagentOrTool: "GenBank / RefSeq",
        description: "NCBI GenBank bazasidan tasdiqlangan mRNK aksessiya yozuvi chaqiriladi.",
        mechanism:
          "Birlamchi yozuvda unikal Accession.Version (NM_000207.3), ekzon-intron chegaralari (CDS) va FASTA ketma-ketlik saqlanadi.",
        formulaOrRule: "Accession: NM_000207.3 (RefSeq mRNA)",
        visualCue:
          "Entrez markazidan GenBank tuguniga birinchi yorug‘lik kanali va paket oqimi yoqiladi.",
        resultMessage:
          "GenBank tuguni ulandi: NM_000207.3 RefSeq yozuvi va kodlovchi CDS chegarasi olindi.",
        visualStage: 0.34,
      },
      {
        id: "l1-s3",
        index: 3,
        title: "INSDC uch tomonlama sinxronizatsiya",
        actionLabel: "GenBank ↔ ENA ↔ DDBJ sinxronlash",
        reagentOrTool: "INSDC Konsorsiumi",
        description:
          "AQSh (GenBank), Yevropa (ENA) va Yaponiya (DDBJ) serverlari o‘rtasida kunlik almashinuv kechadi.",
        mechanism:
          "INSDC (International Nucleotide Sequence Database Collaboration) har 24 soatda barcha yangi sekvenslarni uch qit’a bo‘ylab bir xil aksessiya bilan sinxronlaydi.",
        formulaOrRule: "INSDC = GenBank (AQSh) ≡ ENA (Yevropa) ≡ DDBJ (Yaponiya)",
        visualCue:
          "3 ta birlamchi nukleotid tuguni (GenBank, ENA, DDBJ) bir vaqtda porlab, o‘zaro paket almashadi.",
        resultMessage:
          "INSDC sinxronizatsiyasi tugadi: barcha 3 nukleotid arxivi yagona standartda tasdiqlandi.",
        visualStage: 0.52,
      },
      {
        id: "l1-s4",
        index: 4,
        title: "Boolean (AND/OR/NOT) va MeSH filtrlash",
        actionLabel: "Boolean filtrni qo‘llash",
        reagentOrTool: "PubMed MeSH Filter",
        description:
          "Tanlangan mantiqiy operator yordamida shovqinli va nomos yozuvlar ajratib tashlanadi.",
        mechanism:
          "AND operatori kesishmani toraytirib aniqlikni oshiradi, OR qamrovni kengaytiradi, NOT esa keraksiz organizm yoki shovqinni chiqaradi.",
        formulaOrRule: "Aniqlik (Precision) = TP / (TP + FP)",
        visualCue:
          "Yashil/moviy/oltin Boolean halqasi yuqoriga-pastga skanerlab, keraksiz tugunlarni xiralashtiradi.",
        resultMessage:
          "Boolean filtr bajarildi: faqat ishonchli va taqrizdan o‘tgan yozuvlar saralandi.",
        visualStage: 0.68,
      },
      {
        id: "l1-s5",
        index: 5,
        title: "UniProtKB oqsil annotatsiyasiga o‘tish",
        actionLabel: "UniProt P01308 ga ulash",
        reagentOrTool: "UniProtKB / Swiss-Prot",
        description:
          "Nukleotid yozuvi avtomatik ravishda ekspert tasdiqlagan oqsil pasportiga bog‘lanadi.",
        mechanism:
          "Swiss-Prot bo‘limida insulinning signal peptidi, B-zanjiri, C-peptidi, A-zanjiri va disulfid (S–S) bog‘lari aniq koordinata bilan annotatsiya qilingan.",
        formulaOrRule: "NM_000207 (DNK/mRNK) → UniProt P01308 (110 aa)",
        visualCue:
          "Binafsha UniProt tuguniga yuqori tezlikli paketlar oqib, spiral tugun yorqin yonadi.",
        resultMessage:
          "UniProtKB P01308 bog‘landi: funksional domenlar va post-translyatsion o‘zgarishlar aniqlandi.",
        visualStage: 0.84,
      },
      {
        id: "l1-s6",
        index: 6,
        title: "wwPDB 3D struktura va PubMed tasdiqlash",
        actionLabel: "PDB 4INS va PubMed ulash",
        reagentOrTool: "RCSB PDB • PubMed",
        description:
          "Oqsil yozuvi uning rentgen-kristall 3D modeli (PDB 4INS) va ilmiy maqolalari bilan yakunlanadi.",
        mechanism:
          "Kross-havolalar (Cross-references) tadqiqotchiga bitta genga tegishli DNK, oqsil, 3D kristall va klinik adabiyotlarni yagona tizimda tahlil qilish imkonini beradi.",
        formulaOrRule: "GenBank → UniProt (P01308) → PDB (4INS) → PubMed PMID",
        visualCue:
          "Barcha 6 ta tugun to‘liq faol tarmoqqa birlashib, markazdan sinxron energiya to‘lqini tarqaladi.",
        resultMessage:
          "To‘liq bioinformatik integratsiya yakunlandi: barcha 6 baza kross-havolalar bilan bog‘landi.",
        visualStage: 1.0,
      },
    ],
    computeMetrics: (stage, params, mode) => {
      const syncRate = params.syncRate ?? 65;
      const filterDepth = params.filterDepth ?? 80;
      const crossLinks = params.crossLinks ?? 6;
      const modeFactor = mode === "AND" ? 0.3 : mode === "NOT" ? 0.52 : 1.38;
      const rawHits = Math.round(
        1450 * modeFactor * (1.22 - filterDepth / 150) * (0.2 + stage * 0.8),
      );
      const precision = clamp(
        Math.round(50 + filterDepth * 0.44 + (mode === "AND" ? 6 : 0) + stage * 6),
        40,
        99,
      );
      const latency = Math.max(16, Math.round(230 - syncRate * 1.8));
      return [
        {
          label: "Topilgan yozuvlar",
          value: rawHits.toLocaleString("en-US"),
          unit: "ta",
          status: stage >= 0.7 ? "optimal" : "active",
        },
        {
          label: "Qidiruv aniqligi",
          value: `${precision}`,
          unit: "%",
          status: precision >= 85 ? "optimal" : precision >= 70 ? "active" : "warning",
        },
        {
          label: "Faol kross-havolalar",
          value: `${Math.min(6, Math.round(1 + stage * (crossLinks - 1)))} / 6`,
          unit: "baza",
          status: stage >= 0.9 ? "optimal" : "active",
        },
        {
          label: "Tarmoq kechikishi",
          value: `${latency}`,
          unit: "ms",
          status: latency <= 110 ? "optimal" : "active",
        },
      ];
    },
  },

  /* ==========================================================================
   * LAB 2 — BLAST algoritmi, k-mer Seed, HSP va E-qiymat
   * ========================================================================== */
  {
    labId: "bioinf-lab-2",
    order: 2,
    code: "L02",
    shortTitle: "BLAST solishtirish",
    sceneType: "blast-alignment",
    reactionTitle: "BLAST evristik solishtirish, k-mer urug‘ va HSP kengayish mexanizmi",
    reactionSummary:
      "So‘rov (Query) va baza (Subject) zanjirlarini FASTA tayyorlashdan tortib, k-mer urug‘ topish, ikki tomonlama HSP kengayish, BLOSUM62 ballash va Karlin–Altschul E-qiymatigacha 6 bosqichda sinab ko‘ring.",
    equipmentLabel: "NCBI BLAST+ • Evristik Skaner",
    inspectHint:
      "Query (yuqori) ipi, Subject (pastki) ipi, skaner halqasi yoki HSP ko‘priklarini bosing.",
    modesLabel: "BLAST dasturi turi",
    modes: [
      {
        id: "blastn",
        label: "blastn (DNK–DNK)",
        shortDesc: "Nukleotid zanjirini nukleotid bazasida qidirish",
      },
      {
        id: "blastp",
        label: "blastp (Oqsil–Oqsil)",
        shortDesc: "BLOSUM62 matritsasi bilan oqsil gomologiyasi",
      },
      {
        id: "blastx",
        label: "blastx (DNK→Oqsil)",
        shortDesc: "DNK ni 6 ramkada translyatsiya qilib oqsil bazasidan izlash",
      },
    ],
    defaultMode: "blastn",
    legend: [
      {
        color: "#38BDF8",
        label: "Query (5′→3′)",
        meaning: "Foydalanuvchi kiritgan so‘rov ketma-ketligi",
      },
      {
        color: "#818CF8",
        label: "Subject (Baza)",
        meaning: "Ma’lumotlar bazasidagi nomzod zanjir",
      },
      {
        color: "#10B981",
        label: "Mos HSP ko‘prik",
        meaning: "Aynan mos (Match) pozitsiyalar — yuqori ball",
      },
      {
        color: "#F59E0B",
        label: "Mutatsiya / Mismatch",
        meaning: "Almashinuv (SNP) yoki konservativ o‘rinbosar",
      },
    ],
    conclusion:
      "BLAST evristik algoritmining barcha 6 bosqichi bajarildi: k-mer indekslash qidiruvni minglab marta tezlashtiradi, HSP kengayish esa eng yuqori balli gomologik uchastkani past E-qiymat bilan ajratib beradi.",
    params: [
      {
        key: "wordSize",
        label: "Urug‘ uzunligi (Word size k)",
        unit: "bp/aa",
        min: 3,
        max: 15,
        step: 1,
        defaultValue: 7,
        helpText: "Kichik k uzoq gomologlarni topadi (sezgir), katta k qidiruvni tezlashtiradi.",
      },
      {
        key: "eThreshold",
        label: "E-qiymat chegarasi (10^-x)",
        unit: "daraja",
        min: 1,
        max: 12,
        step: 1,
        defaultValue: 5,
        helpText:
          "E-value qancha kichik bo‘lsa, moslikning tasodifiy bo‘lish ehtimoli shuncha past.",
      },
      {
        key: "mutationRate",
        label: "Sekvens farqi (Mutatsiya)",
        unit: "%",
        min: 0,
        max: 45,
        step: 3,
        defaultValue: 12,
        helpText:
          "Query va Subject orasidagi mutatsiya foizini o‘zgartirib HSP ko‘priklarini kuzating.",
      },
    ],
    steps: [
      {
        id: "l2-s1",
        index: 1,
        title: "FASTA kirish va past murakkablik filtri",
        actionLabel: "FASTA ni yuklash va niqoblash",
        reagentOrTool: "DUST / SEG Low-Complexity Filter",
        description:
          "So‘rov zanjiri yuklanadi va takroriy uchastkalar (masalan AAAAAA) niqoblanadi.",
        mechanism:
          "Past murakkablikdagi takroriy ketma-ketliklar soxta ijobiy (false positive) moslik beradi; DUST (DNK) va SEG (oqsil) filtrlari ularni N/X belgisi bilan berkitadi.",
        formulaOrRule: ">Query_seq | Filter: DUST (blastn) / SEG (blastp)",
        visualCue: "Yuqori (Query) va pastki (Subject) 3D zanjirlar parallel stendga joylashadi.",
        resultMessage: "FASTA muvaffaqiyatli yuklandi va takroriy shovqin uchastkalari niqoblandi.",
        visualStage: 0.16,
      },
      {
        id: "l2-s2",
        index: 2,
        title: "k-mer so‘zlar (Word list) tuzish",
        actionLabel: "k-mer lug‘atini yaratish",
        reagentOrTool: "k-mer Indexer (k = word size)",
        description:
          "So‘rov ketma-ketligi k uzunlikdagi qisqa qoplamali so‘zlarga (k-mer) bo‘linadi.",
        mechanism:
          "Dinamik dasturlash (Smith–Waterman) o‘rniga BLAST avval k uzunlikdagi aniq yoki T-chegaradan yuqori so‘zlarni tezkor xesh-jadvalga joylaydi.",
        formulaOrRule: "Soni = L - k + 1  (blastp: k=3, blastn: k=11)",
        visualCue:
          "Firuzarang 3D skaner halqasi zanjir bo‘ylab tez yugurib k-mer oynalarini qayd etadi.",
        resultMessage:
          "k-mer urug‘ lug‘ati shakllandi: qidiruv maydoni yuzlab baravar qisqartirildi.",
        visualStage: 0.34,
      },
      {
        id: "l2-s3",
        index: 3,
        title: "Aniq urug‘ (Seed Hit) ni aniqlash",
        actionLabel: "Seed mosligini topish",
        reagentOrTool: "Two-Hit Seed Algorithm",
        description:
          "Skaner bir diagonalda joylashgan ikki yaqin urug‘ (seed hit) nuqtasini ushlaydi.",
        mechanism:
          "Zamonaviy BLAST (gapped BLAST) tasodifiy kengayishlarni kamaytirish uchun bir diagonalda kamida 2 ta yaqin urug‘ (Two-Hit) topilgachgina kengayishni boshlaydi.",
        formulaOrRule: "Seed Hit: Diagonal(i - j) = const, masofa ≤ A",
        visualCue:
          "Skaner markaziy yuqori moslikli uchastkada to‘xtab, dastlabki yashil ko‘priklarni yoqadi.",
        resultMessage:
          "Two-Hit urug‘ nuqtasi topildi! Zanjirlar o‘zaro yaqinlashib lokal kengayish boshlanmoqda.",
        visualStage: 0.52,
      },
      {
        id: "l2-s4",
        index: 4,
        title: "HSP ikki tomonlama kengayish",
        actionLabel: "HSP ni chap va o‘ngga kengaytirish",
        reagentOrTool: "BLOSUM62 / Match (+2) Mismatch (-3)",
        description:
          "Urug‘ nuqtasidan chap va o‘ng tomonga yuqori balli segment juftligi (HSP) o‘stiriladi.",
        mechanism:
          "Har bir moslik umumiy ballni (S) oshiradi, nomoslik esa kamaytiradi. Ball maksimal qiymatdan X-drop chegarasidan ko‘p tushganda kengayish to‘xtaydi.",
        formulaOrRule: "X-drop qoidasi: S_current < S_max - X → Stop",
        visualCue:
          "Markazdan ikki chetga qarab yashil (Match) va sariq (Mismatch) 3D bog‘lar ketma-ket yonadi.",
        resultMessage:
          "HSP to‘liq kengaytirildi: mos va mutatsiyaga uchragan pozitsiyalar 3D bog‘larda ko‘rinmoqda.",
        visualStage: 0.7,
      },
      {
        id: "l2-s5",
        index: 5,
        title: "Gapped Alignment (Indel tekislash)",
        actionLabel: "Bo‘shliqlar bilan optimallashtirish",
        reagentOrTool: "Affine Gap Penalty (Open + Extend)",
        description:
          "Kiritilish/tushib qolish (indel) mutatsiyalari bo‘lsa, bo‘shliq jarimasi bilan tekislanadi.",
        mechanism:
          "Affin jarima modeli (Gap Open + Gap Extend) bitta uzun mutatsiyani bir nechta mayda uzilishlardan afzal ko‘rib, biologik jihatdan to‘g‘ri tekislash beradi.",
        formulaOrRule: "Gap Penalty = G_open + (L - 1) × G_extend",
        visualCue:
          "Orqa fondagi 3D ball ustunlari (score bars) har bir pozitsiyaning hissasini ko‘rsatib ko‘tariladi.",
        resultMessage:
          "Bo‘shliqli tekislash yakunlandi: lokal optimal segment maksimal ballga yetdi.",
        visualStage: 0.86,
      },
      {
        id: "l2-s6",
        index: 6,
        title: "Karlin–Altschul E-qiymat va Bit-ball",
        actionLabel: "Statistik ishonchlilikni hisoblash",
        reagentOrTool: "Karlin–Altschul E-value",
        description:
          "Normallashtirilgan Bit-ball va tasodifiy moslik ehtimoli (E-value) hisoblanadi.",
        mechanism:
          "E-qiymat bazada tasodifan shunday yoki yuqoriroq ball chiqish sonini bildiradi. E < 1e-5 bo‘lsa, ikki ketma-ketlik umumiy evolyutsion ajdodga (gomologiyaga) ega deb qabul qilinadi.",
        formulaOrRule: "E = K · m · n · e^(-λS)  |  S' = (λS - ln K) / ln 2",
        visualCue:
          "Barcha mos HSP ko‘priklari yorqin zumrad rangda barqarorlashib, energiya impulsi o‘tadi.",
        resultMessage:
          "BLAST tahlili yakunlandi: E-qiymat, Bit-ball va Identity foizi gomologiyani tasdiqladi.",
        visualStage: 1.0,
      },
    ],
    computeMetrics: (stage, params, mode) => {
      const wordSize = params.wordSize ?? 7;
      const eThreshold = params.eThreshold ?? 5;
      const mutationRate = params.mutationRate ?? 12;
      const modeBonus = mode === "blastp" ? 18 : mode === "blastx" ? 12 : 0;
      const identity = clamp(Math.round((100 - mutationRate) * (0.4 + stage * 0.6)), 24, 100);
      const bitScore = Math.max(
        26,
        Math.round((245 - mutationRate * 3.8 + modeBonus - wordSize * 2) * (0.18 + stage * 0.82)),
      );
      const eExp = clamp(
        Math.round(bitScore / 18 + eThreshold * 0.45 - mutationRate * 0.14),
        1,
        48,
      );
      const eValueStr =
        stage < 0.3 ? "—" : eExp >= 12 ? `1e-${eExp}` : `${(2.8).toFixed(1)}e-${eExp}`;
      return [
        {
          label: "O‘xshashlik (Identity)",
          value: `${identity}`,
          unit: "%",
          status: identity >= 80 ? "optimal" : identity >= 60 ? "active" : "warning",
        },
        {
          label: "Bit-ball (Bit Score)",
          value: `${bitScore}`,
          unit: "bit",
          status: bitScore >= 120 ? "optimal" : bitScore >= 70 ? "active" : "warning",
        },
        {
          label: "E-qiymat (E-value)",
          value: eValueStr,
          unit: "",
          status: eExp >= eThreshold ? "optimal" : "warning",
        },
        {
          label: "Faol HSP ko‘priklar",
          value: `${Math.max(0, Math.round(((100 - mutationRate) / 100) * 18 * stage))}`,
          unit: "ta",
          status: stage >= 0.7 ? "optimal" : "active",
        },
      ];
    },
  },

  /* ==========================================================================
   * LAB 3 — Ochiq o‘qish ramkasini (ORF) qidirish
   * ========================================================================== */
  {
    labId: "bioinf-lab-3",
    order: 3,
    code: "L03",
    shortTitle: "ORF qidirish (DNK spirali)",
    sceneType: "orf-helix",
    reactionTitle: "DNK qo‘sh spiralida ochiq o‘qish ramkasi (ORF) va translyatsiya",
    reactionSummary:
      "Ikki zanjirli DNK (5′→3′ va 3′→5′) bo‘ylab 6 ta o‘qish ramkasini skanerlang, Kozak/Shine–Dalgarno kontekstida ATG start kodonini toping va stop-kodongacha polipeptid sintezini 6 bosqichda bajaring.",
    equipmentLabel: "Ribosoma 3D O‘qish Skaneri • 5′→3′",
    inspectHint:
      "DNK qo‘sh spiralini, yashil ATG halqasini, qizil STOP darvozasini yoki ribosomani bosing.",
    modesLabel: "O‘qish ramkasi (Reading Frame)",
    modes: [
      {
        id: "+1",
        label: "+1 ramka (Asosiy 5′→3′)",
        shortDesc: "To‘liq uzluksiz kodlovchi oqsil ramkasi",
      },
      {
        id: "+2",
        label: "+2 ramka (+1 nt siljish)",
        shortDesc: "Erta uchraydigan ichki stop-kodonli ramka",
      },
      { id: "+3", label: "+3 ramka (+2 nt siljish)", shortDesc: "Qisqa tasodifiy siljigan ramka" },
      { id: "-1", label: "-1 teskari (3′→5′)", shortDesc: "Teskari-komplementar zanjirdagi ramka" },
    ],
    defaultMode: "+1",
    legend: [
      {
        color: "#38BDF8",
        label: "DNK 5′→3′ / 3′→5′",
        meaning: "Komplementar qo‘sh spiral (A–T, G–C)",
      },
      {
        color: "#10B981",
        label: "ATG (Start kodon)",
        meaning: "Metionin — translyatsiya boshlanish nuqtasi",
      },
      {
        color: "#F59E0B",
        label: "Ribosoma kompleksi",
        meaning: "Tripletlarni (3 nt → 1 aa) o‘quvchi mashina",
      },
      {
        color: "#EF4444",
        label: "TAA / TAG / TGA",
        meaning: "STOP kodon — sintezni to‘xtatuvchi darvoza",
      },
    ],
    conclusion:
      "Siz DNK qo‘sh spiralida 6 ta o‘qish ramkasi qanday farqlanishini, ATG start kodonidan STOP kodonigacha uzluksiz ORF qanday ajratilishini va bitta nukleotid siljishi (frameshift) oqsilni qanday qisqartirishini ko‘rdingiz.",
    params: [
      {
        key: "gcContent",
        label: "GC-tarkib ulushi",
        unit: "%",
        min: 30,
        max: 75,
        step: 5,
        defaultValue: 55,
        helpText: "Yuqori GC-tarkibda AT-ga boy stop-kodonlar (TAA/TAG/TGA) kamroq uchraydi.",
      },
      {
        key: "scanSpeed",
        label: "Ribosoma yurish tezligi",
        unit: "kodon/s",
        min: 5,
        max: 30,
        step: 5,
        defaultValue: 15,
        helpText: "Kodlovchi zanjir bo‘ylab triplet o‘qish tezligi.",
      },
      {
        key: "orfLength",
        label: "Kodlovchi hudud uzunligi",
        unit: "nt",
        min: 90,
        max: 600,
        step: 30,
        defaultValue: 330,
        helpText: "ATG dan STOP kodonigacha bo‘lgan nukleotidlar soni (3 ga karrali).",
      },
    ],
    steps: [
      {
        id: "l3-s1",
        index: 1,
        title: "Komplementar zanjir va 6 ramkani tayyorlash",
        actionLabel: "5′→3′ va 3′→5′ zanjirni ajratish",
        reagentOrTool: "Reverse-Complement Analyzer",
        description:
          "Har bir DNK fragmentida 3 ta to‘g‘ri (+1,+2,+3) va 3 ta teskari (-1,-2,-3) ramka mavjud.",
        mechanism:
          "Genetik kod 3 ta nukleotiddan (tripletdan) iborat bo‘lgani uchun o‘qishni 1-, 2- yoki 3-nukleotiddan boshlash butunlay boshqa aminokislota ketma-ketligini beradi.",
        formulaOrRule: "5′-ATGCGT...-3′  ↔  3′-TACGCA...-5′ (6 ramka)",
        visualCue:
          "DNK qo‘sh spirali tanlangan ramka burchagiga buriladi va asos juftlari ko‘rinadi.",
        resultMessage:
          "6 ta o‘qish ramkasi tayyor: faol ramka bo‘yicha triplet chegaralari belgilandi.",
        visualStage: 0.16,
      },
      {
        id: "l3-s2",
        index: 2,
        title: "5′-UTR skanerlash va Kozak / SD belgisi",
        actionLabel: "Ribosoma bog‘lanish nuqtasini topish",
        reagentOrTool: "Kozak (Eukariot) / Shine–Dalgarno",
        description:
          "Ribosoma kichik subbirligi 5′ uchidan boshlab initsiatsiya kontekstini izlaydi.",
        mechanism:
          "Prokariotlarda AGGAGG (Shine–Dalgarno), eukariotlarda esa GCCACCaugG (Kozak) ketma-ketligi ribosomani to‘g‘ri start-kodonga yo‘naltiradi.",
        formulaOrRule: "Eukariot: 5′-GCC(A/G)CCATGG-3′",
        visualCue: "Oltin ribosoma kompleksi DNK chap uchidan o‘ngga tomon harakatlana boshlaydi.",
        resultMessage:
          "Initsiatsiya konteksti aniqlandi: ribosoma 5′-UTR dan start kodoniga yaqinlashdi.",
        visualStage: 0.34,
      },
      {
        id: "l3-s3",
        index: 3,
        title: "ATG Start kodonini (Metionin) tanish",
        actionLabel: "ATG initsiatsiyasini boshlash",
        reagentOrTool: "tRNK-Met (Antikodon 3′-UAC-5′)",
        description: "Birinchi ATG (mRNK da AUG) tripleti aniqlanadi va katta subbirlik birikadi.",
        mechanism:
          "Initsiator tRNK-Met start kodoniga komplementar bog‘langach, 60S/50S katta subbirlik yopiladi va ORF rasman ochiladi.",
        formulaOrRule: "Start kodon: ATG (DNK) = AUG (mRNK) → Met (M)",
        visualCue:
          "Yashil ATG halqasi yorqin chaqnaydi va ribosoma aynan shu triplet ustida qulflanadi.",
        resultMessage:
          "ATG start kodoni tasdiqlandi! Birinchi Metionin qoldig‘i sintez uchun tayyor.",
        visualStage: 0.52,
      },
      {
        id: "l3-s4",
        index: 4,
        title: "Triplet elongatsiyasi (3 nt → 1 aa)",
        actionLabel: "Kodlovchi zanjirni o‘qish",
        reagentOrTool: "Peptidiltransferaza markazi",
        description:
          "Ribosoma har 3 nukleotidga siljib, aminokislotalarni peptid bog‘i bilan ulaydi.",
        mechanism:
          "Kodonlar bir-birini qoplamaydi va bo‘shliqsiz o‘qiladi; har bir bosqichda GTP energiyasi sarflanib yangi aminokislota o‘sayotgan zanjirga qo‘shiladi.",
        formulaOrRule: "Oqsil uzunligi (aa) = (N_nukleotid / 3) - 1",
        visualCue:
          "Ribosoma DNK bo‘ylab siljib, tepasidan rangli aminokislota munchoqlaridan iborat polipeptid o‘sib chiqadi.",
        resultMessage:
          "Elongatsiya davom etmoqda: uzluksiz kodlovchi uchastka polipeptidga aylanmoqda.",
        visualStage: 0.7,
      },
      {
        id: "l3-s5",
        index: 5,
        title: "Ichki stop-kodonlarsiz uzluksizlik tekshiruvi",
        actionLabel: "Frameshift ta’sirini tekshirish",
        reagentOrTool: "ORF Continuity Check",
        description:
          "Kodlovchi hudud ichida erta to‘xtatuvchi (nonsense) kodon yo‘qligi tekshiriladi.",
        mechanism:
          "+2 yoki +3 siljigan ramkalarda o‘rtacha har 21 kodonda tasodifiy stop-kodon uchrab oqsil uzilib qoladi; haqiqiy +1 ramka esa uzun va uzluksiz bo‘ladi.",
        formulaOrRule: "P(tasodifiy stop) = 3/64 ≈ 4.7% har bir kodonda",
        visualCue:
          "ATG dan STOP gacha bo‘lgan barcha DNK juftlari yorqin nur sochib, ramka uzunligi ko‘rinadi.",
        resultMessage:
          "Uzluksizlik tasdiqlandi: +2/+3 ramkalarni tanlab frameshift qisqarishini solishtirishingiz mumkin.",
        visualStage: 0.86,
      },
      {
        id: "l3-s6",
        index: 6,
        title: "STOP kodon (TAA/TAG/TGA) va terminatsiya",
        actionLabel: "Terminatsiyani yakunlash",
        reagentOrTool: "Release Factor (eRF1 / RF1–RF2)",
        description:
          "Stop-kodonga yetganda chiqarish omili birikadi va tayyor polipeptid ajraladi.",
        mechanism:
          "TAA (Ochre), TAG (Amber) yoki TGA (Opal) kodonlariga mos tRNK mavjud emas; Release Factor peptid zanjirini gidroliz qilib ajratadi va ORF chegarasini yopadi.",
        formulaOrRule: "STOP kodonlar: TAA • TAG • TGA (Kodlovchi emas)",
        visualCue:
          "Ribosoma qizil STOP halqasida to‘xtaydi, to‘liq polipeptid zanjiri yorishib ajraladi.",
        resultMessage:
          "ORF qidirish yakunlandi: to‘liq start–stop chegarasi va oqsil massasi (kDa) aniqlandi.",
        visualStage: 1.0,
      },
    ],
    computeMetrics: (stage, params, mode) => {
      const gc = params.gcContent ?? 55;
      const orfLength = params.orfLength ?? 330;
      const isOptimalFrame = mode === "+1";
      const effectiveNt = isOptimalFrame
        ? orfLength
        : Math.round(orfLength * (mode === "-1" ? 0.62 : 0.34));
      const aaCount = Math.max(4, Math.floor((effectiveNt / 3) * Math.max(0.12, stage)));
      const mwKda = (aaCount * 0.11).toFixed(1);
      const stopType = mode === "+1" ? "TAA" : mode === "+2" ? "TAG" : "TGA";
      return [
        {
          label: "Faol ramka",
          value: mode,
          unit: isOptimalFrame ? "Asosiy" : "Siljigan",
          status: isOptimalFrame ? "optimal" : "warning",
        },
        {
          label: "Sintezlangan oqsil",
          value: `${aaCount}`,
          unit: "aa",
          status: aaCount >= 80 ? "optimal" : "active",
        },
        {
          label: "Molekulyar massa",
          value: mwKda,
          unit: "kDa",
          status: stage >= 0.8 ? "optimal" : "active",
        },
        {
          label: "GC / Stop kodon",
          value: `${gc}% / ${stopType}`,
          unit: "",
          status: gc >= 45 && gc <= 65 ? "optimal" : "active",
        },
      ];
    },
  },

  /* ==========================================================================
   * LAB 4 — NCBI ORF Finder dasturi bilan ishlash
   * ========================================================================== */
  {
    labId: "bioinf-lab-4",
    order: 4,
    code: "L04",
    shortTitle: "NCBI ORF Finder xaritasi",
    sceneType: "orf-finder-map",
    reactionTitle: "NCBI ORFfinder: 6 ramkali genom xaritasi va SmartBLAST validatsiyasi",
    reactionSummary:
      "Genom bo‘lagidagi barcha 6 o‘qish ramkasida nomzod ORF larni xaritaga tushiring, genetik kod jadvali va minimal uzunlik darvozasini sozlang hamda SmartBLAST orqali haqiqiy genni tasdiqlang.",
    equipmentLabel: "NCBI ORFfinder • 6-Ramkali Annotatsiya Moduli",
    inspectHint:
      "3D silindrdagi ORF bloklarini, firuzarang filtr halqasini yoki SmartBLAST oqsilini bosing.",
    modesLabel: "Genetik kod jadvali",
    modes: [
      {
        id: "std-1",
        label: "Jadval 1 (Standart)",
        shortDesc: "Eukariot yadroviy genomi (faqat ATG)",
      },
      {
        id: "bact-11",
        label: "Jadval 11 (Bakterial)",
        shortDesc: "Prokariot (ATG, GTG, TTG muqobil startlar)",
      },
      {
        id: "mito-2",
        label: "Jadval 2 (Mitoxondrial)",
        shortDesc: "Umurtqalilar mitoxondriyasi (UGA = Trp)",
      },
    ],
    defaultMode: "std-1",
    legend: [
      {
        color: "#10B981",
        label: "ORF1 (Asosiy gen)",
        meaning: "Eng uzun haqiqiy oqsil-kodlovchi ramka",
      },
      { color: "#38BDF8", label: "Filtr darvozasi", meaning: "Minimal uzunlik (nt) elak halqasi" },
      {
        color: "#F59E0B",
        label: "Teskari (-1..-3) ORF",
        meaning: "Komplementar zanjirdagi nomzodlar",
      },
      {
        color: "#2DD4BF",
        label: "SmartBLAST etalon",
        meaning: "RefSeq bazasidagi tasdiqlangan oqsil",
      },
    ],
    conclusion:
      "NCBI ORFfinder yordamida 6 ta ramkadagi o‘nlab tasodifiy nomzodlar ichidan minimal uzunlik filtri, genetik kod jadvali va SmartBLAST orqali haqiqiy funksional genni ajratish texnologiyasi o‘zlashtirildi.",
    params: [
      {
        key: "minOrfNt",
        label: "Minimal ORF uzunligi",
        unit: "nt",
        min: 75,
        max: 450,
        step: 25,
        defaultValue: 150,
        helpText: "Chegaradan qisqa tasodifiy ORF lar 3D xaritada kichrayib filtrlanadi.",
      },
      {
        key: "nestedSensitivity",
        label: "Ichki (Nested) ORF sezgirligi",
        unit: "%",
        min: 10,
        max: 100,
        step: 10,
        defaultValue: 40,
        helpText: "Asosiy ORF ichida joylashgan qisqa ichki ramkalarni ko‘rsatish darajasi.",
      },
      {
        key: "blastCutoff",
        label: "SmartBLAST moslik chegarasi",
        unit: "%",
        min: 40,
        max: 95,
        step: 5,
        defaultValue: 75,
        helpText: "Haqiqiy genni tasdiqlash uchun minimal aminokislota o‘xshashligi.",
      },
    ],
    steps: [
      {
        id: "l4-s1",
        index: 1,
        title: "Genom FASTA va genetik kod jadvalini tanlash",
        actionLabel: "Kod jadvalini sozlash",
        reagentOrTool: "NCBI Genetic Code Table",
        description:
          "Organizm turiga mos kodon jadvali (1-Standart, 11-Bakterial yoki 2-Mitoxondrial) belgilanadi.",
        mechanism:
          "Noto‘g‘ri kod jadvali tanlansa (masalan mitoxondriyada UGA stop deb o‘qilsa), haqiqiy gen sun’iy ravishda ikkiga bo‘linib ketadi.",
        formulaOrRule: "Table 1 (Standard) | Table 11 (Bact) | Table 2 (Vert Mito)",
        visualCue:
          "Markaziy 3D genom silindri ishga tushib, 6 ta radial trek bo‘ylab koordinata o‘qlari yonadi.",
        resultMessage: "Genetik kod jadvali o‘rnatildi: 6 ta o‘qish treki skanerlashga tayyor.",
        visualStage: 0.16,
      },
      {
        id: "l4-s2",
        index: 2,
        title: "Barcha 6 ramkadagi nomzod ORF larni xaritalash",
        actionLabel: "6 ramkani to‘liq skanerlash",
        reagentOrTool: "6-Frame ORF Scanner",
        description:
          "To‘g‘ri (+1,+2,+3) va teskari (-1,-2,-3) treklardagi barcha ATG…STOP bloklari chiziladi.",
        mechanism:
          "Har bir topilgan nomzodning boshlanish (Start), tugash (Stop), yo‘nalish (Strand) va uzunlik (nt / aa) koordinatalari jadvalga yoziladi.",
        formulaOrRule: "6 trek: +1, +2, +3 (Forward) va -1, -2, -3 (Reverse)",
        visualCue:
          "Silindr atrofida rangli 3D ORF bloklari paydo bo‘lib, o‘z ramkalarida aylanadi.",
        resultMessage:
          "Barcha 6 ramkada dastlabki nomzod ORF lar aniqlandi va 3D xaritaga tushirildi.",
        visualStage: 0.34,
      },
      {
        id: "l4-s3",
        index: 3,
        title: "Minimal uzunlik (nt) filtrini qo‘llash",
        actionLabel: "Qisqa shovqin ORF larni filtrlash",
        reagentOrTool: "Minimum ORF Length Cutoff",
        description:
          "Belgilangan uzunlikdan (masalan 150 nt) qisqa tasodifiy nomzodlar chiqarib tashlanadi.",
        mechanism:
          "Tasodifiy DNK ketma-ketliklarida qisqa (<100 nt) ORF lar juda ko‘p uchraydi; 150–300 nt chegara haqiqiy oqsil-kodlovchi genlarni shovqindan tozalaydi.",
        formulaOrRule: "Filtr sharti: L_ORF ≥ Minimal_nt (standart: 150 nt = 50 aa)",
        visualCue:
          "Firuzarang filtr halqasi silindr bo‘ylab yurib, chegaradan qisqa bloklarni kichraytirib o‘chiradi.",
        resultMessage: "Shovqinli qisqa ORF lar elakdan o‘tkazildi — faqat uzun nomzodlar qoldi.",
        visualStage: 0.52,
      },
      {
        id: "l4-s4",
        index: 4,
        title: "Ichki (Nested) ORF larni ajratish va ORF1 tanlash",
        actionLabel: "Eng uzun ORF1 ni ajratish",
        reagentOrTool: "Nested ORF Resolver",
        description:
          "Bir ramka ichidagi ichma-ich start kodonlardan eng to‘liq asosiy ORF1 tanlab olinadi.",
        mechanism:
          "Bitta gen ichida bir nechta ichki ATG bo‘lishi mumkin; eng uzun ochiq ramka (ORF1) birlamchi nomzod sifatida ajratiladi.",
        formulaOrRule: "ORF1: +1 ramka | 420 nt (140+ aa) | Eng uzun nomzod",
        visualCue:
          "Zumrad rangli asosiy ORF1 bloki silindrdan tashqariga ko‘tarilib yorqin porlaydi.",
        resultMessage: "Asosiy ORF1 ajratildi va uning aniq genom koordinatalari qayd etildi.",
        visualStage: 0.7,
      },
      {
        id: "l4-s5",
        index: 5,
        title: "Aminokislota ketma-ketligiga translyatsiya",
        actionLabel: "ORF1 ni oqsilga o‘girish",
        reagentOrTool: "In-Silico Translator",
        description:
          "Tanlangan ORF1 FASTA oqsil ketma-ketligiga o‘girilib SmartBLAST ga uzatiladi.",
        mechanism:
          "Nukleotid ketma-ketligini oqsilga o‘girish (20 harfli alifbo) uzoq evolyutsion gomologlarni aniqlashda nukleotiddan ancha sezgirroqdir.",
        formulaOrRule: "5′-ATG...TAA-3′ → M-A-L-W-M-R-L-L-P...",
        visualCue: "O‘ng tomonda 3D buklangan oqsil modeli paydo bo‘lib aylanishni boshlaydi.",
        resultMessage:
          "Translyatsiya yakunlandi: nomzod oqsil strukturasi SmartBLAST tekshiruviga tayyor.",
        visualStage: 0.86,
      },
      {
        id: "l4-s6",
        index: 6,
        title: "SmartBLAST orqali haqiqiy genni tasdiqlash",
        actionLabel: "SmartBLAST validatsiyasini yakunlash",
        reagentOrTool: "NCBI SmartBLAST + RefSeq",
        description:
          "Oqsil RefSeq etalon ma’lumotlar bazasidagi tasdiqlangan genlar bilan solishtiriladi.",
        mechanism:
          "SmartBLAST bir vaqtning o‘zida 5 ta etalon organizmdagi (Inson, Sichqon, Drosofila, Achitqi, E.coli) eng yaqin gomologlarni topib gen funksiyasini tasdiqlaydi.",
        formulaOrRule: "SmartBLAST Identity ≥ 75% → Tasdiqlangan funksional gen",
        visualCue:
          "Asosiy ORF1 dan o‘ngdagi 3D etalon oqsilga yashil tasdiqlash lazer nuri ulanadi.",
        resultMessage:
          "Gen annotatsiyasi tasdiqlandi! ORF1 haqiqiy funksional oqsil-kodlovchi gen ekani isbotlandi.",
        visualStage: 1.0,
      },
    ],
    computeMetrics: (stage, params, mode) => {
      const minOrfNt = params.minOrfNt ?? 150;
      const blastCutoff = params.blastCutoff ?? 75;
      const totalRaw = mode === "bact-11" ? 18 : mode === "mito-2" ? 12 : 14;
      const surviving = Math.max(1, Math.round(totalRaw * clamp(1.15 - minOrfNt / 480, 0.12, 1)));
      const topOrfAa = mode === "bact-11" ? 368 : mode === "mito-2" ? 295 : 342;
      const smartMatch = clamp(Math.round(62 + stage * 34 - (blastCutoff > 85 ? 4 : 0)), 45, 98);
      return [
        {
          label: "Saralangan ORF lar",
          value: `${stage < 0.4 ? totalRaw : surviving}`,
          unit: `/ ${totalRaw} ta`,
          status: surviving <= 5 ? "optimal" : "active",
        },
        { label: "Eng uzun ORF (ORF1)", value: `${topOrfAa}`, unit: "aa", status: "optimal" },
        {
          label: "SmartBLAST mosligi",
          value: stage >= 0.85 ? `${smartMatch}` : "—",
          unit: stage >= 0.85 ? "%" : "",
          status: smartMatch >= blastCutoff ? "optimal" : "warning",
        },
        {
          label: "Minimal chegara",
          value: `${minOrfNt}`,
          unit: "nt",
          status: minOrfNt >= 150 ? "optimal" : "warning",
        },
      ];
    },
  },

  /* ==========================================================================
   * LAB 5 — Ko‘p martalik tekislash (MSA) va MEGA X Filogenetika
   * ========================================================================== */
  {
    labId: "bioinf-lab-5",
    order: 5,
    code: "L05",
    shortTitle: "MSA va filogenetik daraxt",
    sceneType: "msa-phylogeny",
    reactionTitle: "Ko‘p martalik tekislash (MSA) va MEGA X filogenetik daraxt qurish",
    reactionSummary:
      "5 ta umurtqali organizmning gomologik ketma-ketliklarini juftlik masofasidan boshlab Clustal Omega tekislash, konservativ domenlar, MEGA X daraxt qurish va Bootstrap sinovigacha 6 bosqichda tahlil qiling.",
    equipmentLabel: "Clustal Omega • MEGA X Filogenetika Stendi",
    inspectHint:
      "Chapdagi MSA konservativ ustunlarini yoki o‘ngdagi filogenetik daraxt tugunlarini bosing.",
    modesLabel: "Filogenetik daraxt usuli",
    modes: [
      {
        id: "NJ",
        label: "Neighbor-Joining (NJ)",
        shortDesc: "Evolyutsion masofa matritsasi asosida tezkor klasterlash",
      },
      {
        id: "ML",
        label: "Maximum Likelihood (ML)",
        shortDesc: "Ehtimollik modeli bo‘yicha eng aniq topologiya",
      },
      {
        id: "UPGMA",
        label: "UPGMA (Molekulyar soat)",
        shortDesc: "Barcha shoxlarda bir xil evolyutsiya tezligi farazi",
      },
    ],
    defaultMode: "NJ",
    legend: [
      {
        color: "#10B981",
        label: "Konservativ ustun (*)",
        meaning: "Barcha 5 turda 100% saqlangan muhim qoldiq",
      },
      {
        color: "#38BDF8",
        label: "Evolyutsion shoxlar",
        meaning: "Uzunligi nukleotid almashinuviga proporsional",
      },
      {
        color: "#F59E0B",
        label: "Ajdod tuguni (Root)",
        meaning: "Barcha 5 taksonning umumiy evolyutsion ildizi",
      },
      {
        color: "#22D3EE",
        label: "Bootstrap tugunlari",
        meaning: "Shox barqarorligi (≥70% ishonchli)",
      },
    ],
    conclusion:
      "MSA progressiv tekislash (Clustal Omega) va MEGA X filogenetik tahlili yakunlandi: konservativ ustunlar funksional markazlarni ko‘rsatsa, bootstrap qiymatlari evolyutsion shoxlanish ishonchliligini tasdiqlaydi.",
    params: [
      {
        key: "gapPenalty",
        label: "Gap (bo‘shliq) jarimasi",
        unit: "ball",
        min: 2,
        max: 16,
        step: 1,
        defaultValue: 10,
        helpText: "Tekislashda indel (bo‘shliq) kiritish narxi.",
      },
      {
        key: "evoDivergence",
        label: "Evolyutsion masofa (d)",
        unit: "×0.01",
        min: 10,
        max: 90,
        step: 5,
        defaultValue: 35,
        helpText: "Shox uzunligini o‘zgartirib turlar orasidagi evolyutsion uzoqlikni kuzating.",
      },
      {
        key: "bootstrapReps",
        label: "Bootstrap takrorlari",
        unit: "×100",
        min: 1,
        max: 10,
        step: 1,
        defaultValue: 5,
        helpText: "Qayta tanlash (resampling) takrorlari soni (500–1000 tavsiya etiladi).",
      },
    ],
    steps: [
      {
        id: "l5-s1",
        index: 1,
        title: "5 ta gomologik ketma-ketlikni kiritish",
        actionLabel: "FASTA to‘plamini yuklash",
        reagentOrTool: "Multi-FASTA (5 takson)",
        description: "Inson, shimpanze, sichqon, tovuq va zebra-baliq gomologlari kiritiladi.",
        mechanism:
          "Tekislashdan oldin turli organizmlardagi ketma-ketliklar indel (qo‘shilish/yo‘qolish) sababli o‘zaro siljigan holatda bo‘ladi.",
        formulaOrRule: "N = 5 takson → N(N-1)/2 = 10 ta juftlik solishtiruvi",
        visualCue:
          "Chap tomonda 5 qatorli 3D bloklar hali tekislanmagan, siljigan holatda ko‘rinadi.",
        resultMessage: "5 ta takson yuklandi: juftlik masofa matritsasini hisoblashga tayyor.",
        visualStage: 0.16,
      },
      {
        id: "l5-s2",
        index: 2,
        title: "Juftlik masofa matritsasi va Guide Tree",
        actionLabel: "Yo‘naltiruvchi daraxt qurish",
        reagentOrTool: "k-tuple Pairwise Matrix",
        description:
          "Barcha juftliklar o‘xshashligi hisoblanib progressiv tekislash tartibi belgilanadi.",
        mechanism:
          "Clustal algoritmi avval eng yaqin ikki turni (Inson–Shimpanze), so‘ngra keyingi yaqin turlarni bosqichma-bosqich birlashtiradi.",
        formulaOrRule: "p-distance = N_farq / N_jami",
        visualCue: "MSA bloklari tartiblana boshlaydi va o‘ngda ildiz (Root) tuguni paydo bo‘ladi.",
        resultMessage: "Juftlik masofa matritsasi va yo‘naltiruvchi daraxt (Guide Tree) yaratildi.",
        visualStage: 0.34,
      },
      {
        id: "l5-s3",
        index: 3,
        title: "Progressiv MSA tekislash (Clustal Omega)",
        actionLabel: "Ustunma-ustun tekislash",
        reagentOrTool: "Clustal Omega HMM Profile",
        description:
          "Optimal bo‘shliqlar (gap) kiritilib barcha gomologik pozitsiyalar bitta ustunga keltiriladi.",
        mechanism:
          "Yashirin Markov modellari (HMM) profil-profil tekislash orqali o‘xshash strukturaviy va funksional bloklarni aniq ustunlarga jamlaydi.",
        formulaOrRule: "Belgilar: (*) 100% mos, (:) kuchli o‘xshash, (.) zaif",
        visualCue: "Chapdagi barcha 5 qator tekis vertikal ustunlarga qulflanib, tartibga keladi.",
        resultMessage:
          "Ko‘p martalik tekislash bajarildi: barcha 5 ketma-ketlik ustunma-ustun moslashtirildi.",
        visualStage: 0.52,
      },
      {
        id: "l5-s4",
        index: 4,
        title: "Konservativ motivlarni ajratish",
        actionLabel: "Konservativ ustunlarni yoritish",
        reagentOrTool: "Conservation Entropy (Shannon)",
        description:
          "Evolyutsiya davomida o‘zgarmay saqlangan muhim funksional ustunlar ajratiladi.",
        mechanism:
          "Tabiiy tanlanish (purifying selection) oqsilning faol markazidagi mutatsiyalarni yo‘qotadi, shuning uchun 100% konservativ ustunlar eng muhim qoldiqlarni ko‘rsatadi.",
        formulaOrRule: "H(i) = -Σ p_a · log₂(p_a) → 0 (100% konservativ)",
        visualCue: "Yorqin zumrad rangli konservativ ustunlar oldinga chiqib alohida nurlanadi.",
        resultMessage:
          "Konservativ domenlar aniqlandi: faol markaz qoldiqlari barcha 5 turda saqlangan.",
        visualStage: 0.7,
      },
      {
        id: "l5-s5",
        index: 5,
        title: "MEGA X da 3D Filogenetik daraxt qurish",
        actionLabel: "NJ / ML daraxtini o‘stirish",
        reagentOrTool: "MEGA X (Jukes–Cantor / JTT)",
        description:
          "Tekislangan matritsa asosida kladalar va evolyutsion shox uzunliklari quriladi.",
        mechanism:
          "Neighbor-Joining minimal umumiy shox uzunligini izlaydi; Maximum Likelihood esa almashinuv modeli (JTT/WAG) bo‘yicha eng ehtimolli daraxtni hisoblaydi.",
        formulaOrRule: "d = -3/4 · ln(1 - 4/3 · p)  (Jukes–Cantor)",
        visualCue:
          "O‘ng tomonda ildizdan 5 ta takson barglarigacha 3D filogenetik shoxlar o‘sib chiqadi.",
        resultMessage:
          "Filogenetik daraxt qurildi: sutemizuvchilar (Inson, Shimpanze, Sichqon) yagona kladani tashkil etdi.",
        visualStage: 0.86,
      },
      {
        id: "l5-s6",
        index: 6,
        title: "Bootstrap qayta tanlash va ishonchlilik",
        actionLabel: "Bootstrap sinovini yakunlash",
        reagentOrTool: "Bootstrap Resampling (500–1000×)",
        description:
          "MSA ustunlaridan tasodifiy qayta tanlash orqali har bir shoxning barqarorligi baholanadi.",
        mechanism:
          "Har bir ichki tugun 500–1000 ta takroriy daraxtning necha foizida saqlanib qolishi hisoblanadi: ≥70% ishonchli, ≥90% juda kuchli qo‘llab-quvvatlashdir.",
        formulaOrRule: "Bootstrap ≥ 70% (Ishonchli) | ≥ 90% (Yuqori barqaror)",
        visualCue:
          "Ichki klada tugunlari yorqin firuzarang halqa bilan tasdiqlanib to‘liq daraxt barqarorlashadi.",
        resultMessage:
          "Bootstrap sinovi tugadi: asosiy evolyutsion shoxlanish statistik jihatdan ishonchli!",
        visualStage: 1.0,
      },
    ],
    computeMetrics: (stage, params, mode) => {
      const gapPenalty = params.gapPenalty ?? 10;
      const evoDiv = params.evoDivergence ?? 35;
      const bootReps = (params.bootstrapReps ?? 5) * 100;
      const conserved = clamp(Math.round((88 - evoDiv * 0.62) * (0.35 + stage * 0.65)), 18, 96);
      const bootstrap = clamp(
        Math.round(
          58 +
            (params.bootstrapReps ?? 5) * 3.1 +
            (mode === "ML" ? 6 : mode === "NJ" ? 3 : -4) -
            evoDiv * 0.12,
        ),
        52,
        99,
      );
      const meanDist = ((evoDiv / 100) * (0.45 + stage * 0.55)).toFixed(2);
      const gaps = Math.max(1, Math.round((18 - gapPenalty) * 0.9 * stage));
      return [
        {
          label: "Konservativ ustunlar",
          value: `${conserved}`,
          unit: "%",
          status: conserved >= 65 ? "optimal" : conserved >= 45 ? "active" : "warning",
        },
        {
          label: "Bootstrap qo‘llovi",
          value: stage >= 0.85 ? `${bootstrap}` : "—",
          unit: stage >= 0.85 ? `% (${bootReps})` : "",
          status: bootstrap >= 80 ? "optimal" : "warning",
        },
        {
          label: "O‘rtacha masofa (d)",
          value: meanDist,
          unit: "s/site",
          status: Number(meanDist) <= 0.45 ? "optimal" : "active",
        },
        {
          label: "Kiritilgan bo‘shliqlar",
          value: `${gaps}`,
          unit: "indel",
          status: gaps <= 6 ? "optimal" : "active",
        },
      ];
    },
  },

  /* ==========================================================================
   * LAB 6 — Biologik makromolekulalarni 3D vizuallashtirish (4HHB Gemoglobin)
   * ========================================================================== */
  {
    labId: "bioinf-lab-6",
    order: 6,
    code: "L06",
    shortTitle: "Makromolekula 3D (4HHB)",
    sceneType: "macromolecule-3d",
    reactionTitle: "Gemoglobin tetrameri (4HHB): 3D vizuallashtirish va O₂ kooperativ bog‘lanishi",
    reactionSummary:
      "4 ta globin subbirligi (α₁, α₂, β₁, β₂), 4 ta temir-gem (Fe²⁺) markazi va kislorod (O₂) ning allosterik T→R bog‘lanish reaksiyasini Cartoon, Ball-and-Stick hamda Molecular Surface modellarida 6 bosqichda o‘rganing.",
    equipmentLabel: "PDB 4HHB • 3D Molekulyar Vizualizator",
    inspectHint:
      "α₁/α₂ yoki β₁/β₂ zanjirlarini, oltin-qizil gem (Fe²⁺) diskini yoki O₂ molekulasini bosing.",
    modesLabel: "3D tasvirlash modeli",
    modes: [
      {
        id: "cartoon",
        label: "Cartoon (Lenta)",
        shortDesc: "α-spiral va globin domen arxitekturasi",
      },
      {
        id: "ball-stick",
        label: "Ball & Stick",
        shortDesc: "Atom sharlari va kovalent bog‘lar tafsiloti",
      },
      {
        id: "surface",
        label: "Molecular Surface",
        shortDesc: "Erituvchiga ochiq sirt qobig‘i va cho‘ntak",
      },
    ],
    defaultMode: "cartoon",
    legend: [
      {
        color: "#38BDF8",
        label: "α₁ / α₂ zanjirlar",
        meaning: "141 aminokislotali alfa-globin subbirliklari",
      },
      {
        color: "#10B981",
        label: "β₁ / β₂ zanjirlar",
        meaning: "146 aminokislotali beta-globin subbirliklari",
      },
      {
        color: "#F59E0B",
        label: "Gem (Porfirin + Fe²⁺)",
        meaning: "Kislorodni bog‘lovchi prostetik guruh",
      },
      {
        color: "#F43F5E",
        label: "Kislorod (O₂)",
        meaning: "Fe²⁺ ioniga qaytar bog‘lanuvchi ligand",
      },
    ],
    conclusion:
      "Gemoglobin 4HHB tetramerining to‘rtlamchi strukturasi, Cartoon/Ball-Stick/Surface tasvirlari, kooperativ O₂ bog‘lanishi (Hill n ≈ 2.8) hamda Bor effekti (pH ta’siri) to‘liq o‘rganildi.",
    params: [
      {
        key: "pO2",
        label: "Kislorod parsial bosimi (pO₂)",
        unit: "mmHg",
        min: 10,
        max: 100,
        step: 5,
        defaultValue: 85,
        helpText: "O‘pkada ~100 mmHg (to‘yinish >96%), mushak to‘qimasida ~25–40 mmHg.",
      },
      {
        key: "bloodPh",
        label: "Qon muhiti pH (Bor effekti)",
        unit: "pH",
        min: 6.8,
        max: 7.6,
        step: 0.1,
        defaultValue: 7.4,
        helpText: "pH pasayganda (kislotali to‘qimada) O₂ osonroq ajralib chiqadi.",
      },
      {
        key: "explodeFactor",
        label: "Subbirliklarni yoyish (Explode)",
        unit: "%",
        min: 0,
        max: 100,
        step: 5,
        defaultValue: 0,
        helpText: "α₁, α₂, β₁, β₂ zanjirlarini fazoda ajratib ichki gem cho‘ntagiga qarang.",
      },
    ],
    steps: [
      {
        id: "l6-s1",
        index: 1,
        title: "4HHB atom koordinatalarini yuklash",
        actionLabel: "Deoksigemoglobinni yig‘ish",
        reagentOrTool: "RCSB PDB 4HHB (1.74 Å)",
        description: "Inson deoksigemoglobinining to‘rtlamchi α₂β₂ tetrameri T-holatda tiklanadi.",
        mechanism:
          "Har bir subbirlik 8 ta α-spiraldan (A–H) iborat myoglobin-tipidagi globin buklanishiga ega bo‘lib, gidrofob aloqalar bilan tetramerga birikadi.",
        formulaOrRule: "Hb = α₂β₂ (574 aa, Mw ≈ 64.5 kDa, T-state)",
        visualCue:
          "2 ta moviy α-zanjir va 2 ta zumrad β-zanjir simmetrik tetramer shaklida ko‘rinadi.",
        resultMessage: "PDB 4HHB yuklandi: 4 ta globin subbirligi dastlabki T (tense) holatda.",
        visualStage: 0.16,
      },
      {
        id: "l6-s2",
        index: 2,
        title: "Prostetik Gem (Protoporfirin IX) markazlari",
        actionLabel: "4 ta Gem va Fe²⁺ ni ajratish",
        reagentOrTool: "Heme-b + His F8 (Proksimal)",
        description:
          "Har bir subbirlik cho‘ntagidagi porfirin halqasi va markaziy Fe²⁺ ioni faollashadi.",
        mechanism:
          "Ikki valentli temir (Fe²⁺) 4 ta porfirin azoti va 5-koordinatsion bog‘da proksimal Gistidin (His F8) bilan bog‘langan; 6-o‘rin O₂ uchun bo‘sh turadi.",
        formulaOrRule: "Fe²⁺ (Porfirin N₄) — His F8  [6-o‘rin: bo‘sh]",
        visualCue:
          "Har bir subbirlik ichida oltin porfirin diski va qizil Fe²⁺ shari yorqin yonadi.",
        resultMessage: "4 ta gem markazi aniqlandi: har bir Fe²⁺ bitta O₂ bog‘lashga tayyor.",
        visualStage: 0.34,
      },
      {
        id: "l6-s3",
        index: 3,
        title: "Birinchi O₂ bog‘lanishi va initsiatsiya",
        actionLabel: "1-kislorodni Fe²⁺ ga yaqinlashtirish",
        reagentOrTool: "pO₂ Gradient + Distal His E7",
        description:
          "Kislorod molekulalari gem cho‘ntagiga yaqinlashadi va birinchi Fe²⁺ ga birikadi.",
        mechanism:
          "O₂ birikkach, Fe²⁺ atomining radiusi kichrayib porfirin tekisligiga tortiladi va His F8 orqali F-spiralni siljitadi.",
        formulaOrRule: "Hb + O₂ ⇌ Hb(O₂)₁  (K₁ — boshlang‘ich bosqich)",
        visualCue: "Qizil ikki atomli O₂ molekulalari paydo bo‘lib birinchi gem markaziga qo‘nadi.",
        resultMessage: "Birinchi O₂ bog‘landi! Subbirliklararo tuz ko‘priklari bo‘shasha boshladi.",
        visualStage: 0.52,
      },
      {
        id: "l6-s4",
        index: 4,
        title: "Kooperativ T → R allosterik o‘tish",
        actionLabel: "Tetramerni R-holatga o‘tkazish",
        reagentOrTool: "Allosterik Kooperativlik (n ≈ 2.8)",
        description:
          "α₁β₁ va α₂β₂ juftliklari ~15° burilib, qolgan gem markazlarining O₂ ga yaqinligi 300× oshadi.",
        mechanism:
          "Ijobiy kooperativlik tufayli gemoglobin kislorod to‘yinish egri chizig‘i giperbolik emas, S-simon (sigmoidal) shaklga ega bo‘ladi.",
        formulaOrRule: "Y(O₂) = (pO₂)^n / ((pO₂)^n + (P₅₀)^n),  n ≈ 2.8",
        visualCue:
          "Tetramer ixchamlashib 15° burchakka buriladi va qolgan O₂ lar birin-ketin bog‘lanadi.",
        resultMessage:
          "T → R o‘tish sodir bo‘ldi! Oksigemoglobin faol kislorod tashish holatiga kirdi.",
        visualStage: 0.7,
      },
      {
        id: "l6-s5",
        index: 5,
        title: "Bor effekti (pH va to‘qimada O₂ ajralishi)",
        actionLabel: "pH ta’sirini tekshirish",
        reagentOrTool: "Bohr Effect (H⁺ / CO₂)",
        description:
          "Muhit pH slayderini 7.4 dan 7.0 ga tushirsangiz, P₅₀ ortib O₂ to‘qimalarga ajraladi.",
        mechanism:
          "Faol mushaklarda sut kislotasi va CO₂ ko‘payib pH pasayadi; protonlangan gistidinlar T-holatni barqarorlashtirib O₂ ni to‘qimaga uzatadi.",
        formulaOrRule: "Hb(O₂)₄ + H⁺ ⇌ HHb⁺ + 4 O₂ (pH↓ → P₅₀↑)",
        visualCue:
          "pH yoki pO₂ slayderini siljitsangiz O₂ molekulalari jonli ravishda Fe²⁺ dan ajraladi/ulanadi.",
        resultMessage:
          "Bor effekti faol: o‘pka (pH 7.4, 100 mmHg) va to‘qima (pH 7.0, 30 mmHg) farqini sinab ko‘ring.",
        visualStage: 0.86,
      },
      {
        id: "l6-s6",
        index: 6,
        title: "Cartoon / Ball-Stick / Surface qiyosiy tahlil",
        actionLabel: "3D modellarni taqqoslash",
        reagentOrTool: "3D Molecular Representation",
        description:
          "O‘ngdagi 3D rejim tugmalari bilan Cartoon, Ball & Stick va Surface ko‘rinishlarini solishtiring.",
        mechanism:
          "Cartoon ikkilamchi spiral arxitekturasini, Ball & Stick kovalent bog‘larni, Surface esa suv va ligandlar kiruvchi cho‘ntak shaklini ko‘rsatadi.",
        formulaOrRule: "4HHB (X-ray) ↔ AlphaFold DB / SWISS-MODEL",
        visualCue:
          "To‘liq to‘yingan oksigemoglobin barcha 4 O₂ bilan barqaror aylanadi; 'Ajratish' tugmasini sinang.",
        resultMessage:
          "4HHB 3D vizuallashtirish laboratoriyasi yakunlandi! Barcha 3 tasvirlash rejimini sinab ko‘ring.",
        visualStage: 1.0,
      },
    ],
    computeMetrics: (stage, params) => {
      const pO2 = params.pO2 ?? 85;
      const ph = params.bloodPh ?? 7.4;
      const p50 = 26.8 + (7.4 - ph) * 28;
      const nHill = 2.8;
      const satRaw = (Math.pow(pO2, nHill) / (Math.pow(pO2, nHill) + Math.pow(p50, nHill))) * 100;
      const saturation = clamp(Math.round(satRaw * (0.18 + stage * 0.82)), 4, 99);
      const boundO2 = Math.min(4, Math.round((saturation / 100) * 4));
      const stateLabel = saturation >= 65 ? "R-holat (Oksi)" : "T-holat (Deoksi)";
      return [
        {
          label: "O₂ to‘yinishi (sO₂)",
          value: `${saturation}`,
          unit: "%",
          status: saturation >= 75 ? "optimal" : saturation >= 45 ? "active" : "warning",
        },
        {
          label: "Bog‘langan O₂",
          value: `${boundO2} / 4`,
          unit: "Fe²⁺",
          status: boundO2 >= 3 ? "optimal" : "active",
        },
        {
          label: "Konformatsiya",
          value: stateLabel,
          unit: "",
          status: saturation >= 65 ? "optimal" : "active",
        },
        {
          label: "Yarim to‘yinish (P₅₀)",
          value: p50.toFixed(1),
          unit: "mmHg",
          status: p50 <= 30 ? "optimal" : "warning",
        },
      ];
    },
  },

  /* ==========================================================================
   * LAB 7 — PDB, UniProtKB va Modeller Gomologik Modellashtirish
   * ========================================================================== */
  {
    labId: "bioinf-lab-7",
    order: 7,
    code: "L07",
    shortTitle: "PDB, UniProt va Modeller",
    sceneType: "pdb-homology",
    reactionTitle: "UniProt, PDB (mmCIF) va Modeller gomologik modellashtirish reaksiyasi",
    reactionSummary:
      "UniProtKB dan nishon ketma-ketlikni olishdan boshlab, PDB shablonini tanlash, fazoviy cheklovlarni (spatial restraints) ulash, halqa (loop) optimizatsiyasi, S–S disulfid ko‘prigi va DOPE/GA341 bahosigacha 6 bosqichda bajaring.",
    equipmentLabel: "UniProtKB • PDB • Modeller 3D Reaktor",
    inspectHint:
      "Moviy PDB shablonini, oltin nishon zanjirini, yashil cheklov prujinalarini yoki S–S ko‘prikni bosing.",
    modesLabel: "Modellashtirish strategiyasi",
    modes: [
      {
        id: "single",
        label: "Bitta shablon (Single)",
        shortDesc: "Eng yuqori o‘xshashlikli bitta PDB kristall asosida",
      },
      {
        id: "multi",
        label: "Ko‘p shablon (Multi)",
        shortDesc: "Bir nechta PDB shablonlarni birlashtirib aniqlikni oshirish",
      },
      {
        id: "loop-refine",
        label: "Loop Refinement",
        shortDesc: "O‘zgaruvchan tashqi halqalarni ab initio optimallashtirish",
      },
    ],
    defaultMode: "multi",
    legend: [
      {
        color: "#38BDF8",
        label: "PDB Shablon (Template)",
        meaning: "Rentgen/Cryo-EM bilan tasdiqlangan etalon 3D karkas",
      },
      {
        color: "#F59E0B",
        label: "Nishon (Target) zanjir",
        meaning: "Yangi qurilayotgan gomologik 3D model",
      },
      {
        color: "#10B981",
        label: "Fazoviy cheklovlar",
        meaning: "Atomlararo masofa va burchak prujinalari",
      },
      {
        color: "#FEF08A",
        label: "S–S Disulfid ko‘prik",
        meaning: "Ikki sistein (Cys) orasidagi kovalent bog‘",
      },
    ],
    conclusion:
      "Modeller tamoyili bo‘yicha gomologik modellashtirishning barcha 6 bosqichi bajarildi: shablon–nishon o‘xshashligi >30% bo‘lganda fazoviy cheklovlar yuqori sifatli (GA341 > 0.7, past DOPE) 3D model yaratadi.",
    params: [
      {
        key: "seqIdentity",
        label: "Shablon–Nishon o‘xshashligi",
        unit: "%",
        min: 20,
        max: 95,
        step: 5,
        defaultValue: 68,
        helpText: "30% dan past — 'twilight zone'; >50% — yuqori aniqlikli gomologik model.",
      },
      {
        key: "restraintWeight",
        label: "Fazoviy cheklov (Restraint)",
        unit: "%",
        min: 20,
        max: 100,
        step: 5,
        defaultValue: 85,
        helpText:
          "Shablon koordinatalaridan olinadigan masofa va dihedral burchak cheklovlari kuchi.",
      },
      {
        key: "minSteps",
        label: "Energiya minimizatsiyasi",
        unit: "qadam",
        min: 100,
        max: 1000,
        step: 100,
        defaultValue: 500,
        helpText: "Konjugat gradient va molekulyar dinamika iteratsiyalari soni.",
      },
    ],
    steps: [
      {
        id: "l7-s1",
        index: 1,
        title: "UniProtKB dan nishon (Target) olish",
        actionLabel: "Nishon ketma-ketlikni yuklash",
        reagentOrTool: "UniProtKB / FASTA",
        description:
          "3D strukturasi hali noma’lum bo‘lgan nishon oqsilning aminokislota ketma-ketligi yuklanadi.",
        mechanism:
          "UniProtKB yozuvidan signal peptidi, faol qoldiqlar va disulfid bog‘lanish pozitsiyalari (Cys6–Cys18) oldindan o‘qib olinadi.",
        formulaOrRule: "Target FASTA → PIR format (.ali) Modeller uchun",
        visualCue:
          "Oltin rangli nishon zanjiri moviy shablondan alohida, hali moslashmagan holatda turadi.",
        resultMessage:
          "Nishon ketma-ketlik tayyor: PDB bazasidan optimal shablon qidirishga o‘tilmoqda.",
        visualStage: 0.16,
      },
      {
        id: "l7-s2",
        index: 2,
        title: "wwPDB dan shablon (Template) va mmCIF tahlili",
        actionLabel: "Yuqori aniqlikli PDB shablon tanlash",
        reagentOrTool: "wwPDB • mmCIF/PDBx (<2.0 Å)",
        description:
          "BLAST/HHpred yordamida eng yuqori o‘xshashlik va past rezolyutsiyali PDB kristall tanlanadi.",
        mechanism:
          "PDB va zamonaviy mmCIF fayllarida har bir atomning X, Y, Z koordinatasi, B-faktor (harakatchanlik) va aniqlik (Å) saqlanadi.",
        formulaOrRule: "Shablon mezoni: Identity > 30%, Resolution < 2.2 Å",
        visualCue:
          "Moviy shaffof PDB shablon karkasi yorqinlashib etalon koordinata o‘qlarini ko‘rsatadi.",
        resultMessage:
          "1.8 Å aniqlikli PDB shablon tanlandi va nishon bilan tekislash (align2d) tayyor.",
        visualStage: 0.34,
      },
      {
        id: "l7-s3",
        index: 3,
        title: "Fazoviy cheklovlarni (Spatial Restraints) ulash",
        actionLabel: "Masofa va burchak prujinalarini yoqish",
        reagentOrTool: "Modeller Probability Density Function",
        description:
          "Shablon atomlari orasidagi masofalar nishon zanjiriga elastik cheklov sifatida uzatiladi.",
        mechanism:
          "Modeller har bir Cα–Cα masofa va φ/ψ dihedral burchak uchun Gauss ehtimollik taqsimotini (PDF) tuzib, barcha cheklovlarni bir vaqtda qanoatlantiradi.",
        formulaOrRule: "F(R) = -ln P(R) = Σ -ln p_i(f_i) → min",
        visualCue:
          "Yashil elastik cheklov nurlari shablondan nishon zanjiriga ulanib uni o‘ziga torta boshlaydi.",
        resultMessage:
          "Fazoviy cheklovlar ishga tushdi: nishon zanjiri shablon karkasiga faol tortilmoqda.",
        visualStage: 0.52,
      },
      {
        id: "l7-s4",
        index: 4,
        title: "Halqalar (Loop) va yon zanjir optimizatsiyasi",
        actionLabel: "Loop Refinement ni bajarish",
        reagentOrTool: "Modeller LoopModel + Rotamer Library",
        description:
          "Shablonda mosligi past bo‘lgan tashqi halqalar (11–15 qoldiqlar) qayta bukiladi.",
        mechanism:
          "Karkas (backbone) ko‘chirilgach, bo‘shliq (indel) tushgan halqalar va aminokislota yon zanjirlari rotamer kutubxonasi yordamida sterik to‘qnashuvsiz joylanadi.",
        formulaOrRule: "E_total = E_bond + E_angle + E_dihedral + E_vdW + E_elec",
        visualCue: "Nishon zanjirining o‘rta halqasi tekislanib, tebranishlar keskin kamayadi.",
        resultMessage:
          "Halqalar va yon zanjirlar optimallashtirildi: atomlararo sterik to‘qnashuvlar bartaraf etildi.",
        visualStage: 0.7,
      },
      {
        id: "l7-s5",
        index: 5,
        title: "S–S disulfid ko‘prigi va energiya minimizatsiyasi",
        actionLabel: "S–S ko‘prikni yopish",
        reagentOrTool: "Disulfide Patch + Conjugate Gradient",
        description:
          "Konservativ sisteinlar (Cys6–Cys18) orasida kovalent S–S bog‘ hosil bo‘lib struktura qulflanadi.",
        mechanism:
          "Disulfid bog‘lanish (S–S masofa ≈ 2.05 Å) uchlamchi strukturaning entropiyasini kamaytirib issiqlik barqarorligini oshiradi.",
        formulaOrRule: "Cys-SH + HS-Cys → Cys-S–S-Cys (d ≈ 2.05 Å)",
        visualCue:
          "Ikki sariq sistein qoldig‘i orasida yorqin oltin S–S kovalent ko‘prik hosil bo‘ladi.",
        resultMessage:
          "Disulfid ko‘prigi yopildi va konjugat gradient minimizatsiyasi energiyani tushirdi.",
        visualStage: 0.86,
      },
      {
        id: "l7-s6",
        index: 6,
        title: "DOPE, GA341 va Ramachandran validatsiyasi",
        actionLabel: "Model sifatini tasdiqlash",
        reagentOrTool: "DOPE • GA341 • PROCHECK",
        description:
          "Yakuniy 3D modelning statistik potensiali (DOPE), GA341 bahosi va RMSD og‘ishi tekshiriladi.",
        mechanism:
          "Eng past (eng manfiy) DOPE qiymati, GA341 > 0.7 va Ramachandran xaritasida >90% qulay hudud yuqori sifatli gomologik model mezonidir.",
        formulaOrRule: "Mezon: GA341 ≥ 0.70 | Rama Favored ≥ 92% | RMSD ≤ 1.5 Å",
        visualCue:
          "Nishon zanjiri shablon bilan minimal RMSD da ustma-ust tushib barqaror aylanadi.",
        resultMessage:
          "Gomologik model tasdiqlandi! Endi u molekulyar doking va strukturaviy tahlilga tayyor.",
        visualStage: 1.0,
      },
    ],
    computeMetrics: (stage, params, mode) => {
      const seqId = params.seqIdentity ?? 68;
      const minSteps = params.minSteps ?? 500;
      const modeBonus = mode === "multi" ? 0.06 : mode === "loop-refine" ? 0.09 : 0;
      const rmsd = clamp(
        Number(
          (
            4.2 -
            (seqId / 100) * 2.4 -
            stage * 1.15 -
            (minSteps / 1000) * 0.35 -
            modeBonus * 2
          ).toFixed(2),
        ),
        0.48,
        4.5,
      );
      const dope = Math.round(-4200 - seqId * 52 - stage * 3800 - minSteps * 1.4);
      const ga341 = clamp(
        Number((0.35 + (seqId / 100) * 0.38 + stage * 0.24 + modeBonus).toFixed(2)),
        0.3,
        1.0,
      );
      const ramaFavored = clamp(Math.round(74 + stage * 18 + (minSteps / 1000) * 6), 70, 99);
      return [
        {
          label: "Shablon bilan RMSD",
          value: rmsd.toFixed(2),
          unit: "Å",
          status: rmsd <= 1.5 ? "optimal" : rmsd <= 2.5 ? "active" : "warning",
        },
        {
          label: "DOPE energiya",
          value: dope.toLocaleString("en-US"),
          unit: "kcal",
          status: dope <= -9000 ? "optimal" : "active",
        },
        {
          label: "GA341 bahosi",
          value: ga341.toFixed(2),
          unit: "/ 1.0",
          status: ga341 >= 0.7 ? "optimal" : "warning",
        },
        {
          label: "Ramachandran maqbul",
          value: `${ramaFavored}`,
          unit: "%",
          status: ramaFavored >= 92 ? "optimal" : "active",
        },
      ];
    },
  },

  /* ==========================================================================
   * LAB 8 — Aminokislota ketma-ketligi bo‘yicha 3D struktura (AlphaFold / SWISS-MODEL)
   * ========================================================================== */
  {
    labId: "bioinf-lab-8",
    order: 8,
    code: "L08",
    shortTitle: "3D struktura taxlanishi (AlphaFold)",
    sceneType: "protein-folding",
    reactionTitle: "Oqsilning 3D fazoviy taxlanishi, AlphaFold pLDDT va issiqlik denaturatsiyasi",
    reactionSummary:
      "40 qoldiqli chiziqli polipeptidning ikkilamchi (α-spiral, β-burma) elementlardan gidrofob kollaps va nativ 3D globulagacha taxlanishini 6 bosqichda boshqaring; haroratni >70°C ga ko‘tarib denaturatsiyani sinang!",
    equipmentLabel: "SWISS-MODEL • AlphaFold2 3D Taxlanish Kamerasi",
    inspectHint: "Istalgan aminokislota qoldig‘ini yoki markazdagi oltin gidrofob yadroni bosing.",
    modesLabel: "Bashorat va rang shkalasi",
    modes: [
      {
        id: "alphafold",
        label: "AlphaFold (pLDDT)",
        shortDesc: "Ko‘k (>90 juda aniq) → Zarg‘aldoq (<50 tartibsiz)",
      },
      {
        id: "swiss",
        label: "SWISS-MODEL (QMEAN)",
        shortDesc: "Zumrad (yuqori sifat) → Qizil (past ishonch)",
      },
      {
        id: "hydro",
        label: "Gidrofob / Gidrofil",
        shortDesc: "Oltin (ichki qutbsiz) ↔ Moviy (tashqi qutbli)",
      },
    ],
    defaultMode: "alphafold",
    legend: [
      {
        color: "#2563EB",
        label: "pLDDT > 90 (Ko‘k)",
        meaning: "AlphaFold juda yuqori ishonchlilikdagi spiral/yadro",
      },
      { color: "#38BDF8", label: "pLDDT 70–90", meaning: "Ishonchli karkas (backbone) bashorati" },
      {
        color: "#F59E0B",
        label: "Gidrofob yadro",
        meaning: "Suvdan qochuvchi qutbsiz yon zanjirlar markazi",
      },
      {
        color: "#F97316",
        label: "Past pLDDT / Denat.",
        meaning: "Yoyilgan yoki issiqlikdan buzilgan hudud",
      },
    ],
    conclusion:
      "Anfinsen tamoyili va zamonaviy AI struktura bashorati (AlphaFold2 pLDDT, SWISS-MODEL GMQE) o‘rganildi: 3D shakl ketma-ketlikda kodlangan, biroq yuqori harorat (>70°C) yoki ekstremal pH uni denaturatsiya qiladi.",
    params: [
      {
        key: "temperature",
        label: "Muhit harorati (T)",
        unit: "°C",
        min: 20,
        max: 95,
        step: 1,
        defaultValue: 37,
        helpText:
          "37°C — optimal; 75–95°C ga suring va 3D oqsilning jonli ochilib ketishini (denaturatsiya) ko‘ring!",
      },
      {
        key: "solventPh",
        label: "Bufer eritma pH",
        unit: "pH",
        min: 3.0,
        max: 11.0,
        step: 0.5,
        defaultValue: 7.2,
        helpText: "Kuchli kislota (pH 3) yoki ishqor (pH 11) ion bog‘larini buzadi.",
      },
      {
        key: "hydroDrive",
        label: "Gidrofob kollaps kuchi",
        unit: "%",
        min: 20,
        max: 100,
        step: 5,
        defaultValue: 85,
        helpText: "Gidrofob qoldiqlarning markazga tortilish termodinamik intensivligi.",
      },
    ],
    steps: [
      {
        id: "l8-s1",
        index: 1,
        title: "Birlamchi chiziqli polipeptid (Random Coil)",
        actionLabel: "Yoyilgan zanjirni joylashtirish",
        reagentOrTool: "Anfinsen Termodinamik Gipotezasi",
        description:
          "40 ta aminokislotadan iborat chiziqli polipeptid suvli muhitda erkin holatda boshlanadi.",
        mechanism:
          "Anfinsen tajribasiga ko‘ra, oqsilning nativ 3D tuzilishini belgilovchi barcha axborot uning birlamchi aminokislota ketma-ketligida mujassam.",
        formulaOrRule: "1°-ketma-ketlik → 2° → 3° (ΔG_folding < 0)",
        visualCue:
          "Zanjir gorizontal yoyilgan holda ko‘rinadi, inersiya radiusi (Rg) maksimal (~22 Å).",
        resultMessage:
          "Birlamchi polipeptid tayyor: taxlanish voronkasi (folding funnel) boshlanmoqda.",
        visualStage: 0.14,
      },
      {
        id: "l8-s2",
        index: 2,
        title: "Ikkilamchi yadrolanish: α-spiral (i → i+4)",
        actionLabel: "α-spiral H-bog‘larini hosil qilish",
        reagentOrTool: "Mahalliy Vodorod Bog‘lari",
        description:
          "N- va C-uchlardagi qoldiqlar o‘ramga kirib muntazam α-spirallarni shakllantiradi.",
        mechanism:
          "Har bir karbonil kislorodi (i) o‘zidan 4 qoldiq keyingi amid vodorodi (i+4) bilan H-bog‘ tuzib, 3.6 qoldiq/aylanali qattiq spiral hosil qiladi.",
        formulaOrRule: "α-spiral: C=O(i) ··· H-N(i+4), qadam = 5.4 Å",
        visualCue:
          "Zanjirning chap va o‘ng uchlari burilib ixcham silindrik spirallarga o‘rala boshlaydi.",
        resultMessage:
          "α-spiral uchastkalari shakllandi: mahalliy vodorod bog‘lari karkasni mustahkamladi.",
        visualStage: 0.34,
      },
      {
        id: "l8-s3",
        index: 3,
        title: "β-burma (β-hairpin) va oraliq holat",
        actionLabel: "β-burmani bukish",
        reagentOrTool: "Molten Globule Oraliq Bosqichi",
        description:
          "Markaziy 16–26 qoldiqlar teskari burilib, ikki spiralni birlashtiruvchi β-burmani tuzadi.",
        mechanism:
          "Molten globule (erigan globula) holatida ikkilamchi elementlar tayyor bo‘ladi, lekin yon zanjirlar hali zich joylashmagan bo‘ladi.",
        formulaOrRule: "Oraliq holat: 2° tayyor, 3° yon zanjirlar harakatchan",
        visualCue: "Markaziy qism bukilib ikki spiral bir-biriga yaqinlasha boshlaydi.",
        resultMessage:
          "Molten globule bosqichiga o‘tildi: ikkilamchi domenlar o‘zaro yaqinlashmoqda.",
        visualStage: 0.52,
      },
      {
        id: "l8-s4",
        index: 4,
        title: "Gidrofob kollaps va uchlamchi yadro",
        actionLabel: "Gidrofob yadroni yig‘ish",
        reagentOrTool: "Hydrophobic Effect (ΔS_water > 0)",
        description:
          "Val, Leu, Ile, Phe kabi qutbsiz qoldiqlar suvdan qochib markaziy yadroga yig‘iladi.",
        mechanism:
          "Qutbsiz guruhlar ichkariga yashiringach, atrofidagi tartibli suv qobig‘i ozod bo‘ladi va suv entropiyasi keskin oshib 3D taxlanishni barqarorlashtiradi.",
        formulaOrRule: "ΔG = ΔH - TΔS < 0  (Gidrofob kollaps)",
        visualCue:
          "Markazda shaffof oltin gidrofob yadro yorishadi va inersiya radiusi (Rg) keskin kichrayadi.",
        resultMessage: "Gidrofob kollaps yakunlandi! Oqsil ixcham uchlamchi globula shaklini oldi.",
        visualStage: 0.72,
      },
      {
        id: "l8-s5",
        index: 5,
        title: "AlphaFold2 pLDDT va SWISS-MODEL GMQE bahosi",
        actionLabel: "pLDDT ishonchliligini hisoblash",
        reagentOrTool: "AlphaFold2 Evoformer • SWISS-MODEL",
        description:
          "Har bir aminokislota uchun pLDDT (0–100) mahalliy koordinata ishonchliligi bo‘yaladi.",
        mechanism:
          "AlphaFold2 MSA koevulyutsion juftliklari va 3D e’tibor (IPA) orqali har bir qoldiqning pLDDT aniqligini hisoblaydi; >90 atomik aniqlikni bildiradi.",
        formulaOrRule: "pLDDT > 90 (Juda yuqori) | 70–90 (Ishonchli) | <50 (IDR)",
        visualCue:
          "Spiral va yadro qoldiqlari to‘q ko‘k (pLDDT > 90), moslashuvchan halqalar och moviy rangga kiradi.",
        resultMessage: "Nativ model tasdiqlandi: o‘rtacha pLDDT > 90 va GMQE > 0.85!",
        visualStage: 0.88,
      },
      {
        id: "l8-s6",
        index: 6,
        title: "Issiqlik denaturatsiyasi sinovi (T > 70°C)",
        actionLabel: "Barqarorlik chegarasini tekshirish",
        reagentOrTool: "Termal Barqarorlik (T_m ≈ 68°C)",
        description:
          "Endi harorat slayderini 85°C ga surib ko‘ring — kuchsiz bog‘lar uzilib oqsil ochilib ketadi!",
        mechanism:
          "Harorat erish nuqtasidan (T_m) oshganda kinetik tebranish energiyasi H-bog‘lar va gidrofob kuchlarni yengib, nativ strukturani qaytar/qaytmas buzadi.",
        formulaOrRule: "T > T_m (≈68°C) → H-bog‘ uzilishi → Denaturatsiya (Rg↑)",
        visualCue:
          "37°C da ixcham ko‘k globula; haroratni >75°C qilsangiz qizg‘ish rangga kirib yoyilib tebranadi!",
        resultMessage:
          "To‘liq taxlanish va barqarorlik sinovi tayyor! Harorat va pH slayderlarini o‘zgartirib tajriba qiling.",
        visualStage: 1.0,
      },
    ],
    computeMetrics: (stage, params) => {
      const temp = params.temperature ?? 37;
      const ph = params.solventPh ?? 7.2;
      const hydroDrive = params.hydroDrive ?? 85;
      const heatDenat = clamp((temp - 58) / 30, 0, 1);
      const phDenat = clamp((Math.abs(ph - 7.2) - 1.6) / 3.2, 0, 0.7);
      const effectiveFold = clamp(
        stage * (hydroDrive / 100) * (1 - heatDenat * 0.92 - phDenat * 0.55),
        0.05,
        1,
      );
      const plddt = clamp(Math.round(36 + effectiveFold * 60), 32, 97);
      const rg = (24.5 - effectiveFold * 11.8).toFixed(1);
      const gmqe = clamp(Number((0.32 + effectiveFold * 0.62).toFixed(2)), 0.25, 0.96);
      const stateText =
        heatDenat > 0.45
          ? "Denaturatsiya!"
          : effectiveFold > 0.72
            ? "Nativ globula"
            : "Oraliq holat";
      return [
        {
          label: "AlphaFold pLDDT",
          value: `${plddt}`,
          unit: "/ 100",
          status: plddt >= 85 ? "optimal" : plddt >= 65 ? "active" : "warning",
        },
        {
          label: "Inersiya radiusi (Rg)",
          value: rg,
          unit: "Å",
          status: Number(rg) <= 15.5 ? "optimal" : "warning",
        },
        {
          label: "SWISS GMQE",
          value: gmqe.toFixed(2),
          unit: "",
          status: gmqe >= 0.75 ? "optimal" : gmqe >= 0.55 ? "active" : "warning",
        },
        {
          label: "Holat",
          value: stateText,
          unit: `${temp}°C`,
          status: heatDenat > 0.45 ? "warning" : effectiveFold > 0.72 ? "optimal" : "active",
        },
      ];
    },
  },

  /* ==========================================================================
   * LAB 9 — RasMol va UCSF Chimera / ChimeraX da 1LYZ Lizotsim Tahlili
   * ========================================================================== */
  {
    labId: "bioinf-lab-9",
    order: 9,
    code: "L09",
    shortTitle: "RasMol va ChimeraX tahlili",
    sceneType: "rasmol-chimera",
    reactionTitle: "Lizotsim (1LYZ) faol markazini RasMol va UCSF ChimeraX da tahlil qilish",
    reactionSummary:
      "RasMol buyruqlari va ChimeraX spetsifikatorlarini qo‘llab, 1LYZ lizotsimning α/β domenlarini, Glu35 va Asp52 katalitik juftligini, Ångstrem masofa lazerini hamda H-bog‘lar tarmog‘ini 6 bosqichda o‘rganing.",
    equipmentLabel: "RasMol • UCSF ChimeraX 3D O‘lchov Stoli (1LYZ)",
    inspectHint: "Qizil Glu35, yashil Asp52, firuzarang masofa lazeri yoki α/β domenlarni bosing.",
    modesLabel: "RasMol / ChimeraX rang sxemasi",
    modes: [
      {
        id: "structure",
        label: "color structure",
        shortDesc: "α-spiral (pushti), β-qavat (oltin)",
      },
      {
        id: "hydrophobicity",
        label: "Hydrophobicity",
        shortDesc: "Gidrofob (to‘q sariq) ↔ Gidrofil (moviy)",
      },
      {
        id: "cpk",
        label: "CPK (Elementlar)",
        shortDesc: "Uglerod (kulrang), Azot (ko‘k), Kislorod (qizil)",
      },
    ],
    defaultMode: "structure",
    legend: [
      { color: "#EC4899", label: "α-domen (Chap)", meaning: "Spirallarga boy lizotsim bo‘lagi" },
      { color: "#F59E0B", label: "β-domen (O‘ng)", meaning: "Antiparallel β-qavatli bo‘lak" },
      { color: "#EF4444", label: "Glu35 / Asp52", meaning: "Katalitik proton donori va nukleofil" },
      {
        color: "#22D3EE",
        label: "Lazer o‘lchov (Å)",
        meaning: "ChimeraX `distance` va `hbonds` nurlari",
      },
    ],
    conclusion:
      "RasMol va UCSF ChimeraX buyruqlari (`open`, `color structure`, `select :35,52`, `distance`, `hbonds`, `surface`) yordamida 1LYZ fermenti faol markazining aniq geometrik tahlili bajarildi.",
    params: [
      {
        key: "cleftAperture",
        label: "Faol yoriq kengligi (Glu35↔Asp52)",
        unit: "Å",
        min: 3.8,
        max: 9.2,
        step: 0.2,
        defaultValue: 5.4,
        helpText: "Katalitik glikozid bog‘ini uzish uchun optimal oraliq 5.0–5.8 Å.",
      },
      {
        key: "hbondCutoff",
        label: "H-bog‘ aniqlash chegarasi",
        unit: "Å",
        min: 2.2,
        max: 4.0,
        step: 0.1,
        defaultValue: 3.2,
        helpText: "ChimeraX `hbonds` buyrug‘ida donor–akseptor maksimal masofasi (standart 3.2 Å).",
      },
      {
        key: "surfaceOpacity",
        label: "Sirt qobig‘i shaffofligi",
        unit: "%",
        min: 0,
        max: 80,
        step: 5,
        defaultValue: 25,
        helpText: "`surface` va `transparency` buyrug‘i yordamida tashqi qobiqni boshqaring.",
      },
    ],
    steps: [
      {
        id: "l9-s1",
        index: 1,
        title: "PDB 1LYZ strukturasini ochish (`open 1lyz`)",
        actionLabel: "1LYZ lizotsimni yuklash",
        reagentOrTool: "ChimeraX: open 1lyz",
        description:
          "Tovuq tuxumi lizotsimi (129 aa) karkas va ikki domenli ko‘rinishda yuklanadi.",
        mechanism:
          "Lizotsim bakteriya hujayra devoridagi peptidoglikan zanjirining β(1→4) glikozid bog‘ini gidroliz qiluvchi klassik fermentdir.",
        formulaOrRule: "open 1lyz; hide atoms; cartoon",
        visualCue:
          "Chapda α-domen, o‘ngda β-domen va ularning o‘rtasida chuqur substrat yorig‘i paydo bo‘ladi.",
        resultMessage:
          "1LYZ muvaffaqiyatli yuklandi: ikki domen orasidagi faol yoriq yaqqol ko‘rinmoqda.",
        visualStage: 0.16,
      },
      {
        id: "l9-s2",
        index: 2,
        title: "Rang sxemasi qo‘llash (`color structure`)",
        actionLabel: "Ikkilamchi strukturani bo‘yash",
        reagentOrTool: "RasMol: color structure",
        description:
          "α-spirallar pushti, β-qavatlar esa oltin rangga bo‘yalib domen chegarasi ochiladi.",
        mechanism:
          "Rang sxemalari (Structure, Hydrophobicity, CPK) minglab atomlar ichidan funksional domenlar va gidrofob cho‘ntaklarni ko‘z bilan tez farqlash imkonini beradi.",
        formulaOrRule: "color helix magenta; color strand gold",
        visualCue:
          "O‘ngdagi rang sxemasi tugmalarini bosib Structure, Hydrophobicity va CPK farqini ko‘ring.",
        resultMessage: "Rang sxemasi qo‘llandi: α- va β-domenlar aniq kontrastda ajraldi.",
        visualStage: 0.34,
      },
      {
        id: "l9-s3",
        index: 3,
        title: "Katalitik qoldiqlarni ajratish (`select :35,52`)",
        actionLabel: "Glu35 va Asp52 ni ko‘rsatish",
        reagentOrTool: "select :35,52; show sel; style sel ball",
        description:
          "Katalizda bevosita qatnashuvchi Glu35 va Asp52 atomik shar ko‘rinishida yoritiladi.",
        mechanism:
          "Glu35 gidrofob muhitda protonlangan (-COOH) holda proton donori bo‘lib xizmat qiladi; Asp52 esa qutbli muhitda manfiy (-COO⁻) zaryadli nukleofildir.",
        formulaOrRule: "Glu35 (pK_a ≈ 6.2, Donor) + Asp52 (pK_a ≈ 3.7, Nukleofil)",
        visualCue:
          "Yoriq markazida qizil Glu35 va yashil Asp52 halqali sharlari yorqin porlab kattalashadi.",
        resultMessage: "Glu35 va Asp52 katalitik juftligi faol yoriq ichida belgilandi.",
        visualStage: 0.52,
      },
      {
        id: "l9-s4",
        index: 4,
        title: "Lazer masofa o‘lchash (`distance`)",
        actionLabel: "Glu35 ↔ Asp52 masofasini o‘lchash",
        reagentOrTool: "distance /A:35@OE2 /A:52@OD2",
        description: "Ikki katalitik karboksil atomi orasiga 3D o‘lchov lazer nuri tortiladi.",
        mechanism:
          "Glikozid bog‘ining ikki tomonidan bir vaqtda hujum qilish (Koshland mexanizmi) uchun Glu35 va Asp52 orasida ~5.4 Å masofa zarur.",
        formulaOrRule: "Optimal masofa: d(Glu35@OE2 — Asp52@OD2) ≈ 5.4 Å",
        visualCue:
          "Glu35 va Asp52 orasida yorqin firuzarang lazer chizig‘i yonadi; kenglik slayderi bilan sinang!",
        resultMessage:
          "Masofa o‘lchandi: ~5.4 Å oraliq substrat halqasini tutib turish uchun ideal.",
        visualStage: 0.7,
      },
      {
        id: "l9-s5",
        index: 5,
        title: "Vodorod bog‘larini aniqlash (`hbonds`)",
        actionLabel: "H-bog‘lar tarmog‘ini chizish",
        reagentOrTool: "ChimeraX: hbonds reveal true",
        description:
          "Belgilangan cutoff (3.2 Å) doirasidagi barcha barqarorlashtiruvchi H-bog‘lar hisoblanadi.",
        mechanism:
          "Vodorod bog‘lari ikki domen orasidagi yoriq geometriyasini qat’iy ushlab turadi; cutoff 2.2→4.0 Å o‘zgarganda aniqlangan bog‘lar soni jonli o‘zgaradi.",
        formulaOrRule: "H-bond: d(D···A) ≤ 3.2 Å, burchak D-H···A ≥ 120°",
        visualCue: "α- va β-domenlar orasida sariq-oltin vodorod bog‘lari tarmog‘i paydo bo‘ladi.",
        resultMessage:
          "H-bog‘lar tarmog‘i chizildi: yoriq barqarorligini ta’minlovchi aloqalar ko‘rinmoqda.",
        visualStage: 0.86,
      },
      {
        id: "l9-s6",
        index: 6,
        title: "Molekulyar sirt (`surface`) va eksport",
        actionLabel: "Sirt qobig‘ini va SASA ni baholash",
        reagentOrTool: "surface; transparency 75",
        description:
          "Shaffof Van-der-Vaals sirti ustiga qo‘yilib substrat kirish yorig‘i va SASA maydoni baholanadi.",
        mechanism:
          "Shaffof molekulyar sirt tashqi kontur va ichki katalitik atomlarni bir kadrda ko‘rsatib, nashr uchun yuqori sifatli ilmiy vizualizatsiya beradi.",
        formulaOrRule: "SASA ≈ 6,240 Å² | save lysozyme_1lyz.png supersample 3",
        visualCue:
          "Moviy shaffof sirt qobig‘i molekulani o‘rab, ichidagi lazer va H-bog‘larni ko‘rsatib turadi.",
        resultMessage:
          "RasMol / ChimeraX tahlili to‘liq yakunlandi! Sirt shaffofligi va rang sxemalarini sinang.",
        visualStage: 1.0,
      },
    ],
    computeMetrics: (stage, params) => {
      const cleft = params.cleftAperture ?? 5.4;
      const hCutoff = params.hbondCutoff ?? 3.2;
      const hBonds = stage < 0.78 ? 0 : Math.max(0, Math.round((hCutoff - 2.0) * 14 * stage));
      const catalyticFit = clamp(Math.round(100 - Math.abs(cleft - 5.4) * 18), 32, 99);
      const sasa = Math.round(6240 + (cleft - 5.4) * 180);
      return [
        {
          label: "Glu35 ↔ Asp52 masofa",
          value: cleft.toFixed(1),
          unit: "Å",
          status: cleft >= 4.8 && cleft <= 6.0 ? "optimal" : "warning",
        },
        {
          label: "Aniqlangan H-bog‘lar",
          value: `${hBonds}`,
          unit: "ta",
          status: hBonds >= 10 ? "optimal" : "active",
        },
        {
          label: "Katalitik moslik",
          value: `${catalyticFit}`,
          unit: "%",
          status: catalyticFit >= 82 ? "optimal" : catalyticFit >= 60 ? "active" : "warning",
        },
        {
          label: "Erituvchiga ochiq sirt",
          value: sasa.toLocaleString("en-US"),
          unit: "Å²",
          status: "active",
        },
      ];
    },
  },

  /* ==========================================================================
   * LAB 10 — Molekulyar Doking: AutoDock Vina & Ligand–Retseptor O‘zaro Ta’siri
   * ========================================================================== */
  {
    labId: "bioinf-lab-10",
    order: 10,
    code: "L10",
    shortTitle: "Molekulyar doking (AutoDock)",
    sceneType: "molecular-docking",
    reactionTitle: "Ligand–retseptor molekulyar doking reaksiyasi (AutoDock Vina)",
    reactionSummary:
      "PDBQT tayyorlash, AutoDock Grid Box o‘rnatish, ligandning faol cho‘ntakka yaqinlashishi, induksiyalangan moslashuv (induced-fit), H-bog‘lanish hamda ΔG / K_d / Redocking RMSD (<2.0 Å) validatsiyasini 6 bosqichda bajaring.",
    equipmentLabel: "AutoDock Vina • 3D Molekulyar Doking Kamerasi",
    inspectHint:
      "Retseptor faol cho‘ntagini, ligand molekulasini, faol qoldiqlarni yoki H-bog‘larni bosing.",
    modesLabel: "Ligand / Doking rejimi",
    modes: [
      {
        id: "agonist",
        label: "Kuchli Ligand (Vina)",
        shortDesc: "Optimal farmakoforli dori nomzodi (ΔG < -8.5)",
      },
      {
        id: "redocking",
        label: "Redocking validatsiya",
        shortDesc: "Kogristall holatga aniq qaytish (RMSD < 2.0 Å)",
      },
      {
        id: "inhibitor",
        label: "Raqobatli ingibitor",
        shortDesc: "Sterik bloklovchi katta guruhli ligand",
      },
    ],
    defaultMode: "agonist",
    legend: [
      {
        color: "#1D4ED8",
        label: "Retseptor cho‘ntagi",
        meaning: "PDBQT nishon oqsil va induced-fit jag‘lari",
      },
      { color: "#22D3EE", label: "AutoDock Grid Box", meaning: "X × Y × Z Å qidiruv chegarasi" },
      {
        color: "#10B981",
        label: "Ligand + H-bog‘lar",
        meaning: "Farmakofor halqa va vodorod ko‘priklari",
      },
      {
        color: "#F59E0B",
        label: "Gidrofob kontakt",
        meaning: "Qutbsiz aromatik / Van-der-Vaals ta’siri",
      },
    ],
    conclusion:
      "AutoDock Vina molekulyar doking sikli to‘liq bajarildi: qattiq Grid Box chegarasi, to‘g‘ri torsiya orientatsiyasi (0°), kuchli H-bog‘lar (ΔG < -8 kcal/mol) va RMSD < 2.0 Å redocking ishonchliligini tasdiqladi.",
    params: [
      {
        key: "gridSize",
        label: "Grid Box o‘lchami (X×Y×Z)",
        unit: "Å",
        min: 14,
        max: 32,
        step: 2,
        defaultValue: 22,
        helpText: "Faol cho‘ntakni to‘liq qamrab oluvchi AutoDock qidiruv qutisi o‘lchami.",
      },
      {
        key: "exhaustiveness",
        label: "Qidiruv chuqurligi (Exhaustiveness)",
        unit: "daraja",
        min: 4,
        max: 32,
        step: 4,
        defaultValue: 16,
        helpText:
          "Konformatsion izlash kengligi (yuqori qiymat global energiya minimumini aniqroq topadi).",
      },
      {
        key: "ligandAngle",
        label: "Ligand torsiya burchagi",
        unit: "°",
        min: -90,
        max: 90,
        step: 5,
        defaultValue: 0,
        helpText:
          "Ligandni aylantirib ko‘ring: 0° — optimal moslik, ±80° — sterik to‘qnashuv (ΔG yomonlashadi!).",
      },
    ],
    steps: [
      {
        id: "l10-s1",
        index: 1,
        title: "PDBQT tayyorlash (Gasteiger zaryad + qutbli H)",
        actionLabel: "Retseptor va ligandni PDBQT qilish",
        reagentOrTool: "AutoDockTools / OpenBabel",
        description:
          "Kristall suv molekulalari o‘chiriladi, qutbli vodorodlar va qisman zaryadlar (Q) qo‘shiladi.",
        mechanism:
          "PDBQT formati oddiy PDB dan farqli o‘laroq har bir atom uchun Gasteiger qisman zaryadini (Q) va AutoDock atom turini (T), ligandda esa aylanuvchi bog‘lar daraxtini (TORSDOF) saqlaydi.",
        formulaOrRule: "PDB → [Suvni o‘chirish + Polar H + Gasteiger Q] → PDBQT",
        visualCue:
          "Moviy retseptor faol cho‘ntagi va tepasida tayyor ligand molekulasi stendda ko‘rinadi.",
        resultMessage: "Retseptor va ligand PDBQT fayllari muvaffaqiyatli tayyorlandi.",
        visualStage: 0.16,
      },
      {
        id: "l10-s2",
        index: 2,
        title: "AutoDock Grid Box qidiruv qutisini o‘rnatish",
        actionLabel: "Grid Box (22×22×22 Å) ni yoqish",
        reagentOrTool: "AutoGrid / Vina Config Box",
        description:
          "Faol markaz koordinatalari (center_x, y, z) ustiga 3D qidiruv chegarasi o‘rnatiladi.",
        mechanism:
          "Grid Box ligand qaysi fazoviy hajm ichida optimal pozu izlashini belgilaydi; quti juda kichik bo‘lsa ligand sig‘maydi, juda katta bo‘lsa qidiruv aniqligi pasayadi.",
        formulaOrRule: "size_x = size_y = size_z = 22 Å  |  exhaustiveness = 16",
        visualCue: "Retseptor faol cho‘ntagi atrofida firuzarang 3D kub panjara (Grid Box) yonadi.",
        resultMessage: "Grid Box faol cho‘ntak ustiga aniq markazlashtirildi.",
        visualStage: 0.34,
      },
      {
        id: "l10-s3",
        index: 3,
        title: "Konformatsion qidiruv va cho‘ntakka kirish",
        actionLabel: "Vina qidiruvini boshlash",
        reagentOrTool: "AutoDock Vina BFGS + Iterated Local Search",
        description:
          "Ligand Grid Box ichida aylanib va siljib elektrostatik tortishish bo‘ylab cho‘ntakka tushadi.",
        mechanism:
          "AutoDock Vina Monte-Karlo mutatsiyalari va BFGS gradient optimizatsiyasi orqali ligandning eng past energiyali pozasini izlaydi.",
        formulaOrRule: "Pozitsiya = (x, y, z) + Kvaternion + Torsiya burchaklari",
        visualCue: "Ligand molekulasi pastga sho‘ng‘ib retseptor cho‘ntagi kirishiga joylashadi.",
        resultMessage:
          "Ligand faol cho‘ntakka kirdi: sterik va elektrostatik moslashtirish davom etmoqda.",
        visualStage: 0.54,
      },
      {
        id: "l10-s4",
        index: 4,
        title: "Induksiyalangan moslashuv (Induced-Fit)",
        actionLabel: "Cho‘ntakni ligandga moslashtirish",
        reagentOrTool: "Koshland Induced-Fit Model",
        description:
          "Retseptorning ikki yon spiral domeni ligandni mahkam qamrab olish uchun ichkariga siljiydi.",
        mechanism:
          "Qattiq 'qulf–kalit' modelidan farqli o‘laroq, tirik oqsillarda ligand bog‘langach faol cho‘ntak konformatsiyasi moslashib qo‘shimcha kontaktlar yaratadi.",
        formulaOrRule: "R + L ⇌ [R·L]* (Induced-Fit) ⇌ R·L_barqaror",
        visualCue:
          "Retseptorning chap va o‘ng moviy spiral jag‘lari ligand tomon yumshoq siqiladi.",
        resultMessage: "Induced-fit sodir bo‘ldi: ligand retseptor cho‘ntagida zich o‘rnashdi.",
        visualStage: 0.72,
      },
      {
        id: "l10-s5",
        index: 5,
        title: "Vodorod bog‘lari va gidrofob kontaktlar",
        actionLabel: "Molekulyar bog‘larni hosil qilish",
        reagentOrTool: "H-Bond + Hydrophobic + π-Stacking",
        description:
          "Ligandning qutbli O/N atomlari va retseptor faol qoldiqlari orasida H-bog‘lar ulanadi.",
        mechanism:
          "Har bir optimal vodorod bog‘i bog‘lanish energiyasiga taxminan -1.5 dan -3.0 kcal/mol gacha hissa qo‘shadi; ligand burchagini burasangiz bog‘lar uzilishini ko‘rasiz.",
        formulaOrRule: "ΔG_bind = ΔG_vdW + ΔG_hbond + ΔG_elec + ΔG_desolv + ΔG_tors",
        visualCue:
          "Ligand va 4 ta retseptor qoldig‘i orasida yorqin zumrad vodorod bog‘lari yonadi.",
        resultMessage:
          "Kuchli vodorod bog‘lari shakllandi! Torsiya slayderini burab bog‘lar uzilishini sinab ko‘ring.",
        visualStage: 0.88,
      },
      {
        id: "l10-s6",
        index: 6,
        title: "ΔG, K_d va Redocking RMSD (< 2.0 Å) validatsiyasi",
        actionLabel: "Affinlik va RMSD ni tasdiqlash",
        reagentOrTool: "Vina Scoring • Redocking RMSD",
        description:
          "Gibbs bog‘lanish energiyasi (ΔG), dissotsiatsiya konstantasi (K_d) va redocking RMSD tasdiqlanadi.",
        mechanism:
          "ΔG = RT ln(K_d) formulasi bo‘yicha ΔG qancha manfiy bo‘lsa (masalan -9.5 kcal/mol), K_d nanomolyar darajaga tushib dori nomzodi shuncha kuchli bo‘ladi; RMSD < 2.0 Å protokol aniqligini isbotlaydi.",
        formulaOrRule: "ΔG = R·T·ln(K_d)  |  Validatsiya: Redocking RMSD < 2.0 Å",
        visualCue:
          "Kompleks to‘liq qulflangan: markazdan barqaror zumrad affinlik nurlanishi ko‘rinadi.",
        resultMessage:
          "Molekulyar doking tasdiqlandi! ΔG < -8.0 kcal/mol va RMSD < 2.0 Å yuqori aniqlikni ko‘rsatmoqda.",
        visualStage: 1.0,
      },
    ],
    computeMetrics: (stage, params, mode) => {
      const exhaust = params.exhaustiveness ?? 16;
      const angleErr = Math.abs(params.ligandAngle ?? 0) / 90;
      const modeShift = mode === "agonist" ? -1.4 : mode === "redocking" ? -1.8 : -0.6;
      const deltaG = Number(
        (-2.2 + stage * (-6.4 + modeShift) - (exhaust / 32) * 0.75 + angleErr * 3.1).toFixed(1),
      );
      const kdNm = Math.max(1.2, Math.round(Math.exp((deltaG + 11.4) * 1.45) * 18));
      const rmsd = clamp(
        Number(
          (
            4.6 -
            stage * 3.25 -
            (exhaust / 32) * 0.42 +
            angleErr * 1.9 +
            (mode === "redocking" ? -0.35 : 0)
          ).toFixed(2),
        ),
        0.52,
        5.2,
      );
      const hbonds =
        stage < 0.7
          ? 0
          : clamp(Math.round((5 - angleErr * 3) * stage + (mode === "inhibitor" ? -1 : 0)), 1, 6);
      return [
        {
          label: "Bog‘lanish energiyasi (ΔG)",
          value: deltaG.toFixed(1),
          unit: "kcal/mol",
          status: deltaG <= -8.0 ? "optimal" : deltaG <= -6.0 ? "active" : "warning",
        },
        {
          label: "Dissotsiatsiya (K_d)",
          value: kdNm < 1000 ? `${kdNm}` : `${(kdNm / 1000).toFixed(1)}k`,
          unit: "nM",
          status: kdNm <= 150 ? "optimal" : kdNm <= 600 ? "active" : "warning",
        },
        {
          label: "Redocking RMSD",
          value: rmsd.toFixed(2),
          unit: "Å",
          status: rmsd < 2.0 ? "optimal" : rmsd <= 3.0 ? "active" : "warning",
        },
        {
          label: "H-bog‘lar soni",
          value: `${hbonds}`,
          unit: "ta",
          status: hbonds >= 3 ? "optimal" : "active",
        },
      ];
    },
  },
];

export const RESOLVED_BIOINFORMATIKA_LAB_SIMULATIONS: ResolvedBioLabSimulation[] =
  BIOINFORMATIKA_LAB_SIMULATIONS.map((config) => {
    const topic = BIOINFORMATIKA_LAB_TOPICS.find((t) => t.id === config.labId);
    if (!topic) {
      throw new Error(`Bioinformatika lab topic not found for ${config.labId}`);
    }
    return { topic, config };
  });

export function getDefaultParamsForLab(config: BioLabSimulationConfig): Record<string, number> {
  const result: Record<string, number> = {};
  for (const p of config.params) {
    result[p.key] = p.defaultValue;
  }
  return result;
}
