import type { BioinformatikaTopic } from "./bioinformatikaTopics";

export const BIOINFORMATIKA_LECTURE_TOPICS: BioinformatikaTopic[] = [
  {
    id: "bioinf-maruza-1",
    order: 1,
    code: "M01",
    category: "maruza",
    topicLabel: "1-mavzu",
    module: "I modul: Bioinformatika asoslari, bazalar, BLAST va transkripsiya",
    title: "Bioinformatikaga kirish. Fanning shakllanish tarixi, predmeti va vazifalari",
    syllabusPoints: [
      "Bioinformatikaning predmeti, maqsadi va 7 ta asosiy vazifasini o‘zlashtirish",
      "Fanning shakllanish tarixi (Senger, Dayhoff, Hogeweg va Hesper) va uchta texnologik to‘lqinni tahlil qilish",
      "Bioinformatikaning tarkibiy yo‘nalishlari va hisoblash biologiyasi hamda qo‘shni fanlar bilan aloqasini ajratish",
      "Gomologiya, o‘xshashlik, ortolog/paralog, in silico, annotatsiya va FASTA formati asoslarini o‘rganish",
      "Zamonaviy yo‘nalishlar (AlphaFold2, uchinchi avlod sekvenirlash, single-cell) va FAIR tamoyillarini qo‘llash",
    ],
    studyNotes:
      "Bioinformatika biologik ma’lumotlarni informatika, matematika va statistika usullari bilan tahlil qiluvchi fanlararo sohadir. Har bir tahlil uch savolga javob beradi: NIMA? (identifikatsiya), QANDAY? (annotatsiya) va QANCHA? (statistik ishonchlilik). Gomologiya — sifat tushunchasi (umumiy ajdod), o‘xshashlik esa miqdoriy ko‘rsatkich; zamonaviy ma’lumotlar FAIR (Findable, Accessible, Interoperable, Reusable) tamoyillariga javob berishi shart.",
    overview:
      "1-mavzu ma’ruzasida bioinformatikaning fanlararo tabiati, predmeti, maqsadi va vazifalari, 1953-yildan AlphaFold2 davrigacha bo‘lgan tarixiy rivojlanish bosqichlari, tarkibiy yo‘nalishlari, asosiy atamalar tizimi (gomologiya, ortolog, paralog, FASTA, in silico) hamda ilmiy ma’lumotlarga qo‘yiladigan FAIR tamoyillari batafsil yoritilgan.",
    sections: [
      {
        heading: "1.1. Bioinformatikaning predmeti, maqsadi va asosiy vazifalari",
        content:
          "Bioinformatika — biologik ma’lumotlarni to‘plash, saqlash, qayta ishlash, tahlil va talqin qilish uchun informatika, matematika hamda statistika usullarini qo‘llaydigan fanlararo soha. Bitta inson genomi 3,2 milliard nukleotiddan iborat bo‘lgani bois uni faqat algoritmlar yordamida qayta ishlash mumkin. Fanning maqsadi tajribaning o‘rnini bosish emas, balki unga yo‘nalish beruvchi, eksperimental tekshiriladigan yangi ilmiy bilim olishdir.",
        highlights: [
          "Tahlilning 3 ta asosiy savoli: NIMA? (identifikatsiya), QANDAY? (annotatsiya), QANCHA? (E-qiymat, butstrep, pLDDT kabi statistik baho)",
          "Asosiy vazifalar: standart formatlarda saqlash (FASTA, GenBank, PDB, FASTQ), bazalardan qidiruv, ketma-ketliklarni taqqoslash, annotatsiya, 3D struktura bashorati va filogenetik tahlil",
          "Bioinformatika ma’lumotlarni saqlash va tahlil qilishga, hisoblash biologiyasi esa biologik jarayonlarning matematik modelini qurishga ko‘proq yo‘naltirilgan",
        ],
      },
      {
        heading: "1.2. Shakllanish tarixi va uchta texnologik to‘lqin",
        content:
          "1950-yilda F. Senger insulin aminokislota ketma-ketligini aniqlab, biologiyada ilk bor molekulani matn ko‘rinishida yozdi. 1965-yilda Margaret Dayhoff «Atlas of Protein Sequence and Structure» to‘plamini nashr etib, birinchi biologik ma’lumotlar bazasi va PAM matritsalariga asos soldi. «Bioinformatics» atamasi 1970-yilda P. Hogeweg va B. Hesper tomonidan taklif qilingan.",
        highlights: [
          "I to‘lqin (1960–1990): alohida ketma-ketliklar, Needleman–Wunsch (1970), Smith–Waterman (1981), GenBank (1982), BLAST (1990)",
          "II to‘lqin (1990–2005): butun genomlar, yig‘ish (assembly), annotatsiya va «Inson genomi» loyihasi (2003)",
          "III to‘lqin (2005–hozirgacha): NGS, omika ma’lumotlari, chuqur o‘qitish va AlphaFold2 (2021)",
        ],
      },
      {
        heading: "1.3. Asosiy atamalar, FASTA formati va FAIR tamoyillari",
        content:
          "Ketma-ketliklar tahlilida sifat va miqdor tushunchalarini aniq farqlash muhim: gomologiya umumiy ajdoddan kelib chiqishni bildiradi («70% gomolog» deyish xato), o‘xshashlik (identity/similarity) esa foizli miqdoriy ko‘rsatkichdir. FASTA formati «>» belgisi bilan boshlanuvchi sarlavha va ketma-ketlik qatorlaridan iborat bo‘lib, deyarli barcha dasturlar uchun universal alifbo vazifasini bajaradi.",
        highlights: [
          "Ortologlar turlar ajralishi natijasida, paraloglar esa bitta genom ichida gen duplikatsiyasi natijasida hosil bo‘ladi",
          "In silico — kompyuterda o‘tkazilgan tajriba; pipeline — bir necha dasturning avtomatlashtirilgan ketma-ket bajarilishi",
          "FAIR tamoyillari: Findable (topiladigan), Accessible (ochiq), Interoperable (moslashuvchan), Reusable (qayta ishlatiladigan)",
        ],
      },
    ],
    comparisonTable: {
      title: "Bioinformatikaning asosiy tarkibiy yo‘nalishlari va vositalari",
      columns: ["Yo‘nalish", "O‘rganish obyekti", "Tipik vositalar"],
      rows: [
        [
          "Ketma-ketliklar tahlili",
          "DNK, RNK va oqsil ketma-ketliklari",
          "BLAST, Clustal Omega, MAFFT",
        ],
        [
          "Strukturaviy bioinformatika",
          "Oqsil va nuklein kislotalarning 3D strukturasi",
          "PDB, Mol*, ChimeraX, AlphaFold",
        ],
        ["Filogenetika", "Turlar va genlarning evolyutsion tarixi", "MEGA, RAxML, iTOL"],
        ["Genomika va transkriptomika", "Butun genom va ekspressiya darajasi", "BWA, STAR, DESeq2"],
        ["Tizimli biologiya", "Metabolik va signal tarmoqlari", "KEGG, Reactome, Cytoscape"],
        ["Hisoblash dori dizayni", "Ligand–retseptor ta’sirlashuvi", "AutoDock Vina, PyMOL"],
      ],
    },
    keyConcepts: [
      {
        term: "Bioinformatika",
        definition:
          "Biologik ma’lumotlarni informatika, matematika va statistika usullari bilan tahlil qiluvchi fanlararo soha.",
      },
      {
        term: "Gomologiya",
        definition:
          "Ikki ketma-ketlikning umumiy ajdoddan kelib chiqqanligini bildiruvchi sifat tushunchasi («bor» yoki «yo‘q»).",
      },
      {
        term: "Ortolog va paralog",
        definition:
          "Ortologlar turlar ajralishi natijasida, paraloglar esa bitta genom ichida gen duplikatsiyasi natijasida hosil bo‘lgan gomolog genlardir.",
      },
      {
        term: "FASTA formati",
        definition:
          "Ketma-ketliklarni «>» bilan boshlanuvchi sarlavha va matn qatorlari ko‘rinishida saqlovchi universal format.",
      },
      {
        term: "FAIR tamoyillari",
        definition:
          "Ilmiy ma’lumotlarning topiladigan (Findable), ochiq (Accessible), moslashuvchan (Interoperable) va qayta ishlatiladigan (Reusable) bo‘lish talabi.",
      },
    ],
    selfCheckQuestions: [
      {
        question: "«Bioinformatics» atamasi kim tomonidan va qachon taklif qilingan?",
        answer:
          "1970-yilda gollandiyalik olimlar Paulien Hogeweg va Ben Hesper tomonidan «biotik tizimlardagi axborot jarayonlarini o‘rganish» ma’nosida taklif qilingan.",
      },
      {
        question:
          "Gomologiya va o‘xshashlik (identity/similarity) tushunchalari qanday farqlanadi?",
        answer:
          "Gomologiya sifat tushunchasi bo‘lib, umumiy ajdoddan kelib chiqishni bildiradi («bor» yoki «yo‘q»). O‘xshashlik esa ikki ketma-ketlikdagi mos belgilar ulushini ifodalovchi miqdoriy ko‘rsatkichdir.",
      },
      {
        question: "Bioinformatika va hisoblash biologiyasi o‘rtasidagi asosiy farq nimada?",
        answer:
          "Bioinformatika asosan biologik ma’lumotlarni saqlash, qidirish va tahlil qilish vositalariga, hisoblash biologiyasi esa biologik jarayonlarning matematik modellarini qurishga qaratilgan.",
      },
      {
        question:
          "Nima uchun har bir bioinformatik tahlilda parametrlar va statistik baho ko‘rsatiladi?",
        answer:
          "Statistik bahosiz (E-qiymat, butstrep, pLDDT) natija faqat faraz bo‘lib qoladi; bazalar, versiyalar va parametrlarni hujjatlashtirish esa tahlilning takrorlanuvchanligi va FAIR talablarini ta’minlaydi.",
      },
    ],
    keyTerms: [
      "bioinformatika",
      "hisoblash biologiyasi",
      "dayhoff",
      "hogeweg",
      "hesper",
      "gomologiya",
      "ortolog",
      "paralog",
      "annotatsiya",
      "in silico",
      "fasta",
      "fair",
    ],
    references: "Xalimova N.T. Bioinformatika (Navoiy DU, 2026) · 1-mavzu (Ma’ruza matni)",
    pdfUrl: "/assets/aistudio/01-mavzu_Bioinformatikaga_kirish_5fe8d0f6.pdf",
    pdfTitle:
      "1-mavzu — Bioinformatikaga kirish. Fanning shakllanish tarixi, predmeti va vazifalari",
    pdfDocuments: [
      {
        title:
          "1-mavzu — Bioinformatikaga kirish. Fanning shakllanish tarixi, predmeti va vazifalari",
        url: "/assets/aistudio/01-mavzu_Bioinformatikaga_kirish_5fe8d0f6.pdf",
        kind: "Ma’ruza matni",
      },
    ],
  },
  {
    id: "bioinf-maruza-2",
    order: 2,
    code: "M02",
    category: "maruza",
    topicLabel: "2-mavzu",
    module: "I modul: Bioinformatika asoslari, bazalar, BLAST va transkripsiya",
    title:
      "DNK, RNK va oqsil. Genomika, proteomika va metabolomika. Axborot nazariyasi va ma’lumotlar bazalari",
    syllabusPoints: [
      "Markaziy dogma va DNK, RNK hamda oqsil molekulalarining axborot sig‘imini (2 bit va 4,32 bit) taqqoslash",
      "Genomika, transkriptomika, proteomika, metabolomika, epigenomika va C-qiymat paradoksini tahlil qilish",
      "Shennon entropiyasi (H = −Σ pᵢ log₂ pᵢ), axborot xossalari va bioaxborotning evolyutsion tabiatini o‘rganish",
      "Ma’lumotlar bazalari turlari (birlamchi, ikkilamchi, ixtisoslashgan, meta-baza, bibliografik) va GenBank maydonlarini bilish",
      "INSDC (GenBank, ENA, DDBJ), RefSeq prefikslari, UniProtKB (Swiss-Prot/TrEMBL), PDB, KEGG va Primer-BLAST resurslarini farqlash",
    ],
    studyNotes:
      "Markaziy dogma biologik axborot oqimini DNK → RNK → oqsil yo‘nalishida belgilaydi; bitta nukleotid 2 bit (log₂4), bitta aminokislota esa ≈4,32 bit (log₂20) axborot tashiydi. Shennon entropiyasi belgilar taqsimotidagi noaniqlikni o‘lchaydi. Biologik bazalar birlamchi (GenBank, ENA, DDBJ, PDB), ikkilamchi (RefSeq, Swiss-Prot, Pfam), ixtisoslashgan (KEGG, OMIM) va meta-bazalarga (Entrez, EBI Search) bo‘linadi.",
    overview:
      "2-mavzu ma’ruzasida biologik axborot tashuvchi molekulalar (DNK, RNK, oqsil), omika yo‘nalishlari va C-qiymat paradoksi, Shennon axborot nazariyasi hamda bioinformatika ma’lumotlar bazalarining tasnifi (INSDC, RefSeq, UniProtKB, PDB, MMDB, KEGG, MetaCyc, Primer-BLAST) tizimli ravishda bayon qilingan.",
    sections: [
      {
        heading: "2.1. Markaziy dogma va biologik molekulalarning axborot sig‘imi",
        content:
          "Molekulyar biologiyaning markaziy dogmasi (F. Krik, 1958) axborot oqimini DNK → RNK → oqsil yo‘nalishida belgilaydi; keyinchalik retroviruslarda teskari transkripsiya (RNK → DNK) va RNK replikatsiyasi qo‘shildi, biroq oqsildan nuklein kislotaga axborot qaytmaydi. 64 ta kodon 20 ta aminokislotani kodlagani (genetik kodning aynishi) sababli hamma nukleotid mutatsiyalari ham oqsilni o‘zgartirmaydi.",
        highlights: [
          "DNK va RNK: 4 harfli alifbo → 1 belgi = log₂4 = 2 bit axborot; DNK barqaror saqlovchi, RNK tashuvchi va boshqaruvchi",
          "Oqsil: 20 harfli aminokislota alifbosi → 1 belgi = log₂20 ≈ 4,32 bit axborot; bir xil uzunlikda ko‘proq evolyutsion axborot beradi",
          "Omika zanjiri: Genom (potensial) → Transkriptom (faollik) → Proteom (vosita) → Metabolom (natija/holat)",
        ],
      },
      {
        heading: "2.2. Omika fanlari, C-qiymat paradoksi va Shennon entropiyasi",
        content:
          "Inson genomida ≈20 000 oqsil kodlovchi gen mavjud bo‘lsa-da, alternativ splaysing va posttranslyatsion modifikatsiyalar hisobiga proteomda yuz minglab oqsil shakllari hosil bo‘ladi. Genom hajmi organizm murakkabligiga to‘g‘ri proporsional emas (C-qiymat paradoksi: bug‘doy genomi 17 000 Mb, insonniki 3 200 Mb). K. Shennon (1948) entropiyasi H = −Σ pᵢ · log₂ pᵢ belgilar taqsimotidagi noaniqlikni bitlarda o‘lchaydi.",
        highlights: [
          "Teng taqsimlangan ACGTACGT ketma-ketligida H = 2 bit; bir xil belgilardan iborat AAAAAAAA da H = 0 bit",
          "Past entropiya funksional konservativ sohani ham, oddiy mikrosatellit takrorini ((CA)n) ham bildirishi mumkin — qo‘shimcha dalillar shart",
          "Bioaxborotning o‘ziga xosligi: o‘zini-o‘zi ko‘paytirish (replikatsiya) va o‘zgarish (mutatsiya, rekombinatsiya) orqali evolyutsiyaga qodir",
        ],
      },
      {
        heading: "2.3. Ma’lumotlar bazalarining tasnifi va asosiy resurslar",
        content:
          "Har bir baza yozuvi doimiy kirish raqami (accession number, masalan NM_000207), versiya (.3), metama’lumotlar, FEATURES izohlari va tashqi havolalardan iborat. GenBank (AQSh), ENA (Yevropa) va DDBJ (Yaponiya) INSDC konsorsiumi doirasida har kuni ma’lumot almashadi. RefSeq har bir gen uchun bitta etalon yozuv beradi (NM_ — mRNK, NP_ — oqsil, NC_ — xromosoma, NR_ — kodlamaydigan RNK).",
        highlights: [
          "UniProtKB tarkibi: Swiss-Prot (qo‘lda kuratorlik qilingan, yuqori ishonchli) va TrEMBL (avtomatik izohlangan, katta hajmli)",
          "Struktura bazalari: PDB (RCSB, PDBe, PDBj), MMDB (NCBI), AlphaFold DB, SWISS-MODEL Repository",
          "Metabolik va PCR vositalari: KEGG PATHWAY, MetaCyc, Reactome, BRENDA, Primer-BLAST va UCSC In-Silico PCR",
        ],
      },
    ],
    comparisonTable: {
      title: "Bioinformatika ma’lumotlar bazalarining asosiy turlari",
      columns: ["Baza turi", "Mazmuni", "Asosiy misollar"],
      rows: [
        [
          "Birlamchi (arxiv)",
          "Tadqiqotchilar bevosita topshirgan eksperimental ma’lumotlar",
          "GenBank, ENA, DDBJ, PDB",
        ],
        [
          "Ikkilamchi (kuratorlik)",
          "Birlamchi yozuvlarni tahlil qilish va etalon izohlash natijasi",
          "RefSeq, UniProtKB/Swiss-Prot, Pfam",
        ],
        [
          "Ixtisoslashgan",
          "Muayyan organizm, kasallik yoki metabolik jarayonga oid",
          "KEGG, OMIM, TAIR, FlyBase",
        ],
        [
          "Meta-baza",
          "Bir nechta bazadan ma’lumotlarni yagona interfeysda yig‘ib beradi",
          "NCBI Entrez, EBI Search, NCBI Gene",
        ],
        [
          "Bibliografik",
          "Ilmiy maqolalar, annotatsiyalar va to‘liq matnlar arxivi",
          "PubMed, PMC, Scopus",
        ],
      ],
    },
    keyConcepts: [
      {
        term: "Markaziy dogma",
        definition:
          "Biologik axborotning DNK → RNK → oqsil yo‘nalishidagi asosiy oqimini ifodalovchi molekulyar biologiya tamoyili.",
      },
      {
        term: "C-qiymat paradoksi",
        definition:
          "Organizm genomining hajmi uning biologik murakkabligi bilan to‘g‘ridan-to‘g‘ri bog‘liq emasligi hodisasi.",
      },
      {
        term: "Shennon entropiyasi",
        definition:
          "H = −Σ pᵢ log₂ pᵢ formulasi bilan hisoblanadigan, belgilar taqsimotidagi noaniqlik (bit/belgi) o‘lchovi.",
      },
      {
        term: "INSDC",
        definition:
          "GenBank (AQSh), ENA (Yevropa) va DDBJ (Yaponiya) arxivlarini birlashtirgan xalqaro nukleotid ketma-ketliklari konsorsiumi.",
      },
      {
        term: "RefSeq",
        definition:
          "NCBI tomonidan kuratorlik qilinadigan va NM_, NP_, NC_, NR_ prefikslari bilan har bir gen uchun etalon yozuv beruvchi baza.",
      },
    ],
    selfCheckQuestions: [
      {
        question: "Bitta nukleotid va bitta aminokislota maksimal qancha axborot (bit) tashiydi?",
        answer:
          "4 harfli nukleotid alifbosida bitta nukleotid log₂4 = 2 bit, 20 harfli aminokislota alifbosida esa bitta aminokislota log₂20 ≈ 4,32 bit axborot tashiydi.",
      },
      {
        question: "Nima uchun past entropiya har doim ham funksional muhim sohani anglatmaydi?",
        answer:
          "Entropiya faqat belgilar o‘zgaruvchanligini o‘lchaydi. Past entropiya funksional konservativ sohada ham, oddiy takrorlanuvchi mikrosatellit ((CA)n) sohasida ham kuzatilishi mumkin.",
      },
      {
        question: "RefSeq bazasida NM_, NP_, NC_ va NR_ prefikslari nimani bildiradi?",
        answer:
          "NM_ — mRNK, NP_ — oqsil, NC_ — xromosoma (to‘liq genom molekulasi), NR_ — oqsil kodlamaydigan RNK yozuvini bildiradi.",
      },
      {
        question: "Swiss-Prot va TrEMBL bazalarining asosiy farqi nimada?",
        answer:
          "Swiss-Prot yozuvlari ekspertlar tomonidan qo‘lda tekshirilib kuratorlik qilingan va yuqori ishonchli, TrEMBL esa nukleotid tarjimalaridan avtomatik izohlangan juda katta hajmli to‘plamdir.",
      },
    ],
    keyTerms: [
      "markaziy dogma",
      "genomika",
      "proteomika",
      "metabolomika",
      "c-qiymat paradoksi",
      "shennon entropiyasi",
      "bioaxborot",
      "insdc",
      "genbank",
      "refseq",
      "swiss-prot",
      "trembl",
      "primer-blast",
    ],
    references: "Xalimova N.T. Bioinformatika (Navoiy DU, 2026) · 2-mavzu (Ma’ruza matni)",
    pdfUrl: "/assets/aistudio/02-mavzu_Bioaxborot_va_ma_lumotlar_bazalari_0d57bcc6.pdf",
    pdfTitle:
      "2-mavzu — DNK, RNK va oqsil. Genomika, proteomika va metabolomika. Axborot nazariyasi va ma’lumotlar bazalari",
    pdfDocuments: [
      {
        title:
          "2-mavzu — DNK, RNK va oqsil. Genomika, proteomika va metabolomika. Axborot nazariyasi va ma’lumotlar bazalari",
        url: "/assets/aistudio/02-mavzu_Bioaxborot_va_ma_lumotlar_bazalari_0d57bcc6.pdf",
        kind: "Ma’ruza matni",
      },
    ],
  },
  {
    id: "bioinf-maruza-3",
    order: 3,
    code: "M03",
    category: "maruza",
    topicLabel: "3-mavzu",
    module: "I modul: Bioinformatika asoslari, bazalar, BLAST va transkripsiya",
    title:
      "Biologik ketma-ketliklarni taqqoslash asoslari. BLAST algoritmi va yashirin Markov modellari",
    syllabusPoints: [
      "Ketma-ketliklarni taqqoslashning evolyutsion asoslari: gomologiya, ortologlar, paraloglar va analoglarni farqlash",
      "PAM va BLOSUM almashinuv matritsalari hamda affin bo‘shliq jarimasi W(k) = g_open + (k−1)·g_ext modelini tushunish",
      "Global (Needleman–Wunsch) va lokal (Smith–Waterman) dinamik dasturlash algoritmlarini taqqoslash",
      "Ko‘p martali tekislash (MSA: Clustal Omega, MUSCLE, MAFFT, T-Coffee, PRANK) va BLAST (seed → HSP → E-qiymat) bosqichlarini o‘zlashtirish",
      "Yashirin Markov modellari (HMM, Profil-HMM, HMMER) hamda filogenetik marker genlar (16S, 18S, COI, ITS, rbcL/matK) qo‘llanilishini o‘rganish",
    ],
    studyNotes:
      "Global tekislash (Needleman–Wunsch) to‘liq uzunlik bo‘yicha, lokal tekislash (Smith–Waterman) esa eng yaxshi qisman moslik sohasini topadi. Oqsillar uchun standart matritsa — BLOSUM62 (kichik raqam uzoq qarindoshlar uchun). BLAST evristik seed → kengaytirish → HSP → E = m·n·2^(−S′) sxemasi bilan ishlaydi; bit ball 10 ga oshsa E-qiymat ~1000 marta kamayadi. Profil-HMM (HMMER, Pfam) uzoq gomologlarni topishda eng nozik usuldir.",
    overview:
      "3-mavzu ma’ruzasida biologik ketma-ketliklarni taqqoslashning nazariy va algoritmik asoslari: almashinuv matritsalari (PAM/BLOSUM), affin bo‘shliq jarimasi, Needleman–Wunsch va Smith–Waterman algoritmlari, ko‘p martali tekislash (MSA), BLAST algoritmi va E-qiymat statistikasi, yashirin Markov modellari (HMM) hamda filogenetik marker genlar yoritilgan.",
    sections: [
      {
        heading: "3.1. Gomologiya, almashinuv matritsalari va affin bo‘shliq jarimasi",
        content:
          "Evolyutsiya jarayonida funksional muhim sohalar konservativ saqlanib qoladi. Oqsil ketma-ketliklarini baholashda PAM (raqam katta bo‘lsa uzoq qarindoshlar uchun) va BLOSUM (raqam kichik bo‘lsa uzoq qarindoshlar uchun; standart — BLOSUM62) matritsalari ishlatiladi. Insersiya va delesiyalar uchun affin bo‘shliq modeli W(k) = g_open + (k − 1)·g_ext qo‘llanadi: bo‘shliqni ochish qimmat, davom ettirish arzon.",
        highlights: [
          "Analoglar o‘xshash vazifa bajarsa-da umumiy ajdodga ega emas (konvergent evolyutsiya); gomologlar esa umumiy ajdoddan kelib chiqqan",
          "Needleman–Wunsch (1970): global tekislash, manfiy qiymatlar saqlanadi, orqaga qaytish o‘ng-pastki katakdan boshlanadi, murakkabligi O(mn)",
          "Smith–Waterman (1981): lokal tekislash, manfiy qiymatlar nolga almashtiriladi, orqaga qaytish matritsadagi maksimumdan boshlanadi",
        ],
      },
      {
        heading: "3.2. Ko‘p martali tekislash (MSA) va BLAST algoritmi",
        content:
          "Ko‘p martali tekislash (MSA) 3 va undan ortiq ketma-ketlikni bir vaqtda tekislaydi. Progressiv tekislashda dastlabki xato keyinchalik tuzatilmasligi sababli iterativ (MUSCLE) va konsistentlik (T-Coffee) usullari qo‘llanadi; ishonchsiz ustunlar trimAl yoki Gblocks bilan tozalanadi. BLAST (1990) so‘rovni k-mer so‘zlarga (nt: 11, oqsil: 3) bo‘lib, seedlarni kengaytirish orqali HSP topadi va E = m · n · 2^(−S′) bo‘yicha baholaydi.",
        highlights: [
          "Clustal belgilari: «*» to‘liq konservativ ustun, «:» kuchli o‘xshash almashinuv, «.» kuchsiz o‘xshash almashinuv",
          "E-qiymat mezonlari: E < 10⁻⁵⁰ aniq gomolog/bir xil gen; 10⁻⁵⁰ < E < 10⁻⁵ ishonchli gomolog; E > 1 tasodifiy moslik",
          "BLAST turlari: blastn (nt→nt), blastp (oqsil→oqsil), blastx (nt tarjima→oqsil), tblastn (oqsil→nt tarjima), tblastx, psi-blast",
        ],
      },
      {
        heading: "3.3. Yashirin Markov modellari (HMM) va filogenetik marker genlar",
        content:
          "Yashirin Markov modelida (HMM) ichki holatlar (masalan, ekzon/intron yoki domen pozitsiyasi) bevosita ko‘rinmaydi, balki ular chiqaradigan belgilar ketma-ketligidan tiklanadi. Profil-HMM oqsil oilasining har bir pozitsiyasi uchun aminokislota va indel ehtimollarini saqlab, uzoq gomologlarni aniqlaydi (HMMER, Pfam). Filogenetik tahlilda turlararo yaqinlik bir nusxali universal marker genlar asosida baholanadi.",
        highlights: [
          "HMM qo‘llanilishi: HMMER/Pfam (oqsil oilalari), GeneMark/AUGUSTUS (ekzon/intron), TMHMM (transmembrana), SignalP (signal peptid), Clustal Omega",
          "Marker genlar: 16S rRNK (bakteriya/arxeya), 18S rRNK (eukariot), COI (~650 bp, hayvonlar), ITS (zamburug‘lar), rbcL va matK (o‘simliklar)",
          "Bitta gen daraxti gen tarixini aks ettiradi; gorizontal gen uzatish va duplikatsiya tufayli tur filogeniyasi uchun ko‘p genli tahlil zarur",
        ],
      },
    ],
    comparisonTable: {
      title: "Global (Needleman–Wunsch) va lokal (Smith–Waterman) tekislashning qiyosi",
      columns: ["Belgi", "Global (Needleman–Wunsch)", "Lokal (Smith–Waterman)"],
      rows: [
        ["Qamrov", "Butun ketma-ketlik uzunligi bo‘yicha", "Eng yuqori o‘xshash qisman fragment"],
        ["Manfiy qiymatlar", "Matritsada saqlanadi", "Nolga almashtiriladi (0 chegara)"],
        [
          "Orqaga qaytish boshlanishi",
          "O‘ng-pastki katak F(m, n)",
          "Matritsadagi maksimal qiymat katagi",
        ],
        [
          "Qachon qo‘llanadi",
          "Uzunligi yaqin, to‘liq gomolog ketma-ketliklar",
          "Domenlar, uzunligi keskin farqli ketma-ketliklar",
        ],
        ["Tipik dasturlar", "EMBOSS Needle", "EMBOSS Water, BLAST (evristik)"],
      ],
    },
    keyConcepts: [
      {
        term: "BLOSUM62",
        definition:
          "62% o‘xshashlik bloklari asosida tuzilgan, oqsillarni taqqoslashda standart sifatida qo‘llaniladigan almashinuv matritsasi.",
      },
      {
        term: "Affin bo‘shliq jarimasi",
        definition:
          "Bo‘shliqni ochishga katta (g_open), davom ettirishga esa kichik (g_ext) jarima qo‘llovchi biologik jihatdan mos model.",
      },
      {
        term: "HSP (High-scoring Segment Pair)",
        definition:
          "BLAST algoritmida seedni ikki tomonga kengaytirish natijasida hosil bo‘ladigan yuqori balli lokal tekislash segmenti.",
      },
      {
        term: "E-qiymat",
        definition:
          "E = m·n·2^(−S′) formula bilan hisoblanadigan, berilgan hajmdagi bazada tasodifan shunday yoki yaxshiroq moslik chiqish kutilmasi.",
      },
      {
        term: "Profil-HMM",
        definition:
          "Oqsil oilasining har bir ustuni uchun aminokislota, insersiya va delesiya ehtimollarini saqlovchi yashirin Markov modeli.",
      },
    ],
    selfCheckQuestions: [
      {
        question: "BLAST natijasida bit ball 10 ga oshsa, E-qiymat taxminan necha marta o‘zgaradi?",
        answer:
          "E = m · n · 2^(−S′) formulasiga ko‘ra, bit ball S′ 10 ga oshganda 2¹⁰ = 1024 bo‘lgani uchun E-qiymat taxminan 1000 marta kamayadi.",
      },
      {
        question:
          "BLOSUM80 va BLOSUM45 matritsalaridan qaysi biri uzoq qarindosh oqsillar uchun mos?",
        answer:
          "BLOSUM matritsalarida raqam qancha kichik bo‘lsa, u shuncha uzoq qarindosh ketma-ketliklar uchun mos keladi; demak BLOSUM45 uzoq qarindoshlar uchun tanlanadi.",
      },
      {
        question:
          "Query cover 18%, Identity 96% chiqqan blastn natijasini bir xil gen deb e’lon qilish mumkinmi?",
        answer:
          "Yo‘q, chunki qamrov juda past (18%) — bu butun gen emas, balki faqat bitta konservativ domen, takroriy soha yoki qisman ekzon mosligini ko‘rsatishi mumkin.",
      },
      {
        question: "Progressiv ko‘p martali tekislashning asosiy kamchiligi nimada?",
        answer:
          "Dastlabki bosqichda yo‘l qo‘yilgan tekislash xatosi keyingi ketma-ketliklarni qo‘shishda tuzatilmaydi; shuning uchun MUSCLE iterativ takomillashtirishni qo‘llaydi.",
      },
    ],
    keyTerms: [
      "tekislash",
      "needleman-wunsch",
      "smith-waterman",
      "pam",
      "blosum62",
      "affin jarima",
      "blast",
      "hsp",
      "e-qiymat",
      "query cover",
      "clustal omega",
      "muscle",
      "mafft",
      "hmm",
      "hmmer",
      "marker gen",
    ],
    references: "Xalimova N.T. Bioinformatika (Navoiy DU, 2026) · 3-mavzu (Ma’ruza matni)",
    pdfUrl: "/assets/aistudio/03-mavzu_Ketmaketliklarni_taqqoslash_va_BLAST_44625dab.pdf",
    pdfTitle:
      "3-mavzu — Biologik ketma-ketliklarni taqqoslash asoslari. BLAST algoritmi va yashirin Markov modellari",
    pdfDocuments: [
      {
        title:
          "3-mavzu — Biologik ketma-ketliklarni taqqoslash asoslari. BLAST algoritmi va yashirin Markov modellari",
        url: "/assets/aistudio/03-mavzu_Ketmaketliklarni_taqqoslash_va_BLAST_44625dab.pdf",
        kind: "Ma’ruza matni",
      },
    ],
  },
  {
    id: "bioinf-maruza-4",
    order: 4,
    code: "M04",
    category: "maruza",
    topicLabel: "4-mavzu",
    module: "I modul: Bioinformatika asoslari, bazalar, BLAST va transkripsiya",
    title: "Zamonaviy oqsil bazalari va metabolik yo‘llar resurslari",
    syllabusPoints: [
      "PDB (Protein Data Bank) arxivi, formatlari (PDB, mmCIF/PDBx, PDBQT) va ATOM yozuvi tuzilishini o‘rganish",
      "Struktura sifatini baholash mezonlari (ajratish qobiliyati Å, R-work, R-free, B-faktor, Ramachandran, Clashscore) hamda apo/holo shakllarini farqlash",
      "PIR tarixi va UniProt konsorsiumi (Swiss-Prot, TrEMBL, UniRef, UniParc, Proteomes) bo‘limlarini tahlil qilish",
      "Oqsil domenlari (Pfam, PROSITE, CDD, SMART, InterPro, SUPERFAMILY) va fermentlarning 7 sinfli EC tasnifini bilish",
      "Metabolik yo‘llar bazalari (KEGG, MetaCyc/BioCyc, Reactome, BRENDA, WikiPathways) va HSLS kabi integratsion portallardan foydalanish tartibini o‘zlashtirish",
    ],
    studyNotes:
      "Oqsil tahlili odatda UniProt (ketma-ketlik) → InterPro/Pfam (domen arxitekturasi) → PDB (3D struktura, <2,0 Å, R-free − R-work < 0,05, doking uchun holo shakl) → KEGG/MetaCyc (metabolik yo‘l) → BRENDA (Km, kcat) zanjiri bo‘yicha olib boriladi. Ziddiyatli izohlar chiqqanda tajribada tasdiqlangan manbalarga (Swiss-Prot, MetaCyc) ustunlik beriladi.",
    overview:
      "4-mavzu ma’ruzasida oqsil 3D strukturalari arxivi (PDB, mmCIF, ATOM qatori va sifat mezonlari), PIR va UniProt konsorsiumi, oqsil oilalari hamda domen bazalari (Pfam, PROSITE, InterPro), fermentlarning EC tasnifi hamda metabolik yo‘llar bazalari (KEGG, MetaCyc, Reactome, BRENDA) batafsil ko‘rib chiqilgan.",
    sections: [
      {
        heading: "4.1. PDB ma’lumotlar banki va struktura sifatini baholash",
        content:
          "PDB (1971) RCSB PDB (AQSh), PDBe (Yevropa) va PDBj (Yaponiya) tomonidan yuritiladi; har bir yozuv 4 belgili ID ga ega (masalan, 4HHB). Strukturalarning ≈84% rentgen difraksiyasi, ≈10% krio-EM, ≈6% YaMR va <1% neytron difraksiyasi bilan aniqlangan. Zamonaviy cheklovlarsiz format — mmCIF/PDBx, doking uchun esa zaryad va torsiyali PDBQT formati qo‘llanadi.",
        highlights: [
          "Ajratish qobiliyati: <1,5 Å alohida atomlar va suv aniq; 1,5–2,5 Å doking uchun mos; >3,5 Å faqat umumiy taxlanish",
          "Sifat mezonlari: R-work 0,15–0,20; R-free − R-work < 0,05 (katta farq overfitting belgisi); Ramachandran >98%; past B-faktor = barqaror soha",
          "Apo (ligandsiz) va holo (ligandli) shakllar: dokingda faol markaz «induksiyalangan moslik» holatida bo‘lgani uchun holo shakl afzal",
        ],
      },
      {
        heading: "4.2. PIR, UniProt, domen arxitekturasi va EC tasnifi",
        content:
          "1984-yilda M. Dayhoff atlasi asosida tuzilgan PIR 2002-yildan EMBL-EBI va SIB bilan birlashib UniProt konsorsiumini shakllantirdi. UniProtKB da oltin yulduzcha qo‘lda tekshirilgan Swiss-Prot, kulrang belgi esa avtomatik TrEMBL yozuvini bildiradi. Oqsil domenlari mustaqil taxlanuvchi qismlar bo‘lib, ularning ketma-ketlikdagi tartibi (arxitekturasi) funksiyani belgilaydi.",
        highlights: [
          "Domen bazalari: Pfam (profil-HMM), PROSITE (naqsh/motiv), CDD (NCBI), SMART (signal/xromatin), InterPro (yagona integratsiya)",
          "EC (Enzyme Commission) 4 sonli tasnifi: EC 1 Oksidoreduktazalar, EC 2 Transferazalar, EC 3 Gidrolazalar, EC 4 Liazalar, EC 5 Izomerazalar, EC 6 Ligazalar, EC 7 Translokazalar",
          "UniRef takrorni kamaytiradi, UniParc barcha ketma-ketliklarni o‘chirmay arxivlaydi, Proteomes to‘liq organizm proteomlarini beradi",
        ],
      },
      {
        heading: "4.3. Metabolik yo‘llar bazalari va kompleks tahlil tartibi",
        content:
          "KEGG PATHWAY xaritalarida to‘rtburchak fermentni (EC/KO), aylana metabolitni, chiziqlar esa reaksiyalarni ifodalaydi. MetaCyc faqat tajribada tasdiqlangan reaksiyalarni saqlaydi, BioCyc esa organizmlar bo‘yicha bazalar to‘plamidir (EcoCyc). Reactome inson va model organizmlar uchun batafsil ierarxik tarmoq beradi, BRENDA fermentlarning Km, kcat va optimal sharoitlarini saqlaydi, HSLS esa bazalar bo‘yicha tartiblangan portal vazifasini o‘taydi.",
        highlights: [
          "6 bosqichli integratsion tahlil: 1) UniProt → 2) InterPro → 3) PDB sifat tekshiruvi → 4) KEGG/Reactome → 5) BRENDA → 6) ID va sana bilan hisobot",
          "Bazalararo ziddiyat (masalan, TrEMBL va InterPro farqi) chiqqanda eksperimental tasdiqlangan manbaga (Swiss-Prot, MetaCyc) ustunlik beriladi",
        ],
      },
    ],
    comparisonTable: {
      title: "Metabolik yo‘llar va fermentlar bazalarining taqqoslanishi",
      columns: ["Baza", "Qamrovi", "Kuchli tomoni"],
      rows: [
        [
          "KEGG",
          "Barcha organizmlar, umumiy xaritalar",
          "Qiyosiy genomika va KO/EC xaritalari uchun qulay",
        ],
        [
          "MetaCyc",
          "Tajribada tasdiqlangan reaksiyalar",
          "Yuqori ishonchlilik, har yozuvda adabiyot manbasi",
        ],
        ["Reactome", "Asosan inson va model organizmlar", "Batafsil, ierarxik reaksiya tarmog‘i"],
        [
          "BRENDA",
          "Fermentlar va kinetik parametrlar",
          "Km, kcat, optimal pH va harorat ko‘rsatkichlari",
        ],
        [
          "WikiPathways",
          "Hamjamiyat tomonidan to‘ldiriladi",
          "Ochiq litsenziya va tezkor yangilanish",
        ],
      ],
    },
    keyConcepts: [
      {
        term: "PDB va mmCIF",
        definition:
          "PDB — 3D biomolekula strukturalari jahon arxivi; mmCIF — ustun cheklovlarisiz zamonaviy standart fayl formati.",
      },
      {
        term: "R-work va R-free",
        definition:
          "Kristallografik modelning tajriba ma’lumotiga mosligi ko‘rsatkichlari; R-free − R-work < 0,05 bo‘lishi overfitting yo‘qligini tasdiqlaydi.",
      },
      {
        term: "Apo va holo shakl",
        definition:
          "Oqsilning ligandsiz (apo) va ligand bilan bog‘langan (holo) strukturaviy holatlari.",
      },
      {
        term: "InterPro",
        definition:
          "Pfam, PROSITE, SMART, CDD va SUPERFAMILY natijalarini birlashtiruvchi yagona domen annotatsiya resursi.",
      },
      {
        term: "EC-raqam",
        definition:
          "Fermentlarni 7 ta asosiy sinfdan aniq substratgacha tasniflovchi to‘rt sonli xalqaro identifikator (masalan, EC 2.7.1.1).",
      },
    ],
    selfCheckQuestions: [
      {
        question:
          "Doking uchun 1,8 Å ligandsiz (apo) va 2,4 Å ingibitorli (holo) strukturalardan qaysi biri afzal?",
        answer:
          "2,4 Å holo struktura afzalroq, chunki uning aniqligi doking me’yoriga (1,5–2,5 Å) mos va faol markazi ligand ta’sirida induksiyalangan moslik konformatsiyasiga kelgan bo‘ladi.",
      },
      {
        question: "Kristallografik strukturada yuqori B-faktor nimani anglatadi?",
        answer:
          "Yuqori B-faktor atom pozitsiyasining harakatchanligi yoki tartibsizligi yuqori ekanini (masalan, egiluvchan ilmoq sohasini), past B-faktor esa barqaror sohani ko‘rsatadi.",
      },
      {
        question: "UniProtKB da oltin yulduzcha va kulrang belgi nimani farqlaydi?",
        answer:
          "Oltin yulduzcha ekspertlar tomonidan qo‘lda tekshirilgan yuqori ishonchli Swiss-Prot yozuvini, kulrang belgi esa avtomatik izohlangan TrEMBL yozuvini bildiradi.",
      },
      {
        question: "KEGG va MetaCyc metabolik bazalarining asosiy farqi nimada?",
        answer:
          "KEGG barcha organizmlar uchun umumiy qiyosiy genomika xaritalarini beradi, MetaCyc esa faqat eksperimental tasdiqlangan va adabiyot manbasi ko‘rsatilgan reaksiyalarni jamlaydi.",
      },
    ],
    keyTerms: [
      "pdb",
      "mmcif",
      "pdbqt",
      "r-free",
      "b-faktor",
      "apo",
      "holo",
      "pir",
      "uniprot",
      "pfam",
      "interpro",
      "prosite",
      "ec-raqam",
      "kegg",
      "metacyc",
      "reactome",
      "brenda",
      "hsls",
    ],
    references: "Xalimova N.T. Bioinformatika (Navoiy DU, 2026) · 4-mavzu (Ma’ruza matni)",
    pdfUrl: "/assets/aistudio/04-mavzu_Oqsil_va_metabolik_bazalar_43350d28.pdf",
    pdfTitle: "4-mavzu — Zamonaviy oqsil bazalari va metabolik yo‘llar resurslari",
    pdfDocuments: [
      {
        title: "4-mavzu — Zamonaviy oqsil bazalari va metabolik yo‘llar resurslari",
        url: "/assets/aistudio/04-mavzu_Oqsil_va_metabolik_bazalar_43350d28.pdf",
        kind: "Ma’ruza matni",
      },
    ],
  },
  {
    id: "bioinf-maruza-5",
    order: 5,
    code: "M05",
    category: "maruza",
    topicLabel: "5-mavzu",
    module: "I modul: Bioinformatika asoslari, bazalar, BLAST va transkripsiya",
    title:
      "TALEN – transkripsiya aktivatoriga o‘xshash effektor nukleazalar. Transkripsiya jarayonining bioinformatik tahlili",
    syllabusPoints: [
      "Xanthomonas TALE oqsillarining tabiiy roli, 33–35 aminokislotali takrorlari va RVD kodi (NI→A, HD→C, NN/NK→G, NG→T) ni o‘rganish",
      "TALEN tuzilishi (TALE + FokI dimeri), spaser uzunligi (12–20 bp), DSB/NHEJ/HDR va CRISPR-Cas9 bilan qiyosiy tahlilini o‘zlashtirish",
      "Transkripsiya bosqichlari (initsiatsiya, elongatsiya, terminatsiya), eukariot RNK-polimerazalari (I, II, III) va umumiy omillarni bilish",
      "Eukariot yadro promotori elementlari (TATA-boks, Inr, GC-boks, CCAAT-boks, DPE), TSS (+1), kuchaytirgichlar va poli(A) signalini ajratish",
      "Promotor va ekspressiya tahlili vositalari (EPD, UCSC, JASPAR, FIMO, PWM, IC_j, sequence logo, RNA-seq, ChIP-seq, ATAC-seq, CAGE) ni qo‘llash",
    ],
    studyNotes:
      "TALE takrorining 12–13-pozitsiyalaridagi RVD bitta nukleotidni taniydi (NI=A, HD=C, NN=G, NG=T), bog‘lanish sohasidan oldin T nukleotidi talab etiladi. TALEN da FokI faqat dimer holatida kesadi, shuning uchun 15–20 bp li juft monomerlar orasida 12–20 bp spaser bo‘lishi shart. Eukariot yadro promotorida TATA-boks TSS (+1) dan −25…−30 bp oldin joylashadi; transkripsiya omili motivlari PWM va JASPAR/FIMO orqali tahlil qilinadi.",
    overview:
      "5-mavzu ma’ruzasida genom tahrirlashning TALE/TALEN texnologiyasi (RVD kodi, FokI dimerlanishi, spaser mezonlari, CRISPR-Cas9 bilan qiyos), eukariot transkripsiyasi mexanizmlari va promotor arxitekturasi (TATA-boks, CCAAT, GC-boks, TSS, poli(A)) hamda transkripsiyani bioinformatik vositalar (EPD, JASPAR, FIMO, PWM, RNA-seq, ChIP-seq, CAGE) yordamida tahlil qilish usullari yoritilgan.",
    sections: [
      {
        heading: "5.1. TALE oqsillari, RVD kodi va TALEN loyihalash tamoyillari",
        content:
          "O‘simlik patogeni Xanthomonas bakteriyalarining TALE oqsillari 33–35 aminokislotali takrorlardan iborat bo‘lib, 12- va 13-pozitsiyadagi RVD juftligi «bitta takror – bitta nukleotid» qoidasi bilan DNK ni taniydi. TALE domeni FokI endonukleazasi bilan birlashtirilganda TALEN hosil bo‘ladi. FokI faqat dimer holatida faol bo‘lgani uchun TALEN juft monomer ko‘rinishida ishlaydi va ikki zanjirli uzilish (DSB) hosil qilib, NHEJ (nokaut) yoki HDR (tuzatish) yo‘lini ishga tushiradi.",
        highlights: [
          "RVD kodi: NI → A, HD → C (eng spetsifik), NN → G (ba’zan A), NK → G (spetsifikroq), NG → T, NS → A/C/G/T (tanlovsiz)",
          "Loyihalash mezonlari: har monomer 15–20 bp (jami 30–40 bp), spaser 12–20 bp (6 bp da FokI dimerlasha olmaydi), oldida T nukleotidi shart",
          "CRISPR-Cas9 dan farqi: PAM cheklovi yo‘q va spetsifikligi yuqoriroq, lekin har nishon uchun yangi oqsil yig‘ish qimmatroq va sekinroq",
        ],
      },
      {
        heading: "5.2. Transkripsiya jarayoni va eukariot genining tartibga soluvchi elementlari",
        content:
          "Transkripsiya initsiatsiya, elongatsiya (matritsa 3′→5′, RNK sintezi 5′→3′) va terminatsiya bosqichlaridan iborat. Eukariotlarda RNK-pol I (28S, 18S, 5,8S rRNK), RNK-pol II (mRNK va ko‘pchilik mikroRNK) hamda RNK-pol III (tRNK, 5S rRNK) ishlaydi. TFIID tarkibidagi TBP oqsili TATA-boksni taniydi; mediator kompleksi kuchaytirgichni polimeraza bilan bog‘laydi, SWI/SNF esa xromatinni ochadi.",
        highlights: [
          "Yadro promotori: TATA-boks (TATAAA, −25…−30 bp), Inr (TSS +1 atrofida), GC-boks (GGGCGG, −40…−110 bp), CCAAT-boks (−70…−90 bp), DPE (+28…+32 bp)",
          "Uzoqdan ta’sir qiluvchilar: kuchaytirgich (enhancer), susaytirgich (silencer), izolyator (insulator) va lokus nazorat sohasi (LCR)",
          "Gen oxirida poli(A) signali (konsensus AATAAA) 3′-uch kesilishi va poli(A)-dumi qo‘shilishini boshlaydi; TSS (+1) start kodon ATG bilan teng emas",
        ],
      },
      {
        heading: "5.3. Transkripsiyani bioinformatik vositalar bilan tahlil qilish",
        content:
          "Promotor va transkripsiya omili (TF) bog‘lanish saytlarini aniqlashda EPD (tajribaviy TSS lar), UCSC Genome Browser/Ensembl, JASPAR va HOCOMOCO (bog‘lanish matritsalari) hamda FIMO/PROMO qo‘llanadi. TF motivi pozitsion og‘irlik matritsasi (PWM) bilan ifodalanadi; har bir pozitsiya axborot mazmuni IC_j = 2 + Σ p_ij · log₂ p_ij formula orqali sequence logo balandligini belgilaydi.",
        highlights: [
          "Tahlil ketma-ketligi: RefSeq olish → EPD/UCSC dan promotor (−1000…+100) ajratish → TATA/CCAAT/GC topish → JASPAR+FIMO → RNA-seq bilan qiyoslash",
          "Ekspressiya va xromatin usullari: RT-qPCR (ΔΔCt), RNA-seq (TPM/FPKM), ChIP-seq (oqsil–DNK bog‘lanish), ATAC-seq (ochiq xromatin), CAGE (aniq TSS)",
          "Hisoblash yo‘li bilan topilgan TF bog‘lanish sayti faqat farazdir; tasdiqlash uchun ChIP-seq yoki reporter-tahlil tajribasi talab etiladi",
        ],
      },
    ],
    comparisonTable: {
      title: "TALEN va CRISPR-Cas9 genom tahrirlash texnologiyalarining qiyosi",
      columns: ["Mezon", "TALEN", "CRISPR-Cas9"],
      rows: [
        [
          "Tanish mexanizmi",
          "Oqsil–DNK (har nukleotid uchun TALE takrori)",
          "RNK–DNK komplementarligi (sgRNK)",
        ],
        [
          "Nishon cheklovi",
          "Bog‘lanish sohasidan oldin T nukleotidi",
          "PAM ketma-ketligi (masalan, NGG)",
        ],
        [
          "Loyihalash",
          "Har nishon uchun yangi oqsil yig‘iladi",
          "Faqat 20 nt sgRNK sintez qilinadi",
        ],
        ["Tanish sohasi uzunligi", "Ikki monomer birgalikda 30–40 bp", "20 bp + PAM"],
        [
          "Spetsifiklik va xarajat",
          "Yuqoriroq spetsifiklik; qimmat va sekin",
          "Off-target xavfi kattaroq; arzon va tez",
        ],
      ],
    },
    keyConcepts: [
      {
        term: "TALE va RVD",
        definition:
          "Xanthomonas bakteriyasining DNK bog‘lovchi oqsili; har takrorning 12–13-pozitsiyasidagi RVD juftligi aniq bitta nukleotidni taniydi.",
      },
      {
        term: "TALEN va FokI",
        definition:
          "TALE DNK bog‘lovchi domeni hamda faqat dimer holatida DNK ni kesuvchi FokI endonukleazasidan iborat sun’iy nukleaza.",
      },
      {
        term: "Spaser",
        definition:
          "Chap va o‘ng TALEN monomerlari orasidagi 12–20 bp uzunlikdagi oraliq bo‘lib, FokI dimerlanib kesish shu yerda sodir bo‘ladi.",
      },
      {
        term: "TATA-boks va TSS",
        definition:
          "TSS (+1) transkripsiya boshlanish nuqtasi; TATA-boks (TATAAA) undan −25…−30 bp oldin joylashuvchi TBP bog‘lanish elementi.",
      },
      {
        term: "PWM va Sequence logo",
        definition:
          "Transkripsiya omili motivini pozitsiyalar bo‘yicha chastotalar bilan ifodalovchi pozitsion og‘irlik matritsasi va uning IC_j grafik tasviri.",
      },
    ],
    selfCheckQuestions: [
      {
        question: "5′-GACACT-3′ DNK ketma-ketligi uchun RVD kodi qanday yoziladi?",
        answer:
          "G→NN, A→NI, C→HD, A→NI, C→HD, T→NG qoidasiga ko‘ra RVD ketma-ketligi NN-NI-HD-NI-HD-NG bo‘ladi (oldida esa T nukleotidi bo‘lishi tekshiriladi).",
      },
      {
        question:
          "TALEN juftligida spaser 6 bp qilib olinsa nima uchun kesish samaradorligi keskin tushib ketadi?",
        answer:
          "FokI domenlari faol dimer hosil qilishi uchun fazoviy masofa — 12–20 bp spaser kerak; 6 bp oraliqda sterik to‘siq tufayli FokI dimerlasha olmaydi.",
      },
      {
        question:
          "Eukariot genida TATA-boks, CCAAT-boks, TSS (+1) va start kodon (ATG) qanday tartibda joylashadi?",
        answer:
          "CCAAT-boks (−70…−90 bp) → TATA-boks (−25…−30 bp) → TSS (+1, transkripsiya boshlanishi) → 5′-UTR dan keyin translyatsiya start kodoni ATG joylashadi.",
      },
      {
        question:
          "Transkripsiya omili bog‘lanish saytlarini qidirishda qaysi bazalar va tajribaviy tasdiqlash usuli qo‘llanadi?",
        answer:
          "JASPAR va HOCOMOCO matritsalari asosida FIMO/PROMO bilan qidiriladi, topilgan faraziy saytlar esa ChIP-seq yoki reporter-tahlil orqali tajribada tasdiqlanadi.",
      },
    ],
    keyTerms: [
      "tale",
      "rvd",
      "talen",
      "foki",
      "spaser",
      "nhej",
      "hdr",
      "transkripsiya",
      "rnk-pol ii",
      "tata-boks",
      "ccaat-boks",
      "tss",
      "poli(a)",
      "pwm",
      "jaspar",
      "epd",
      "fimo",
      "chip-seq",
      "cage",
    ],
    references: "Xalimova N.T. Bioinformatika (Navoiy DU, 2026) · 5-mavzu (Ma’ruza matni)",
    pdfUrl: "/assets/aistudio/05-mavzu_TALEN_va_transkripsiya_tahlili_5ac4eadd.pdf",
    pdfTitle:
      "5-mavzu — TALEN – transkripsiya aktivatoriga o‘xshash effektor nukleazalar. Transkripsiya jarayonining bioinformatik tahlili",
    pdfDocuments: [
      {
        title:
          "5-mavzu — TALEN – transkripsiya aktivatoriga o‘xshash effektor nukleazalar. Transkripsiya jarayonining bioinformatik tahlili",
        url: "/assets/aistudio/05-mavzu_TALEN_va_transkripsiya_tahlili_5ac4eadd.pdf",
        kind: "Ma’ruza matni",
      },
    ],
  },
  {
    id: "bioinf-maruza-6",
    order: 6,
    code: "M06",
    category: "maruza",
    topicLabel: "6-mavzu",
    module: "II modul: Genom tahrirlash, filogenetika, epigenomika va oqsil strukturasi",
    title: "Genomni tahrirlash. Ekzon va intronlar. Ochiq o‘qish ramkasi va CRISPR texnologiyasi",
    syllabusPoints: [
      "Eukariot genining mozaik tuzilishi: ekzonlar, intronlar, GT–AG splaysing qoidasi va alternativ splaysingni tahlil qilish",
      "Ochiq o‘qish ramkasi (ORF), olti o‘qish ramkasi (+1/+2/+3, −1/−2/−3) va ORF uzunligi formulasini (nt / 3 − 1) o‘zlashtirish",
      "NCBI ORF Finder dasturi parametrlari (Minimal length, Genetic code, ORF start codon, Ignore nested ORFs) va natijalarni talqin qilish",
      "CRISPR-Cas9 tizimi komponentlari (Cas9, sgRNK, protospaser, 5′-NGG-3′ PAM), DSB tiklanish yo‘llari (NHEJ, HDR, MMEJ) va sgRNK tanlash mezonlarini o‘rganish",
      "DNK ajratish bosqichlari (A260/A280 ≈ 1,8) hamda tahrirlash natijalarini TIDE, ICE, NGS va indel spektri orqali baholash",
    ],
    studyNotes:
      "Eukariot genlarida intronlar GT bilan boshlanib AG bilan tugaydi va splaysosoma yordamida kesib tashlanadi; shu sababli genomik DNK da ORF qidirish xatoga olib keladi — cDNK/mRNK yoki AUGUSTUS/GeneMark ishlatiladi. ORF uzunligi (ak) = (nt / 3) − 1. CRISPR-Cas9 da Cas9 nishonni PAM (5′-NGG-3′) dan 3 nt oldin kesib DSB hosil qiladi; nokaut haqidagi xulosa umumiy indel ulushiga emas, 3 ga karrali bo‘lmagan ramka siljishi ulushiga asoslanadi.",
    overview:
      "6-mavzu ma’ruzasida genomni tahrirlashdan oldin gen tuzilishini tahlil qilish — ekzon-intron chegaralari va splaysing, olti o‘qish ramkasi bo‘yicha ORF qidirish va NCBI ORF Finder bilan ishlash, CRISPR-Cas9 tizimining molekulyar mexanizmi (sgRNK, PAM, NHEJ/HDR/MMEJ), sgRNK loyihalash mezonlari hamda DNK ajratish va TIDE/ICE indel spektri tahlili batafsil yoritilgan.",
    sections: [
      {
        heading: "6.1. Gen tuzilishi: ekzonlar, intronlar, splaysing va ORF qidirish",
        content:
          "Eukariot genlari mozaik tuzilishga ega: kodlovchi ekzonlar kodlamaydigan intronlar bilan ajratilgan. Intronlar deyarli har doim GT–AG qoidasiga bo‘ysunadi va splaysosoma (snRNP + oqsillar) tomonidan kesiladi; inson genlarining 90% dan ortig‘i alternativ splaysingga uchraydi. Ochiq o‘qish ramkasi (ORF) ATG start kodonidan shu ramkadagi birinchi stop kodongacha (TAA, TAG, TGA) davom etadi va har doim 3 ga karrali bo‘ladi.",
        highlights: [
          "Ikki zanjirli DNK 6 ta o‘qish ramkasida (+1, +2, +3 va −1, −2, −3) tahlil qilinadi; oqsil uzunligi: (nukleotidlar soni / 3) − 1 (masalan, 300 nt → 99 ak)",
          "Real gen mezonlari: uzunlik (>300 nt / 100 ak), organizmga xos kodon chastotasi, Shayn–Dalgarno/Kozak konteksti, BLAST gomologiyasi va Pfam/InterPro domenlari",
          "NCBI ORF Finder da Minimal length (75/150 nt), Genetic code (1 – standart), Ignore nested ORFs va Strand (both) sozlanadi; eukariot genomik DNK uchun AUGUSTUS/GeneMark qo‘llanadi",
        ],
      },
      {
        heading: "6.2. CRISPR-Cas9 texnologiyasi, DSB tiklanish yo‘llari va sgRNK tanlash",
        content:
          "CRISPR bakteriya va arxeylarning viruslarga qarshi adaptiv immun tizimi bo‘lib, 2012-yilda E. Sharpantye va J. Daudna uni dasturlanuvchi nukleaza sifatida taklif qildi (2020-yil Nobel mukofoti). S. pyogenes Cas9 nukleazasi 20 nt yo‘naltiruvchi qismga ega sgRNK orqali protospaserni taniydi va faqat 5′-NGG-3′ PAM mavjud bo‘lganda PAM dan 3 nukleotid oldin ikki zanjirli uzilish (DSB) hosil qiladi.",
        highlights: [
          "Tiklanish yo‘llari: NHEJ (gomologiyasiz, indellar → gen nokauti), HDR (donor matritsa bilan S/G2 fazada → aniq mutatsiya/knock-in), MMEJ (mikrogomologiya → bashoratli delesiya)",
          "sgRNK tanlash mezonlari: PAM (NGG) mavjudligi, GC 40–70%, TTTT bo‘lmasligi (U6 promotorida to‘xtatadi), off-target kamligi (PAM yaqinidagi 10–12 nt «seed» soha eng sezgir)",
          "Bioetika talabi: inson embrionida irsiylanadigan tahrirlash xalqaro hujjatlar va O‘zbekiston qonunchiligida taqiqlangan; o‘quv doirasida faqat nazariy va hisoblash tahlili bajariladi",
        ],
      },
      {
        heading: "6.3. DNK ajratish va tahrirlash samaradorligini baholash",
        content:
          "DNK ajratish 5 bosqichda o‘tadi: 1) liziz (detergent + proteinaza K), 2) oqsillarni chiqarish (fenol-xloroform yoki kolonka), 3) etanol/izopropanol bilan cho‘ktirish, 4) 70% etanol bilan yuvib TE buferda eritish, 5) spektrofotometriya (A260/A280 ≈ 1,8) va elektroforez nazorati. Tahrirlangan nishon soha PCR bilan ko‘paytirilib, TIDE/ICE (Senger xromatogrammasi) yoki NGS amplikon sekvenirlash orqali tahlil qilinadi.",
        highlights: [
          "A260/A280 < 1,8 — oqsil ifloslanishi; > 2,0 — RNK ifloslanishi ehtimoli",
          "Indel spektri misoli (+1 nt: 28%, −2 nt: 22%, −3 nt: 12%, −6 nt: 8%, yovvoyi tip: 30%): umumiy samaradorlik 70%, lekin ramka siljishi ulushi faqat 50%",
          "Uzunligi 3 ga karrali indellar (−3, −6 nt) ramkani saqlab qoladi; to‘liq nokautni tasdiqlash uchun Western-blot (oqsil darajasida) bajariladi",
        ],
      },
    ],
    comparisonTable: {
      title: "Ikki zanjirli uzilishni (DSB) tiklash yo‘llari va ularning natijasi",
      columns: ["Yo‘l", "Mexanizmi", "Natijasi", "Qo‘llanilishi"],
      rows: [
        [
          "NHEJ",
          "Uchlarni gomologiyasiz birlashtirish",
          "Kichik indellar (ramka siljishi)",
          "Gen nokauti",
        ],
        [
          "HDR",
          "Donor matritsa asosida aniq tiklash (S/G2 faza)",
          "Aniq o‘zgarish",
          "Nuqtali mutatsiya, knock-in",
        ],
        [
          "MMEJ",
          "Mikrogomologiyaga asoslangan birlashtirish",
          "Oldindan aytish mumkin bo‘lgan delesiya",
          "Maxsus tahrirlash holatlarida",
        ],
      ],
    },
    keyConcepts: [
      {
        term: "Ekzon va intron",
        definition:
          "Ekzon — mRNK tarkibida saqlanuvchi kodlovchi qism; intron — pre-mRNK dan GT–AG chegarasi bo‘yicha splaysingda kesib tashlanadigan kodlamaydigan soha.",
      },
      {
        term: "ORF (Ochiq o‘qish ramkasi)",
        definition:
          "Start kodondan (ATG) birinchi stop kodongacha (TAA, TAG, TGA) uzilmasdan davom etadigan, uzunligi 3 ga karrali nukleotid ketma-ketligi.",
      },
      {
        term: "CRISPR-Cas9 va sgRNK",
        definition:
          "Prokariot adaptiv immun tizimiga asoslangan genom tahrirlash vositasi; sgRNK ning 20 nt yo‘naltiruvchi qismi Cas9 nukleazasini protospaserga olib boradi.",
      },
      {
        term: "PAM (5′-NGG-3′)",
        definition:
          "Protospaserga qo‘shni qisqa motiv; S. pyogenes Cas9 nishonni faqat PAM mavjud bo‘lganda taniydi va undan 3 nt oldin kesadi.",
      },
      {
        term: "Ramka siljishi (frameshift)",
        definition:
          "Uzunligi 3 ga karrali bo‘lmagan insersiya yoki delesiya (+1, −2 nt) natijasida o‘qish ramkasining o‘zgarishi va gen funksiyasining yo‘qolishi.",
      },
    ],
    selfCheckQuestions: [
      {
        question: "300 nt uzunlikdagi ORF necha aminokislotali oqsilni kodlaydi?",
        answer:
          "ORF uzunligi (ak) = (nukleotidlar soni / 3) − 1 = (300 / 3) − 1 = 99 aminokislota («−1» stop kodon aminokislotaga aylanmasligini hisobga oladi).",
      },
      {
        question:
          "Nima uchun eukariot organizmning genomik DNK sida to‘g‘ridan-to‘g‘ri ORF qidirish xato natija beradi?",
        answer:
          "Eukariot genlari intronlar bilan bo‘lingan bo‘lib, intronlar ichidagi stop kodonlar o‘qish ramkasini uzadi. Shu bois cDNK/mRNK ketma-ketligi yoki AUGUSTUS/GeneMark dasturlari ishlatiladi.",
      },
      {
        question: "S. pyogenes Cas9 DNK ni qayerdan kesadi va PAM ning roli nimada?",
        answer:
          "Cas9 nishonni faqat protospaserdan keyin 5′-NGG-3′ PAM motivi mavjud bo‘lganda taniydi va ikkala DNK zanjirini PAM dan 3 nukleotid oldin kesib DSB hosil qiladi.",
      },
      {
        question:
          "TIDE tahlilida umumiy tahrirlash 70% chiqsa, bu gen to‘liq nokaut bo‘lganini bildiradimi?",
        answer:
          "Yo‘q, chunki uzunligi 3 ga karrali indellar (−3, −6 nt) o‘qish ramkasini saqlab qoladi. Nokaut xulosasi ramka siljishiga olib kelgan allellar ulushiga va oqsil darajasidagi tekshiruvga (Western-blot) asoslanadi.",
      },
    ],
    keyTerms: [
      "ekzon",
      "intron",
      "splaysing",
      "alternativ splaysing",
      "gt-ag qoidasi",
      "orf",
      "ochiq o‘qish ramkasi",
      "orf finder",
      "crispr",
      "cas9",
      "sgrnk",
      "protospaser",
      "pam",
      "dsb",
      "nhej",
      "hdr",
      "mmej",
      "indel",
      "ramka siljishi",
      "nokaut",
      "tide",
      "ice",
    ],
    references: "Xalimova N.T. Bioinformatika (Navoiy DU, 2026) · 6-mavzu (Ma’ruza matni)",
    pdfUrl: "/assets/aistudio/06-mavzu_Genomni_tahrirlash_va_ORF_9dc393ab.pdf",
    pdfTitle:
      "6-mavzu — Genomni tahrirlash. Ekzon va intronlar. Ochiq o‘qish ramkasi va CRISPR texnologiyasi",
    pdfDocuments: [
      {
        title:
          "6-mavzu — Genomni tahrirlash. Ekzon va intronlar. Ochiq o‘qish ramkasi va CRISPR texnologiyasi",
        url: "/assets/aistudio/06-mavzu_Genomni_tahrirlash_va_ORF_9dc393ab.pdf",
        kind: "Ma’ruza matni",
      },
    ],
  },
  {
    id: "bioinf-maruza-7",
    order: 7,
    code: "M07",
    category: "maruza",
    topicLabel: "7-mavzu",
    module: "II modul: Genom tahrirlash, filogenetika, epigenomika va oqsil strukturasi",
    title:
      "Molekulyar filogenetika. DNK va oqsil markerlari, filogenetik daraxtlar va markerlash texnologiyalari",
    syllabusPoints: [
      "Molekulyar filogenetika asosiy tushunchalari (klad/monofiletik, parafiletik, polifiletik guruh, gomoplaziya), p-masofa va Juks–Kantor (JC69, K2P, HKY85, GTR) modellarini o‘rganish",
      "Molekulyar marker tanlash mezonlari, mtDNK va yadro DNK farqlari hamda asosiy marker genlar (16S, 18S, COI, ITS, rbcL/matK) qo‘llanilishini tahlil qilish",
      "Filogenetik daraxt elementlari, ildizlash (tashqi guruh), daraxt turlari (kladogramma, filogramma, xronogramma), Newick formati va mumkin bo‘lgan daraxtlar sonini ((2n−5)!!, (2n−3)!!) hisoblash",
      "Daraxt qurish usullari (UPGMA, Neighbor-Joining, MP, ML, Bayes), butstrep ishonchlilik bahosi va MEGA X, RAxML, IQ-TREE, MrBayes, iTOL dasturlarini taqqoslash",
      "Kodominant (RFLP, SSR, SNP) va dominant (RAPD, ISSR, AFLP) markerlash texnologiyalari hamda BOLD Systems DNK-shtrixkodlash tizimini o‘zlashtirish",
    ],
    studyNotes:
      "Filogenetik tahlil zanjiri: ketma-ketlik yig‘ish → tekislash → model tanlash (AIC/BIC) → daraxt qurish → butstrep (>95% juda ishonchli, 70–95% ishonchli, <50% ishonchsiz) → talqin. UPGMA molekulyar soat talab qiladi, Neighbor-Joining esa talab qilmaydi va uzun shox tortilishiga chidamliroq. Kodominant markerlar (SSR, SNP, RFLP) gomozigota va geterozigotani ajratadi, dominantlar (AFLP, ISSR, RAPD) esa faqat bor/yo‘q signalini beradi.",
    overview:
      "7-mavzu ma’ruzasida molekulyar filogenetikaning nazariy asoslari (monofiletik/parafiletik/polifiletik guruhlar, p-masofa va Juks–Kantor modeli, JC69–GTR), DNK va oqsil markerlari, filogenetik daraxtlar topologiyasi va Newick formati, UPGMA/NJ/MP/ML/Bayes algoritmlari, butstrep baholash hamda RFLP, VNTR, SSR, ISSR, AFLP, RAPD, SNP va DNK-shtrixkodlash texnologiyalari batafsil yoritilgan.",
    sections: [
      {
        heading: "7.1. Molekulyar filogenetika tushunchalari, evolyutsion masofa va markerlar",
        content:
          "Molekulyar filogenetika organizmlar va genlarning evolyutsion tarixini DNK, RNK va oqsil ketma-ketliklari asosida qayta tiklaydi. Kuzatiladigan farqlar ulushi p = n_d / n ko‘p marta almashinuvlarni hisobga olmagani uchun Juks–Kantor tuzatishi d = −(3/4)·ln(1 − (4/3)·p) hamda murakkabroq modellar (K2P, HKY85, GTR, +G, +I) qo‘llanadi; optimal model AIC/BIC mezonlari bilan tanlanadi.",
        highlights: [
          "Klad (monofiletik guruh) — umumiy ajdod va uning barcha avlodlari; parafiletik — avlodlarning bir qismi; polifiletik — turli ajdodlar; gomoplaziya — konvergensiya/reversiya o‘xshashligi",
          "Marker tanlash: barcha taksonlarda mavjud, 1 nusxali ortolog, masalaga mos o‘zgaruvchanlik; yaqin turlar uchun nukleotid, uzoq qarindoshlar uchun oqsil afzal",
          "mtDNK (yuzlab nusxa, onadan irsiylanadi, rekombinatsiya yo‘q, tez evolyutsiya) yaqin turlar/populyatsiyalar uchun; yadro DNK chuqur filogeniya uchun",
        ],
      },
      {
        heading: "7.2. Filogenetik daraxtlar, daraxt qurish usullari va butstrep baholash",
        content:
          "Filogenetik daraxt barglar, ichki tugunlar, shoxlar, ildiz va topologiyadan iborat; ildizlash uchun tashqi guruh (outgroup) qo‘shiladi. Mumkin bo‘lgan daraxtlar soni N_ildizsiz = (2n − 5)!! va N_ildizli = (2n − 3)!! (n = 5 da 15 ildizsiz va 105 ildizli). Daraxtlar Newick formatida yoziladi va nuqtali vergul (;) bilan tugaydi. Shoxlanish ishonchliligi 500–1000 replikatsiyali butstrep tahlili bilan baholanadi.",
        highlights: [
          "Daraxt turlari: kladogramma (faqat shoxlanish tartibi), filogramma (shoxlanish + o‘zgarish miqdori), xronogramma (shoxlanish + vaqt)",
          "Butstrep mezonlari: >95% juda ishonchli, 70–95% ishonchli, 50–70% shubhali, <50% ishonchsiz",
          "Dasturlar: Clustal W2/Omega, T-Coffee, MUSCLE/MAFFT (tekislash); MEGA X (o‘quv va model tanlash); RAxML/IQ-TREE (ML); MrBayes (Bayes); iTOL/FigTree (vizuallashtirish)",
        ],
      },
      {
        heading: "7.3. Molekulyar-genetik markerlash texnologiyalari va DNK-shtrixkodlash",
        content:
          "Molekulyar markerlar genomdagi polimorf sohalarni to‘liq sekvenirlashsiz aniqlash imkonini beradi. Kodominant markerlar (RFLP, SSR, SNP) ikkala allelni ko‘rsatib gomozigota va geterozigotani ajratadi; dominant markerlar (RAPD, ISSR, AFLP) esa faqat «bor/yo‘q» ma’lumotini beradi. DNK-shtrixkodlashda turlar standart fragmentlar (COI ~650 bp, 16S rRNK, ITS, rbcL/matK) va BOLD Systems bazasi orqali ≥97–99% o‘xshashlik bilan aniqlanadi.",
        highlights: [
          "SSR (mikrosatellit, 2–6 nt takrorlar) va SNP — populyatsiya ichidagi farqlar uchun eng informativ kodominant markerlar; 16S rRNK esa avlod–oila darajasi uchun mos",
          "VNTR — DNK-fingerprinting asosi; AFLP — restriksiya + selektiv PCR (ko‘p lokusli, ketma-ketlik talab qilmaydi); RAPD — arzon, lekin takrorlanuvchanligi past",
          "Amaliy qo‘llanish: seleksiyada MAS, populyatsion genetika, sud ekspertizasida STR profillari, oziq-ovqat nazorati va ekologik metabarkoding",
        ],
      },
    ],
    comparisonTable: {
      title: "Filogenetik daraxt qurish usullarining qiyosiy tavsifi",
      columns: ["Usul", "Tamoyili", "Afzalligi", "Kamchiligi"],
      rows: [
        [
          "UPGMA",
          "O‘rtacha arifmetik masofa bo‘yicha klasterlash",
          "Sodda va tez",
          "Molekulyar soat talab qiladi",
        ],
        [
          "Neighbor-Joining (NJ)",
          "Minimal umumiy shox uzunligi",
          "Tez, molekulyar soat talab qilmaydi",
          "Bitta ildizsiz daraxt beradi",
        ],
        [
          "Maksimal tejamkorlik (MP)",
          "Eng kam evolyutsion o‘zgarish talab qiluvchi daraxt",
          "Intuitiv, belgiga asoslangan",
          "Uzun shox tortilishiga moyil",
        ],
        [
          "Maksimal ishonchlilik (ML)",
          "Ma’lumot ehtimolini maksimallashtirish",
          "Statistik asoslangan, yuqori aniqlik",
          "Hisoblash resursi qimmat",
        ],
        [
          "Bayes tahlili",
          "Aposterior ehtimollik taqsimoti",
          "Ishonchlilik (PP) bevosita beriladi",
          "Sozlash va konvergensiya murakkab",
        ],
      ],
    },
    keyConcepts: [
      {
        term: "Klad (monofiletik guruh)",
        definition:
          "Umumiy ajdod va uning barcha avlodlarini o‘z ichiga olgan haqiqiy evolyutsion guruh.",
      },
      {
        term: "Juks–Kantor masofasi (JC69)",
        definition:
          "d = −(3/4)·ln(1 − (4/3)·p) formulasi orqali bir pozitsiyadagi ko‘p marta almashinuvlarni hisobga oluvchi tuzatilgan evolyutsion masofa.",
      },
      {
        term: "Tashqi guruh (outgroup)",
        definition:
          "Daraxtni ildizlash va evolyutsiya yo‘nalishini aniqlash uchun qo‘shiladigan, o‘rganilayotgan taksonlarga nisbatan uzoqroq qarindosh takson.",
      },
      {
        term: "Butstrep (bootstrap)",
        definition:
          "Tekislash ustunlarini qaytarish bilan 500–1000 marta qayta tanlab daraxt qurish orqali har bir shoxlanish ishonchliligini foizda baholash usuli.",
      },
      {
        term: "Newick formati",
        definition:
          "Filogenetik daraxt topologiyasi va shox uzunliklarini qavslar hamda ikki nuqta yordamida matn ko‘rinishida yozish va nuqtali vergul (;) bilan tugatish formati.",
      },
    ],
    selfCheckQuestions: [
      {
        question: "5 ta takson uchun nechta ildizsiz va nechta ildizli daraxt mavjud?",
        answer:
          "N_ildizsiz = (2n − 5)!! = 5!! = 15 ta ildizsiz daraxt; N_ildizli = (2n − 3)!! = 7!! = 105 ta ildizli daraxt mavjud.",
      },
      {
        question:
          "Tez evolyutsiyalangan (uzun shoxli) tur mavjud bo‘lganda UPGMA nima uchun xato klasterlash beradi?",
        answer:
          "UPGMA barcha shoxlarda evolyutsiya tezligi bir xil degan molekulyar soat gipotezasiga tayanadi; tez evolyutsiyalangan turda bu shart buziladi, shuning uchun Neighbor-Joining, ML yoki Bayes afzal.",
      },
      {
        question:
          "Bitta tur ichidagi populyatsiyalarni farqlash uchun 16S rRNK nima uchun mos emas va qaysi markerlar tanlanadi?",
        answer:
          "16S rRNK konservativ gen bo‘lib avlod–oila darajasi uchun mos; populyatsiya ichidagi farqlarni aniqlash uchun yuqori polimorf kodominant SSR (mikrosatellit) yoki SNP markerlari ishlatiladi.",
      },
      {
        question: "Butstrep qiymati 45% bo‘lgan shoxlanish qanday talqin qilinadi?",
        answer:
          "Butstrep < 50% bo‘lgan shoxlanish ishonchsiz va hal qilinmagan hisoblanadi (>95% juda ishonchli, 70–95% ishonchli, 50–70% shubhali).",
      },
    ],
    keyTerms: [
      "filogeniya",
      "klad",
      "monofiletik",
      "tashqi guruh",
      "p-masofa",
      "juks-kantor",
      "jc69",
      "gtr",
      "newick",
      "kladogramma",
      "filogramma",
      "upgma",
      "neighbor-joining",
      "butstrep",
      "molekulyar soat",
      "mega",
      "rflp",
      "vntr",
      "ssr",
      "issr",
      "aflp",
      "snp",
      "dnk-shtrixkodlash",
      "coi",
    ],
    references: "Xalimova N.T. Bioinformatika (Navoiy DU, 2026) · 7-mavzu (Ma’ruza matni)",
    pdfUrl: "/assets/aistudio/07-mavzu_Molekulyar_filogenetika_22adc70d.pdf",
    pdfTitle:
      "7-mavzu — Molekulyar filogenetika. DNK va oqsil markerlari, filogenetik daraxtlar va markerlash texnologiyalari",
    pdfDocuments: [
      {
        title:
          "7-mavzu — Molekulyar filogenetika. DNK va oqsil markerlari, filogenetik daraxtlar va markerlash texnologiyalari",
        url: "/assets/aistudio/07-mavzu_Molekulyar_filogenetika_22adc70d.pdf",
        kind: "Ma’ruza matni",
      },
    ],
  },
  {
    id: "bioinf-maruza-8",
    order: 8,
    code: "M08",
    category: "maruza",
    topicLabel: "8-mavzu",
    module: "II modul: Genom tahrirlash, filogenetika, epigenomika va oqsil strukturasi",
    title: "Gen ontologiyasi va epigenomika. DNK metillanishi va gistonlar modifikatsiyasi",
    syllabusPoints: [
      "Gen ontologiyasi (GO) maqsadi, uchta asosiy bo‘limi (BP, MF, CC) va yo‘naltirilgan asiklik graf (DAG: is_a, part_of, regulates, has_part) tuzilishini o‘rganish",
      "GO annotatsiyasi dalil kodlari (EXP/IDA, IMP, IGI, IPI, ISS/ISO, IEA), boyitish tahlili (Fisher/giperreometrik formula), fon to‘plami va FDR (Benjamini–Hochberg) tuzatishini tahlil qilish",
      "Epigenetika va epigenomika tushunchalari hamda genetik va epigenetik o‘zgarishlarning qiyosiy xususiyatlarini ajratish",
      "DNK metillanishi mexanizmi (CpG, 5mC, DNMT1, DNMT3A/3B, CpG-orollari, MeCP2) va bisulfit sekvenirlash (WGBS, RRBS, MeDIP-seq, Nanopore) usullarini o‘zlashtirish",
      "Nukleosoma, giston modifikatsiyalari (H3K4me3, H3K27ac, H3K9ac, H3K36me3, H3K27me3, H3K9me3), HAT/HDAC, xromatin holatlari va ChIP-seq/ATAC-seq/Hi-C tahlilini bilish",
    ],
    studyNotes:
      "Gen ontologiyasi (GO) gen mahsulotlarini uch bo‘limda — Biologik jarayon (BP), Molekulyar funksiya (MF) va Hujayra komponenti (CC) — DAG tuzilmasida tavsiflaydi; boyitish tahlilida to‘g‘ri fon to‘plami (tajribada o‘lchangan genlar) va FDR < 0,05 shart. Epigenetika DNK ketma-ketligini o‘zgartirmay gen faolligini boshqaradi: promotor CpG-oroli metillansa gen o‘chadi, H3K4me3/H3K27ac faol euxromatinni, H3K9me3/H3K27me3 esa o‘chgan geteroxromatinni bildiradi.",
    overview:
      "8-mavzu ma’ruzasida gen mahsulotlarini standartlashtirilgan tavsiflovchi Gen ontologiyasi (GO, DAG, dalil kodlari, DAVID/g:Profiler/PANTHER/REVIGO boyitish tahlili va FDR) hamda epigenomikaning ikki asosiy mexanizmi — DNK metillanishi (CpG-orollari, DNMT, bisulfit sekvenirlash, Bismark) va gistonlar modifikatsiyasi (nukleosoma, HAT/HDAC, euxromatin/geteroxromatin, ChIP-seq, ATAC-seq, CUT&Tag, Hi-C) batafsil yoritilgan.",
    sections: [
      {
        heading: "8.1. Gen ontologiyasi (GO), DAG ierarxiyasi va boyitish tahlili",
        content:
          "1998-yilda boshlangan Gen ontologiyasi (GO) gen mahsulotlarini barcha organizmlarda yagona nazorat qilinadigan lug‘at orqali tavsiflaydi (identifikator ko‘rinishi: GO:0000001). Atamalar yo‘naltirilgan asiklik graf (DAG) ko‘rinishida is_a, part_of, regulates va has_part munosabatlari bilan bog‘langan. Har bir annotatsiya ishonchlilikni ko‘rsatuvchi dalil kodi (EXP/IDA eng yuqori, IEA avtomatik — eng past) bilan beriladi.",
        highlights: [
          "GO ning 3 bo‘limi: Biologik jarayon (BP — Nima uchun?), Molekulyar funksiya (MF — Nima qiladi?), Hujayra komponenti (CC — Qayerda?)",
          "Boyitish tahlili giperreometrik taqsimot / Fisher aniq mezoni P = [C(K,k)·C(N−K,n−k)] / C(N,n) orqali hisoblanadi; ko‘p martali taqqoslash uchun FDR (Benjamini–Hochberg, <0,05) yoki Bonferroni qo‘llanadi",
          "Fon to‘plami (background) butun genom emas, tajribada o‘lchangan barcha genlar bo‘lishi shart; asosiy vositalar: DAVID, g:Profiler, PANTHER, Blast2GO, QuickGO, AmiGO, REVIGO",
        ],
      },
      {
        heading: "8.2. Epigenomika va DNK metillanishi mexanizmlari",
        content:
          "Epigenetika DNK ketma-ketligini o‘zgartirmasdan gen faolligini boshqaruvchi va hujayra bo‘linishida saqlanuvchi qaytuvchan o‘zgarishlarni o‘rganadi. Sut emizuvchilarda metillanish CpG-dinukleotidlarda 5-metilsitozin (5mC) hosil qiladi: DNMT1 replikatsiyadan keyin naqshni saqlaydi, DNMT3A va DNMT3B esa de novo metillanishni amalga oshiradi.",
        highlights: [
          "CpG-oroli (>55% GC, >200 bp) inson genlarining ~70% promotorida uchraydi; odatda metillanmagan, metillanganda transkripsiya omillari bog‘lana olmaydi va MeCP2 repressorlarni jalb qilib genni o‘chiradi",
          "Biologik roli: genomik impriting, X-xromosoma inaktivatsiyasi, transpozonlarni jim qoldirish va to‘qimaga xos ifodalanish",
          "Bisulfit sekvenirlashda metillanmagan C → U (T sifatida o‘qiladi), metillangan 5mC o‘zgarmaydi; maxsus xaritalash dasturlari (Bismark, BS-Seeker), WGBS, RRBS, MeDIP-seq va kimyoviy ishlovsiz Nanopore qo‘llanadi",
        ],
      },
      {
        heading: "8.3. Gistonlar modifikatsiyasi, xromatin holatlari va epigenomik usullar",
        content:
          "Xromatin birligi — nukleosoma (H2A, H2B, H3, H4 oktameri atrofida ≈147 bp DNK). Giston N-terminal dumlaridagi lizin qoldiqlari HAT fermentlari bilan atsetillanganda musbat zaryad yo‘qolib, xromatin bo‘shashadi (HDAC teskari ta’sir qiladi; HDAC ingibitorlari onkologiyada qo‘llanadi). ChIP-seq ma’lumotlari MACS2 kabi dasturlarda peak-calling orqali tahlil qilinadi.",
        highlights: [
          "Xromatin holatlari: euxromatin (ochiq: H3K4me3 faol promotor, H3K27ac kuchaytirgich, H3K9ac, H3K36me3 elongatsiya), fakultativ geteroxromatin (H3K27me3 — Polycomb), konstitutiv geteroxromatin (H3K9me3 — sentromera/telomera)",
          "Epigenomik usullar: ChIP-seq (giston/oqsil joylashuvi), ATAC-seq va DNase-seq (ochiq xromatin), CUT&RUN/CUT&Tag (kam material), Hi-C (3D xromatin va TAD lar)",
          "Epigenetik belgi va gen faolligi orasidagi bog‘liqlik korrelyatsiyadir; sabab-oqibatni isbotlash uchun epigenetik tahrirlash kabi maqsadli tajriba zarur",
        ],
      },
    ],
    comparisonTable: {
      title: "Gistonlarning asosiy modifikatsiyalari va xromatin holatlari",
      columns: ["Belgi", "Modifikatsiya turi", "Xromatin holati / ma’nosi"],
      rows: [
        ["H3K4me3", "Metillanish", "Faol promotor (euxromatin)"],
        ["H3K27ac", "Atsetillanish", "Faol kuchaytirgich (enhancer)"],
        ["H3K9ac", "Atsetillanish", "Faol transkripsiya"],
        ["H3K36me3", "Metillanish", "Transkripsiya elongatsiyasi (gen tanasi)"],
        ["H3K27me3", "Metillanish", "Polycomb repressiyasi (fakultativ geteroxromatin)"],
        ["H3K9me3", "Metillanish", "Konstitutiv geteroxromatin (doimiy o‘chirilgan)"],
      ],
    },
    keyConcepts: [
      {
        term: "Gen ontologiyasi (GO) va DAG",
        definition:
          "Gen mahsulotlarini BP, MF va CC bo‘limlarida yo‘naltirilgan asiklik graf (DAG) ierarxiyasi bilan yagona tavsiflovchi nazorat qilinadigan lug‘at.",
      },
      {
        term: "Boyitish tahlili va FDR",
        definition:
          "Gen ro‘yxatida kutilganidan ortiq uchragan GO atamalarini Fisher/giperreometrik test hamda Benjamini–Hochberg (FDR < 0,05) tuzatishi bilan aniqlash usuli.",
      },
      {
        term: "CpG-oroli va DNMT",
        definition:
          "Promotorlarda uchrovchi CG-boy soha (>200 bp, >55% GC); DNMT1 saqlovchi, DNMT3A/3B esa de novo metillanishni amalga oshiradi.",
      },
      {
        term: "Bisulfit sekvenirlash",
        definition:
          "Metillanmagan sitozinni uratsil (timin) ga aylantirib, metillangan sitozinni o‘zgartirmasdan bitta nukleotid aniqligida metillanishni o‘lchash usuli.",
      },
      {
        term: "Euxromatin va geteroxromatin",
        definition:
          "Euxromatin — transkripsiya uchun ochiq bo‘sh xromatin (H3K4me3, H3K27ac); geteroxromatin — zichlashgan o‘chirilgan xromatin (H3K27me3, H3K9me3).",
      },
    ],
    selfCheckQuestions: [
      {
        question:
          "«Yadro» atamasi GO ning qaysi bo‘limiga kiradi va qaysi dalil kodi eng past ishonchlilikka ega?",
        answer:
          "«Yadro» Hujayra komponenti (CC) bo‘limiga kiradi. Dalil kodlari orasida IEA (elektron/avtomatik izoh) eng past, EXP/IDA (bevosita tajriba) esa eng yuqori ishonchlilikka ega.",
      },
      {
        question:
          "Jigar to‘qimasi RNA-seq boyitish tahlilida butun inson genomini fon sifatida olish qanday xato beradi?",
        answer:
          "Butun genom fon qilinsa, jigar to‘qimasida doimiy faol bo‘lgan metabolizm genlari soxta boyitilib chiqadi; to‘g‘ri fon tajribada o‘lchangan barcha genlar to‘plami bo‘lishi kerak.",
      },
      {
        question: "Replikatsiyadan keyin DNK metillanish naqshini qaysi ferment saqlaydi?",
        answer:
          "DNMT1 (saqlovchi metiltransferaza) replikatsiyadan keyin metillanish naqshini saqlaydi; DNMT3A va DNMT3B esa yangi (de novo) metil guruhlarini qo‘shadi.",
      },
      {
        question: "H3K4me3 va H3K9me3 belgilari qanday xromatin holatini ko‘rsatadi?",
        answer:
          "H3K4me3 faol promotor va ochiq euxromatinni, H3K9me3 esa doimiy o‘chirilgan konstitutiv geteroxromatinni (sentromera, telomera) bildiradi.",
      },
    ],
    keyTerms: [
      "gen ontologiyasi",
      "go",
      "dag",
      "dalil kodi",
      "iea",
      "boyitish tahlili",
      "fdr",
      "epigenetika",
      "epigenomika",
      "dnk metillanishi",
      "cpg-oroli",
      "dnmt1",
      "bisulfit sekvenirlash",
      "nukleosoma",
      "giston",
      "atsetillanish",
      "h3k4me3",
      "h3k9me3",
      "euxromatin",
      "geteroxromatin",
      "chip-seq",
      "atac-seq",
    ],
    references: "Xalimova N.T. Bioinformatika (Navoiy DU, 2026) · 8-mavzu (Ma’ruza matni)",
    pdfUrl: "/assets/aistudio/08-mavzu_Gen_ontologiyasi_va_epigenomika_b7b01a59.pdf",
    pdfTitle:
      "8-mavzu — Gen ontologiyasi va epigenomika. DNK metillanishi va gistonlar modifikatsiyasi",
    pdfDocuments: [
      {
        title:
          "8-mavzu — Gen ontologiyasi va epigenomika. DNK metillanishi va gistonlar modifikatsiyasi",
        url: "/assets/aistudio/08-mavzu_Gen_ontologiyasi_va_epigenomika_b7b01a59.pdf",
        kind: "Ma’ruza matni",
      },
    ],
  },
  {
    id: "bioinf-maruza-9",
    order: 9,
    code: "M09",
    category: "maruza",
    topicLabel: "9-mavzu",
    module: "II modul: Genom tahrirlash, filogenetika, epigenomika va oqsil strukturasi",
    title:
      "Biologik makromolekulalarni vizuallashtirish. Global va lokal tekislashning qiyosi. Modeller dasturi",
    syllabusPoints: [
      "Makromolekulalarni tasvirlash modellari (wireframe, ball-and-stick, spacefill, cartoon/ribbon, surface) va ranglash sxemalarini (chain, structure, rainbow, CPK, B-faktor, gidrofoblik) o‘rganish",
      "Zamonaviy vizuallashtirish dasturlari (Mol*, UCSF ChimeraX, PyMOL, VMD, RasMol, Jmol/JSmol) va asosiy buyruqlar bilan ishlash tartibini o‘zlashtirish",
      "Global (Needleman–Wunsch) va lokal (Smith–Waterman) tekislash qiyosi hamda strukturaviy tekislash (DALI, TM-align, PDBeFold, MatchMaker, FATCAT; RMSD va TM-score) mezonlarini tahlil qilish",
      "Gomologik modellashtirishning 7 bosqichi, nishon–shablon o‘xshashligi zonalari (>60%, 40–60%, 25–40%, <25% alacakorong‘u zona) va muqobil yondashuvlarni (threading, ab initio, AlphaFold2) bilish",
      "Modeller dasturi ish tartibi (PIR/.ali fayli, align2d.py, model-single.py, evaluate_model.py) hamda global/lokal sifat baholashini (molpdf, DOPE, GMQE, QMEAN, Ramachandran, pLDDT) qo‘llash",
    ],
    studyNotes:
      "Oqsilni lenta (cartoon), ligandni esa shar-sterjen (ball-and-stick) ko‘rinishida tasvirlash eng o‘qilishi oson usuldir; har bir vizual xulosa masofa yoki RMSD bilan tasdiqlanishi kerak. Evolyutsiyada struktura ketma-ketlikdan sekinroq o‘zgaradi; TM-score > 0,5 bir xil taxlanishni bildiradi va uzunlikka bog‘liq emas. Modeller fazoviy cheklovlarni qanoatlantirish usulida PIR (.ali) tekislash asosida ishlaydi; global baho (GMQE > 0,6) yaxshi bo‘lsa ham faol markazning lokal DOPE/pLDDT profili albatta tekshirilishi shart.",
    overview:
      "9-mavzu ma’ruzasida biologik makromolekulalarni 3D vizuallashtirish modellari, ranglash sxemalari va dasturlari (Mol*, ChimeraX, PyMOL, RasMol, VMD), ketma-ketlik va fazoviy strukturaviy tekislash ko‘rsatkichlari (RMSD, TM-score, DALI, TM-align), gomologik modellashtirishning 7 bosqichi hamda Modeller dasturi bilan ishlash va model sifatini global/lokal baholash mezonlari yoritilgan.",
    sections: [
      {
        heading:
          "9.1. Makromolekulalarni tasvirlash modellari, ranglash va vizuallashtirish dasturlari",
        content:
          "3D strukturalarni ko‘rishda odatda bir nechta model birgalikda qo‘llanadi: polipeptid zanjiri lenta (cartoon), faol markaz va ligand esa shar-sterjen (ball-and-stick) ko‘rinishida ko‘rsatiladi. Ranglash zanjir, ikkilamchi struktura, N→C spektr (rainbow), atom turi (CPK: C kulrang, O qizil, N ko‘k, S sariq), B-faktor yoki gidrofoblik bo‘yicha bajariladi. Ilmiy nashr uchun oq fon, ≥300 dpi va qizil-yashil juftligisiz palitra tavsiya etiladi.",
        highlights: [
          "Modellar: simli (wireframe — bog‘lanish chiziqlari), shar-sterjen (ligand/faol markaz), to‘liq hajmli (spacefill — Van-der-Vaals radiusi), lenta (ikkilamchi struktura), sirt (cho‘ntaklar/elektrostatika)",
          "Dasturlar: Mol* (RCSB PDB standart veb-ko‘rsatkichi), UCSF ChimeraX (tahlil, krio-EM, skriptlar), PyMOL (nashr tasvirlari, Python), VMD (MD trayektoriyalar), RasMol (klassik o‘quv), Jmol/JSmol",
          "Tipik ish tartibi: PDB ID yuklash → suv/buferni yashirish → oqsil lenta + ligand shar-sterjen → faol markaz va vodorod bog‘lar masofasini o‘lchash → yuqori sifatda eksport",
        ],
      },
      {
        heading: "9.2. Global, lokal va strukturaviy tekislash (RMSD va TM-score)",
        content:
          "Uzunligi yaqin to‘liq qarindosh ketma-ketliklarda global (Needleman–Wunsch, EMBOSS Needle), domenlar va baza qidiruvida esa lokal (Smith–Waterman, BLAST) tekislash tanlanadi. Struktura evolyutsiyada sekinroq o‘zgargani uchun 15–20% ketma-ketlik o‘xshashligidagi uzoq qarindoshlarni strukturaviy tekislash (DALI, TM-align, PDBeFold, ChimeraX MatchMaker, FATCAT) aniqlaydi.",
        highlights: [
          "RMSD = √((1/N) · Σ dᵢ²) (Angstremda): <2 Å juda o‘xshash, 2–4 Å umumiy taxlanish bir xil, >5 Å taxlanish farq qiladi; doim nechta atom bo‘yicha hisoblangani ko‘rsatiladi",
          "TM-score > 0,5 bir xil taxlanishni bildiradi va uzunlikka bog‘liq bo‘lmagani uchun RMSD dan ishonchliroq",
          "Vizuallashtirish o‘z-o‘zidan dalil emas: har bir xulosa masofa, burchak, RMSD yoki TM-score o‘lchovi bilan asoslanadi",
        ],
      },
      {
        heading: "9.3. Gomologik modellashtirish, Modeller dasturi va model sifatini baholash",
        content:
          "Gomologik modellashtirish 7 bosqichda bajariladi: 1) UniProt FASTA tayyorlash, 2) PDB/SMTL dan shablon qidirish (BLAST/HHpred), 3) o‘xshashlik, qamrov, ajratish qobiliyati va ligand bo‘yicha shablon tanlash, 4) tekislash tuzish (eng muhim va xatoga moyil bosqich), 5) model qurish, 6) sifatni baholash, 7) halqalar va yon zanjirlarni takomillashtirish. Modeller (A. Šali guruhi) fazoviy cheklovlarni qanoatlantirish usulida PIR (.ali) formati va Python skriptlari (align2d.py, model-single.py, evaluate_model.py) orqali ishlaydi.",
        highlights: [
          "O‘xshashlik va sifat: >60% (<1 Å, doking/faol markaz), 40–60% (1–2 Å, mutatsiya tahlili), 25–40% (2–4 Å, faqat umumiy taxlanish), <25% («alacakorong‘u zona» — ishonchsiz)",
          "Shablon topilmaganda muqobillar: threading (fold recognition), ab initio (shablonsiz, kichik oqsillar) va chuqur o‘qitish (AlphaFold2, RoseTTAFold)",
          "Global sifat (GMQE > 0,6; QMEAN Z > −4; DOPE qancha manfiy, molpdf qancha past bo‘lsa shuncha yaxshi; Ramachandran > 90%) bilan birga lokal sifat (DOPE profili, AlphaFold pLDDT) ham tekshirilishi shart",
        ],
      },
    ],
    comparisonTable: {
      title: "Model sifatini baholashning asosiy ko‘rsatkichlari va me’yorlari",
      columns: ["Ko‘rsatkich", "Ma’nosi", "Me’yor"],
      rows: [
        ["molpdf", "Modeller ning ichki maqsad funksiyasi", "Qancha past, shuncha yaxshi"],
        ["DOPE score", "Statistik potensial asosidagi energiya", "Qancha manfiy, shuncha yaxshi"],
        ["GMQE", "Modelning umumiy sifat bahosi (0–1)", "> 0,6 — ishonchli"],
        ["QMEAN Z-score", "Tajribaviy strukturalarga nisbatan chetlanish", "> −4 — maqbul"],
        ["Ramachandran", "Ruxsat etilgan burchaklardagi qoldiqlar", "> 90% qulay sohada"],
        ["Cα RMSD", "Tajribaviy struktura bilan fazoviy farq", "< 2 Å — juda yaxshi"],
      ],
    },
    keyConcepts: [
      {
        term: "Lenta modeli (cartoon) va Mol*",
        definition:
          "Lenta modeli ikkilamchi strukturalarni (α-spiral, β-qatlam) ko‘rsatadi; Mol* esa brauzerda o‘rnatishsiz ishlaydigan RCSB PDB standart vizuallashtirgichidir.",
      },
      {
        term: "RMSD va TM-score",
        definition:
          "RMSD — ustma-ust qo‘yilgan mos atomlar orasidagi o‘rtacha kvadratik masofa (Å); TM-score — uzunlikka bog‘liq bo‘lmagan struktura o‘xshashligi (>0,5 bir xil taxlanish).",
      },
      {
        term: "Gomologik modellashtirish",
        definition:
          "Strukturasi ma’lum qarindosh oqsilni (shablon) asos qilib olib, noma’lum oqsilning 3D modelini qurish usuli.",
      },
      {
        term: "Modeller va PIR (.ali)",
        definition:
          "Fazoviy cheklovlarni qanoatlantirish usulida ishlovchi dastur; unga kirish tekislashi majburiy PIR (.ali) formatida beriladi.",
      },
      {
        term: "DOPE va GMQE",
        definition:
          "DOPE — statistik potensial asosidagi model energiyasi (lokal profil ham beradi); GMQE — 0 dan 1 gacha global sifat bahosi (>0,6 ishonchli).",
      },
    ],
    selfCheckQuestions: [
      {
        question: "Gomologik modellashtirishning eng muhim va xatoga moyil bosqichi qaysi?",
        answer:
          "Nishon va shablon o‘rtasidagi tekislashni tuzish eng muhim bosqichdir: bir qoldiqqa siljigan tekislash butun domenni noto‘g‘ri joylashtirib, modelni buzadi.",
      },
      {
        question: "Nima uchun TM-score ko‘pincha RMSD dan ishonchliroq hisoblanadi?",
        answer:
          "RMSD qiymati ustma-ust qo‘yilgan atomlar soniga va alohida harakatchan halqalarga kuchli bog‘liq; TM-score esa oqsil uzunligiga bog‘liq emas va >0,5 qiymati bir xil taxlanishni aniq bildiradi.",
      },
      {
        question:
          "Global GMQE = 0,74 va QMEAN = −1,8 bo‘lsa-da, faol markaz sohasida shablonda yo‘q insersiya bo‘lsa modelni doking uchun ishlatish mumkinmi?",
        answer:
          "Yo‘q, chunki shablonda mavjud bo‘lmagan insersiya sohasining lokal sifati past bo‘ladi; avval halqani modellashtirish, muqobil shablon yoki AlphaFold2/MD takomillashtirish talab etiladi.",
      },
      {
        question: "Modeller dasturi qanday tamoyilda va qaysi tekislash fayli formatida ishlaydi?",
        answer:
          "Modeller fazoviy cheklovlarni qanoatlantirish (satisfaction of spatial restraints) tamoyilida ishlaydi va majburiy ravishda PIR (.ali) formatidagi tekislash faylini qabul qiladi.",
      },
    ],
    keyTerms: [
      "vizuallashtirish",
      "simli model",
      "shar-sterjen",
      "spacefill",
      "lenta",
      "mol*",
      "pymol",
      "chimerax",
      "rasmol",
      "vmd",
      "strukturaviy tekislash",
      "rmsd",
      "tm-score",
      "dali",
      "tm-align",
      "gomologik modellashtirish",
      "shablon",
      "modeller",
      "pir",
      "dope",
      "gmqe",
      "qmean",
      "molpdf",
      "plddt",
    ],
    references: "Xalimova N.T. Bioinformatika (Navoiy DU, 2026) · 9-mavzu (Ma’ruza matni)",
    pdfUrl: "/assets/aistudio/09-mavzu_Vizuallashtirish_va_modellashtirish_3041e703.pdf",
    pdfTitle:
      "9-mavzu — Biologik makromolekulalarni vizuallashtirish. Global va lokal tekislashning qiyosi. Modeller dasturi",
    pdfDocuments: [
      {
        title:
          "9-mavzu — Biologik makromolekulalarni vizuallashtirish. Global va lokal tekislashning qiyosi. Modeller dasturi",
        url: "/assets/aistudio/09-mavzu_Vizuallashtirish_va_modellashtirish_3041e703.pdf",
        kind: "Ma’ruza matni",
      },
    ],
  },
  {
    id: "bioinf-maruza-10",
    order: 10,
    code: "M10",
    category: "maruza",
    topicLabel: "10-mavzu",
    module: "II modul: Genom tahrirlash, filogenetika, epigenomika va oqsil strukturasi",
    title: "Oqsil strukturasi va xossalarini in silico o‘rganish",
    syllabusPoints: [
      "Oqsil strukturasining to‘rt darajasi, ikkilamchi elementlar (α-spiral: 3,6 qoldiq, 5,4 Å; β-qatlam; burilish; halqa), peptid bog‘ (ω ≈ 180°) va φ/ψ dihedral burchaklarini o‘rganish",
      "Ramachandran diagrammasi (1963), glitsin va prolinning alohida o‘rni hamda struktura sifati mezonlarini (qulay soha >90%, ruxsat etilmagan <2%, Clashscore, R-free − R-work <0,05) tahlil qilish",
      "Oqsil taxlanishi va barqarorligi: Anfinsen tajribasi (1961), Levintal paradoksi (energetik voronka), gidrofob effekt, 20–60 kJ/mol barqarorlik, shaperonlar va barqarorlik–faollik murosasini bilish",
      "Gidrofoblik profillari: Kayt–Dulitl (1982) shkalasi, siljuvchi oyna usuli (w = 19–21 transmembrana, >1,6 chegara; w = 7–9 sirt/antigen), GRAVY indeksi va ProtScale/ProtParam/DeepTMHMM/SignalP vositalarini qo‘llash",
      "Strukturani bashorat qilish avlodlari (Chou–Fasman/GOR → PSIPRED/JPred → AlphaFold2/pLDDT) hamda 8 bosqichli yakuniy in silico tahlil zanjirini o‘zlashtirish",
    ],
    studyNotes:
      "Peptid bog‘i tekis (ω ≈ 180°) bo‘lgani uchun zanjir geometriyasi φ va ψ burchaklari bilan belgilanadi; Ramachandran diagrammasida >90% qoldiq qulay sohada, <2% ruxsat etilmagan sohada bo‘lishi kerak. Taxlanishning asosiy harakatlantiruvchi kuchi — gidrofob effekt (Anfinsen dogmasi, energetik voronka). Kayt–Dulitl profilida 1,6 chegarasi faqat w = 19–21 oynasi uchun o‘rinli; AlphaFold2 da pLDDT > 90 juda yuqori ishonch, < 50 esa ko‘pincha tartibsiz (disordered) sohani bildiradi.",
    overview:
      "10-mavzu ma’ruzasida oqsil strukturasining to‘rt darajasi va tipik atomlararo masofalar, Ramachandran diagrammasi va model sifati mezonlari, Anfinsen dogmasi, Levintal paradoksi va barqarorlik ta’sirlashuvlari, Kayt–Dulitl gidropatiya profillari, siljuvchi oyna va GRAVY indeksi hamda zamonaviy in silico struktura bashorati (PSIPRED, AlphaFold2, pLDDT va 8 bosqichli tahlil protokoli) to‘liq yoritilgan.",
    sections: [
      {
        heading: "10.1. Oqsil strukturasi darajalari, peptid bog‘ va Ramachandran diagrammasi",
        content:
          "Oqsil birlamchi (ketma-ketlik), ikkilamchi (α-spiral, β-qatlam, burilish, halqa), uchlamchi (bitta zanjirning 3D taxlanishi) va to‘rtlamchi (subbirliklar birikishi) darajalarga ega. C–N peptid bog‘i qisman qo‘shbog‘ bo‘lib aylanmaydi (ω ≈ 180°), shuning uchun asosiy zanjir faqat φ (C–N–Cα–C) va ψ (N–Cα–C–N) dihedral burchaklari bilan tavsiflanadi. Ketma-ket Cα atomlari orasidagi masofa ≈3,8 Å, vodorod bog‘i 2,7–3,3 Å.",
        highlights: [
          "α-spiral: o‘ng tomonlama, 3,6 qoldiq/burilish, qadam 5,4 Å (1,5 Å/qoldiq), i va i+4 vodorod bog‘lari, φ ≈ −60°, ψ ≈ −45°; β-qatlam: φ ≈ −120°, ψ ≈ +130°",
          "Glitsin yon zanjirsiz bo‘lgani uchun Ramachandran diagrammasida eng keng sohani (jumladan chap α-spiral +60°/+45°) egallaydi; prolin halqasi φ ≈ −60° bilan cheklangan",
          "Sifat mezonlari: qulay soha >90%, ruxsat etilgan >98%, ruxsat etilmagan <2%, past Clashscore, R-free − R-work < 0,05; Ramachandran faqat geometrik to‘g‘rilikni tekshiradi",
        ],
      },
      {
        heading: "10.2. Oqsil barqarorligi, taxlanish va gidrofoblik profillari",
        content:
          "K. Anfinsen (1961) ribonukleaza tajribasi oqsilning 3D strukturasi uning birlamchi ketma-ketligida kodlanganini isbotladi. Levintal paradoksi taxlanish tasodifiy qidiruv emas, balki energetik voronka bo‘ylab yo‘naltirilgan jarayon ekanligi bilan yechiladi. Oqsil umumiy barqarorligi atigi 20–60 kJ/mol bo‘lib, unga eng katta hissani gidrofob effekt va vodorod bog‘lari qo‘shadi; noto‘g‘ri taxlanish agregatlariga (Altsgeymer, Parkinson, prion) qarshi shaperonlar ishlaydi.",
        highlights: [
          "Kayt–Dulitl (1982) shkalasi: eng gidrofob Ile (+4,5), Val (+4,2), Leu (+3,8); eng gidrofil Arg (−4,5), Lys (−3,9), Asp/Glu (−3,5)",
          "Siljuvchi oyna Gᵢ = (1/w)·Σ hⱼ: w = 19–21 va >1,6 chegara transmembrana spirallari (≈30 Å lipid qavat) uchun; w = 7–9 sirtdagi gidrofil/antigen sohalar uchun (w = 7 da 1,6 chegarasini qo‘llash soxta TM beradi)",
          "GRAVY = (Σ hᵢ)/n: manfiy — gidrofil (eruvchan), musbat — gidrofob (membrana); vositalar: ExPASy ProtScale, ProtParam, DeepTMHMM, Phobius, SignalP",
        ],
      },
      {
        heading: "10.3. Strukturani bashorat qilish va 8 bosqichli in silico tahlil zanjiri",
        content:
          "Ikkilamchi struktura bashorati H (spiral), E (β-zanjir) va C/L (halqa) kodlarida beriladi: birinchi avlod (Chou–Fasman, GOR ≈60%), ikkinchi avlod (PSIPRED, JPred ≈80%) va uchinchi avlod — chuqur o‘qitish asosida to‘liq 3D struktura beruvchi AlphaFold2 (2021). AlphaFold DB da 200 milliondan ortiq model mavjud, ammo ular bitta statik konformatsiyani ifodalaydi.",
        highlights: [
          "pLDDT ishonchlilik shkalasi: >90 juda yuqori ishonch, 70–90 ishonchli umumiy taxlanish, 50–70 past ishonch, <50 juda past (ko‘pincha tartibsiz/disordered soha)",
          "8 bosqichli in silico tahlil: 1) UniProt/ProtParam → 2) InterPro/Pfam → 3) gidropatiya/DeepTMHMM → 4) PSIPRED → 5) PDB yoki AlphaFold/SWISS-MODEL → 6) Ramachandran/clashscore/pLDDT → 7) strukturaviy tekislash → 8) faol markaz",
          "Har qanday in silico bashorat eksperimental tekshirilishi kerak bo‘lgan farazdir",
        ],
      },
    ],
    comparisonTable: {
      title: "Oqsil barqarorligiga hissa qo‘shuvchi ta’sirlashuvlar",
      columns: ["Ta’sirlashuv", "Hissasi", "Biologik izohi"],
      rows: [
        ["Gidrofob effekt", "Asosiy", "Gidrofob qoldiqlar suvdan qochib ichkariga yashiriladi"],
        [
          "Vodorod bog‘lari",
          "Katta",
          "α-spiral va β-qatlam ikkilamchi strukturasini ushlab turadi",
        ],
        [
          "Disulfid ko‘priklar",
          "O‘rtacha",
          "Sisteinlar orasida kovalent bog‘, sekretor oqsillarda",
        ],
        ["Tuz ko‘priklari", "Kichik", "Qarama-qarshi zaryadlangan qoldiqlar orasida (<4 Å)"],
        [
          "Van-der-Vaals kuchlari",
          "Kichik, lekin ko‘p",
          "Atomlarning zich qadoqlanishi hisobiga umumiy hissa katta",
        ],
      ],
    },
    keyConcepts: [
      {
        term: "Ramachandran diagrammasi",
        definition:
          "Polipeptid zanjirining φ va ψ dihedral burchaklari uchun sterik jihatdan ruxsat etilgan sohalarni ko‘rsatuvchi geometrik sifat diagrammasi.",
      },
      {
        term: "Anfinsen dogmasi va Levintal paradoksi",
        definition:
          "Anfinsen: 3D struktura aminokislota ketma-ketligida kodlangan; Levintal: taxlanish tasodifiy qidiruv emas, energetik voronka bo‘ylab tez boradi.",
      },
      {
        term: "Kayt–Dulitl shkalasi va GRAVY",
        definition:
          "Aminokislotalarning gidropatiya shkalasi (Ile +4,5 eng gidrofob, Arg −4,5 eng gidrofil); GRAVY — butun oqsil bo‘yicha o‘rtacha gidropatiya indeksi.",
      },
      {
        term: "Clashscore",
        definition:
          "Oqsil 3D strukturasida atomlarning sterik jihatdan bir-biriga kirishib ketish darajasini o‘lchovchi sifat ko‘rsatkichi.",
      },
      {
        term: "pLDDT",
        definition:
          "AlphaFold modelida har bir qoldiq uchun 0–100 shkalada beriladigan lokal ishonchlilik bahosi (>90 juda yuqori, <50 ko‘pincha tartibsiz soha).",
      },
    ],
    selfCheckQuestions: [
      {
        question:
          "Nima uchun oqsil asosiy zanjirining geometriyasi φ va ψ burchaklari bilan tavsiflanib, ω burchak o‘zgarmas deb olinadi?",
        answer:
          "C–N peptid bog‘i qisman qo‘shbog‘ xususiyatiga ega bo‘lgani uchun tekis va qattiq (ω ≈ 180°), shuning uchun aylanish asosan N–Cα (φ) va Cα–C (ψ) bog‘lari atrofida sodir bo‘ladi.",
      },
      {
        question:
          "Eruvchan oqsil uchun w = 7 oynada 1,6 chegarasidan oshgan 4 ta cho‘qqi chiqsa, uni transmembrana oqsili deyish mumkinmi?",
        answer:
          "Yo‘q, 1,6 chegarasi faqat w = 19–21 oynasi uchun o‘rinli (α-spiral 19 qoldig‘i ≈30 Å lipid qavatini kesib o‘tadi). Kichik oyna (w = 7) qisqa ichki gidrofob yadrolarda ham soxta cho‘qqilar beradi.",
      },
      {
        question:
          "R-work = 0,16, R-free = 0,29, Ramachandran 88% qulay (5% ruxsat etilmagan) va clashscore = 42 bo‘lgan strukturani dokingda ishlatish mumkinmi?",
        answer:
          "Yo‘q: R-free − R-work = 0,13 (>0,05 — kuchli overfitting), Ramachandran <90% va ruxsat etilmagan >2%, clashscore juda yuqori — struktura doking uchun yaroqsiz.",
      },
      {
        question: "AlphaFold modelida pLDDT qiymati 45 bo‘lgan soha qanday talqin qilinadi?",
        answer:
          "pLDDT < 50 juda past ishonchlilikni bildiradi va ko‘pincha oqsilning tabiiy tartibsiz (intrinsically disordered) yoki harakatchan halqa sohasiga to‘g‘ri keladi.",
      },
    ],
    keyTerms: [
      "birlamchi struktura",
      "ikkilamchi struktura",
      "alpha-spiral",
      "beta-qatlam",
      "dihedral burchak",
      "ramachandran",
      "clashscore",
      "anfinsen",
      "levintal paradoksi",
      "gidrofob effekt",
      "shaperon",
      "kayt-dulitl",
      "siljuvchi oyna",
      "gravy",
      "transmembrana",
      "protscale",
      "protparam",
      "deeptmhmm",
      "psipred",
      "alphafold",
      "plddt",
    ],
    references: "Xalimova N.T. Bioinformatika (Navoiy DU, 2026) · 10-mavzu (Ma’ruza matni)",
    pdfUrl: "/assets/aistudio/10-mavzu_Oqsil_strukturasini_in_silico_tahlil_qilish_541a4f88.pdf",
    pdfTitle: "10-mavzu — Oqsil strukturasi va xossalarini in silico o‘rganish",
    pdfDocuments: [
      {
        title: "10-mavzu — Oqsil strukturasi va xossalarini in silico o‘rganish",
        url: "/assets/aistudio/10-mavzu_Oqsil_strukturasini_in_silico_tahlil_qilish_541a4f88.pdf",
        kind: "Ma’ruza matni",
      },
    ],
  },
];
