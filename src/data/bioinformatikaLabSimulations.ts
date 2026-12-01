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
  /** Direct pointer to what changes visually in the 3D viewport */
  visualCue: string;
  resultMessage: string;
  /** Target normalized reaction progress (0.1..1.0) animated smoothly in the 3D scene */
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
   * LAB 1 — INSDC, NCBI Entrez, UniProt, PDB va PubMed (10 bosqich)
   * ========================================================================== */
  {
    labId: "bioinf-lab-1",
    order: 1,
    code: "L01",
    shortTitle: "INSDC va Entrez qidiruv",
    sceneType: "insdc-hub",
    reactionTitle: "Biologik ma’lumotlar bazalarida Entrez va INSDC integratsiyasi",
    reactionSummary:
      "Entrez so‘rov yadrosidan boshlab GenBank, ENA, DDBJ uch tomonlama INSDC sinxronizatsiyasi, PubMed MeSH, Boolean (AND/OR/NOT) filtr, UniProtKB va wwPDB 3D kross-bog‘lanishigacha 10 ta aniq bosqichda kuzating.",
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
      {
        color: "#10B981",
        label: "Boolean halqasi",
        meaning: "MeSH va mantiqiy filtr skaner to‘lqini",
      },
    ],
    conclusion:
      "Barcha 10 bosqich muvaffaqiyatli bajarildi: siz INSDC (GenBank–ENA–DDBJ) sinxronizatsiyasi, Boolean/MeSH filtrlash va GenBank→UniProt→PDB→PubMed to‘liq bioinformatik kross-zanjirini 3D fazoda o‘zlashtirdingiz.",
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
        title: "Entrez so‘rov yadrosini ishga tushirish",
        actionLabel: "INS[Gene] so‘rovini kiritish",
        reagentOrTool: "NCBI Entrez Query Engine",
        description: "Inson insulin geni (INS) uchun birlamchi qidiruv sintaksisi tuziladi.",
        mechanism:
          "Entrez qidiruv dvigateli maydon teglari ([Gene], [Organism], [Filter]) orqali matnli so‘rovni indekslangan identifikatorlarga aylantiradi.",
        formulaOrRule: 'INS[Gene] AND "Homo sapiens"[Organism]',
        visualCue:
          "Markaziy moviy Entrez yadrosi yorishadi va ikkita giroskopik halqa aylana boshlaydi.",
        resultMessage:
          "Entrez yadrosi faollashdi: birlamchi nukleotid bazalariga ulanishga tayyor.",
        visualStage: 0.1,
      },
      {
        id: "l1-s2",
        index: 2,
        title: "GenBank (AQSh) tuguniga ulanish",
        actionLabel: "GenBank NM_000207 ni ochish",
        reagentOrTool: "NCBI GenBank / RefSeq",
        description: "AQSh NCBI GenBank arxividan tasdiqlangan RefSeq mRNK yozuvi chaqiriladi.",
        mechanism:
          "Har bir birlamchi yozuv unikal Accession.Version (NM_000207.3), CDS chegaralari va FASTA ketma-ketlikni saqlaydi.",
        formulaOrRule: "Accession: NM_000207.3 (Homo sapiens INS)",
        visualCue:
          "Markazdan ko‘k GenBank tuguniga 1-yorug‘lik kanali ochilib, ma’lumot paketlari oqa boshlaydi.",
        resultMessage: "GenBank ulandi: NM_000207.3 RefSeq yozuvi muvaffaqiyatli qabul qilindi.",
        visualStage: 0.2,
      },
      {
        id: "l1-s3",
        index: 3,
        title: "ENA (Yevropa) arxiviga ulanish",
        actionLabel: "EMBL-EBI ENA ni ulash",
        reagentOrTool: "European Nucleotide Archive",
        description: "Yevropa bioinformatika instituti (EMBL-EBI) ENA tuguni tarmoqqa qo‘shiladi.",
        mechanism:
          "ENA xom sekvenirlash (SRA/FASTQ), yig‘ilgan genomlar va annotatsiyalangan nukleotid yozuvlarini yagona standartda saqlaydi.",
        formulaOrRule: "EMBL-EBI ENA ↔ GenBank (Yagona aksessiya)",
        visualCue:
          "Ikkinchi — firuzarang ENA halqa tuguni yonadi va markaz bilan ikki tomonlama kanal ulanadi.",
        resultMessage:
          "ENA tuguni faollashdi: Yevropa arxivi ma’lumotlari GenBank bilan solishtirilmoqda.",
        visualStage: 0.3,
      },
      {
        id: "l1-s4",
        index: 4,
        title: "DDBJ (Yaponiya) va INSDC uchburchagi",
        actionLabel: "DDBJ ni ulab uchburchakni yopish",
        reagentOrTool: "DDBJ • INSDC Konsorsiumi",
        description:
          "Yaponiya DNK ma’lumotlar banki (DDBJ) qo‘shilib INSDC uchburchagi to‘liq yopiladi.",
        mechanism:
          "GenBank, ENA va DDBJ o‘zaro bog‘lanib xalqaro INSDC konsorsiumini tashkil etadi — bir joyga yuklangan gen barcha uch qit’ada ko‘rinadi.",
        formulaOrRule: "INSDC = GenBank (AQSh) ≡ ENA (Yevropa) ≡ DDBJ (Yaponiya)",
        visualCue:
          "Zumrad DDBJ tuguni yonib, uchta nukleotid bazasi orasida firuzarang INSDC uchburchak bog‘lari yopiladi!",
        resultMessage:
          "INSDC uchburchagi shakllandi: 3 qit’a nukleotid bazalari yagona tarmoqqa birlashdi.",
        visualStage: 0.4,
      },
      {
        id: "l1-s5",
        index: 5,
        title: "Kunlik INSDC sinxronizatsiya to‘lqini",
        actionLabel: "24 soatlik sinxronlashni yoqish",
        reagentOrTool: "INSDC Daily Mirror Sync",
        description:
          "Uchta birlamchi arxiv o‘rtasida avtomatik paket sinxronizatsiya to‘lqini ishga tushadi.",
        mechanism:
          "Har 24 soatda yangi kiritilgan barcha DNK/RNK ketma-ketliklar uchta markaz o‘rtasida avtomatik nusxalanib zaxiralanadi.",
        formulaOrRule: "Sinxronizatsiya sikli: Δt = 24 soat (100% moslik)",
        visualCue:
          "Entrez markazidan tashqariga kengayuvchi yorqin firuzarang sinxronizatsiya to‘lqini tarqaladi.",
        resultMessage: "Kunlik INSDC sinxronizatsiyasi tasdiqlandi: barcha nusxalar 100% uyg‘un.",
        visualStage: 0.5,
      },
      {
        id: "l1-s6",
        index: 6,
        title: "PubMed bibliografik bazasini ulash",
        actionLabel: "PubMed va MeSH maqolalarini olish",
        reagentOrTool: "PubMed / MEDLINE + MeSH",
        description:
          "INS geni bo‘yicha taqrizdan o‘tgan ilmiy maqolalar va MeSH kalit so‘zlari chaqiriladi.",
        mechanism:
          "MeSH (Medical Subject Headings) iyerarxik lug‘ati sinonimlarni yagona standart atamaga birlashtirib adabiyot qidiruvini aniq qiladi.",
        formulaOrRule: 'Insulin[MeSH Terms] AND "Review"[Publication Type]',
        visualCue:
          "Pushti olti qirrali PubMed prizmasi yonadi va maqola paketlari Entrez yadrosiga oqadi.",
        resultMessage:
          "PubMed ulandi: tasdiqlangan ilmiy maqolalar va MeSH atamalari qidiruvga qo‘shildi.",
        visualStage: 0.6,
      },
      {
        id: "l1-s7",
        index: 7,
        title: "Boolean (AND / OR / NOT) filtrini ishga tushirish",
        actionLabel: "Boolean filtr to‘lqinini yuritish",
        reagentOrTool: "Boolean Logic Filter",
        description:
          "Tanlangan AND, OR yoki NOT operatori bilan ortiqcha shovqinli yozuvlar elakdan o‘tkaziladi.",
        mechanism:
          "AND ikkala shart kesishmasini oladi (yuqori aniqlik), OR birlashmani kengaytiradi, NOT esa keraksiz organizm yoki shovqinni istisno qiladi.",
        formulaOrRule: "Precision = TP / (TP + FP)  |  Operator: AND / OR / NOT",
        visualCue:
          "Katta gorizontal Boolean filtr halqasi yuqoriga-pastga skanerlaydi; NOT rejimida 6-tugun xiralashadi.",
        resultMessage: "Boolean filtr bajarildi: yuqori aniqlikli yozuvlar ajratib olindi.",
        visualStage: 0.7,
      },
      {
        id: "l1-s8",
        index: 8,
        title: "UniProtKB (Swiss-Prot) oqsil pasportiga o‘tish",
        actionLabel: "UniProt P01308 ni ulash",
        reagentOrTool: "UniProtKB / Swiss-Prot",
        description:
          "Nukleotid yozuvi avtomatik ravishda ekspert kuratsiyasidan o‘tgan oqsil yozuviga bog‘lanadi.",
        mechanism:
          "Swiss-Prot (reviewed) insulinning signal peptidi (1–24), B-zanjiri (25–54), C-peptidi va A-zanjiri (90–110) hamda disulfid bog‘larini saqlaydi.",
        formulaOrRule: "NM_000207 (mRNK) → UniProt P01308 (Preproinsulin, 110 aa)",
        visualCue:
          "Binafsha UniProt spiral tuguni kattalashib porlaydi va markazdan kuchli paket oqimi yo‘naladi.",
        resultMessage:
          "UniProtKB P01308 bog‘landi: oqsil domenlari va funksional annotatsiyalar o‘qildi.",
        visualStage: 0.8,
      },
      {
        id: "l1-s9",
        index: 9,
        title: "wwPDB / RCSB PDB 3D strukturasini ulash",
        actionLabel: "PDB 4INS kristallini bog‘lash",
        reagentOrTool: "wwPDB / RCSB PDB (4INS)",
        description:
          "UniProt yozuvidagi kross-havola orqali oqsilning 3D rentgen-kristall modeli (4INS) ochiladi.",
        mechanism:
          "wwPDB (RCSB, PDBe, PDBj) barcha tajribaviy 3D atom koordinatalarini (X-ray, NMR, Cryo-EM) yagona global arxivda taqdim etadi.",
        formulaOrRule: "UniProt P01308 → PDB 4INS (1.5 Å X-ray Diffraction)",
        visualCue:
          "Oltin kristall oktaedr (wwPDB) faollashib tezroq aylanadi va 3D struktura kanali ulanadi.",
        resultMessage:
          "PDB 4INS ulandi: endi nukleotid → oqsil → 3D struktura bog‘lanishi to‘liq tayyor.",
        visualStage: 0.9,
      },
      {
        id: "l1-s10",
        index: 10,
        title: "To‘liq 6-bazali kross-integratsiya yakuni",
        actionLabel: "Global bioinformatik zanjirni tasdiqlash",
        reagentOrTool: "Full Entrez Cross-Link Network",
        description:
          "Barcha 6 ta ma’lumotlar bazasi yagona sinxron bioinformatik ekotizim sifatida qulflanadi.",
        mechanism:
          "Yagona kross-havola zanjiri tadqiqotchiga bitta genning ketma-ketligi, oqsil funksiyasi, 3D kristalli va klinik maqolalarini bir joyda tekshirish imkonini beradi.",
        formulaOrRule: "GenBank ↔ ENA ↔ DDBJ → UniProt (P01308) → PDB (4INS) ↔ PubMed",
        visualCue:
          "Barcha 6 tugun maksimal yorqinlikda sinxron aylanadi, zarrachalar buluti va ikki to‘lqin porlaydi.",
        resultMessage:
          "L01 to‘liq yakunlandi: barcha 6 ta biologik baza Entrez orqali muvaffaqiyatli integratsiya qilindi!",
        visualStage: 1.0,
      },
    ],
    computeMetrics: (stage, params, mode) => {
      const syncRate = params.syncRate ?? 65;
      const filterDepth = params.filterDepth ?? 80;
      const crossLinks = params.crossLinks ?? 6;
      const modeFactor = mode === "AND" ? 0.3 : mode === "NOT" ? 0.52 : 1.38;
      const rawHits = Math.round(
        1450 * modeFactor * (1.22 - filterDepth / 150) * (0.15 + stage * 0.85),
      );
      const precision = clamp(
        Math.round(48 + filterDepth * 0.44 + (mode === "AND" ? 6 : 0) + stage * 8),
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
   * LAB 2 — BLAST algoritmi, k-mer Seed, HSP va E-qiymat (10 bosqich)
   * ========================================================================== */
  {
    labId: "bioinf-lab-2",
    order: 2,
    code: "L02",
    shortTitle: "BLAST solishtirish",
    sceneType: "blast-alignment",
    reactionTitle: "BLAST evristik solishtirish, Two-Hit k-mer urug‘ va HSP kengayishi",
    reactionSummary:
      "FASTA yuklash, DUST/SEG niqoblash, k-mer lug‘at, Two-Hit urug‘ qulflash, chap va o‘ng HSP kengayish, BLOSUM62/mutatsiya kontrast, ball ustunlari va Karlin–Altschul E-qiymatigacha 10 bosqichda bajaring.",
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
      "BLAST ning barcha 10 bosqichi bajarildi: DUST/SEG tozalash → k-mer Two-Hit qidiruv → ikki tomonlama HSP kengayish → Gapped ballash → Karlin–Altschul E-qiymati orqali gomologiya to‘liq isbotlandi.",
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
        title: "So‘rov (Query) FASTA zanjirini yuklash",
        actionLabel: "Query FASTA ni kiritish",
        reagentOrTool: "FASTA Input Parser",
        description:
          "Foydalanuvchining noma’lum DNK yoki oqsil ketma-ketligi stendning yuqori qismiga o‘rnatiladi.",
        mechanism:
          "BLAST avval FASTA sarlavhasini (`>Seq1`) va ketma-ketlik alifbosini (ATGC yoki 20 ta aminokislota) tekshirib xotiraga yuklaydi.",
        formulaOrRule: ">Query_seq | Uzunlik m = 18 blok (5′→3′)",
        visualCue:
          "Yuqoridagi moviy Query 3D zanjiri ko‘rinadi, pastki Subject hali pastda kutish holatida turadi.",
        resultMessage: "Query FASTA yuklandi: past murakkablikdagi qismlarni tozalashga tayyor.",
        visualStage: 0.1,
      },
      {
        id: "l2-s2",
        index: 2,
        title: "DUST / SEG past murakkablik filtri",
        actionLabel: "Takroriy shovqinlarni niqoblash",
        reagentOrTool: "DUST (DNK) / SEG (Oqsil)",
        description:
          "Takroriy uchastkalar (masalan AAAAAA yoki GGGGGG) soxta moslik bermasligi uchun niqoblanadi.",
        mechanism:
          "Past murakkablik hududlari statistik jihatdan noto‘g‘ri kichik E-qiymat hosil qiladi; filtr ularni N (DNK) yoki X (oqsil) bilan yopadi.",
        formulaOrRule: "Filter: DUST (blastn) | SEG (blastp/blastx)",
        visualCue:
          "Firuzarang skaner halqasi chapdan o‘ngga yurib Query zanjirini tozalab tekshiradi.",
        resultMessage:
          "Shovqinli takrorlar niqoblandi: qidiruv faqat informativ hududlarda kechadi.",
        visualStage: 0.2,
      },
      {
        id: "l2-s3",
        index: 3,
        title: "Subject (Ma’lumotlar bazasi) zanjirini olib kirish",
        actionLabel: "Baza nomzodini stendga chiqarish",
        reagentOrTool: "NCBI nr / nt / RefSeq DB",
        description:
          "Ma’lumotlar bazasidan qidirilayotgan nomzod (Subject) zanjiri Query ostiga keltiriladi.",
        mechanism:
          "BLAST bazadagi milliardlab qoldiqlarni oldindan indekslangan bloklarda o‘qib, Query bilan juftlash uchun tayyorlaydi.",
        formulaOrRule: "Subject DB: RefSeq / nr / nt (Uzunlik n)",
        visualCue:
          "Pastdagi binafsha Subject 3D zanjiri pastdan ko‘tarilib Query qarshisiga joylashadi.",
        resultMessage: "Query va Subject zanjirlari parallel 3D stendda solishtirishga tayyor.",
        visualStage: 0.3,
      },
      {
        id: "l2-s4",
        index: 4,
        title: "k-mer so‘zlar (Word List) skanerlash",
        actionLabel: "k-mer lug‘atini skanerlash",
        reagentOrTool: "k-mer Hash Indexer",
        description:
          "So‘rov zanjiri k uzunlikdagi qoplamali so‘zlarga bo‘linib baza bo‘ylab tezkor qidiriladi.",
        mechanism:
          "Har bir k-mer uchun BLOSUM62 bo‘yicha T chegarasidan yuqori qo‘shni so‘zlar tuziladi — bu qidiruvni 1000× tezlashtiradi.",
        formulaOrRule: "k-mer soni = L - k + 1  (blastp: k=3, blastn: k=11)",
        visualCue:
          "Skaner halqasi ikkala zanjirni qamrab olib, tezlik bilan chap–o‘ng bo‘ylab qidiruv o‘tkazadi.",
        resultMessage:
          "k-mer indekslash yakunlandi: yuqori balli urug‘ (seed) nomzodlari aniqlandi.",
        visualStage: 0.4,
      },
      {
        id: "l2-s5",
        index: 5,
        title: "Two-Hit Seed (Aniq urug‘) nuqtasini qulflash",
        actionLabel: "Markaziy Seed ni qulflash",
        reagentOrTool: "Two-Hit Seed Detector",
        description:
          "Bir diagonalda joylashgan ikki yaqin aniq urug‘ topilib, kengayish boshlanish nuqtasi qulflanadi.",
        mechanism:
          "Two-Hit qoidasi tasodifiy bitta k-mer mosligiga vaqt sarflamasdan, faqat bir diagonalda 2 ta yaqin moslik topilganda HSP kengayishini yoqadi.",
        formulaOrRule: "Two-Hit: Diagonal(i - j) = const, Δ ≤ A",
        visualCue:
          "Skaner halqasi aynan markazda to‘xtab qulflanadi va markaziy 3 ta yashil urug‘ ko‘prigi yonadi!",
        resultMessage:
          "Markaziy Two-Hit urug‘ qulflandi! Endi ikki tomonlama HSP kengayishi boshlanadi.",
        visualStage: 0.5,
      },
      {
        id: "l2-s6",
        index: 6,
        title: "HSP chap tomonga kengayish (5′/N-uch)",
        actionLabel: "Chapga kengaytirish",
        reagentOrTool: "Ungapped HSP Left Extension",
        description:
          "Markaziy urug‘dan chap tomonga qarab har bir juftlik ballanib HSP segmenti cho‘ziladi.",
        mechanism:
          "Mos pozitsiya umumiy ball S ni oshiradi (+2/+5), nomoslik esa kamaytiradi; ball X-drop chegarasidan tushmaguncha kengayish davom etadi.",
        formulaOrRule: "Left Extension: S_left = Σ s(q_i, s_j) until S < S_max - X",
        visualCue:
          "Markazdan chap chetgacha yashil (Match) va sariq (Mismatch) 3D bog‘lar ketma-ket yonib ulanadi.",
        resultMessage: "Chap qanot HSP kengayishi yakunlandi — endi o‘ng qanot kengaytiriladi.",
        visualStage: 0.6,
      },
      {
        id: "l2-s7",
        index: 7,
        title: "HSP o‘ng tomonga kengayish (3′/C-uch)",
        actionLabel: "O‘ngga to‘liq kengaytirish",
        reagentOrTool: "Ungapped HSP Right Extension",
        description:
          "Markazdan o‘ng chetgacha barcha gomologik pozitsiyalar HSP ko‘priklari bilan birlashtiriladi.",
        mechanism:
          "Chap va o‘ng kengayish birlashib eng yuqori balli lokal segment juftligini (High-Scoring Segment Pair — HSP) hosil qiladi.",
        formulaOrRule: "HSP_total = Seed + Left_Ext + Right_Ext",
        visualCue:
          "Endi o‘ng tomondagi barcha 3D bog‘lar ham yonib, ikki zanjir to‘liq ko‘priklar bilan birlashadi!",
        resultMessage: "To‘liq HSP segmenti shakllandi: barcha mos va farqli nuqtalar ko‘rinmoqda.",
        visualStage: 0.7,
      },
      {
        id: "l2-s8",
        index: 8,
        title: "BLOSUM62 / Mutatsiya kontrast va zanjir zichlanishi",
        actionLabel: "Mutatsiyalarni tahlil qilish",
        reagentOrTool: "BLOSUM62 / Match-Mismatch Matrix",
        description:
          "Zanjirlar o‘zaro yaqinlashib, aniq mosliklar (yashil) va mutatsiyalar (sariq) ajratiladi.",
        mechanism:
          "BLOSUM62 matritsasi kimyoviy o‘xshash aminokislotalar almashinuviga (masalan Ile↔Val) musbat ball, keskin farqli mutatsiyaga manfiy ball beradi.",
        formulaOrRule: "S_ij = (1/λ) · ln(q_ij / (p_i · p_j))  (BLOSUM62)",
        visualCue:
          "Query va Subject bir-biriga yaqinlashadi; mutatsiya slayderini surib sariq/yashil ko‘priklar o‘zgarishini ko‘ring!",
        resultMessage: "O‘xshashlik (Identity %) va almashinuvlar kontrasti aniq baholandi.",
        visualStage: 0.8,
      },
      {
        id: "l2-s9",
        index: 9,
        title: "Gapped Alignment va 3D ball ustunlari",
        actionLabel: "Bo‘shliqli tekislash va ballash",
        reagentOrTool: "Affine Gap Penalty (Open + Extend)",
        description:
          "Indel (bo‘shliq) jarimasi bilan tekislash optimallashtiriladi va har pozitsiya balli ko‘rsatiladi.",
        mechanism:
          "Affin bo‘shliq jarimasi (Gap Open + Gap Extend) bitta uzun indelni ko‘p mayda uzilishlardan afzal ko‘rib biologik to‘g‘ri natija beradi.",
        formulaOrRule: "Gap Penalty = G_open + (L - 1) × G_extend",
        visualCue:
          "Orqa fondagi 18 ta 3D ball ustuni (Score Bars) yuqoriga ko‘tarilib har bir pozitsiya hissasini ko‘rsatadi!",
        resultMessage:
          "Gapped alignment yakunlandi: pozitsion ball profili 3D ustunlarda aks etdi.",
        visualStage: 0.9,
      },
      {
        id: "l2-s10",
        index: 10,
        title: "Karlin–Altschul E-qiymat va Bit-ball tasdiqlash",
        actionLabel: "Statistik ishonchlilikni tasdiqlash",
        reagentOrTool: "Karlin–Altschul Statistics",
        description:
          "Normallashtirilgan Bit-ball va tasodifiy moslik ehtimoli (E-value) hisoblanib gomologiya tasdiqlanadi.",
        mechanism:
          "E-qiymat qancha kichik bo‘lsa (masalan 1e-18), bunday moslikning tasodifan chiqish ehtimoli nolga yaqinlashadi va umumiy evolyutsion ajdod tasdiqlanadi.",
        formulaOrRule: "E = K · m · n · e^(-λS)  |  Bit-Score S' = (λS - ln K)/ln 2",
        visualCue:
          "Barcha mos HSP ko‘priklari bo‘ylab yorqin zumrad tasdiqlash to‘lqini va zarrachalar nurlanadi!",
        resultMessage:
          "L02 BLAST tahlili yakunlandi: past E-qiymat va yuqori Bit-ball ishonchli gomologiyani isbotladi!",
        visualStage: 1.0,
      },
    ],
    computeMetrics: (stage, params, mode) => {
      const wordSize = params.wordSize ?? 7;
      const eThreshold = params.eThreshold ?? 5;
      const mutationRate = params.mutationRate ?? 12;
      const modeBonus = mode === "blastp" ? 18 : mode === "blastx" ? 12 : 0;
      const identity = clamp(Math.round((100 - mutationRate) * (0.35 + stage * 0.65)), 24, 100);
      const bitScore = Math.max(
        22,
        Math.round((245 - mutationRate * 3.8 + modeBonus - wordSize * 2) * (0.14 + stage * 0.86)),
      );
      const eExp = clamp(
        Math.round(bitScore / 18 + eThreshold * 0.45 - mutationRate * 0.14),
        1,
        48,
      );
      const eValueStr =
        stage < 0.4 ? "—" : eExp >= 12 ? `1e-${eExp}` : `${(2.8).toFixed(1)}e-${eExp}`;
      const activeHsp =
        stage < 0.48
          ? 0
          : Math.max(
              1,
              Math.round(((100 - mutationRate) / 100) * 18 * clamp((stage - 0.38) / 0.52, 0.15, 1)),
            );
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
          value: `${activeHsp}`,
          unit: "ta",
          status: stage >= 0.7 ? "optimal" : "active",
        },
      ];
    },
  },

  /* ==========================================================================
   * LAB 3 — Ochiq o‘qish ramkasini (ORF) qidirish (10 bosqich)
   * ========================================================================== */
  {
    labId: "bioinf-lab-3",
    order: 3,
    code: "L03",
    shortTitle: "ORF qidirish (DNK spirali)",
    sceneType: "orf-helix",
    reactionTitle: "DNK qo‘sh spiralida ochiq o‘qish ramkasi (ORF) va translyatsiya",
    reactionSummary:
      "DNK qo‘sh spiralini 6 ta o‘qish ramkasida tahlil qilish, 40S ribosoma qo‘nishi, 5′-UTR skanerlash, ATG start kodonini qulflash, 60S yopilishi, bosqichma-bosqich polipeptid o‘sishi va STOP terminatsiyasini 10 bosqichda kuzating.",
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
        label: "Ribosoma (40S+60S)",
        meaning: "Tripletlarni (3 nt → 1 aa) o‘quvchi mashina",
      },
      {
        color: "#EF4444",
        label: "TAA / TAG / TGA",
        meaning: "STOP kodon — sintezni to‘xtatuvchi darvoza",
      },
    ],
    conclusion:
      "ORF qidirish va translyatsiyaning barcha 10 bosqichi yakunlandi: siz 6 ta ramka farqini, ribosomaning 40S+60S yig‘ilishini, ATG→STOP uzluksiz kodlovchi hududni va polipeptid ajralishini 3D da bajardingiz.",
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
        title: "DNK qo‘sh spiralini (5′→3′ / 3′→5′) ochish",
        actionLabel: "Qo‘sh spiralni tayyorlash",
        reagentOrTool: "Reverse-Complement Strand",
        description:
          "Ikki zanjirli DNK (kodlovchi 5′→3′ va komplementar 3′→5′) tahlil stendiga joylanadi.",
        mechanism:
          "Genlar har ikkala zanjirda ham joylashishi mumkin; teskari zanjirni o‘qish uchun avval komplementar (A↔T, G↔C) va teskari (3′→5′ → 5′→3′) aylantiriladi.",
        formulaOrRule: "5′-ATGCGT...-3′  ↔  3′-TACGCA...-5′",
        visualCue:
          "Moviy va binafsha DNK qo‘sh spirali asos juftliklari bilan aniq aylanib ko‘rinadi.",
        resultMessage: "DNK qo‘sh spirali yuklandi: 6 ta o‘qish ramkasini belgilashga tayyor.",
        visualStage: 0.1,
      },
      {
        id: "l3-s2",
        index: 2,
        title: "6 ta o‘qish ramkasidan birini sozlash",
        actionLabel: "Ramka burchagini qulflash",
        reagentOrTool: "6-Frame Triplet Offset (+1..+3, -1..-3)",
        description:
          "Tanlangan ramka (+1, +2, +3 yoki -1) bo‘yicha 3 nukleotidli triplet chegaralari o‘rnatiladi.",
        mechanism:
          "Genetik kod tripletli bo‘lgani uchun o‘qishni 1 nukleotidga siljitish (+2/+3) butunlay boshqa aminokislotalar va erta STOP kodon beradi.",
        formulaOrRule: "Ramka = +1 (0 nt) | +2 (+1 nt) | +3 (+2 nt) | -1 (Teskari)",
        visualCue:
          "Spiral tanlangan ramka burchagiga buriladi; qizil STOP halqasi o‘z pozitsiyasiga siljiydi.",
        resultMessage:
          "O‘qish ramkasi o‘rnatildi: +1 va +2/+3 ramkalarni almashtirib STOP siljishini ko‘rishingiz mumkin.",
        visualStage: 0.2,
      },
      {
        id: "l3-s3",
        index: 3,
        title: "Kichik ribosoma subbirligi (40S/30S) qo‘nishi",
        actionLabel: "Kichik subbirlikni ulash",
        reagentOrTool: "40S / 30S Initiation Subunit",
        description:
          "Kichik ribosoma subbirligi 5′-UTR chap uchiga kelib birikadi (katta subbirlik hali kutadi).",
        mechanism:
          "Translyatsiya initsiatsiyasi har doim kichik subbirlikning 5′-qalpoqcha (eukariot) yoki Shine–Dalgarno (prokariot) ga qo‘nishidan boshlanadi.",
        formulaOrRule: "mRNK 5′-Cap + eIF4F → 40S subbirlik birikishi",
        visualCue:
          "Pastki kichik sariq ribosoma subbirligi DNK chap uchiga qo‘nadi (yuqorigi 60S hali ochiq turadi).",
        resultMessage: "40S kichik subbirlik 5′-UTR uchiga birikdi va skanerlashga tayyor.",
        visualStage: 0.3,
      },
      {
        id: "l3-s4",
        index: 4,
        title: "5′-UTR bo‘ylab Kozak / Shine–Dalgarno skanerlash",
        actionLabel: "Start kodoni tomon skanerlash",
        reagentOrTool: "Kozak / Shine–Dalgarno Scanner",
        description:
          "Kichik subbirlik 5′→3′ yo‘nalishda siljib, birinchi optimal ATG start tripletini izlaydi.",
        mechanism:
          "Eukariotlarda GCC(A/G)CCaugG (Kozak) konteksti, prokariotlarda esa AGGAGG (Shine–Dalgarno) start kodonini aniq tanishga yordam beradi.",
        formulaOrRule: "Kozak: 5′-GCC(A/G)CCATGG-3′ | SD: 5′-AGGAGG-3′",
        visualCue: "Ribosoma kompleksi DNK chap chetidan yashil ATG halqasi tomon asta siljiydi.",
        resultMessage: "5′-UTR skanerlandi: ribosoma initsiatsiya nuqtasiga yetib keldi.",
        visualStage: 0.4,
      },
      {
        id: "l3-s5",
        index: 5,
        title: "Yashil ATG Start kodonini (Metionin) tanish",
        actionLabel: "ATG (Met) ni qulflash",
        reagentOrTool: "tRNK-Met (Antikodon 3′-UAC-5′)",
        description:
          "Initsiator tRNK-Met ATG tripletiga komplementar bog‘lanadi va ORF rasman ochiladi.",
        mechanism:
          "ATG (mRNK da AUG) deyarli barcha tirik organizmlarda Metionin (Met) ni kodlaydi va haqiqiy ORF boshlanish koordinatasini belgilaydi.",
        formulaOrRule: "ATG (DNK) = AUG (mRNK) → Met (M, Start)",
        visualCue:
          "Yashil ATG halqasi kuchli chaqnaydi va ribosoma aynan ATG tripleti ustida to‘xtab qulflanadi!",
        resultMessage: "ATG start kodoni tasdiqlandi! Birinchi Metionin qoldig‘i o‘rnatildi.",
        visualStage: 0.5,
      },
      {
        id: "l3-s6",
        index: 6,
        title: "Katta ribosoma subbirligi (60S/50S) yopilishi",
        actionLabel: "To‘liq 80S ribosomani yig‘ish",
        reagentOrTool: "60S / 50S Large Subunit + GTP",
        description:
          "Katta subbirlik yuqoridan pastga tushib kichik subbirlik bilan 80S/70S kompleksni yopadi.",
        mechanism:
          "Katta subbirlikdagi peptidiltransferaza markazi aminokislotalar orasida kovalent peptid bog‘ini hosil qilish uchun mas’uldir.",
        formulaOrRule: "40S + 60S + Met-tRNK → Faol 80S Ribosoma (A, P, E joylar)",
        visualCue:
          "Yuqoridagi yirik oltin 60S subbirlik pastga tushib DNK ustiga mahkam yopiladi va 1-munchoq chiqadi!",
        resultMessage: "80S ribosoma to‘liq yig‘ildi — peptid bog‘lari sintezi boshlanmoqda.",
        visualStage: 0.6,
      },
      {
        id: "l3-s7",
        index: 7,
        title: "Erta elongatsiya (1-yarm kodonlarini o‘qish)",
        actionLabel: "Kodlovchi zanjirni o‘qish (1-qism)",
        reagentOrTool: "Peptidiltransferaza (3 nt → 1 aa)",
        description:
          "Ribosoma kodlovchi hududning birinchi yarmini o‘qib, 6 ta aminokislotani ulaydi.",
        mechanism:
          "Har bir qadamda ribosoma aniq 3 ta nukleotidga siljiydi; yangi aminoatsil-tRNK A-joyga kirib o‘sayotgan polipeptidga ulanadi.",
        formulaOrRule: "Elongatsiya: +3 nukleotid → +1 aminokislota (Peptid bog‘)",
        visualCue:
          "Ribosoma o‘rtacha pozitsiyagacha yuradi va tepasidan rangli aminokislota munchoqlari o‘sib chiqa boshlaydi.",
        resultMessage: "Erta elongatsiya faol: polipeptid zanjiri ketma-ket uzaymoqda.",
        visualStage: 0.7,
      },
      {
        id: "l3-s8",
        index: 8,
        title: "To‘liq elongatsiya (2-yarm kodonlarini o‘qish)",
        actionLabel: "Kodlovchi zanjirni davom ettirish",
        reagentOrTool: "Elongation Factors (EF-Tu / EF-G)",
        description:
          "Ribosoma ORF ning ikkinchi yarmini o‘tib, uzun polipeptid zanjirini sintezlaydi.",
        mechanism:
          "Kodlovchi hudud ichida stop-kodon uchramasa, oqsil o‘zining to‘liq funksional uzunligigacha uzluksiz sintezlanadi.",
        formulaOrRule: "Oqsil uzunligi (aa) = (L_ORF / 3) - 1",
        visualCue:
          "Ribosoma STOP darvozasi yaqiniga yetadi, 12+ rangli munchoqli polipeptid spiral shaklida o‘sadi.",
        resultMessage:
          "To‘liq elongatsiya bosqichi bajarildi: deyarli barcha aminokislotalar ulandi.",
        visualStage: 0.8,
      },
      {
        id: "l3-s9",
        index: 9,
        title: "Uzluksizlik va frameshift tekshiruvi",
        actionLabel: "ORF chegarasini tekshirish",
        reagentOrTool: "ORF Continuity Validator",
        description:
          "ATG dan STOP gacha barcha tripletlar ichki uzilishsiz ekanligi va GC-tarkib tekshiriladi.",
        mechanism:
          "Tasodifiy ramkada har ~21 kodonda stop-kodon uchraydi (3/64 ≈ 4.7%); 100+ aminokislotali uzluksiz ORF haqiqiy gen belgisidir.",
        formulaOrRule: "P(stop) = 3/64 ≈ 4.7%  |  Yuqori GC% → Uzunroq ORF",
        visualCue:
          "ATG dan STOP gacha bo‘lgan barcha DNK juftlari bir tekis yorqin nur sochib ORF uzunligini ajratib ko‘rsatadi!",
        resultMessage: "Uzluksiz kodlovchi hudud tasdiqlandi: endi STOP terminatsiyasi kutilmoqda.",
        visualStage: 0.9,
      },
      {
        id: "l3-s10",
        index: 10,
        title: "Qizil STOP kodon (TAA/TAG/TGA) va polipeptid ajralishi",
        actionLabel: "Terminatsiyani yakunlash",
        reagentOrTool: "Release Factor (eRF1 / RF1–RF2)",
        description:
          "Ribosoma STOP kodoniga yetib to‘xtaydi, tayyor polipeptid zanjiri yuqoriga ozod bo‘ladi.",
        mechanism:
          "TAA (Ochre), TAG (Amber) yoki TGA (Opal) ga mos tRNK yo‘q; chiqarish omili (RF) peptid bog‘ini gidroliz qilib tayyor oqsilni ajratadi.",
        formulaOrRule: "STOP: TAA • TAG • TGA → Polipeptid ajralishi (Mw kDa)",
        visualCue:
          "Qizil STOP halqasi porlaydi, ribosoma to‘xtaydi va tayyor 16-munchoqli polipeptid yuqoriga ko‘tarilib ajraladi!",
        resultMessage:
          "L03 ORF qidirish va translyatsiya yakunlandi: to‘liq ORF chegarasi va oqsil massasi aniqlandi!",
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
      const aaCount =
        stage < 0.55
          ? 0
          : Math.max(2, Math.floor((effectiveNt / 3) * clamp((stage - 0.5) / 0.5, 0.08, 1)));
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
   * LAB 4 — NCBI ORF Finder dasturi bilan ishlash (10 bosqich)
   * ========================================================================== */
  {
    labId: "bioinf-lab-4",
    order: 4,
    code: "L04",
    shortTitle: "NCBI ORF Finder xaritasi",
    sceneType: "orf-finder-map",
    reactionTitle: "NCBI ORFfinder: 6 ramkali genom xaritasi va SmartBLAST validatsiyasi",
    reactionSummary:
      "Genom silindrini ishga tushirish, kodon jadvalini tanlash, to‘g‘ri (+1..+3) va teskari (-1..-3) treklarni xaritalash, minimal uzunlik elagi, ORF1 ajratish, translyatsiya va SmartBLAST tasdiqlashigacha 10 bosqichda o‘rganing.",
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
      "NCBI ORFfinder ning barcha 10 bosqichi yakunlandi: siz 6 ramkadagi nomzodlarni minimal uzunlik filtri, genetik kod jadvali va SmartBLAST orqali haqiqiy genga aniqlik bilan ajratdingiz.",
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
        title: "Genom bo‘lagini ORFfinder silindriga yuklash",
        actionLabel: "FASTA genomni yuklash",
        reagentOrTool: "NCBI ORFfinder Input",
        description:
          "Noma’lum DNK kontigi koordinata o‘qi bo‘ylab markaziy 3D silindrga o‘rnatiladi.",
        mechanism:
          "ORFfinder uzunligi 50 kb gacha bo‘lgan nukleotid ketma-ketliklarini yoki NCBI aksessiya raqamlarini to‘g‘ridan-to‘g‘ri qabul qiladi.",
        formulaOrRule: "Kirish: FASTA yoki Accession (masalan NM_000207)",
        visualCue: "Markaziy to‘q ko‘k 3D genom silindri stendda paydo bo‘lib aylana boshlaydi.",
        resultMessage: "Genom fragmenti yuklandi: genetik kod jadvalini sozlashga tayyor.",
        visualStage: 0.1,
      },
      {
        id: "l4-s2",
        index: 2,
        title: "Genetik kod jadvali va start kodonni tanlash",
        actionLabel: "Kod jadvalini o‘rnatish",
        reagentOrTool: "Genetic Code Table (1 / 11 / 2)",
        description:
          "Organizmga mos kodon jadvali va start kodonlar (ATG yoki ATG+GTG+TTG) belgilanadi.",
        mechanism:
          "Bakteriyalarda (Jadval 11) GTG va TTG ham start kodon bo‘la oladi; mitoxondriyada (Jadval 2) esa UGA stop emas, Triptofan (Trp) dir.",
        formulaOrRule: "Table 1 (Eukariot) | Table 11 (Bakteriya) | Table 2 (Mito)",
        visualCue:
          "Silindr atrofidagi 6 trek yengil yorishib, kodon jadvali parametrlari faollashadi.",
        resultMessage: "Genetik kod jadvali belgilandi: endi 6 ta ramka alohida skanerlanadi.",
        visualStage: 0.2,
      },
      {
        id: "l4-s3",
        index: 3,
        title: "To‘g‘ri (+1, +2, +3) zanjir ORF larini topish",
        actionLabel: "Forward (+1..+3) skanerlash",
        reagentOrTool: "Forward Strand Scanner",
        description:
          "5′→3′ yo‘nalishdagi uchta to‘g‘ri ramkada joylashgan barcha nomzod ORF lar aniqlanadi.",
        mechanism:
          "Har bir to‘g‘ri trekda start kodondan keyingi birinchi stop kodongacha bo‘lgan koordinata juftliklari qayd etiladi.",
        formulaOrRule: "Forward: +1, +2, +3 (Zumrad, Moviy, Binafsha bloklar)",
        visualCue:
          "Silindrning yuqori/old tomonida +1, +2, +3 ramkalardagi 3D ORF bloklari paydo bo‘ladi!",
        resultMessage: "To‘g‘ri zanjirdagi dastlabki ORF nomzodlari xaritaga tushirildi.",
        visualStage: 0.3,
      },
      {
        id: "l4-s4",
        index: 4,
        title: "Teskari (-1, -2, -3) zanjir ORF larini topish",
        actionLabel: "Reverse (-1..-3) skanerlash",
        reagentOrTool: "Reverse-Complement Scanner",
        description:
          "Komplementar 3′→5′ zanjirdagi qolgan 3 ta teskari ramka ham to‘liq xaritalanadi.",
        mechanism:
          "Genomda ko‘plab genlar teskari zanjirda joylashadi; shuning uchun barcha 6 ramkani birga tahlil qilish majburiydir.",
        formulaOrRule: "Reverse: -1, -2, -3 (Sariq, Pushti, Firuza bloklar)",
        visualCue:
          "Silindrning qolgan tomonlarida ham teskari zanjir bloklari ochilib to‘liq 6-ramkali xarita ko‘rinadi.",
        resultMessage: "Barcha 6 ramka bo‘yicha 10+ ta nomzod ORF to‘liq aniqlandi.",
        visualStage: 0.4,
      },
      {
        id: "l4-s5",
        index: 5,
        title: "Minimal uzunlik (nt) filtr darvozasini kiritish",
        actionLabel: "Filtr darvozasini yoqish",
        reagentOrTool: "Length Cutoff Gate (nt)",
        description:
          "Firuzarang minimal uzunlik darvozasi silindr chap uchiga kelib tekshiruvni boshlaydi.",
        mechanism:
          "Tasodifiy DNK da qisqa (<150 nt) ORF lar juda ko‘p bo‘ladi; minimal chegara haqiqiy genlarni tasodifiy shovqindan ajratishning 1-qadamidir.",
        formulaOrRule: "Filtr mezoni: L_ORF ≥ Minimal_nt (slayder: 75–450 nt)",
        visualCue:
          "Yorqin firuzarang filtr halqasi silindr chap uchida paydo bo‘lib o‘ngga harakatlana boshlaydi.",
        resultMessage: "Minimal uzunlik darvozasi ishga tushdi — qisqa nomzodlar saralanmoqda.",
        visualStage: 0.5,
      },
      {
        id: "l4-s6",
        index: 6,
        title: "Tasodifiy qisqa ORF larni chiqarib tashlash",
        actionLabel: "Qisqa shovqinni filtrlash",
        reagentOrTool: "Noise Suppression Filter",
        description:
          "Filtr halqasi silindr bo‘ylab o‘tib, chegaradan qisqa barcha tasodifiy ORF larni o‘chiradi.",
        mechanism:
          "Minimal uzunlikni 150–300 nt ga oshirganda faqat yuqori ehtimolli oqsil-kodlovchi ramkalar saqlanib qoladi.",
        formulaOrRule: "Qolganlar: L_ORF ≥ Minimal_nt (Shovqin -70%)",
        visualCue:
          "Filtr halqasi silindr o‘rtasidan o‘tib boradi, qisqa bloklar kichrayib xiralashadi!",
        resultMessage:
          "Qisqa tasodifiy ORF lar tozalandi — slayderni surib filtr chegarasini jonli sinang.",
        visualStage: 0.6,
      },
      {
        id: "l4-s7",
        index: 7,
        title: "Ichki (Nested) ORF lar ichidan ORF1 ni ajratish",
        actionLabel: "Asosiy ORF1 ni ko‘tarish",
        reagentOrTool: "Longest ORF Selector",
        description:
          "Bir ramkadagi ichma-ich start kodonlar ichidan eng uzun asosiy ORF1 ajratib olinadi.",
        mechanism:
          "Haqiqiy gen ichida ko‘pincha qo‘shimcha ichki ATG (Met) uchraydi; eng uzun uzluksiz ORF1 birinchi navbatda tekshiriladi.",
        formulaOrRule: "ORF1: +1 ramka | 420 nt (Eng uzun asosiy nomzod)",
        visualCue:
          "Zumrad rangli asosiy ORF1 bloki silindrdan tashqariga ko‘tarilib yorqin nur sochadi!",
        resultMessage: "Asosiy ORF1 ajratildi va uning Start–Stop koordinatalari qayd etildi.",
        visualStage: 0.7,
      },
      {
        id: "l4-s8",
        index: 8,
        title: "ORF1 ni aminokislota zanjiriga translyatsiya qilish",
        actionLabel: "Oqsil ketma-ketligini yaratish",
        reagentOrTool: "In-Silico Protein Translator",
        description:
          "Tanlangan ORF1 genetik kod jadvali bo‘yicha 3D etalon oqsil modeliga aylantiriladi.",
        mechanism:
          "Oqsil ketma-ketligi (20 ta harf) bo‘yicha qidirish uzoq evolyutsion gomologlarni aniqlashda DNK qidiruvidan ancha yuqori sezgirlik beradi.",
        formulaOrRule: "5′-ATG...TAA-3′ → M-A-L-W-M-R-L-L-P... (FASTA)",
        visualCue:
          "O‘ng tomonda firuza-zumrad 3D buklangan oqsil tuguni paydo bo‘lib kattalashib aylanadi!",
        resultMessage: "ORF1 oqsilga muvaffaqiyatli o‘girildi — SmartBLAST tekshiruviga tayyor.",
        visualStage: 0.8,
      },
      {
        id: "l4-s9",
        index: 9,
        title: "SmartBLAST lazer tekshiruvini ishga tushirish",
        actionLabel: "SmartBLAST nuri bilan solishtirish",
        reagentOrTool: "NCBI SmartBLAST (RefSeq)",
        description:
          "Translyatsiya qilingan oqsil 5 ta etalon organizmning tasdiqlangan oqsillari bilan solishtiriladi.",
        mechanism:
          "SmartBLAST bir zumda eng yaqin 3 ta etalon oqsil va filogenetik daraxt ko‘rsatib, nomzod ORF haqiqiy gen yoki tasodifiy ekanini aniqlaydi.",
        formulaOrRule: "SmartBLAST Match ≥ 75% (Inson, Sichqon, Drosofila, E.coli)",
        visualCue:
          "Asosiy ORF1 blokidan o‘ngdagi SmartBLAST oqsiliga yorqin yashil tasdiqlash lazer nuri ulanadi!",
        resultMessage:
          "SmartBLAST yuqori moslik topdi: nomzod ORF haqiqiy oqsil oilasiga tegishli.",
        visualStage: 0.9,
      },
      {
        id: "l4-s10",
        index: 10,
        title: "Genom annotatsiyasini rasman tasdiqlash",
        actionLabel: "Annotatsiyani yakunlash",
        reagentOrTool: "GenBank Feature Table (CDS)",
        description:
          "ORF1 ning aniq koordinatalari, oqsil nomi va funksiyasi genom annotatsiyasiga muhrlanadi.",
        mechanism:
          "Tasdiqlangan CDS (Coding Sequence) yozuvi endi GenBank/RefSeq formatida keyingi MSA, modellashtirish va doking tahlillariga uzatiladi.",
        formulaOrRule: "CDS: +1 | Start..Stop | SmartBLAST Validated ✓",
        visualCue:
          "Yashil lazer nuri pulsatsiyalanib, SmartBLAST halqasi va ORF1 to‘liq yorqinlikda barqarorlashadi.",
        resultMessage:
          "L04 ORF Finder laboratoriyasi yakunlandi: haqiqiy funksional gen aniq tasdiqlandi!",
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
          value: `${stage < 0.55 ? totalRaw : surviving}`,
          unit: `/ ${totalRaw} ta`,
          status: surviving <= 5 ? "optimal" : "active",
        },
        {
          label: "Eng uzun ORF (ORF1)",
          value: stage >= 0.7 ? `${topOrfAa}` : "—",
          unit: stage >= 0.7 ? "aa" : "",
          status: "optimal",
        },
        {
          label: "SmartBLAST mosligi",
          value: stage >= 0.88 ? `${smartMatch}` : "—",
          unit: stage >= 0.88 ? "%" : "",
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
   * LAB 5 — Ko‘p martalik tekislash (MSA) va MEGA X Filogenetika (10 bosqich)
   * ========================================================================== */
  {
    labId: "bioinf-lab-5",
    order: 5,
    code: "L05",
    shortTitle: "MSA va filogenetik daraxt",
    sceneType: "msa-phylogeny",
    reactionTitle: "Ko‘p martalik tekislash (MSA) va MEGA X filogenetik daraxt qurish",
    reactionSummary:
      "5 ta takson ketma-ketligini yuklash, juftlik masofasi, Guide Tree ildizi, 2 fazali Clustal Omega tekislash, konservativ (*) ustunlar, asosiy va kichik kladalar o‘sishi hamda Bootstrap sinovigacha 10 bosqichda kuzating.",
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
        label: "Bootstrap halqalari",
        meaning: "Shox barqarorligi (≥70% ishonchli)",
      },
    ],
    conclusion:
      "MSA va MEGA X filogenetik tahlilining barcha 10 bosqichi yakunlandi: konservativ domenlar va bootstrap bilan tasdiqlangan evolyutsion daraxt 3D fazoda to‘liq qurildi.",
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
        title: "5 ta gomologik taksonni Multi-FASTA ga yuklash",
        actionLabel: "5 ta ketma-ketlikni kiritish",
        reagentOrTool: "Multi-FASTA (5 umurtqali)",
        description:
          "Inson, shimpanze, sichqon, tovuq va zebra-baliq gomologik ketma-ketliklari kiritiladi.",
        mechanism:
          "Evolyutsiya jarayonidagi qo‘shilish va yo‘qolishlar (indel) tufayli dastlabki ketma-ketliklar bir-biriga nisbatan siljigan bo‘ladi.",
        formulaOrRule: "N = 5 takson → Juftliklar: N(N-1)/2 = 10 ta",
        visualCue:
          "Chap stendda 5 qatorli 3D bloklar hali tartibsiz, o‘zaro siljigan holatda turadi.",
        resultMessage: "5 ta takson yuklandi: juftlik o‘xshashlik matritsasini tuzishga tayyor.",
        visualStage: 0.1,
      },
      {
        id: "l5-s2",
        index: 2,
        title: "Juftlik masofa matritsasini (Pairwise) hisoblash",
        actionLabel: "Juftlik masofalarini o‘lchash",
        reagentOrTool: "k-tuple Pairwise Matrix",
        description:
          "Barcha 10 ta juftlik o‘zaro taqqoslanib eng yaqin turlar (Inson–Shimpanze) aniqlanadi.",
        mechanism:
          "Progressiv tekislash eng yaqin juftlikdan boshlanadi, shuning uchun xatolar uzoq turlarga tarqalib ketmaydi.",
        formulaOrRule: "p-distance = N_farq / N_jami  (Inson↔Shimpanze ≈ 0.02)",
        visualCue: "Chapdagi bloklar yengil siljib dastlabki tartibga kira boshlaydi.",
        resultMessage: "Juftlik masofa matritsasi hisoblandi: eng yaqin juftliklar belgilandi.",
        visualStage: 0.2,
      },
      {
        id: "l5-s3",
        index: 3,
        title: "Yo‘naltiruvchi daraxt ildizini (Root) yaratish",
        actionLabel: "Guide Tree ildizini o‘rnatish",
        reagentOrTool: "Clustal Guide Tree Root",
        description:
          "Masofa matritsasidan progressiv tekislash ketma-ketligini belgilovchi umumiy ildiz qo‘yiladi.",
        mechanism:
          "Yo‘naltiruvchi daraxt (Guide Tree) tekislash tartibini belgilaydi; keyinroq aniq filogenetik daraxt shu MSA asosida qayta quriladi.",
        formulaOrRule: "Guide Tree: ((Inson, Shimpanze), Sichqon) ↔ (Tovuq, Baliq)",
        visualCue: "O‘ng tomonda umumiy ajdod tuguni — yorqin oltin Root shari paydo bo‘ladi!",
        resultMessage: "Guide Tree ildizi o‘rnatildi — progressiv MSA boshlanmoqda.",
        visualStage: 0.3,
      },
      {
        id: "l5-s4",
        index: 4,
        title: "Progressiv MSA 1-faza (Yaqin juftliklarni tekislash)",
        actionLabel: "1-faza tekislashni bajarish",
        reagentOrTool: "Clustal Omega HMM (Phase 1)",
        description:
          "Bo‘shliq (gap) jarimasi hisobga olinib qatorlar yarmigacha ustunlarga tekislanadi.",
        mechanism:
          "Clustal Omega Yashirin Markov Modellari (HMM) profil-profil tekislash yordamida tezkor va aniq birlashtirishni amalga oshiradi.",
        formulaOrRule: "Gap Penalty = G_open + L × G_extend",
        visualCue:
          "Chapdagi 5 qatorli 3D bloklarning siljishi ikki baravar kamayib ustunlarga yaqinlashadi.",
        resultMessage:
          "1-faza tekislash bajarildi: endi barcha qatorlar to‘liq ustunlarga qulflanadi.",
        visualStage: 0.4,
      },
      {
        id: "l5-s5",
        index: 5,
        title: "Progressiv MSA 2-faza (To‘liq ustun qulflanishi)",
        actionLabel: "MSA ni to‘liq tekislash",
        reagentOrTool: "Clustal Omega / T-Coffee Final",
        description:
          "Barcha 5 ketma-ketlikning gomologik pozitsiyalari 100% vertikal ustunlarga keltiriladi.",
        mechanism:
          "Endi har bir vertikal ustun umumiy evolyutsion ajdodning bitta pozitsiyasiga to‘g‘ri keladi.",
        formulaOrRule: "Belgilar: (*) 100% mos | (:) kuchli o‘xshash | (.) zaif",
        visualCue:
          "Chapdagi barcha 60 ta 3D blok bir tekis vertikal panjaraga qulflanib tartibga tushadi!",
        resultMessage: "Ko‘p martalik tekislash (MSA) to‘liq yakunlandi.",
        visualStage: 0.5,
      },
      {
        id: "l5-s6",
        index: 6,
        title: "100% konservativ (*) motivlarni ajratish",
        actionLabel: "Konservativ ustunlarni chiqarish",
        reagentOrTool: "Shannon Entropy Conservation",
        description:
          "Evolyutsiya davomida o‘zgarmay qolgan muhim faol markaz ustunlari alohida ajratiladi.",
        mechanism:
          "Tabiiy tanlanish funksional markazdagi zararli mutatsiyalarni yo‘qotadi; shuning uchun Shannon entropiyasi 0 ga yaqin ustunlar eng muhim qoldiqlardir.",
        formulaOrRule: "H(i) = -Σ p_a · log₂(p_a) → 0  (100% Konservativ *)",
        visualCue: "6 ta yorqin zumrad konservativ ustun oldinga chiqib alohida nurlana boshlaydi!",
        resultMessage:
          "Konservativ funksional motivlar aniqlandi — filogenetik daraxt qurishga o‘tiladi.",
        visualStage: 0.6,
      },
      {
        id: "l5-s7",
        index: 7,
        title: "Asosiy evolyutsion kladalarni o‘stirish",
        actionLabel: "Asosiy shoxlarni qurish",
        reagentOrTool: "MEGA X (Jukes–Cantor / JTT)",
        description:
          "Root ildizidan sutemizuvchilar (yuqori) va qush/baliq (pastki) asosiy shoxlari ajraladi.",
        mechanism:
          "Almashinuv modeli (Jukes–Cantor yoki JTT) ko‘p martalik yashirin mutatsiyalarni tuzatib haqiqiy evolyutsion masofa d ni hisoblaydi.",
        formulaOrRule: "d = -3/4 · ln(1 - 4/3 · p)  (Jukes–Cantor)",
        visualCue:
          "O‘ng tomonda oltin Root dan ikkita katta moviy asosiy klada shoxi va tugunlari o‘sib chiqadi!",
        resultMessage: "Birlamchi evolyutsion ajralish (Sutemizuvchilar ↔ Qush/Baliq) qurildi.",
        visualStage: 0.7,
      },
      {
        id: "l5-s8",
        index: 8,
        title: "Ichki primatlar kladasini (Inson–Shimpanze) ajratish",
        actionLabel: "Kichik kladani shoxlantirish",
        reagentOrTool: "NJ / Maximum Likelihood",
        description:
          "Sutemizuvchilar shoxi ichida primatlar (Inson + Shimpanze) kichik kladasi shakllanadi.",
        mechanism:
          "Neighbor-Joining minimal umumiy uzunlikni tanlaydi; Maximum Likelihood esa ehtimollik funksiyasini maksimallashtiradi.",
        formulaOrRule: "Klada: ((H. sapiens, P. troglodytes), M. musculus)",
        visualCue:
          "Yuqori kladadan uchinchi ichki firuzarang tugun va primatlar shoxi o‘sib chiqadi.",
        resultMessage: "Ichki kladalar topologiyasi shakllandi: primatlar alohida shoxga ajraldi.",
        visualStage: 0.8,
      },
      {
        id: "l5-s9",
        index: 9,
        title: "Barcha 5 takson barglari va shox uzunliklari",
        actionLabel: "5 ta taksonni daraxtga ulash",
        reagentOrTool: "Phylogram Branch Lengths",
        description:
          "Barcha 5 organizm o‘z evolyutsion masofasiga mos shox uzunligi bilan daraxtga ulanadi.",
        mechanism:
          "Filogrammada shox uzunligi evolyutsion o‘zgarishga proporsional; UPGMA rejimida esa molekulyar soat farazi sababli barcha barglar bir chiziqda turadi.",
        formulaOrRule: "NJ / ML (Filogramma) vs UPGMA (Ultrametrik daraxt)",
        visualCue:
          "5 ta rangli takson shari va nom yorliqlari (H. sapiens … D. rerio) daraxt uchlarida ochiladi!",
        resultMessage:
          "To‘liq 5-taksonli 3D filogenetik daraxt qurildi — UPGMA/NJ/ML rejimlarini solishtiring.",
        visualStage: 0.9,
      },
      {
        id: "l5-s10",
        index: 10,
        title: "Bootstrap (500–1000×) ishonchlilik halqalari",
        actionLabel: "Bootstrap validatsiyasini yakunlash",
        reagentOrTool: "MEGA X Bootstrap Test",
        description:
          "Qayta tanlash (resampling) orqali barcha ichki tugunlarning statistik ishonchliligi tasdiqlanadi.",
        mechanism:
          "Bootstrap ≥70% shox topologiyasi ishonchli ekanini, ≥90% esa juda yuqori statistik barqarorlikni bildiradi.",
        formulaOrRule: "Bootstrap ≥ 70% (Ishonchli) | ≥ 90% (Yuqori barqaror ✓)",
        visualCue:
          "Barcha ichki klada tugunlari atrofida yorqin yashil Bootstrap halqalari aylanib yonadi!",
        resultMessage:
          "L05 MSA va Filogenetika yakunlandi: evolyutsion daraxt statistik jihatdan tasdiqlandi!",
        visualStage: 1.0,
      },
    ],
    computeMetrics: (stage, params, mode) => {
      const gapPenalty = params.gapPenalty ?? 10;
      const evoDiv = params.evoDivergence ?? 35;
      const bootReps = (params.bootstrapReps ?? 5) * 100;
      const conserved = clamp(Math.round((88 - evoDiv * 0.62) * (0.3 + stage * 0.7)), 18, 96);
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
      const meanDist = ((evoDiv / 100) * (0.4 + stage * 0.6)).toFixed(2);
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
          value: stage >= 0.92 ? `${bootstrap}` : "—",
          unit: stage >= 0.92 ? `% (${bootReps})` : "",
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
   * LAB 6 — Biologik makromolekulalarni 3D vizuallashtirish (4HHB Gemoglobin, 10 bosqich)
   * ========================================================================== */
  {
    labId: "bioinf-lab-6",
    order: 6,
    code: "L06",
    shortTitle: "Makromolekula 3D (4HHB)",
    sceneType: "macromolecule-3d",
    reactionTitle: "Gemoglobin tetrameri (4HHB): 3D yig‘ilish va O₂ kooperativ bog‘lanishi",
    reactionSummary:
      "α₁/α₂ va β₁/β₂ subbirliklarining yig‘ilishi, 4 ta porfirin-gem va Fe²⁺ faollashuvi, 1-, 2-, 3-, 4-kislorod (O₂) kooperativ bog‘lanishi, T→R 15° burilish va Bor effektigacha 10 bosqichda tajriba o‘tkazing.",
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
      "4HHB gemoglobin tetramerining barcha 10 bosqichi yakunlandi: to‘rtlamchi α₂β₂ arxitektura, 4 ta O₂ kooperativ bog‘lanishi (T→R o‘tish) va Bor pH effekti to‘liq o‘zlashtirildi.",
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
        title: "α₁ va α₂ globin subbirliklarini yuklash",
        actionLabel: "α-zanjirlarni (A, C) yig‘ish",
        reagentOrTool: "PDB 4HHB Chains A & C",
        description:
          "141 aminokislotadan iborat ikkita moviy α-globin subbirligi 3D fazoda tiklanadi.",
        mechanism:
          "Har bir α-subbirlik 7 ta α-spiraldan iborat myoglobin-tipidagi globin buklanishiga ega.",
        formulaOrRule: "α-zanjir: 141 aa × 2 (A va C subbirliklar)",
        visualCue: "Ikki moviy α₁ va α₂ spiral subbirligi diagonal simmetriyada paydo bo‘ladi.",
        resultMessage: "α₁ va α₂ subbirliklari yuklandi — endi β-subbirliklar birikadi.",
        visualStage: 0.1,
      },
      {
        id: "l6-s2",
        index: 2,
        title: "β₁ va β₂ qo‘shilishi — α₂β₂ T-tetramer",
        actionLabel: "To‘liq α₂β₂ tetramerni yig‘ish",
        reagentOrTool: "Quaternary Assembly (T-State)",
        description:
          "Ikkita zumrad β-globin subbirligi qo‘shilib to‘rtlamchi deoksigemoglobin hosil qiladi.",
        mechanism:
          "α₁β₁ va α₂β₂ dimerlararo tuz ko‘priklari va gidrofob aloqalar tetramerni tarang T (tense) holatda ushlab turadi.",
        formulaOrRule: "Hb = α₂β₂ (574 aa, Mw ≈ 64.5 kDa, T-holat)",
        visualCue:
          "Ikki zumrad β₁ va β₂ subbirligi qo‘shilib to‘liq 4-subbirlikli gemoglobin tetrameri yig‘iladi!",
        resultMessage: "4HHB tetrameri to‘liq yig‘ildi (deoksi T-holat).",
        visualStage: 0.2,
      },
      {
        id: "l6-s3",
        index: 3,
        title: "4 ta prostetik Protoporfirin IX (Gem) guruhi",
        actionLabel: "4 ta Gem diskini ajratish",
        reagentOrTool: "Protoporphyrin IX (Heme-b)",
        description:
          "Har bir subbirlikning gidrofob cho‘ntagidagi tekis porfirin halqasi yorishadi.",
        mechanism:
          "Gidrofob cho‘ntak suv molekulalarini kirgizmaydi, bu esa Fe²⁺ ning Fe³⁺ (metgemoglobin) ga oksidlanib qolishidan himoya qiladi.",
        formulaOrRule: "4 × Protoporfirin IX — Gidrofob cho‘ntak ichida",
        visualCue:
          "Har bir globin subbirligi markazida oltin sakkiz burchakli Gem disklari porlab ochiladi.",
        resultMessage: "4 ta prostetik gem halqasi ajratib ko‘rsatildi.",
        visualStage: 0.3,
      },
      {
        id: "l6-s4",
        index: 4,
        title: "Markaziy Fe²⁺ temir ionlari va His F8 bog‘i",
        actionLabel: "4 ta Fe²⁺ markazini faollashtirish",
        reagentOrTool: "Fe²⁺ + Proximal His F8",
        description:
          "Porfirin markazidagi ikki valentli temir (Fe²⁺) ionlari O₂ qabul qilishga shaylanadi.",
        mechanism:
          "Deoksi holatda Fe²⁺ yuqori spinli bo‘lib porfirin tekisligidan 0.4 Å chetga chiqib turadi; 6-koordinatsion o‘rin O₂ uchun bo‘sh.",
        formulaOrRule: "Fe²⁺ (N₄ porfirin + His F8) [6-o‘rin: O₂ uchun bo‘sh]",
        visualCue:
          "Har bir oltin gem markazidagi qizil Fe²⁺ shari yorqin qizil nur bilan faollashadi!",
        resultMessage:
          "4 ta Fe²⁺ koordinatsion markazi faol — kislorod bog‘lanishi boshlanishi mumkin.",
        visualStage: 0.4,
      },
      {
        id: "l6-s5",
        index: 5,
        title: "1-kislorod (O₂) ning α₁ gemiga bog‘lanishi",
        actionLabel: "1-O₂ ni bog‘lash",
        reagentOrTool: "Hb + O₂ ⇌ Hb(O₂)₁",
        description:
          "Birinchi O₂ molekulasi α₁ subbirligi ichidagi Fe²⁺ ioniga koordinatsion bog‘lanadi.",
        mechanism:
          "O₂ birikkach Fe²⁺ past spinli holatga o‘tib porfirin tekisligiga tortiladi va proksimal His F8 orqali F-spiralni siljitadi.",
        formulaOrRule: "1-bosqich: Hb + O₂ → Hb(O₂)₁ (K₁ — eng sekin bosqich)",
        visualCue:
          "Qizil ikki atomli O₂ molekulalari paydo bo‘lib, 1-O₂ α₁ gem markaziga aniq qo‘nadi!",
        resultMessage: "1-kislorod bog‘landi: α₁ subbirligida konformatsion siljish boshlandi.",
        visualStage: 0.5,
      },
      {
        id: "l6-s6",
        index: 6,
        title: "2-kislorod (O₂) va tuz ko‘priklarining uzilishi",
        actionLabel: "2-O₂ ni bog‘lash",
        reagentOrTool: "Hb(O₂)₁ + O₂ ⇌ Hb(O₂)₂",
        description:
          "Ikkinchi O₂ bog‘lanib, tetramerni T-holatda ushlab turgan ionli tuz ko‘priklarini uzadi.",
        mechanism:
          "Tuz ko‘priklari uzilgan sari qolgan bo‘sh gem markazlarining kislorodga yaqinligi keskin oshib boradi.",
        formulaOrRule: "2-bosqich: Hb(O₂)₁ + O₂ → Hb(O₂)₂ (Yaqinlik ↑)",
        visualCue:
          "2-O₂ molekulasi ham gemga qo‘nadi va tetramer subbirliklari yengil qimirlay boshlaydi.",
        resultMessage: "2 ta O₂ bog‘landi: T-holatdagi taranglik bo‘shashdi.",
        visualStage: 0.6,
      },
      {
        id: "l6-s7",
        index: 7,
        title: "Allosterik T → R konformatsion burilish (15°)",
        actionLabel: "T → R burilishini bajarish",
        reagentOrTool: "Allosteric Cooperative Shift",
        description:
          "α₁β₁ va α₂β₂ juftliklari o‘zaro ~15° burilib, tetramer ixcham R (relaxed) holatga o‘tadi.",
        mechanism:
          "R-holatda qolgan bo‘sh gem markazlarining O₂ ga affinligi deoksi T-holatdagidan ~300 marta yuqori bo‘ladi!",
        formulaOrRule: "T-holat (Tarang) ──15° burilish──▶ R-holat (Bo‘shashgan)",
        visualCue: "Barcha 4 subbirlik markazga qarab ixchamlashadi va ~15° burchakka buriladi!",
        resultMessage: "T → R allosterik o‘tish sodir bo‘ldi! Ijobiy kooperativlik ishga tushdi.",
        visualStage: 0.7,
      },
      {
        id: "l6-s8",
        index: 8,
        title: "3- va 4-O₂ ning tezkor kooperativ bog‘lanishi",
        actionLabel: "To‘liq Hb(O₂)₄ hosil qilish",
        reagentOrTool: "Hill Kooperativligi (n ≈ 2.8)",
        description:
          "R-holatda qolgan 3- va 4-O₂ molekulalari juda tez bog‘lanib oksigemoglobin hosil bo‘ladi.",
        mechanism:
          "Aynan shu kooperativ mexanizm tufayli gemoglobin to‘yinish egri chizig‘i S-simon (sigmoidal) bo‘lib, o‘pkada 98% to‘yinadi.",
        formulaOrRule: "Y(O₂) = (pO₂)^n / ((pO₂)^n + (P₅₀)^n),  n ≈ 2.8",
        visualCue:
          "Barcha 4 ta O₂ molekulasi 4 ta Fe²⁺ markaziga to‘liq birikib yorqin qizil nur beradi!",
        resultMessage: "To‘liq oksigemoglobin Hb(O₂)₄ shakllandi!",
        visualStage: 0.8,
      },
      {
        id: "l6-s9",
        index: 9,
        title: "Bor effekti: pH va pO₂ orqali O₂ ajralishini sinash",
        actionLabel: "Bor effektini faollashtirish",
        reagentOrTool: "Bohr Effect (H⁺ / CO₂)",
        description:
          "pH ni 7.0 ga yoki pO₂ ni 30 mmHg ga tushirsangiz, O₂ to‘qimalarga jonli ajralib chiqadi!",
        mechanism:
          "Ishlayotgan mushaklarda H⁺ va CO₂ ortib pH pasayadi; bu T-holatni barqarorlashtirib to‘qimalarga ko‘proq kislorod yetkazadi.",
        formulaOrRule: "Hb(O₂)₄ + H⁺ ⇌ HHb⁺ + 4 O₂  (pH↓ → P₅₀↑)",
        visualCue:
          "O‘ngdagi pO₂ va pH slayderlarini o‘zgartiring — O₂ lar Fe²⁺ dan jonli ajralishi va qaytishini ko‘ring!",
        resultMessage:
          "Bor effekti sinovi faol: o‘pka va to‘qima sharoitlarini jonli solishtiring.",
        visualStage: 0.9,
      },
      {
        id: "l6-s10",
        index: 10,
        title: "Cartoon / Ball-Stick / Surface qiyosiy 3D tahlil",
        actionLabel: "3D tasvirlash modellarini yakunlash",
        reagentOrTool: "3D Molecular Representations",
        description:
          "Cartoon, Ball & Stick, Molecular Surface va Subbirliklarni yoyish (Explode) rejimlarini solishtiring.",
        mechanism:
          "Har bir tasvirlash modeli turlicha ma’lumot beradi: Cartoon — 2° spirallar, Ball-Stick — atom bog‘lari, Surface — tashqi qobiq.",
        formulaOrRule: "PDB 4HHB • 4 subbirlik • 4 Gem • 4 O₂ ✓",
        visualCue:
          "To‘liq faol oksigemoglobin zarracha halqasi bilan barqaror aylanadi; 3 ta ko‘rinish rejimini sinang.",
        resultMessage: "L06 4HHB makromolekula 3D laboratoriyasi to‘liq yakunlandi!",
        visualStage: 1.0,
      },
    ],
    computeMetrics: (stage, params) => {
      const pO2 = params.pO2 ?? 85;
      const ph = params.bloodPh ?? 7.4;
      const p50 = 26.8 + (7.4 - ph) * 28;
      const nHill = 2.8;
      const satRaw = (Math.pow(pO2, nHill) / (Math.pow(pO2, nHill) + Math.pow(p50, nHill))) * 100;
      const saturation =
        stage < 0.45 ? 0 : clamp(Math.round(satRaw * clamp((stage - 0.35) / 0.55, 0.22, 1)), 4, 99);
      const boundO2 =
        stage < 0.45
          ? 0
          : stage < 0.55
            ? 1
            : stage < 0.65
              ? 2
              : stage < 0.78
                ? 3
                : Math.min(4, Math.round((saturation / 100) * 4));
      const stateLabel = stage >= 0.68 && saturation >= 55 ? "R-holat (Oksi)" : "T-holat (Deoksi)";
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
          status: stateLabel.startsWith("R") ? "optimal" : "active",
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
   * LAB 7 — PDB, UniProtKB va Modeller Gomologik Modellashtirish (10 bosqich)
   * ========================================================================== */
  {
    labId: "bioinf-lab-7",
    order: 7,
    code: "L07",
    shortTitle: "PDB, UniProt va Modeller",
    sceneType: "pdb-homology",
    reactionTitle: "UniProt, PDB (mmCIF) va Modeller gomologik modellashtirish reaksiyasi",
    reactionSummary:
      "UniProt nishonini olish, PDB shablon tanlash, 2D tekislash, fazoviy cheklov prujinalarini ulash, 2 fazali karkas tortilishi, loop optimizatsiyasi, rotamerlar, S–S ko‘prik va DOPE/GA341 bahosigacha 10 bosqichda bajaring.",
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
        meaning: "Ikki sistein (Cys6–Cys18) kovalent bog‘i",
      },
    ],
    conclusion:
      "Modeller gomologik modellashtirishning barcha 10 bosqichi yakunlandi: fazoviy cheklovlar, loop va rotamer optimizatsiyasi, S–S bog‘i va DOPE/GA341 validatsiyasi orqali yuqori aniqlikli 3D model yaratildi.",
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
        title: "UniProtKB dan nishon (Target) ketma-ketlikni olish",
        actionLabel: "Nishon FASTA ni yuklash",
        reagentOrTool: "UniProtKB → PIR (.ali)",
        description:
          "3D strukturasi noma’lum bo‘lgan nishon oqsilning aminokislota zanjiri yuklanadi.",
        mechanism:
          "UniProtKB yozuvidan signal peptidi, faol domenlar va konservativ sistein (Cys6, Cys18) koordinatalari aniqlanadi.",
        formulaOrRule: ">P1;Target_seq  |  Uzunlik: 28 domen qoldig‘i",
        visualCue:
          "O‘ng tomonda oltin rangli nishon (Target) zanjiri erkin tebranib ko‘rinadi (shablon hali xira).",
        resultMessage: "Nishon ketma-ketligi PIR formatiga tayyorlandi.",
        visualStage: 0.1,
      },
      {
        id: "l7-s2",
        index: 2,
        title: "wwPDB / mmCIF dan etalon shablon (Template) tanlash",
        actionLabel: "1.8 Å PDB shablonni ochish",
        reagentOrTool: "wwPDB • mmCIF / PDBx",
        description:
          "Yuqori aniqlikli (<2.0 Å) va >30% o‘xshashlikka ega PDB kristall shabloni yuklanadi.",
        mechanism:
          "mmCIF/PDBx faylida har bir atomning 3D X, Y, Z koordinatalari, B-faktor va tajriba rezolyutsiyasi (Å) saqlanadi.",
        formulaOrRule: "Shablon mezoni: Identity > 30%, Resolution ≤ 2.0 Å",
        visualCue: "Chapda moviy shaffof PDB shablon (Template) karkasi yorqinlashib ko‘rinadi!",
        resultMessage: "Yuqori aniqlikli PDB shablon tanlandi — endi 2D tekislash bajariladi.",
        visualStage: 0.2,
      },
      {
        id: "l7-s3",
        index: 3,
        title: "Shablon–Nishon struktura tekislash (`align2d`)",
        actionLabel: "align2d ni ishga tushirish",
        reagentOrTool: "Modeller align2d (Struktura-asosli)",
        description:
          "Nishon va shablon ketma-ketliklari ikkilamchi struktura elementlariga ko‘ra tekislanadi.",
        mechanism:
          "`align2d` oddiy ketma-ketlik tekislashidan farqli o‘laroq bo‘shliqlarni α-spiral ichiga emas, faqat tashqi halqalarga (loop) joylaydi.",
        formulaOrRule: "align2d(Template_3D, Target_1D) → Target-Template.ali",
        visualCue:
          "Nishon zanjiri shablonga biroz yaqinlashib, bir xil yo‘nalishga (parallel) keladi.",
        resultMessage: "Strukturaga asoslangan align2d tekislash bajarildi.",
        visualStage: 0.3,
      },
      {
        id: "l7-s4",
        index: 4,
        title: "Fazoviy cheklov prujinalarini (Restraints) ulash",
        actionLabel: "Yashil cheklovlarni yoqish",
        reagentOrTool: "Modeller Spatial Restraints",
        description:
          "Shablon atomlari orasidagi masofalar nishon zanjiriga elastik prujinalar shaklida ulanadi.",
        mechanism:
          "Modeller har bir Cα–Cα masofa va φ/ψ dihedral burchak uchun Gauss ehtimollik funksiyasini (PDF) tuzadi.",
        formulaOrRule: "F(R) = -ln P(R) = Σ -ln p_i(f_i)",
        visualCue: "Shablondan nishon zanjiriga yorqin yashil elastik cheklov prujinalari ulanadi!",
        resultMessage: "Fazoviy cheklov prujinalari ulandi — endi karkas shablonga tortiladi.",
        visualStage: 0.4,
      },
      {
        id: "l7-s5",
        index: 5,
        title: "1-bosqich karkas ko‘chirish (45% yaqinlashish)",
        actionLabel: "Karkasni tortishni boshlash",
        reagentOrTool: "Backbone Coordinate Transfer",
        description:
          "Yashil cheklov prujinalari qisqarib, oltin nishon karkasini moviy shablon tomon tortadi.",
        mechanism:
          "Konservativ spiral va β-qavat koordinatalari shablondan deyarli o‘zgarishsiz ko‘chiriladi.",
        formulaOrRule: "Konvergensiya: ~45% | RMSD tez pasaymoqda",
        visualCue:
          "Oltin nishon zanjiri yashil prujinalar bo‘ylab moviy shablon tomon yarim yo‘lgacha tortiladi!",
        resultMessage:
          "Birinchi bosqich tortilish bajarildi: karkas shakli shablonga moslashmoqda.",
        visualStage: 0.5,
      },
      {
        id: "l7-s6",
        index: 6,
        title: "2-bosqich to‘liq karkas moslashuvi (85%)",
        actionLabel: "Karkasni shablonga qulflash",
        reagentOrTool: "Variable Target Function Method",
        description:
          "Nishonning asosiy karkasi moviy shablon ichiga zich joylashib tebranishlar keskin kamayadi.",
        mechanism:
          "O‘zgaruvchan nishon funksiyasi (VTFM) avval yaqin, keyin uzoq atom cheklovlarini bosqichma-bosqich qanoatlantiradi.",
        formulaOrRule: "VTFM + Molecular Dynamics Simulated Annealing",
        visualCue:
          "Oltin zanjir moviy shablon ustiga deyarli to‘liq o‘rnashadi, yashil prujinalar qisqaradi!",
        resultMessage: "Asosiy karkas muvaffaqiyatli qulflandi — endi halqalar (loop) tozalanadi.",
        visualStage: 0.6,
      },
      {
        id: "l7-s7",
        index: 7,
        title: "O‘zgaruvchan halqalarni (Loop) optimallashtirish",
        actionLabel: "Loop Refinement ni bajarish",
        reagentOrTool: "Modeller LoopModel",
        description:
          "Shablonda mosligi past bo‘lgan 11–15 qoldiqlar halqasi ab initio tekislanadi.",
        mechanism:
          "Indel tushgan halqalar shablondan ko‘chirila olmaydi; LoopModel ularni energiya minimumigacha qayta bukib moslashtiradi.",
        formulaOrRule: "Loop Refinement: 11–15 qoldiqlar | DOPE_loop → min",
        visualCue:
          "Zanjirning o‘rta halqasidagi bo‘rtma tekislanib silliq shablon konturiga kiradi!",
        resultMessage: "O‘zgaruvchan halqalar optimallashtirildi.",
        visualStage: 0.7,
      },
      {
        id: "l7-s8",
        index: 8,
        title: "Yon zanjir rotamerlari va energiya minimizatsiyasi",
        actionLabel: "Sterik to‘qnashuvlarni bartaraf etish",
        reagentOrTool: "Rotamer Library + Conjugate Gradient",
        description:
          "Yon zanjirlar optimal burchaklarga qo‘yilib atomlararo sterik to‘qnashuvlar yo‘qotiladi.",
        mechanism:
          "Konjugat gradient minimizatsiyasi kovalent bog‘ uzunliklari, burchaklar va Van-der-Vaals itarilishini muvozanatlaydi.",
        formulaOrRule: "E_total = E_bond + E_angle + E_dihedral + E_vdW + E_elec",
        visualCue:
          "Zanjir tebranishi to‘xtab, barcha aminokislota sharlari tekis va silliq holatga keladi.",
        resultMessage: "Energiya minimizatsiyasi tugadi: sterik to‘qnashuvlar 0 ga tushdi.",
        visualStage: 0.8,
      },
      {
        id: "l7-s9",
        index: 9,
        title: "Konservativ S–S disulfid ko‘prigini yopish",
        actionLabel: "Cys6–Cys18 S–S bog‘ini ulash",
        reagentOrTool: "Disulfide Patch (Cys6–Cys18)",
        description:
          "Ikki sariq sistein qoldig‘i orasida kovalent S–S ko‘prik hosil bo‘lib model mustahkamlanadi.",
        mechanism:
          "Disulfid bog‘lanish (S–S ≈ 2.05 Å) uchlamchi modelning konformatsion barqarorligini keskin oshiradi.",
        formulaOrRule: "Cys6-SH + HS-Cys18 → Cys6-S–S-Cys18 (2.05 Å)",
        visualCue:
          "Ikki yorqin sariq sistein shari orasida qalin oltin S–S kovalent ko‘prik hosil bo‘ladi!",
        resultMessage: "S–S disulfid ko‘prigi yopildi — yakuniy sifat validatsiyasiga tayyor.",
        visualStage: 0.9,
      },
      {
        id: "l7-s10",
        index: 10,
        title: "DOPE, GA341 va Ramachandran validatsiyasi",
        actionLabel: "Model sifatini tasdiqlash",
        reagentOrTool: "DOPE • GA341 • MolProbity",
        description:
          "Yaratilgan 3D gomologik modelning statistik energiyasi va geometrik aniqligi tasdiqlanadi.",
        mechanism:
          "Eng past DOPE, GA341 > 0.70, RMSD < 1.5 Å va Ramachandran maqbul >92% yuqori sifatli model mezonidir.",
        formulaOrRule: "GA341 ≥ 0.70 | Rama ≥ 92% | RMSD ≤ 1.5 Å ✓",
        visualCue:
          "Prujinalar yechilib, tayyor oltin gomologik model S–S ko‘prigi bilan yorqin barqaror aylanadi!",
        resultMessage:
          "L07 Modeller gomologik modellashtirish yakunlandi: yuqori sifatli 3D model tasdiqlandi!",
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
            4.3 -
            (seqId / 100) * 2.35 -
            stage * 1.25 -
            (minSteps / 1000) * 0.35 -
            modeBonus * 2
          ).toFixed(2),
        ),
        0.48,
        4.5,
      );
      const dope = Math.round(-4000 - seqId * 52 - stage * 4000 - minSteps * 1.4);
      const ga341 = clamp(
        Number((0.32 + (seqId / 100) * 0.38 + stage * 0.27 + modeBonus).toFixed(2)),
        0.3,
        1.0,
      );
      const ramaFavored = clamp(Math.round(72 + stage * 20 + (minSteps / 1000) * 6), 70, 99);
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
   * LAB 8 — 3D Struktura Taxlanishi, AlphaFold & Issiqlik Denaturatsiyasi (10 bosqich)
   * ========================================================================== */
  {
    labId: "bioinf-lab-8",
    order: 8,
    code: "L08",
    shortTitle: "3D struktura taxlanishi (AlphaFold)",
    sceneType: "protein-folding",
    reactionTitle: "Oqsilning 3D fazoviy taxlanishi, AlphaFold pLDDT va issiqlik denaturatsiyasi",
    reactionSummary:
      "Chiziqli polipeptiddan N- va C-uch α-spirallari yadrolanishi, β-burma, molten globule, gidrofob kollaps, nativ 3D globula, pLDDT shkalasi va issiqlik denaturatsiyasigacha 10 bosqichda boshqaring!",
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
      "Oqsil taxlanishi va AlphaFold2 / SWISS-MODEL tahlilining barcha 10 bosqichi yakunlandi: chiziqli zanjirning 2°→3° globulaga taxlanishi va >70°C da denaturatsiyasi to‘liq kuzatildi.",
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
        actionLabel: "40 qoldiqli zanjirni kiritish",
        reagentOrTool: "Anfinsen Gipotezasi (1°)",
        description:
          "40 ta aminokislotadan iborat polipeptid to‘liq yoyilgan holda kameraga joylanadi.",
        mechanism:
          "Birlamchi ketma-ketlikda oqsilning yakuniy 3D tuzilishini belgilovchi barcha fizik-kimyoviy axborot kodlangan.",
        formulaOrRule: "1°-ketma-ketlik (40 aa) | Rg ≈ 23.5 Å (Maksimal)",
        visualCue:
          "Polipeptid zanjiri gorizontal tekis chiziq shaklida to‘q sariq/zarg‘aldoq rangda yoyilib turadi.",
        resultMessage:
          "Birlamchi zanjir yuklandi: taxlanish voronkasi (folding funnel) boshlanishiga tayyor.",
        visualStage: 0.1,
      },
      {
        id: "l8-s2",
        index: 2,
        title: "Suv muhitida tebranish va burilish nuqtalari",
        actionLabel: "Suv qobig‘i ta’sirini yoqish",
        reagentOrTool: "Solvation & φ/ψ Dihedral Search",
        description:
          "Peptid bog‘lari atrofida ruxsat etilgan φ va ψ burchaklar bo‘yicha dastlabki bukilish boshlanadi.",
        mechanism:
          "Levinthal paradoksiga ko‘ra oqsil barcha konformatsiyalarni tasodifiy sinamaydi, balki energiya gradienti bo‘ylab mahalliy yadrolanishdan boshlaydi.",
        formulaOrRule: "Ramachandran (φ, ψ) ruxsat etilgan burchaklar",
        visualCue:
          "Chiziqli zanjir to‘lqinsimon egilib, uchlarida dastlabki burilishlar paydo bo‘ladi.",
        resultMessage: "Dastlabki konformatsion yo‘nalish belgilandi.",
        visualStage: 0.2,
      },
      {
        id: "l8-s3",
        index: 3,
        title: "N-uch α-spiral yadrolanishi (1–16 qoldiqlar)",
        actionLabel: "Chap α-spiralni o‘rash",
        reagentOrTool: "H-bog‘lar (i → i+4) N-term",
        description:
          "Zanjirning chap (N-terminal) qismida i→i+4 vodorod bog‘lari hosil bo‘lib α-spiral o‘raladi.",
        mechanism:
          "α-spiral har bir aylanada 3.6 aminokislotadan iborat bo‘lib, o‘qqa parallel vodorod bog‘lari bilan qattiq mustahkamlanadi.",
        formulaOrRule: "N-α-spiral: C=O(i) ··· H-N(i+4), qadam = 5.4 Å",
        visualCue:
          "Zanjirning faqat chap tomoni (1–16) tik silindrik α-spiralga o‘raladi (o‘ng tomon hali yoyiq)!",
        resultMessage: "N-terminal α-spiral shakllandi — endi C-terminal spiral o‘raladi.",
        visualStage: 0.3,
      },
      {
        id: "l8-s4",
        index: 4,
        title: "C-uch α-spiral yadrolanishi (27–40 qoldiqlar)",
        actionLabel: "O‘ng α-spiralni o‘rash",
        reagentOrTool: "H-bog‘lar (i → i+4) C-term",
        description:
          "Zanjirning o‘ng (C-terminal) qismida ham ikkinchi barqaror α-spiral yadrolanadi.",
        mechanism:
          "Ikkita mustaqil α-spiral yadrosi (foldon) mikrosekundlar ichida hosil bo‘lib uchlamchi yig‘ilishga asos yaratadi.",
        formulaOrRule: "Ikkilamchi (2°) elementlar: α₁ (1–16) + α₂ (27–40)",
        visualCue:
          "Endi o‘ng tomon (27–40) ham ikkinchi tik α-spiralga o‘raladi, o‘rta qism esa ko‘prik bo‘lib turadi!",
        resultMessage: "Har ikkala α-spiral shakllandi — endi o‘rta β-burma bukiladi.",
        visualStage: 0.4,
      },
      {
        id: "l8-s5",
        index: 5,
        title: "Markaziy β-burma (β-hairpin) shakllanishi",
        actionLabel: "O‘rta β-burmani bukish",
        reagentOrTool: "β-Turn + Antiparallel H-bonds",
        description:
          "17–26 qoldiqlar 180° teskari burilib, ikki spiralni bir-biriga yaqinlashtiruvchi β-burmani tuzadi.",
        mechanism:
          "Glitsin va Prolin qoldiqlari keskin β-burilish (β-turn) yasashga yordam berib uzoq domenlarni yaqinlashtiradi.",
        formulaOrRule: "β-hairpin (17–26 aa) → Ikki spiral orasidagi sharnir",
        visualCue:
          "Markaziy halqa tepaga bukilib, chap va o‘ng α-spirallar o‘zaro yaqinlashishni boshlaydi!",
        resultMessage: "Ikkilamchi struktura (α–β–α) to‘liq tayyorlandi.",
        visualStage: 0.5,
      },
      {
        id: "l8-s6",
        index: 6,
        title: "Molten Globule (Erigan globula) oraliq holati",
        actionLabel: "Oraliq globulani yig‘ish",
        reagentOrTool: "Molten Globule State",
        description:
          "Ikkilamchi spirallar va β-burma bir-biriga tortilib oraliq zichlikdagi globulaga kiradi.",
        mechanism:
          "Molten globule holatida oqsil deyarli nativ o‘lchamga ega bo‘ladi, ammo yon zanjirlar hali qattiq qulflanmagan bo‘ladi.",
        formulaOrRule: "Holat: 2° tayyor, 3° oraliq zichlanish (Rg ↓)",
        visualCue:
          "Ikki spiral markazga qarab yaqinlashadi va qoldiqlar sariqdan och moviy rangga o‘ta boshlaydi.",
        resultMessage: "Molten globule bosqichiga o‘tildi — gidrofob kollaps boshlanmoqda.",
        visualStage: 0.6,
      },
      {
        id: "l8-s7",
        index: 7,
        title: "Gidrofob kollaps va markaziy yadro shakllanishi",
        actionLabel: "Gidrofob yadroni yig‘ish",
        reagentOrTool: "Hydrophobic Effect (ΔS_water > 0)",
        description:
          "Val, Leu, Ile, Phe kabi qutbsiz yon zanjirlar suvdan qochib markaziy yadroga jamlanadi.",
        mechanism:
          "Qutbsiz qoldiqlar ichkariga yig‘ilganda atrofdagi suv molekulalari erkinlashib entropiya ortadi (ΔG < 0).",
        formulaOrRule: "ΔG = ΔH - TΔS < 0  (Asosiy harakatlantiruvchi kuch)",
        visualCue: "Oqsil markazida shaffof oltin Gidrofob Yadro shari paydo bo‘lib yorqin yonadi!",
        resultMessage: "Gidrofob kollaps sodir bo‘ldi: ichki yadro suvdan himoyalandi.",
        visualStage: 0.7,
      },
      {
        id: "l8-s8",
        index: 8,
        title: "Nativ 3D uchlamchi globulaning to‘liq qulflanishi",
        actionLabel: "Nativ globulani zichlash",
        reagentOrTool: "Tertiary Packing (vdW + Salt Bridges)",
        description:
          "Yon zanjirlar o‘zaro pazl kabi joylashib eng past energiyali biologik faol 3D shaklni oladi.",
        mechanism:
          "Gidrofob yadro + tuz ko‘priklari + Van-der-Vaals aloqalari oqsilni minimal inersiya radiusi (Rg ≈ 13 Å) ga keltiradi.",
        formulaOrRule: "Native Fold: E_free = Global Minimum | Rg ≈ 13 Å",
        visualCue: "Barcha 40 qoldiq eng ixcham 3D globula shakliga zichlanadi!",
        resultMessage: "Nativ 3D uchlamchi struktura to‘liq shakllandi.",
        visualStage: 0.8,
      },
      {
        id: "l8-s9",
        index: 9,
        title: "AlphaFold2 pLDDT va SWISS-MODEL GMQE baholash",
        actionLabel: "pLDDT ishonchliligini bo‘yash",
        reagentOrTool: "AlphaFold2 Evoformer • SWISS-MODEL",
        description:
          "Har bir qoldiq uchun pLDDT (0–100) mahalliy aniqlik va GMQE sifat bahosi hisoblanadi.",
        mechanism:
          "pLDDT > 90 atomik aniqlikdagi spiral/yadroni, 70–90 ishonchli karkasni, <50 esa tartibsiz hududni bildiradi.",
        formulaOrRule: "pLDDT > 90 (Ko‘k) | GMQE ≥ 0.85 | QMEAN ≈ 0",
        visualCue:
          "Spiral va yadro qoldiqlari to‘q ko‘k (pLDDT > 90), halqa esa och moviy rangga kiradi!",
        resultMessage: "AlphaFold2 va SWISS-MODEL yuqori ishonchlilikni (pLDDT > 90) tasdiqladi.",
        visualStage: 0.9,
      },
      {
        id: "l8-s10",
        index: 10,
        title: "Termal denaturatsiya sinovi (T > 70°C)",
        actionLabel: "Harorat chegarasini sinash",
        reagentOrTool: "Thermal Denaturation (T_m ≈ 68°C)",
        description:
          "Harorat slayderini 85°C ga ko‘taring va oqsilning jonli ochilib denaturatsiya bo‘lishini ko‘ring!",
        mechanism:
          "Harorat T_m dan oshganda issiqlik kinetik energiyasi kuchsiz H-bog‘lar va gidrofob yadroni buzib oqsilni yoyib yuboradi.",
        formulaOrRule: "T > 68°C → H-bog‘lar uzilishi → Denaturatsiya (pLDDT↓, Rg↑)",
        visualCue:
          "37°C da ixcham ko‘k globula; harorat slayderini >75°C qilsangiz qizg‘ish rangda yoyilib tebranadi!",
        resultMessage:
          "L08 3D taxlanish laboratoriyasi yakunlandi! Harorat va pH slayderlari bilan jonli tajriba qiling.",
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
      const plddt = clamp(Math.round(35 + effectiveFold * 61), 32, 97);
      const rg = (24.5 - effectiveFold * 11.8).toFixed(1);
      const gmqe = clamp(Number((0.3 + effectiveFold * 0.64).toFixed(2)), 0.25, 0.96);
      const stateText =
        heatDenat > 0.45
          ? "Denaturatsiya!"
          : effectiveFold > 0.72
            ? "Nativ globula"
            : "Taxlanmoqda";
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
   * LAB 9 — RasMol va UCSF Chimera / ChimeraX da 1LYZ Lizotsim Tahlili (10 bosqich)
   * ========================================================================== */
  {
    labId: "bioinf-lab-9",
    order: 9,
    code: "L09",
    shortTitle: "RasMol va ChimeraX tahlili",
    sceneType: "rasmol-chimera",
    reactionTitle: "Lizotsim (1LYZ) faol markazini RasMol va UCSF ChimeraX da tahlil qilish",
    reactionSummary:
      "1LYZ α- va β-domenlarini alohida yuklash, RasMol rang sxemasi, Glu35 va Asp52 katalitik juftligini ketma-ket ajratish, lazer masofa o‘lchash, H-bog‘lar tarmog‘i va molekulyar sirtgacha 10 bosqichda bajaring.",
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
      "RasMol va UCSF ChimeraX ning barcha 10 bosqichi bajarildi: 1LYZ domenlari, Glu35–Asp52 katalitik juftligi (~5.4 Å), H-bog‘lar tarmog‘i va shaffof sirt qobig‘i to‘liq tahlil qilindi.",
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
        title: "PDB 1LYZ ni ochish — α-domen (Chap bo‘lak)",
        actionLabel: "open 1lyz (α-domen)",
        reagentOrTool: "ChimeraX: open 1lyz",
        description: "Tovuq tuxumi lizotsimining (129 aa) spirallarga boy chap α-domeni yuklanadi.",
        mechanism:
          "Lizotsim 2 ta strukturaviy domendan iborat; α-domen 4 ta α-spiraldan tashkil topib faol yoriqning bir devorini hosil qiladi.",
        formulaOrRule: "open 1lyz; cartoon /A:1-40,89-129",
        visualCue:
          "Chap tomonda spirallarga boy α-domen lentasi paydo bo‘ladi (o‘ng β-domen hali yopiq).",
        resultMessage: "1LYZ α-domeni yuklandi — endi β-domen qo‘shiladi.",
        visualStage: 0.1,
      },
      {
        id: "l9-s2",
        index: 2,
        title: "β-domen qo‘shilishi va substrat yorig‘i",
        actionLabel: "β-domenni ulab yoriqni ochish",
        reagentOrTool: "Cartoon Full Structure",
        description:
          "O‘ng tomonda antiparallel β-qavatli domen qo‘shilib, markazda chuqur katalitik yoriq hosil bo‘ladi.",
        mechanism:
          "Ikki domen orasidagi chuqur yoriq bakteriya hujayra devorining 6 ta qand halqali peptidoglikan zanjirini qamrab oladi.",
        formulaOrRule: "1LYZ = α-domen + β-domen (Markaziy faol yoriq)",
        visualCue:
          "O‘ngda β-domen ochiladi va ikki domen o‘rtasida aniq katalitik yoriq ko‘rinadi!",
        resultMessage: "To‘liq 1LYZ ikki domenli arxitekturasi tiklandi.",
        visualStage: 0.2,
      },
      {
        id: "l9-s3",
        index: 3,
        title: "RasMol `color structure` rang sxemasini qo‘llash",
        actionLabel: "Ikkilamchi strukturani bo‘yash",
        reagentOrTool: "RasMol: color structure",
        description:
          "α-spirallar pushti, β-qavatlar esa oltin rangga bo‘yalib domen chegarasi yaqqol ko‘rsatiladi.",
        mechanism:
          "Rang sxemalari (`structure`, `hydrophobicity`, `cpk`) oqsil ichidagi ikkilamchi va kimyoviy xususiyatlarni tez o‘qishga imkon beradi.",
        formulaOrRule: "color helix magenta; color strand gold",
        visualCue:
          "α-domen yorqin pushti, β-domen oltin tusga kiradi; o‘ngdagi 3 ta rang rejimini sinab ko‘ring.",
        resultMessage: "Rang sxemasi qo‘llandi — endi katalitik qoldiqlar ajratiladi.",
        visualStage: 0.3,
      },
      {
        id: "l9-s4",
        index: 4,
        title: "Glu35 proton donorini ajratish (`select :35`)",
        actionLabel: "Glu35 ni yoritish",
        reagentOrTool: "select /A:35; show sel; color sel red",
        description:
          "α-domen devoridagi Glu35 katalitik qoldig‘i atomik shar va qizil halqa bilan belgilanadi.",
        mechanism:
          "Glu35 gidrofob cho‘ntakda joylashgani uchun pK_a ≈ 6.2 ga ko‘tarilgan va protonlangan (-COOH) holda substratga H⁺ uzatadi.",
        formulaOrRule: "Glu35 (Proton donori, pK_a ≈ 6.2)",
        visualCue: "Yoriqning chap devorida qizil halqali Glu35 shari kattalashib yorqin porlaydi!",
        resultMessage: "Glu35 proton donori faol yoriq ichida belgilandi.",
        visualStage: 0.4,
      },
      {
        id: "l9-s5",
        index: 5,
        title: "Asp52 nukleofilini ajratish (`select :52`)",
        actionLabel: "Asp52 ni yoritish",
        reagentOrTool: "select /A:52; show sel; color sel green",
        description:
          "Qarama-qarshi β-domen devoridagi Asp52 qoldig‘i yashil halqa bilan ko‘rsatiladi.",
        mechanism:
          "Asp52 qutbli muhitda ionlangan (-COO⁻) bo‘lib, kataliz jarayonida oraliq glikozil-ferment kovalent bog‘ini barqarorlashtiradi.",
        formulaOrRule: "Asp52 (Nukleofil, -COO⁻, pK_a ≈ 3.7)",
        visualCue:
          "Yoriqning o‘ng devorida yashil halqali Asp52 shari porlab, Glu35 qarshisida juftlik hosil qiladi!",
        resultMessage: "Glu35 va Asp52 katalitik juftligi to‘liq ajratildi.",
        visualStage: 0.5,
      },
      {
        id: "l9-s6",
        index: 6,
        title: "ChimeraX lazer masofa o‘lchovi (`distance`)",
        actionLabel: "Glu35 ↔ Asp52 lazerini yoqish",
        reagentOrTool: "distance /A:35@OE2 /A:52@OD2",
        description:
          "Glu35 va Asp52 orasiga firuzarang 3D o‘lchov lazeri tortilib masofa Ångstremda o‘lchanadi.",
        mechanism:
          "Koshland saqlovchi mexanizmi uchun ikki karboksil guruhi orasida ~5.4 Å masofa bo‘lishi shart.",
        formulaOrRule: "d(Glu35@OE2 — Asp52@OD2) = 5.4 Å (Optimal)",
        visualCue:
          "Qizil Glu35 va yashil Asp52 orasida yorqin firuzarang lazer chizig‘i va 'Lazer: 5.4 Å' yorlig‘i yonadi!",
        resultMessage:
          "Masofa o‘lchandi: ~5.4 Å — yoriq kengligi slayderi bilan jonli o‘zgartirib ko‘ring.",
        visualStage: 0.6,
      },
      {
        id: "l9-s7",
        index: 7,
        title: "Markaziy vodorod bog‘larini aniqlash (1-qism)",
        actionLabel: "Ichki H-bog‘larni ko‘rsatish",
        reagentOrTool: "hbonds (Cutoff ≤ 3.2 Å)",
        description: "Faol yoriq markazidagi dastlabki 4 ta eng kuchli vodorod bog‘i aniqlanadi.",
        mechanism:
          "Qisqa vodorod bog‘lari (2.6–3.0 Å) ikki domenning nisbiy joylashuvini qat’iy fiksatsiya qiladi.",
        formulaOrRule: "H-bond: d(D···A) ≤ 3.2 Å, burchak ≥ 120°",
        visualCue:
          "Ikki domen orasida dastlabki 4 ta sariq-oltin vodorod bog‘i chizig‘i paydo bo‘ladi!",
        resultMessage: "Markaziy H-bog‘lar aniqlandi — endi to‘liq tarmoq ochiladi.",
        visualStage: 0.7,
      },
      {
        id: "l9-s8",
        index: 8,
        title: "To‘liq H-bog‘lar tarmog‘ini chizish (`hbonds reveal`)",
        actionLabel: "Barcha H-bog‘larni yoqish",
        reagentOrTool: "ChimeraX: hbonds reveal true",
        description:
          "Belgilangan chegara doirasidagi barcha 8 ta barqarorlashtiruvchi H-bog‘ tarmog‘i ochiladi.",
        mechanism:
          "H-bog‘ chegarasi slayderini 2.2 dan 4.0 Å ga sursangiz, donor–akseptor mezoniga tushuvchi bog‘lar soni jonli o‘zgaradi.",
        formulaOrRule: "hbonds reveal true color gold dashes 6",
        visualCue: "Butun yoriq balandligi bo‘ylab to‘liq 8 ta oltin vodorod bog‘i chiziladi!",
        resultMessage: "To‘liq H-bog‘lar tarmog‘i namoyish etildi.",
        visualStage: 0.8,
      },
      {
        id: "l9-s9",
        index: 9,
        title: "Shaffof molekulyar sirt (`surface`) qo‘llash",
        actionLabel: "Van-der-Vaals sirtini yoqish",
        reagentOrTool: "surface; transparency 75",
        description: "Erituvchiga ochiq Van-der-Vaals sirt qobig‘i shaffof tarzda ustiga yopiladi.",
        mechanism:
          "Shaffof molekulyar sirt substrat kiradigan tashqi yoriq shaklini ko‘rsatib, ichki Glu35/Asp52 ni ham berkitmaydi.",
        formulaOrRule: "surface /A; transparency 75 surfaces | SASA ≈ 6,240 Å²",
        visualCue:
          "Moviy shaffof 3D sirt qobig‘i lizotsimni o‘rab oladi; shaffoflik slayderi bilan boshqaring!",
        resultMessage: "Molekulyar sirt va SASA maydoni muvaffaqiyatli hisoblandi.",
        visualStage: 0.9,
      },
      {
        id: "l9-s10",
        index: 10,
        title: "Nashr sifatli vizualizatsiya va yakuniy eksport",
        actionLabel: "Tahlilni yakunlash",
        reagentOrTool: "ChimeraX: save 1lyz_fig.png",
        description:
          "Barcha qatlamlar (domenlar, katalitik juftlik, lazer, H-bog‘lar va sirt) bir kadrda tasdiqlanadi.",
        mechanism:
          "Yuqori aniqlikli 3D tasvirlar ilmiy maqolalar va laboratoriya hisobotlarida ferment mexanizmini isbotlash uchun ishlatiladi.",
        formulaOrRule: "save 1lyz_active_site.png width 2400 supersample 3 ✓",
        visualCue:
          "Barcha qatlamlar uyg‘un nur bilan aylanib, to‘liq ChimeraX o‘lchov sahnasi yakunlanadi!",
        resultMessage: "L09 RasMol va ChimeraX laboratoriyasi to‘liq yakunlandi!",
        visualStage: 1.0,
      },
    ],
    computeMetrics: (stage, params) => {
      const cleft = params.cleftAperture ?? 5.4;
      const hCutoff = params.hbondCutoff ?? 3.2;
      const hBonds =
        stage < 0.65
          ? 0
          : stage < 0.78
            ? Math.max(1, Math.round((hCutoff - 2.0) * 6))
            : Math.max(2, Math.round((hCutoff - 2.0) * 14 * stage));
      const catalyticFit = clamp(Math.round(100 - Math.abs(cleft - 5.4) * 18), 32, 99);
      const sasa = Math.round(6240 + (cleft - 5.4) * 180);
      return [
        {
          label: "Glu35 ↔ Asp52 masofa",
          value: stage >= 0.58 ? cleft.toFixed(1) : "—",
          unit: stage >= 0.58 ? "Å" : "",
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
   * LAB 10 — Molekulyar Doking: AutoDock Vina & Ligand–Retseptor (10 bosqich)
   * ========================================================================== */
  {
    labId: "bioinf-lab-10",
    order: 10,
    code: "L10",
    shortTitle: "Molekulyar doking (AutoDock)",
    sceneType: "molecular-docking",
    reactionTitle: "Ligand–retseptor molekulyar doking reaksiyasi (AutoDock Vina)",
    reactionSummary:
      "Retseptor PDBQT tayyorlash, faol qoldiqlarni belgilash, ligand PDBQT, AutoDock Grid Box, konformatsion qidiruv, cho‘ntakka tushish, Induced-Fit siqilish, bosqichma-bosqich H-bog‘lar va ΔG / RMSD validatsiyasigacha 10 bosqichda bajaring!",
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
      "AutoDock Vina molekulyar dokingning barcha 10 bosqichi muvaffaqiyatli yakunlandi: PDBQT tayyorlash, Grid Box, induced-fit, 4 ta H-bog‘, ΔG < -8 kcal/mol va RMSD < 2.0 Å redocking to‘liq isbotlandi.",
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
        title: "Retseptor oqsilni PDBQT formatiga tayyorlash",
        actionLabel: "Retseptor PDBQT ni yuklash",
        reagentOrTool: "AutoDockTools (Polar H + Q)",
        description:
          "Kristall suv molekulalari o‘chiriladi, qutbli vodorodlar va Gasteiger zaryadlari qo‘shiladi.",
        mechanism:
          "Suv molekulalari dokingda faol cho‘ntakni to‘sib qo‘yishi mumkin; PDBQT formati har bir atomga zaryad (Q) va AutoDock turi (T) biriktiradi.",
        formulaOrRule: "Receptor.pdb → [-H₂O + Polar H + Gasteiger Q] → Receptor.pdbqt",
        visualCue:
          "Moviy retseptor faol cho‘ntagi va ikkita ochiq yon spiral jag‘i stendda ko‘rinadi.",
        resultMessage: "Retseptor PDBQT tayyor — faol cho‘ntak qoldiqlarini belgilashga o‘tiladi.",
        visualStage: 0.1,
      },
      {
        id: "l10-s2",
        index: 2,
        title: "Faol cho‘ntak qoldiqlarini (Binding Site) aniqlash",
        actionLabel: "4 ta faol qoldiqni yoritish",
        reagentOrTool: "Binding Pocket Cavity Detector",
        description:
          "Cho‘ntak ichidagi 4 ta qutbli donor/akseptor qoldiq yorqin moviy sharlar bilan belgilanadi.",
        mechanism:
          "Faol markaz koordinatalari (center_x, center_y, center_z) aynan shu katalitik va bog‘lovchi qoldiqlar markazidan olinadi.",
        formulaOrRule: "Binding Site: 4 ta asosiy qutbli langar qoldig‘i",
        visualCue:
          "Retseptor cho‘ntagi ichida 4 ta yorqin ko‘k-moviy faol qoldiq shari kattalashib yonadi!",
        resultMessage: "Faol markaz koordinatalari aniqlandi.",
        visualStage: 0.2,
      },
      {
        id: "l10-s3",
        index: 3,
        title: "Kichik molekula — Ligand (PDBQT) tayyorlash",
        actionLabel: "Ligand va torsiya daraxtini yuklash",
        reagentOrTool: "Ligand PDBQT (TORSDOF)",
        description:
          "Aromatik halqa va qutbli O/N farmakoforli ligand doking kirish nuqtasiga qo‘yiladi.",
        mechanism:
          "Ligand PDBQT da barcha erkin aylanuvchi bog‘lar (rotatable bonds — TORSDOF) aniqlanib, qidiruvda egiluvchanlik ta’minlanadi.",
        formulaOrRule: "Ligand.sdf → Energiya minimizatsiya → Ligand.pdbqt",
        visualCue:
          "Retseptor tepasida yashil aromatik halqali va 4 farmakoforli Ligand molekulasi paydo bo‘ladi!",
        resultMessage: "Ligand PDBQT tayyor — endi AutoDock Grid Box o‘rnatiladi.",
        visualStage: 0.3,
      },
      {
        id: "l10-s4",
        index: 4,
        title: "AutoDock Grid Box (22×22×22 Å) qutisini o‘rnatish",
        actionLabel: "Grid Box panjarasini yoqish",
        reagentOrTool: "AutoGrid / Vina Search Space",
        description:
          "Faol cho‘ntak ustiga qidiruv chegarasini belgilovchi firuzarang 3D kub o‘rnatiladi.",
        mechanism:
          "Grid Box ligandning translatsion qidiruv hajmini cheklaydi; slayder yordamida quti o‘lchamini (14–32 Å) jonli o‘zgartirish mumkin.",
        formulaOrRule: "size_x = size_y = size_z = 22 Å | exhaustiveness = 16",
        visualCue: "Faol cho‘ntak atrofida firuzarang 3D kub panjara (AutoDock Grid Box) yonadi!",
        resultMessage: "Grid Box markazlashtirildi — AutoDock Vina qidiruvi boshlanishi mumkin.",
        visualStage: 0.4,
      },
      {
        id: "l10-s5",
        index: 5,
        title: "Konformatsion qidiruv (Monte-Karlo + BFGS)",
        actionLabel: "Ligandni cho‘ntak kirishiga tushirish",
        reagentOrTool: "AutoDock Vina Global Search",
        description:
          "Ligand Grid Box ichida aylanib va siljib elektrostatik tortishish bo‘ylab yarim tushadi.",
        mechanism:
          "AutoDock Vina Iterated Local Search + BFGS gradient optimizatsiyasi orqali ligandning eng qulay orientatsiyasini izlaydi.",
        formulaOrRule: "Vina Search: (x, y, z) + Kvaternion + Torsiya",
        visualCue:
          "Ligand yuqoridan pastga tushib, retseptor cho‘ntagi og‘zida aylanib optimal burchak izlaydi!",
        resultMessage: "Ligand cho‘ntak kirishiga yetdi: elektrostatik yo‘naltirish faol.",
        visualStage: 0.5,
      },
      {
        id: "l10-s6",
        index: 6,
        title: "Ligandning faol cho‘ntak tubiga to‘liq sho‘ng‘ishi",
        actionLabel: "Cho‘ntakka to‘liq joylashtirish",
        reagentOrTool: "Steric Complementarity Fit",
        description:
          "Ligand faol cho‘ntak ichiga to‘liq kirib, aromatik halqa gidrofob cho‘ntakda o‘rnashadi.",
        mechanism:
          "Ligandning shakli va zaryad taqsimoti retseptor cho‘ntagiga sterik jihatdan mos tushganda Van-der-Vaals energiyasi keskin tushadi.",
        formulaOrRule: "Komplementarlik: Shakl + Elektrostatika + Gidrofoblik",
        visualCue: "Ligand cho‘ntak tubiga to‘liq tushib joylashadi!",
        resultMessage: "Ligand faol cho‘ntakka kirdi — endi Induced-Fit moslashuvi boshlanadi.",
        visualStage: 0.6,
      },
      {
        id: "l10-s7",
        index: 7,
        title: "Induksiyalangan moslashuv (Induced-Fit)",
        actionLabel: "Retseptor jag‘larini siqish",
        reagentOrTool: "Koshland Induced-Fit Model",
        description:
          "Retseptorning chap va o‘ng moviy spiral jag‘lari ligandni mahkam quchoqlash uchun ichkariga siljiydi.",
        mechanism:
          "Tirik oqsillar qattiq qulf emas: ligand kirgach yon domenlar konformatsion moslashib kompleksni qo‘shimcha barqarorlashtiradi.",
        formulaOrRule: "R + L ⇌ [R·L]* (Induced-Fit) ⇌ R·L_barqaror",
        visualCue:
          "Retseptorning ikkala yon spiral jag‘i markazga qarab yumshoq siqilib ligandni qamrab oladi!",
        resultMessage: "Induced-fit bajarildi: retseptor–ligand kontakti maksimal darajaga yetdi.",
        visualStage: 0.7,
      },
      {
        id: "l10-s8",
        index: 8,
        title: "Birinchi 2 ta asosiy vodorod bog‘i (O / N)",
        actionLabel: "Asosiy H-bog‘larni ulash",
        reagentOrTool: "Primary Polar H-Bonds",
        description:
          "Ligandning qutbli kislorod (qizil) va azot (ko‘k) guruhlari retseptor bilan dastlabki H-bog‘larni tuzadi.",
        mechanism:
          "Har bir yo‘nalgan vodorod bog‘i bog‘lanish erkin energiyasiga (ΔG) taxminan -1.5 dan -2.8 kcal/mol gacha hissa qo‘shadi.",
        formulaOrRule: "H-bond #1–#2: d(D···A) ≈ 2.8 Å (ΔG ↓)",
        visualCue:
          "Ligand va chap/o‘ng faol qoldiqlar orasida birinchi 2 ta yorqin zumrad H-bog‘ ko‘prigi yonadi!",
        resultMessage: "2 ta birlamchi vodorod bog‘i shakllandi — ΔG sezilarli pasaydi.",
        visualStage: 0.8,
      },
      {
        id: "l10-s9",
        index: 9,
        title: "Barcha 4 ta H-bog‘ va gidrofob π-kontaktlar",
        actionLabel: "To‘liq bog‘lar tarmog‘ini yopish",
        reagentOrTool: "Full Interaction Network",
        description:
          "Qolgan 2 ta bog‘ ham ulanib, ligand barcha 4 nuqtada retseptor cho‘ntagiga mahkam qulflanadi.",
        mechanism:
          "Vodorod bog‘lari + gidrofob ta’sirlashuvlar + π-stacking birgalikda nanomolyar (nM) darajadagi kuchli affinlik beradi.",
        formulaOrRule: "ΔG_bind = ΔG_vdW + ΔG_hbond + ΔG_elec + ΔG_desolv + ΔG_tors",
        visualCue:
          "Barcha 4 ta zumrad H-bog‘ ko‘prigi yonadi! Torsiya slayderini burab bog‘lar uzilishini jonli sinang.",
        resultMessage: "To‘liq molekulyar bog‘lanish tarmog‘i yopildi.",
        visualStage: 0.9,
      },
      {
        id: "l10-s10",
        index: 10,
        title: "ΔG, K_d va Redocking RMSD (< 2.0 Å) tasdiqlash",
        actionLabel: "Affinlik va RMSD ni tasdiqlash",
        reagentOrTool: "Vina Scoring • Redocking Validation",
        description:
          "Gibbs bog‘lanish energiyasi (ΔG), dissotsiatsiya konstantasi (K_d) va redocking RMSD yakuniy baholanadi.",
        mechanism:
          "ΔG = RT ln(K_d) ga ko‘ra ΔG ≤ -8.5 kcal/mol kuchli dori nomzodini, Redocking RMSD < 2.0 Å esa doking protokoli yuqori aniqligini isbotlaydi.",
        formulaOrRule: "ΔG = R·T·ln(K_d) ≤ -8.5 kcal/mol | RMSD < 2.0 Å ✓",
        visualCue:
          "Kompleks markazidan kengayuvchi yorqin zumrad affinlik to‘lqini va zarrachalar porlaydi!",
        resultMessage:
          "L10 AutoDock Vina molekulyar doking to‘liq yakunlandi: kuchli affinlik va RMSD < 2.0 Å tasdiqlandi!",
        visualStage: 1.0,
      },
    ],
    computeMetrics: (stage, params, mode) => {
      const exhaust = params.exhaustiveness ?? 16;
      const angleErr = Math.abs(params.ligandAngle ?? 0) / 90;
      const modeShift = mode === "agonist" ? -1.4 : mode === "redocking" ? -1.8 : -0.6;
      const deltaG = Number(
        (-2.0 + stage * (-6.6 + modeShift) - (exhaust / 32) * 0.75 + angleErr * 3.1).toFixed(1),
      );
      const kdNm = Math.max(1.2, Math.round(Math.exp((deltaG + 11.4) * 1.45) * 18));
      const rmsd = clamp(
        Number(
          (
            4.8 -
            stage * 3.45 -
            (exhaust / 32) * 0.42 +
            angleErr * 1.9 +
            (mode === "redocking" ? -0.35 : 0)
          ).toFixed(2),
        ),
        0.52,
        5.2,
      );
      const hbonds =
        stage < 0.75
          ? 0
          : stage < 0.86
            ? Math.max(1, Math.round(2 - angleErr))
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
