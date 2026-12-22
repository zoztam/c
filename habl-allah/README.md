# حبل الله — Habl Allah

> ﴿وَٱعۡتَصِمُواْ بِحَبۡلِ ٱللَّهِ جَمِيعٗا وَلَا تَفَرَّقُواْ﴾ — آل عمران ١٠٣

**حبل الله** أداة تعليمية ثلاثية الأبعاد: سور القرآن الكريم لآلئُ منظومة على حبل بحسب **ترتيب النزول**،
تعلوها طبقة **السنة** (أحاديث الصحيحين التي تقتبس الآيات)، وطبقة **الروابط** (إحالات المفسرين من آية إلى آية)،
وطبقة **الفقه** (موضوعات الأبواب، وأقوال المذاهب الأربعة الموثقة، ونص «بداية المجتهد» في أسباب الخلاف).
كل نص فيها من مصدر مثبّت النسخة والبصمة، وكل رابط بدليل نصي ظاهر، وكل ما لم يتحقق منه إنسان يُعلَّم بأنه «مقترح».

**Habl Allah** is a 3D learning tool. The surahs of the Quran are pearls strung on a rope in **revelation order**.
Layers sit on top: the **Sunnah** (hadiths of al-Bukhari and Muslim that quote an ayah), **links** (one ayah citing
another in the classical tafsirs) and **fiqh** (topics, the four madhhabs, Ibn Rushd's *Bidayat al-Mujtahid*).
Every text comes from a source pinned by version and SHA-256. Every link rests on textual evidence. Anything a
person has not yet verified is marked as a suggestion.

## What you can do

| You want to… | Start from | What you get |
|---|---|---|
| Reflect on a surah or ayah | the rope, the guide (؟), or search («البقرة 255», «2:255») | Uthmani text (KFGQPC), 7 tafsirs, the web of linked ayahs, hadiths quoting it |
| Study a hadith | search a phrase of the matn, or browse a كتاب | السند with every name clickable, المتن; click the matn for the ayahs it quotes and hadiths with similar wording |
| Know a narrator (راوٍ) | click a name in any sanad | all hadiths with that name form, candidate biographies from *Taqrib al-Tahdhib*, which you confirm yourself |
| Study a fiqh question | الفقه → a topic | the rope lights up the surahs its hadiths quote; the four madhhabs (verified entries only); *Bidayat al-Mujtahid* with volume/page |
| Review the mapping | مركز المعرفة | every topic, its kutub, its Bidaya chapters, its suggested books: verify, change, add, export |
| Check the sources | التوثيق والتدقيق | every audit check from the last build, with the raw evidence |

## Red lines (how the build enforces them)

1. **No text without a pinned source.** `pipeline/sources.json` pins every source to a git commit, tag or npm
   integrity hash. `pipeline/fetch.py` records SHA-256 for every file in `pipeline/sources.lock.json` and **refuses
   to continue if one byte changes**.
2. **No letter is altered.** Quran, hadith, tafsir and biography texts are shown exactly as in the source.
   Normalisation (removing diacritics, unifying hamza forms) is used only to compare and search.
3. **Independent cross-checks.** The Quran text is compared letter by letter with a second digitization, the ayah
   counts with three sources, the revelation order with two, and every hadith with a second digitization. Where no
   second copy exists, the audit page says so.
4. **No link without evidence.** A link is an explicit citation in a tafsir whose quoted words were found in the
   cited ayah, or a Quran quote in a matn that occurs in exactly one place in the Quran, or measured word overlap
   that is labelled as such.
5. **No attribution without a person.** Nothing is attributed to a madhhab, and no sanad name to a specific
   narrator, until a person has verified it with book, volume and page (`curation/`).
6. **What is missing is called missing.** A gap in one source is never silently filled from another.

The full policy is in [AUDIT_POLICY.md](AUDIT_POLICY.md). The last audit result ships with the data:
`public/data/audit/report.json` (8 pass, 15 warn, 0 fail, 11 info at the time of writing).

## Sources

| Role | Text | Pinned at |
|---|---|---|
| Quran (primary) | KFGQPC Uthmanic Hafs v18: text and font | [thetruetruth/quran-data-kfgqpc](https://github.com/thetruetruth/quran-data-kfgqpc) @ `281dbbe` |
| Quran (cross-check) | Tanzil simple; Quran Academy Uthmani | [fawazahmed0/quran-api](https://github.com/fawazahmed0/quran-api) @ `93e6f64` |
| Revelation order | Tanzil metadata (quran-meta 7.1.0) vs Quran.com (quran-qcf4 1.1.0) | npm, integrity-pinned |
| Tafsir (local) | التفسير الميسر (KFGQPC); تفسير السعدي | fawazahmed0 @ `93e6f64`; [spa5k/tafsir_api](https://github.com/spa5k/tafsir_api) v1.2.3 |
| Tafsir (on demand) | ابن كثير، الطبري، البغوي، القرطبي، أضواء البيان | spa5k/tafsir_api v1.2.3 (`b6d0185`). Downloaded when opened, shown only if its SHA-256 matches the build |
| Hadith (primary) | صحيح البخاري، صحيح مسلم: isnad and matn separated | [LK Hadith Corpus](https://github.com/ShathaTm/LK-Hadith-Corpus) (Leeds / King Saud Univ.) @ `c45fa64` |
| Hadith (cross-check) | second digitization | [fawazahmed0/hadith-api](https://github.com/fawazahmed0/hadith-api) @ `df57907` |
| Rijal | تقريب التهذيب، ابن حجر (ed. Awwama, Dar al-Rashid 1986) | [OpenITI/0875AH](https://github.com/OpenITI/0875AH) @ `84bcccb` |
| Fiqh | بداية المجتهد ونهاية المقتصد، ابن رشد (Dar al-Fikr) | [OpenITI/0600AH](https://github.com/OpenITI/0600AH) @ `b9d1ba7` |

**Licences to confirm before any public or commercial release:** the LK Hadith Corpus and the OpenITI texts have no
licence file (the LK authors ask that their paper be cited). KFGQPC permits free use on condition that the Quran text
is not altered. Details are on the in-app «النصوص المعتمدة» page.

## Use it: one file, double click

`npm run pack` writes `release/Habl-Allah.html` (about 57 MB): the whole tool in a single file, with all the audited
data and the full text of the five large tafsirs. Double-click it and it opens in the browser. It needs no server,
no installation and no internet. It is not committed (GitHub limits large files); it needs `npm install` and
`npm run data` once before packing.

The packer refuses to finish unless every tafsir passage matches the SHA-256 in the audited index and every file read
back from the finished page is byte-for-byte the one that went in. The app checks the tafsir hashes again on reading.

## Run it from the source

Requirements: Node 18+, Python 3.9+ (standard library only), git.

```bash
cd habl-allah
npm install
npm run data      # fetch the pinned sources, verify hashes, rebuild public/data and the audit (≈1–2 min)
npm run dev       # development server
npm run build     # typecheck and build the app into app/
npm run preview   # serve the folder as GitHub Pages would: http://localhost:4173/app/
```

The built app in `app/` reads the audited data from `../public/data/`, the single committed copy. On GitHub Pages
it is served at `/<repo>/habl-allah/app/`.

## Reviewing and changing the mapping (curation workflow)

All human decisions live in `curation/`, never in code:

| File | Holds | Who fills it |
|---|---|---|
| `knowledge-hub.json` | the 40 topics, their kutub of al-Bukhari/Muslim, their Bidaya chapters, the suggested books per topic (and their status) | suggested by the tool, verified by you |
| `fiqh-positions.json` | the position of each madhhab per topic: quoted text, book, volume, page, verifier | you (empty by design) |
| `narrator-links.json` | which Taqrib entry a narrator name in the sanad refers to | you |
| `surah-aliases.json` | other surah names used in tafsir citations (e.g. بني إسرائيل) | you |

In the app: open **مركز المعرفة** and change statuses (مقترح / تم التحقق / مرفوض). You can add or remove kutub and
Bidaya chapters, correct a book title, add a reference, and note where you checked it. Madhhab texts are entered
from the fiqh topic page, and narrator links by pressing «هذا هو» on a Taqrib candidate. Edits are kept in your
browser until you export them: **الحفظ والتصدير** → download the three files → replace them in `curation/` →
`npm run data` → commit.

## Layout

```
habl-allah/
  pipeline/       sources.json (pins), fetch.py, build_*.py, lib.py (normalisation + audit)
  curation/       human-verified decisions (see above)
  public/data/    generated, audited data (Quran, tafsir, hadith, rijal, fiqh, links, hub, audit)
  src/            React + three.js app (scene/RopeScene.ts is the 3D rope)
  app/            built app (generated by npm run build)
```

## Known limitations (also listed on the audit page)

- Muslim's isnad/matn split is automatic in the LK corpus (92% accuracy reported); al-Bukhari's was checked by hand.
- 8,682 explicit tafsir citations could not be verified textually. They are shown in grey and labelled.
- Ibn Kathir, al-Tabari, al-Baghawi, al-Qurtubi and Adwa al-Bayan have one digitization so far. Each is protected
  by its hash, but not yet compared with a second copy.
- The table of the four madhhabs is empty on purpose until verified text is entered.
- Narrator names inside the sanad are found by rule (transmission formulas), and no name is ever auto-identified.
- Revelation order follows Tanzil and Quran.com. It is a matter of scholarly ijtihad, and other orders exist.
