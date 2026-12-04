import type { LabReactionStep } from "@/data/bioinformatikaLabSimulations";

/**
 * Converts all English terms, commands, parenthetical English glosses,
 * abbreviations, and scientific symbols into 100% pure, fluent, natural Uzbek
 * so the voice narrator never switches into English pronunciation.
 */
export function normalizeUzbekBioTextForSpeech(raw: string): string {
  return (
    raw
      // Normalize Uzbek apostrophes to proper o‘ / g‘
      .replace(/([oOgG])['`ʼ’]/g, "$1‘")
      // Remove markdown backticks
      .replace(/`/g, "")
      // Full phrases & parenthetical English glosses first (avoid double phrasing)
      .replace(/So‘rov\s*\(Query\)/gi, "So‘rov")
      .replace(/Subject\s*\(Ma’lumotlar bazasi\)/gi, "Ma’lumotlar bazasi")
      .replace(/nomzod\s*\(Subject\)/gi, "baza nomzodi")
      .replace(/Two-Hit Seed\s*\(Aniq urug‘\)/gi, "ikki moslikli aniq urug‘")
      .replace(/Two-Hit Seed/gi, "ikki moslikli aniq urug‘")
      .replace(/k-mer\s+so‘zlar\s*\(Word List\)/gi, "key mer so‘zlar ro‘yxati")
      .replace(/\(Word List\)/gi, "(so‘zlar ro‘yxati)")
      .replace(/\bk-mer\b/gi, "key mer")
      .replace(/\(Match\)/gi, "(moslik)")
      .replace(/\(Mismatch\)/gi, "(nomoslik)")
      .replace(/Gapped Alignment/gi, "bo‘shliqli tekislash")
      .replace(/3D ball ustuni\s*\(Score Bars\)/gi, "uch o‘lchamli ball ustuni")
      .replace(/\(Score Bars\)/gi, "")
      .replace(/\(E-value\)/gi, "(ye qiymat)")
      .replace(/\bE-qiymat\b/g, "ye qiymat")
      .replace(/Ichki\s*\(Nested\)/gi, "Ichma-ich")
      .replace(/\(Nested\)/gi, "(ichma-ich)")
      .replace(/Juftlik masofa matritsasini\s*\(Pairwise\)/gi, "Juftlik masofa matritsasini")
      .replace(/\(Pairwise\)/gi, "")
      .replace(/ildizini\s*\(Root\)/gi, "ildizini")
      .replace(/Root\s+ildizidan/gi, "asosiy ildizdan")
      .replace(/oltin\s+Root\s+dan/gi, "oltin ildizdan")
      .replace(/Bo‘shliq\s*\(gap\)/gi, "Bo‘shliq")
      .replace(/Indel\s*\(gap\)/gi, "Bo‘shliq")
      .replace(/\(gap\)/gi, "(bo‘shliq)")
      .replace(/Qayta tanlash\s*\(resampling\)/gi, "Qayta tanlash")
      .replace(/\(resampling\)/gi, "")
      .replace(/\(Random Coil\)/gi, "(tartibsiz yoyiq zanjir)")
      .replace(/Random Coil/gi, "tartibsiz yoyiq zanjir")
      .replace(/\(beta hairpin\)|\(β-hairpin\)/gi, "(beta ilgak)")
      .replace(/Molten Globule\s*\(Erigan globula\)/gi, "Erigan globula")
      .replace(/Molten Globule/gi, "erigan globula")
      .replace(/nishon\s*\(Target\)/gi, "nishon")
      .replace(/shablon\s*\(Template\)/gi, "shablon")
      .replace(/\(Target\)/gi, "(nishon)")
      .replace(/\(Template\)/gi, "(shablon)")
      .replace(/cheklov prujinalarini\s*\(Restraints\)/gi, "cheklov prujinalarini")
      .replace(/\(Restraints\)/gi, "(cheklov prujinalari)")
      .replace(/halqalarni\s*\(Loop\)/gi, "halqalarni")
      .replace(/\(Loop\)/gi, "(halqa)")
      .replace(/\(Binding Site\)/gi, "(faol bog‘lanish joyi)")
      .replace(/\(Induced-Fit\)/gi, "")
      .replace(/Induksiyalangan moslashuv\s*\(\s*\)/gi, "Induksiyalangan moslashuv")
      .replace(/\(Explode\)/gi, "")
      .replace(/R\s*\(relaxed\)/gi, "erkin ar")
      .replace(/Shaffof molekulyar sirt\s*\(surface\)/gi, "Shaffof molekulyar sirt")
      .replace(
        /Cartoon,\s*Ball\s*&\s*Stick,\s*Molecular\s*Surface\s+va\s+Subbirliklarni/gi,
        "lenta, shar-tayoqcha, molekulyar sirt hamda subbirliklarni",
      )
      .replace(
        /Cartoon,\s*Ball\s*&\s*Stick,\s*Molecular\s*Surface/gi,
        "lenta, shar-tayoqcha va molekulyar sirt",
      )
      .replace(/Cartoon\s*\/\s*Ball-Stick\s*\/\s*Surface/gi, "lenta, shar-tayoqcha va sirt")
      .replace(/Molecular\s*Surface/gi, "molekulyar sirt")
      .replace(/Ball\s*&\s*Stick|Ball-Stick/gi, "shar-tayoqcha")
      .replace(/\bCartoon\b/gi, "lenta")
      .replace(/\bSurface\b/gi, "sirt")
      // RasMol / ChimeraX / Modeller / AutoDock commands into pure Uzbek
      .replace(/\bcolor structure\b/gi, "tuzilma bo‘yicha bo‘yash")
      .replace(/\bselect\s*:35\b/gi, "o‘ttiz beshinchi qoldiqni tanlash")
      .replace(/\bselect\s*:52\b/gi, "ellik ikkinchi qoldiqni tanlash")
      .replace(/\bdistance\b/gi, "masofa o‘lchash")
      .replace(/\bhbonds reveal\b/gi, "vodorod bog‘larini ko‘rsatish")
      .replace(/\bsurface\b/gi, "molekulyar sirt")
      .replace(/\balign2d\b/gi, "ikki o‘lchamli tekislash")
      .replace(/\bab initio\b/gi, "boshidan hisoblash usulida")
      .replace(/\bAutoDock Grid Box\b/gi, "Avtodok qidiruv panjarasi")
      .replace(/\bAutoDock\b/gi, "Avtodok")
      .replace(/\bGrid Box\b/gi, "qidiruv panjarasi")
      .replace(/\bRedocking\b/gi, "qayta doking")
      .replace(/\bBoolean\s*\(AND\s*\/\s*OR\s*\/\s*NOT\)/gi, "mantiqiy va, yoki, emas")
      .replace(/\bBoolean\b/gi, "mantiqiy")
      .replace(/\bAND,\s*OR\s*yoki\s*NOT\b/g, "va, yoki hamda emas")
      .replace(/\bAND\s*\/\s*OR\s*\/\s*NOT\b/g, "va, yoki, emas")
      .replace(/\bNOT\s+rejimida\b/g, "emas rejimida")
      .replace(/\bQuery\b/gi, "so‘rov")
      .replace(/\bSubject\b/gi, "baza")
      .replace(/\bTarget\b/gi, "nishon")
      .replace(/\bTemplate\b/gi, "shablon")
      .replace(/\bRoot\b/g, "ildiz")
      .replace(/\bSmartBLAST\b/gi, "aqlli blast")
      .replace(/\bBLAST\b/gi, "blast")
      .replace(/\bMulti-FASTA\s+ga\b/gi, "ko‘p ketma-ketlikli fastaga")
      .replace(/\bMulti-FASTA\b/gi, "ko‘p ketma-ketlikli fasta")
      .replace(/\bFASTA\s+ga\b/gi, "fastaga")
      .replace(/\bFASTA\b/g, "fasta")
      .replace(/\bORFfinder\b/gi, "o ar ef topuvchi")
      .replace(/\bframeshift\b/gi, "ramka siljishi")
      .replace(/\bATG start tripletini\b/gi, "ey, ti, ji boshlanish tripletini")
      .replace(/\bStart kodon/gi, "boshlanish kodon")
      .replace(/\bSTOP kodon/gi, "to‘xtash kodon")
      .replace(/\bSTOP darvozasi/gi, "to‘xtash darvozasi")
      .replace(/\bSTOP halqasi/gi, "to‘xtash halqasi")
      .replace(/\bSTOP\b/g, "to‘xtash")
      .replace(
        /\bBootstrap\s*\(500[–-]1000×\)\s*ishonchlilik/gi,
        "Butstrep (besh yuzdan ming martagacha) ishonchlilik",
      )
      .replace(/\bBootstrap\b/gi, "butstrep")
      .replace(/\bN-terminal\b/gi, "en uch")
      .replace(/\bC-terminal\b/gi, "si uch")
      .replace(/\bN-uch\b/g, "en uch")
      .replace(/\bC-uch\b/g, "si uch")
      .replace(/\bAlphaFold2\b/gi, "Alfafold ikki")
      .replace(/\bSWISS-MODEL\b/gi, "Sviss model")
      .replace(/\bSwiss-Prot\b/gi, "Sviss prot")
      .replace(/\bUniProtKB\b/gi, "Yuniprot")
      .replace(/\bUniProt\s+dan\b/gi, "Yuniprotdan")
      .replace(/\bUniProt\b/gi, "Yuniprot")
      .replace(/\bEntrez\b/gi, "Antrez")
      .replace(/\bGenBank\b/gi, "Genbank")
      .replace(/\bPubMed\b/gi, "Pabmed")
      .replace(/\bMeSH\b/gi, "Mesh")
      .replace(/\bRefSeq\b/gi, "Refsek")
      .replace(/\bChimeraX\b/gi, "kimera iks")
      .replace(/\bRasMol\b/gi, "Rasmol")
      .replace(/\bGasteiger\b/gi, "Gastayger")
      .replace(/\bRamachandran\b/gi, "Ramachandran")
      .replace(/\bVan-der-Vaals\b/gi, "Van der Vaals")
      .replace(/Kozak\s*\/\s*Shine[–-]Dalgarno/gi, "Kozak va Shayn Dalgarno")
      .replace(/Karlin[–-]Altschul/gi, "Karlin Alchul")
      .replace(/\bH\.\s*sapiens\s*…\s*D\.\s*rerio\b/g, "insondan zebra baliqgacha")
      .replace(/\bzebra-baliqqacha\b/g, "zebra baliqgacha")
      .replace(/\bzebra-baliq\b/g, "zebra baliq")
      // Specific bio terms & acronyms — verified crisp English/Uzbek pronunciation with MadinaNeural
      .replace(/\bAQSh\b/g, "Amerika Qo‘shma Shtatlari")
      .replace(/\btRNK-Met\b/g, "ti ar en ey metionin")
      .replace(/\bmRNK\b/g, "em ar en ey")
      .replace(/\btRNK\b/g, "ti ar en ey")
      .replace(/\bDNK\b/g, "di en ey")
      .replace(/\bRNK\b/g, "ar en ey")
      .replace(/\bVal,\s*Leu,\s*Ile,\s*Phe\b/g, "valin, leysin, izoleysin, fenilalanin")
      .replace(/\bGlu35\b/g, "glutamat o‘ttiz besh")
      .replace(/\bAsp52\b/g, "aspartat ellik ikki")
      .replace(/\bHis\s+F8\b/g, "gistidin ef sakkiz")
      .replace(/\b1LYZ\s+ni\b/g, "bir el vay zini")
      .replace(/\b1LYZ\b/g, "bir el vay zi")
      .replace(/\b4INS\b/g, "to‘rt ay en es")
      .replace(/\bINS\b/g, "ay en es")
      .replace(/\bNCBI\b/g, "en si bi ay")
      .replace(/\bEMBL-EBI\b/g, "i em bi el, i bi ay")
      .replace(/\bENA\b/g, "i en ey")
      .replace(/\bDDBJ\b/g, "di di bi jey")
      .replace(/\bINSDC\b/g, "ay en es, di, si")
      .replace(/\bPDBQT\b/g, "pi di bi kyu ti")
      .replace(/\bwwPDB\s*\/\s*RCSB\s*PDB\b/g, "pi di bi")
      .replace(/\bwwPDB\s*\/\s*mmCIF\b/g, "pi di bi va em em si, ay ef")
      .replace(/\bwwPDB\b/g, "pi di bi")
      .replace(/\bPDB\b/g, "pi di bi")
      .replace(/\bmmCIF\b/g, "em em si, ay ef")
      .replace(/\bBLOSUM62\b/g, "blosum oltmish ikki")
      .replace(/\bHSP\b/g, "eych es pi")
      .replace(/\bMSA\b/g, "em es ey")
      .replace(/\bORF1\s+ning\b/g, "o ar ef birning")
      .replace(/\bORF1\b/g, "o ar ef bir")
      .replace(/\bORF\b/g, "o ar ef")
      .replace(/\bpLDDT\b/g, "pi el di di ti")
      .replace(/\bGMQE\b/g, "ji em kyu i")
      .replace(/\bDOPE\b/g, "dop")
      .replace(/\bGA341\b/g, "ji, ey, uch yuz qirq bir")
      .replace(/\bRMSD\b/g, "ar em es di")
      .replace(/\bBFGS\b/g, "bi ef ji es")
      .replace(/\bGC-tarkib\b/g, "ji, si tarkib")
      .replace(/\bProtoporfirin IX\b/g, "Protoporfirin to‘qqiz")
      .replace(/\bAAAAAA\b/g, "ey takrorlari")
      .replace(/\bGGGGGG\b/g, "ji takrorlari")
      .replace(/\bpH\b/g, "pi eych")
      .replace(/\b3D\b/g, "uch o‘lchamli")
      .replace(/\bO\s*\/\s*N\b/g, "kislorod va azot")
      // Scientific notation, units & symbols (order matters: Ångstrem before standalone Å!)
      .replace(/Ångstrem/gi, "angstrem")
      .replace(/5′\s*\/\s*N-uch/gi, "besh shtrix va en uch")
      .replace(/3′\s*\/\s*C-uch/gi, "uch shtrix va si uch")
      .replace(/5′\s*→\s*3′/g, "besh shtrixdan uch shtrixga")
      .replace(/3′\s*→\s*5′/g, "uch shtrixdan besh shtrixga")
      .replace(/5′-UTR/g, "besh shtrix tarjima qilinmaydigan hudud")
      .replace(/5′/g, "besh shtrix")
      .replace(/3′/g, "uch shtrix")
      .replace(/ikki valentli temir\s*\(Fe²⁺\)/gi, "ikki valentli temir")
      .replace(/Fe²⁺/g, "temir ikki plyus")
      .replace(/\bpO₂\s+ni\b/g, "kislorod bosimini")
      .replace(/pO₂/g, "kislorod bosimi")
      .replace(/1-kislorod\s*\(O₂\)\s*ning\b/gi, "birinchi kislorodning")
      .replace(/1-kislorod\s*\(O₂\)/gi, "birinchi kislorod")
      .replace(/2-kislorod\s*\(O₂\)/gi, "ikkinchi kislorod")
      .replace(/O₂/g, "kislorod")
      .replace(/3-\s*va\s*4-kislorod\s+ning/gi, "uchinchi va to‘rtinchi kislorodning")
      .replace(/3-\s*va\s*4-kislorod/gi, "uchinchi va to‘rtinchi kislorod")
      .replace(/\b1-kislorod\b/gi, "birinchi kislorod")
      .replace(/\b2-kislorod\b/gi, "ikkinchi kislorod")
      .replace(/\b4-kislorod\b/gi, "to‘rtinchi kislorod")
      .replace(/CO₂/g, "karbonat angidrid")
      .replace(/α₂β₂/g, "alfa ikki beta ikki")
      .replace(/α₁β₁/g, "alfa bir beta bir")
      .replace(/α₁/g, "alfa bir")
      .replace(/α₂/g, "alfa ikki")
      .replace(/β₁/g, "beta bir")
      .replace(/β₂/g, "beta ikki")
      .replace(/α-/g, "alfa ")
      .replace(/β-/g, "beta ")
      .replace(/α/g, "alfa")
      .replace(/β/g, "beta")
      .replace(/φ/g, "fi")
      .replace(/ψ/g, "psi")
      .replace(/π-kontaktlar/g, "pi kontaktlar")
      .replace(/ΔG/g, "delta ji")
      .replace(/dissotsiatsiya konstantasi\s*\(K_d\)/gi, "dissotsiatsiya doimiysi")
      .replace(/K_d/g, "dissotsiatsiya doimiysi")
      .replace(/H-bog‘/g, "vodorod bog‘")
      .replace(/Konservativ\s+S[–-]S\s+disulfid/gi, "Konservativ disulfid")
      .replace(/S[–-]S/g, "disulfid")
      .replace(/T\s*→\s*R/g, "ti holatidan ar holatiga")
      .replace(/\bT-tetramer\b/g, "ti tetramer")
      .replace(/\bT-holatda\b/g, "ti holatda")
      .replace(/\bR-holatda\b/g, "ar holatda")
      .replace(/DUST\s*\/\s*SEG/g, "dast va seg")
      .replace(/TAA\s*\/\s*TAG\s*\/\s*TGA/g, "ti ey ey, ti ey ji, ti ji ey")
      .replace(/\bATG\+GTG\+TTG\b/g, "ey, ti, ji; ji, ti, ji va ti, ti, ji")
      .replace(/Inson\s*\+\s*Shimpanze/gi, "Inson va Shimpanze")
      .replace(/\bATG\b/g, "ey, ti, ji")
      .replace(/\bGTG\b/g, "ji, ti, ji")
      .replace(/\bTTG\b/g, "ti, ti, ji")
      .replace(/40S\/30S/g, "qirq es va o‘ttiz es")
      .replace(/60S\/50S/g, "oltmish es va ellik es")
      .replace(/80S\/70S/g, "sakson es va yetmish es")
      .replace(/\b60S\b/g, "oltmish es")
      .replace(/T\s*>\s*70°C/g, "harorat yetmish daraja Selsiydan yuqori")
      .replace(/>\s*75°C/g, "yetmish besh daraja Selsiydan yuqori")
      .replace(/<\s*2\.0\s*Å/g, "ikki angstremdan kichik")
      .replace(/>\s*30%/g, "o‘ttiz foizdan yuqori")
      .replace(/>\s*90/g, "to‘qsondan yuqori")
      .replace(/22×22×22\s*Å/g, "yigirma ikki ga yigirma ikki ga yigirma ikki angstrem")
      .replace(/500[–-]1000×/g, "besh yuzdan ming martagacha")
      .replace(
        /\(\+1,\s*\+2,\s*\+3\s*yoki\s*-1\)/g,
        "(plyus bir, plyus ikki, plyus uch yoki minus bir)",
      )
      .replace(/\+1,\s*\+2,\s*\+3/g, "plyus bir, plyus ikki, plyus uch")
      .replace(/-1,\s*-2,\s*-3/g, "minus bir, minus ikki, minus uch")
      .replace(/12\+/g, "o‘n ikkitadan ortiq")
      .replace(/100%/g, "yuz foiz")
      .replace(/(\d+)%/g, "$1 foiz")
      .replace(/\(\*\)/g, "yulduzchali")
      .replace(/(\d+(?:\.\d+)?)\s*Å/g, "$1 angstrem")
      .replace(/Å/g, " angstrem")
      .replace(/(\d+)\s*°C\s+ga\b/g, "$1 daraja Selsiyga")
      .replace(/(\d+)\s*°C\s+da\b/g, "$1 daraja Selsiyda")
      .replace(/(\d+)\s*°C/g, "$1 daraja Selsiy")
      .replace(/(\d+)\s*°/g, "$1 daraja")
      .replace(/(\d+)\s*mmHg\s+ga\b/g, "$1 millimetr simob ustuniga")
      .replace(/(\d+)\s*mmHg/g, "$1 millimetr simob ustuni")
      .replace(/\b7\.0\b/g, "yetti butun nol")
      .replace(/\b0[–-]100\b/g, "noldan yuzgacha")
      .replace(/\b1[–-]16\b/g, "birdan o‘n oltigacha")
      .replace(/\b11[–-]15\b/g, "o‘n birdan o‘n beshgacha")
      .replace(/\b17[–-]26\b/g, "o‘n yettidan yigirma oltigacha")
      .replace(/\b27[–-]40\b/g, "yigirma yettidan qirqgacha")
      .replace(/\(nt\)/g, "(nukleotid)")
      .replace(/\(129\s*aa\)/g, "(bir yuz yigirma to‘qqiz aminokislota)")
      .replace(/~(\d+)/g, "taxminan $1")
      .replace(/i\s*→\s*i\+4/g, "i qoldiqdan i plyus to‘rtgacha")
      .replace(/↔/g, " va ")
      .replace(/→/g, " dan ")
      .replace(/≥/g, "katta yoki teng ")
      .replace(/≤/g, "kichik yoki teng ")
      .replace(/Lazer:\s*5\.4\s*angstrem/g, "Lazer besh butun to‘rt angstrem")
      .replace(/\b1-yorug‘lik/g, "birinchi yorug‘lik")
      .replace(/\b6-tugun/g, "oltinchi tugun")
      .replace(/\b1-munchoq/g, "birinchi munchoq")
      .replace(/\b1-yarm/g, "birinchi yarm")
      .replace(/\b2-yarm/g, "ikkinchi yarm")
      .replace(/\b1-faza/g, "birinchi faza")
      .replace(/\b2-faza/g, "ikkinchi faza")
      .replace(/\b1-qism/g, "birinchi qism")
      .replace(/\b1-bosqich/g, "birinchi bosqich")
      .replace(/\b2-bosqich/g, "ikkinchi bosqich")
      .replace(/\b16-munchoqli/g, "o‘n olti munchoqli")
      .replace(/\b6-bazali/g, "olti bazali")
      .replace(/\b6-ramkali/g, "olti ramkali")
      .replace(/\b4-subbirlikli/g, "to‘rt subbirlikli")
      .replace(/\bBit-ball\b/g, "bit ball")
      .replace(/\bkross-havola\b/gi, "kross havola")
      .replace(/\bkross-integratsiya\b/gi, "kross integratsiya")
      .replace(/\brentgen-kristall\b/gi, "rentgen kristall")
      .replace(/\bchap[–-]o‘ng\b/gi, "chap va o‘ng")
      .replace(/\bInson[–-]Shimpanze\b/gi, "Inson va Shimpanze")
      .replace(/\bShablon[–-]Nishon\b/gi, "Shablon va Nishon")
      .replace(/([A-Za-z‘’]+)\s*\/\s*([A-Za-z‘’]+)/g, "$1 va $2")
      .replace(/\s*\+\s*/g, " va ")
      .replace(/\s*—\s*/g, ", ")
      .replace(/'([^']+)'/g, "$1")
      .replace(/\(\s*\)/g, "")
      .replace(/([A-Za-z‘’]+)\s+(ning|dan|ga|da|ni|lar|lari|gacha)\b/g, "$1$2")
      .replace(/\s+([.,!?;:])/g, "$1")
      .replace(/\s+/g, " ")
      .trim()
  );
}

const UZBEK_STEP_ORDINALS: Record<number, string> = {
  1: "Birinchi bosqich",
  2: "Ikkinchi bosqich",
  3: "Uchinchi bosqich",
  4: "To‘rtinchi bosqich",
  5: "Beshinchi bosqich",
  6: "Oltinchi bosqich",
  7: "Yettinchi bosqich",
  8: "Sakkizinchi bosqich",
  9: "To‘qqizinchi bosqich",
  10: "O‘ninchi bosqich",
};

/**
 * Builds the complete pure-Uzbek spoken narration script for a reaction step:
 * Step number + Title + Description + "Ko‘rsatma" (visualCue).
 */
export function buildLabStepNarrationScript(
  step: Pick<LabReactionStep, "index" | "title" | "description" | "visualCue">,
): string {
  const title = normalizeUzbekBioTextForSpeech(step.title);
  const description = normalizeUzbekBioTextForSpeech(step.description);
  const cue = normalizeUzbekBioTextForSpeech(step.visualCue);

  const ensurePeriod = (s: string) => (/[.!?]$/.test(s) ? s : `${s}.`);
  const stepPrefix = UZBEK_STEP_ORDINALS[step.index] ?? `${step.index}-bosqich`;

  return [
    `${stepPrefix}: ${ensurePeriod(title)}`,
    ensurePeriod(description),
    `Ko‘rsatma: ${ensurePeriod(cue)}`,
  ].join(" ");
}

/**
 * Static pre-generated audio asset URL bundled directly in /public/audio/lab-steps/.
 * Zero runtime API calls, zero API key usage, zero rate limits!
 */
export function getStaticStepAudioPath(labId: string, stepId: string): string {
  return `/audio/lab-steps/${labId}/${stepId}.mp3`;
}

// Browser-lifetime in-memory cache of preloaded audio Object URLs keyed by `${labId}:${stepId}`
const clientAudioUrlCache = new Map<string, string>();
const inFlightAudioRequests = new Map<string, Promise<string>>();

export function getCachedStepAudioUrl(cacheKey: string): string | undefined {
  return clientAudioUrlCache.get(cacheKey);
}

/**
 * Loads (or instantly returns from memory cache) the static pre-generated Uzbek MP3 audio
 * for a reaction step without making any external API call or spending any API quota.
 */
export async function fetchStepAudioUrl(
  labId: string,
  stepId: string,
  signal?: AbortSignal,
): Promise<string> {
  const cacheKey = `${labId}:${stepId}`;
  const existing = clientAudioUrlCache.get(cacheKey);
  if (existing) return existing;

  let pending = inFlightAudioRequests.get(cacheKey);
  if (!pending) {
    const staticUrl = getStaticStepAudioPath(labId, stepId);
    pending = (async () => {
      const timeoutController = new AbortController();
      const timeoutId =
        typeof window !== "undefined"
          ? window.setTimeout(() => timeoutController.abort(), 15_000)
          : undefined;

      try {
        const response = await fetch(staticUrl, { signal: timeoutController.signal });
        if (!response.ok) {
          throw new Error("Ovozli faylni yuklab bo‘lmadi. Sahifani qayta yuklab ko‘ring.");
        }
        const contentType = response.headers.get("content-type")?.toLowerCase() ?? "";
        if (
          contentType.includes("text/") ||
          contentType.includes("html") ||
          contentType.includes("json")
        ) {
          throw new Error("Ovozli fayl topilmadi yoki noto‘g‘ri formatda qaytdi.");
        }

        const blob = await response.blob();
        if (blob.type.toLowerCase().includes("html") || blob.size < 500) {
          throw new Error("Ovozli fayl shikastlangan yoki topilmadi.");
        }

        const objectUrl = URL.createObjectURL(blob);
        clientAudioUrlCache.set(cacheKey, objectUrl);
        return objectUrl;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          throw new Error("Ovozli faylni yuklash vaqti tugadi. Qayta urinib ko‘ring.");
        }
        throw err;
      } finally {
        if (timeoutId !== undefined && typeof window !== "undefined") {
          window.clearTimeout(timeoutId);
        }
      }
    })().finally(() => {
      inFlightAudioRequests.delete(cacheKey);
    });

    inFlightAudioRequests.set(cacheKey, pending);
  }

  if (!signal) {
    return pending;
  }

  return await new Promise<string>((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }
    const onAbort = () => {
      reject(new DOMException("Aborted", "AbortError"));
    };
    signal.addEventListener("abort", onAbort, { once: true });
    pending
      .then((url) => {
        signal.removeEventListener("abort", onAbort);
        resolve(url);
      })
      .catch((err) => {
        signal.removeEventListener("abort", onAbort);
        reject(err);
      });
  });
}

/**
 * Quietly preloads the next step's static MP3 into memory cache for instant 0ms playback.
 */
export function prefetchStepAudio(labId: string, stepId: string): void {
  const cacheKey = `${labId}:${stepId}`;
  if (clientAudioUrlCache.has(cacheKey) || inFlightAudioRequests.has(cacheKey)) return;
  void fetchStepAudioUrl(labId, stepId).catch(() => {
    // Silent best-effort prefetch
  });
}
