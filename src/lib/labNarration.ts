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
      .replace(/k-mer\s+so‘zlar\s*\(Word List\)/gi, "k-mer so‘zlar ro‘yxati")
      .replace(/\(Word List\)/gi, "(so‘zlar ro‘yxati)")
      .replace(/\(Match\)/gi, "(moslik)")
      .replace(/\(Mismatch\)/gi, "(nomoslik)")
      .replace(/Gapped Alignment/gi, "bo‘shliqli tekislash")
      .replace(/3D ball ustuni\s*\(Score Bars\)/gi, "uch o‘lchamli ball ustuni")
      .replace(/\(Score Bars\)/gi, "")
      .replace(/\(E-value\)/gi, "(E qiymat)")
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
      .replace(/R\s*\(relaxed\)/gi, "erkin R")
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
      .replace(/\bAutoDock Grid Box\b/gi, "AvtoDok qidiruv panjarasi")
      .replace(/\bAutoDock\b/gi, "AvtoDok")
      .replace(/\bGrid Box\b/gi, "qidiruv panjarasi")
      .replace(/\bRedocking\b/gi, "qayta doking")
      .replace(/\bBoolean\s*\(AND\s*\/\s*OR\s*\/\s*NOT\)/gi, "mantiqiy VA, YOKI, EMAS")
      .replace(/\bBoolean\b/gi, "mantiqiy")
      .replace(/\bAND,\s*OR\s*yoki\s*NOT\b/g, "VA, YOKI hamda EMAS")
      .replace(/\bAND\s*\/\s*OR\s*\/\s*NOT\b/g, "VA, YOKI, EMAS")
      .replace(/\bNOT\s+rejimida\b/g, "EMAS rejimida")
      .replace(/\bQuery\b/gi, "so‘rov")
      .replace(/\bSubject\b/gi, "baza")
      .replace(/\bTarget\b/gi, "nishon")
      .replace(/\bTemplate\b/gi, "shablon")
      .replace(/\bRoot\b/g, "ildiz")
      .replace(/\bSmartBLAST\b/gi, "aqlli BLAST")
      .replace(/\bORFfinder\b/gi, "O-R-F topuvchi")
      .replace(/\bMulti-FASTA\b/gi, "ko‘p ketma-ketlikli FASTA")
      .replace(/\bframeshift\b/gi, "ramka siljishi")
      .replace(/\bATG start tripletini\b/gi, "A-T-G boshlanish tripletini")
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
      .replace(/\bN-terminal\b/gi, "N uch")
      .replace(/\bC-terminal\b/gi, "C uch")
      .replace(/\bAlphaFold2\b/gi, "AlfaFold ikki")
      .replace(/\bSWISS-MODEL\b/gi, "Sviss-Model")
      .replace(/\bSwiss-Prot\b/gi, "Sviss-Prot")
      .replace(/\bUniProtKB\b/gi, "YuniProt")
      .replace(/\bUniProt\b/gi, "YuniProt")
      .replace(/\bEntrez\b/gi, "Antrez")
      .replace(/\bGenBank\b/gi, "Genbank")
      .replace(/\bPubMed\b/gi, "PabMed")
      .replace(/\bMeSH\b/g, "Mesh")
      .replace(/\bRefSeq\b/gi, "RefSek")
      .replace(/\bChimeraX\b/gi, "Ximera iks")
      .replace(/\bRasMol\b/gi, "RasMol")
      .replace(/\bGasteiger\b/gi, "Gastayger")
      .replace(/\bRamachandran\b/gi, "Ramachandran")
      .replace(/\bVan-der-Vaals\b/gi, "Van der Vaals")
      .replace(/Kozak\s*\/\s*Shine[–-]Dalgarno/gi, "Kozak va Shayn-Dalgarno")
      .replace(/Karlin[–-]Altschul/gi, "Karlin-Alchul")
      .replace(/\bH\.\s*sapiens\s*…\s*D\.\s*rerio\b/g, "insondan zebra-baliqqacha")
      // Specific bio terms & acronyms for pure native Uzbek pronunciation
      .replace(/\bVal,\s*Leu,\s*Ile,\s*Phe\b/g, "valin, leysin, izoleysin, fenilalanin")
      .replace(/\bGlu35\b/g, "glutamat o‘ttiz besh")
      .replace(/\bAsp52\b/g, "aspartat ellik ikki")
      .replace(/\bHis\s+F8\b/g, "gistidin F sakkiz")
      .replace(/\b1LYZ\b/g, "bir L-Y-Z")
      .replace(/\b4INS\b/g, "to‘rt I-N-S")
      .replace(/\bINS\b/g, "I-N-S")
      .replace(/\bNCBI\b/g, "En-Si-Bi-Ay")
      .replace(/\bEMBL-EBI\b/g, "Embl-Ibi")
      .replace(/\bENA\b/g, "E-N-A")
      .replace(/\bDDBJ\b/g, "Di-Di-Bi-Jey")
      .replace(/\bINSDC\b/g, "I-N-S-D-S")
      .replace(/\bPDBQT\b/g, "P-D-B-Q-T")
      .replace(/\bwwPDB\s*\/\s*RCSB\s*PDB\b/g, "Pi-Di-Bi")
      .replace(/\bwwPDB\s*\/\s*mmCIF\b/g, "Pi-Di-Bi va em-em-sif")
      .replace(/\bwwPDB\b/g, "Pi-Di-Bi")
      .replace(/\bPDB\b/g, "Pi-Di-Bi")
      .replace(/\bmmCIF\b/g, "em-em-sif")
      .replace(/\bBLOSUM62\b/g, "Blosum oltmish ikki")
      .replace(/\bHSP\b/g, "Eych-Es-Pi")
      .replace(/\bMSA\b/g, "Em-Es-Ey")
      .replace(/\bORF1\b/g, "O-R-F bir")
      .replace(/\bORF\b/g, "O-R-F")
      .replace(/\bpLDDT\b/g, "pi-el-di-di-ti")
      .replace(/\bGMQE\b/g, "ji-em-kyu-i")
      .replace(/\bDOPE\b/g, "Dop")
      .replace(/\bGA341\b/g, "G-A uch yuz qirq bir")
      .replace(/\bRMSD\b/g, "Er-Em-Es-Di")
      .replace(/\bBFGS\b/g, "Be-Ef-Ge-Es")
      .replace(/\bGC-tarkib\b/g, "G-S tarkib")
      .replace(/\bProtoporfirin IX\b/g, "Protoporfirin to‘qqiz")
      .replace(/\bAAAAAA\b/g, "A takrorlari")
      .replace(/\bGGGGGG\b/g, "G takrorlari")
      .replace(/\bpH\b/g, "pe-ash")
      .replace(/\b3D\b/g, "uch o‘lchamli")
      .replace(/\bO\s*\/\s*N\b/g, "kislorod va azot")
      // Scientific notation, units & symbols (order matters: Ångstrem before standalone Å!)
      .replace(/Ångstrem/gi, "angstrem")
      .replace(/5′\s*→\s*3′/g, "besh shtrixdan uch shtrixga")
      .replace(/3′\s*→\s*5′/g, "uch shtrixdan besh shtrixga")
      .replace(/5′-UTR/g, "besh shtrix tarjima qilinmaydigan hudud")
      .replace(/5′\/N-uch/g, "besh shtrix va N uch")
      .replace(/3′\/C-uch/g, "uch shtrix va C uch")
      .replace(/5′/g, "besh shtrix")
      .replace(/3′/g, "uch shtrix")
      .replace(/ikki valentli temir\s*\(Fe²⁺\)/gi, "ikki valentli temir")
      .replace(/Fe²⁺/g, "temir ikki plyus")
      .replace(/pO₂/g, "kislorod bosimi")
      .replace(/1-kislorod\s*\(O₂\)/gi, "birinchi kislorod")
      .replace(/2-kislorod\s*\(O₂\)/gi, "ikkinchi kislorod")
      .replace(/3-\s*va\s*4-kislorod/gi, "uchinchi va to‘rtinchi kislorod")
      .replace(/O₂/g, "kislorod")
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
      .replace(/ΔG/g, "delta G")
      .replace(/dissotsiatsiya konstantasi\s*\(K_d\)/gi, "dissotsiatsiya doimiysi")
      .replace(/K_d/g, "dissotsiatsiya doimiysi")
      .replace(/H-bog‘/g, "vodorod bog‘")
      .replace(/Konservativ\s+S[–-]S\s+disulfid/gi, "Konservativ disulfid")
      .replace(/S[–-]S/g, "disulfid")
      .replace(/T\s*→\s*R/g, "T holatdan R holatga")
      .replace(/DUST\s*\/\s*SEG/g, "DAST va SEG")
      .replace(/TAA\s*\/\s*TAG\s*\/\s*TGA/g, "T-A-A, T-A-G, T-G-A")
      .replace(/\bATG\+GTG\+TTG\b/g, "A-T-G, G-T-G va T-T-G")
      .replace(/Inson\s*\+\s*Shimpanze/gi, "Inson va Shimpanze")
      .replace(/\bATG\b/g, "A-T-G")
      .replace(/\bGTG\b/g, "G-T-G")
      .replace(/\bTTG\b/g, "T-T-G")
      .replace(/40S\/30S/g, "qirq S va o‘ttiz S")
      .replace(/60S\/50S/g, "oltmish S va ellik S")
      .replace(/80S\/70S/g, "sakson S va yetmish S")
      .replace(/\b60S\b/g, "oltmish S")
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
      .replace(/(\d+)\s*°C/g, "$1 daraja Selsiy")
      .replace(/(\d+)\s*°/g, "$1 daraja")
      .replace(/(\d+)\s*mmHg/g, "$1 millimetr simob ustuni")
      .replace(/\(nt\)/g, "(nukleotid)")
      .replace(/\(129\s*aa\)/g, "(bir yuz yigirma to‘qqiz aminokislota)")
      .replace(/~(\d+)/g, "taxminan $1")
      .replace(/i\s*→\s*i\+4/g, "i dan i plyus to‘rtgacha")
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
      .replace(/'([^']+)'/g, "$1")
      .replace(/\(\s*\)/g, "")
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
      const response = await fetch(staticUrl);
      if (!response.ok) {
        throw new Error("Ovozli faylni yuklab bo‘lmadi. Sahifani qayta yuklab ko‘ring.");
      }
      const blob = await response.blob();
      if (blob.size < 500) {
        throw new Error("Ovozli fayl shikastlangan yoki topilmadi.");
      }
      const objectUrl = URL.createObjectURL(blob);
      clientAudioUrlCache.set(cacheKey, objectUrl);
      return objectUrl;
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
