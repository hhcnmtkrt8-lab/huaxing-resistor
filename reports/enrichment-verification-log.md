# hx-ohm.com（v45）内容充实与核验台账

Last updated: 2026-12-27 (Asia/Shanghai)
Repository: `/Users/a1-6/Downloads/华星机电_企业综合宣传册/huaxing-resistor`
Scope locked: 477 HTML / 476 sitemap URLs / 9 languages / **0 new pages, 0 new URLs**.

| Batch | Scope | Status |
|---|---|---|
| 0 | 真源统一 + 阻断项清零（仅内部参数/数据一致性，不扩写正文） | **DONE — awaiting user review** |
| 1 | 12 安规/成型护城河页 | **DONE — awaiting user review** |
| 1-fix | 八大系列口径复核与补齐（用户追问） | **DONE — awaiting user review** |
| 2 | 9 组大牌替代页 | Not started |
| 3 | 产品页内容充实 | Not started |
| 4 | 指南 / SQE / 批发 / About | Not started |
| 5 | 其余语种全量同步与术语质检 | Not started |

> `reports/thin-content-audit.md` is the Phase 1 read-only diagnostic snapshot. Its historical counts and baseline remain there; this log is the authoritative record of what Batch 0 changed.

## Batch 0 — 真源统一 + 阻断项清零

### 0.1 Owner-confirmed decisions applied

| Decision | Confirmed answer | Applied |
|---|---|---|
| RXM dimension/power table | **Table A**（the earlier/main dimension table） | 9 locale pages + `ai/parametric-catalog.json` `rxm_package_specs`; the later conflicting table was synchronized to Table A |
| 0755 numbers in 9 contact pages | **Replace all with +86-757-27783601** | 9 HTML contact pages + tool/i18n sources; no 0755 contact number remains |
| `UL safety (2013)` | UL certification is achieved; certificate not yet issued; **do not publish a File No.** | Removed `(2013)` and did not add any File No.; retained the UL safety claim only |
| `CNAS` | **Third-party CNAS-accredited lab test reports available** | Replaced in-house-CNAS / CNAS-calibration claims; retained phrase in pages + `ai/quality-sla.json` |
| `AQL 0.4 / 0.65` | **Quality department confirmed true; keep** | Retained existing values; added the sampling plan to `ai/quality-sla.json` |
| KNP 1/2W, 2W, 3W range | **Use summary table / technical-data values** | 1/2W 0.1–300Ω, 2W 0.1–820Ω, 3W 0.1–1.2kΩ; synchronized to 9 product pages + parametric catalog; per-power mapping added |

### 0.2 Changes made

| # | Change | Result / evidence |
|---|---|---|
| 1 | **Truth/GEO files synced** | `ai/parametric-catalog.json` (8 series, v45 = 477 HTML/476 sitemap, RXM Table A, builder rules, CR 0.1–330kΩ / −55…+250°C, KNP power ranges), `ai/summary.json` (`totalPages:477`, `sitemapUrls:476`, RI40 family, new phone/address), `ai/service.json`, `ai/quality-sla.json`, `ai/faq.json`, `llms.txt`, `llms-full.txt`. `llms-full.txt` now has a RI40 table row; CF/MF/KNP tolerances now match the catalog; CR range/temperature aligned. |
| 2 | **RXM double-table conflict cleared** | 9 `*/products/rxm.html` now use Table A for all 4 packages. Removed old Table B values: 5.90/8.50/10.0/11.5 mm, 2.25/3.15/4.05/4.40 max D, 0.90/1.10/1.20/1.30 min cap, and old reel quantities. JSON source of truth added as `rxm_package_specs`. |
| 3 | **KNP table conflict cleared** | 9 `*/products/knp.html`: 1/2W 180→300Ω, 2W 1k→820Ω, 3W 1.5k→1.2kΩ; per-power range map in catalog for KNP, CF, RI40, NKNP. No cross-table KNP range conflict remains after a full product-table comparison. |
| 4 | **Part-number builders fixed (147 blocks)** | All 147 `fx-pn-builder[data-series]` blocks now have allowed power/tolerance/packaging options only. `assets/js/flagship.js` embeds the catalog-mirrored `PN_SPECS` and clamps an invalid resistance/packaging selection; it also uses per-power ranges where defined. Static defaults now equal the controls: `RXM-0309-10R-J-REEL`, `KNP-1W-10R-J-T52`, `NKNP-1W-0R22-J-T52`, `MF-1W-10K-F-T52`, `CR-L-10W-10K-J-T52`, `CR-M-2W-10R-J-T52`, etc. **Old invalid defaults: 0.** |
| 5 | **Built-in JS validation** | `PN_SPECS` in `flagship.js` is generated from `ai/parametric-catalog.json`; `normalize()` removes illegal options, resets invalid inputs, and recognises the per-power map. `updatePN()` runs on select `change`; keyboard `input` renders without clamping half-typed values, `change` clamps the final value. `node --check assets/js/flagship.js` OK. |
| 6 | **Old address cleanup** | Phase-1 initial count was under-counted; a full re-scan including Arabic/Russian/Korean transliterations found **42 HTML / 95 occurrences** and all were cleared. 7 non-HTML text/data files were also cleaned (`ai/summary.json`, `llms*.txt`, `about-us.md`, `contact-us.md`, `index.md`, `mcp.php`), plus client i18n sources. No `Bao'an` / `宝安` / `Yanluo` / `Баоан` / `바오안` / `باوآن` remain in public site content. |
| 7 | **7-Series cleanup** | Full re-scan including French capitalization, Arabic `السلاسل السبع`, Chinese `七大`, Korean and Russian forms found **372 HTML / 585 occurrences** (the Phase-1 131/180 count was under-counted). All were changed to the 8-series wording; key family lists now include `RI40`; `Seven resistor families` → `Eight resistor families`; CSS/JS/i18n source wording synced. |
| 8 | **JSON-LD factory locality** | 361 English `streetAddress: Shunde Zhifu Park…` addresses now use `addressLocality: Foshan`; 4 Chinese Shunde addresses use `addressLocality: 佛山市`. The 4 no-street Shenzhen business addresses were intentionally left as Shenzhen. No Shunde factory street is paired with a Shenzhen locality. |
| 9 | **Evidence wording** | `Dec 2008` / `Certified since 2008` / ISO 2008 timeline claims normalized to **Since 2006**; the 2008 ISO statement family was rewritten with “since 2006” in all locales; ISO 9000 → ISO 9001 where it described the management standard. `716` SKUs → **700+ listed SKUs on LCSC (#12344)**. `UL safety (2013)` → `UL safety` (no File No.). CNAS and AQL handling per §0.1. |
| 10 | **check-site.mjs upgraded** | Added four guard families: (1) legacy address / old 0755 phone / 7-series; (2) JSON-LD Shunde-locality mismatch; (3) `llms.txt` + `ai/summary.json` = 477/476 and all 8 series; (4) all 147 builder static defaults, option sets, and displayed P/Ns must satisfy `parametric-catalog.json` (including per-power ranges). |
| 11 | **No external claim expansion** | Batch 0 is internal-data reconciliation. No new competitor MPN, standard clause, external datasheet URL or test number was introduced; external cross-checking remains for Batch 1 onward. No fabricated UL File No. / ISO number was added. |

### 0.3 Phase-1 count corrections (transparent correction)

- Old-address hits: Phase 1 reported **28 HTML / 59**; full re-scan found **42 HTML / 95** (the difference is Arabic/Russian/Korean transliterations of Bao'an and the broader Yanluo/Honghu forms). All 42 pages were cleaned in Batch 0.
- 7-Series hits: Phase 1 reported **131 HTML / 180**; full re-scan found **372 HTML / 585** (French capitalized `7 Séries`, Arabic `السلاسل السبع`, Chinese `七大`, Russian `семь/семи серий`, Korean `7대 … 시리즈`). All were cleaned in Batch 0.
- Revised counts are also recorded in the Phase 1 report §3.4.4.

### 0.4 Verification (final state after Batch 0)

Command:

```bash
node tools/check-site.mjs
```

Result (stored in `reports/batch0-check-site.log`):

- Static checks: 477 pages.
- Batch 0 guards: **477 HTML, 147 builders, 0 legacy-address hits, 0 7-Series hits, 0 locality errors.**
- Browser 1440px: 477 pages, 0 failures.
- Browser 390px: 477 pages, 0 failures.
- Total: **8220 checks, 0 failures**.
- `sitemap.xml`: **476 URLs** unchanged; `404.html` is the 477th HTML file. No new URL / page added.
- HTML file count: **477**; sitemap URL set unchanged.

Additional verification performed:

- All `ai/*.json` parse successfully.
- `node --check tools/check-site.mjs` / `node --check assets/js/flagship.js` pass.
- Headless Chrome runtime check on `en/products/rxm.html` shows the default output `RXM-0309-10R-J-REEL` generated by the JS, matching the static HTML.
- All product-page power/resistance table pairs were compared: no remaining cross-table range conflicts (after the confirmed KNP and RXM fixes).

### 0.5 Batch 0 status

- **Completed:** truth sync, RXM conflict, KNP conflict, 0755 + old address + 7-series cleanup, JSON-LD locality, builder/JS constraints, evidence wording, guard rules.
- **At Batch 0 close:** Batch 1 content expansion (12 safety/forming moat pages) had not started; it is now recorded as complete in the Batch 1 section below.
- **External-claim log:** the source URLs actually used for Batch 1 are recorded in §1.4 below.

## Batch 1 — 12 safety / forming moat pages

### 1.1 Scope executed

- Exactly the six existing bilingual routes: `ul-1412-fusible-resistors`, `iec-61000-4-5-surge-resistors`, `iec-62368-1-bleeder-resistors`, `preformed-axial-resistors`, `fbt-5mm-vertical-taped-resistors`, `insulated-sleeve-resistors` — each in `solutions/` (ZH) and `en/solutions/` (EN), **12 HTML files total**.
- No new page, sitemap URL, locale page or canonical/hreflang change. The remaining seven locales still stop at the existing 13 zh/en-only routes; no small-language pages were created for these six.
- No Batch 0 truth, builder, address, telephone, locality or quality wording was reverted.

### 1.2 Changes made

| # | Change | Result |
|---|---|---|
| 1 | Replaced the old shared module on all 12 pages | Removed the repeated 1-H2 "Key Selection Rules, Pitfalls to Avoid & Factory Delivery SLA" block, its three generic factory/thermal cards and its four generic procurement FAQ items. No old copies remain on these 12 pages. |
| 2 | Added page-specific **standard-clause / test-condition breakdown** | UL 1412 clauses 15–17; IEC 61000-4-5 waveforms, coupling, pulse sequence and level table; IEC 62368-1 5.5.2.2 and Annex G.10; IEC 60115-1 4.16 / IEC 60286-2 / J-STD-002 for forming; IEC 60286-2 for FBT; IEC 60684-1/-2 and IEC 62368-1 for sleeving. |
| 3 | Added a native **decision matrix** table on every page | One table per page maps circuit/fault or board/line conditions to the actual series or form, boundaries and the first verification. All cells carry `data-label` and the mobile 390px check passes. |
| 4 | Added **failure-mode / design-check cards** | Four page-specific failure modes per page (e.g. UL 1412 DC fault model, missing cheesecloth spacing, lost single-fault, wrong power-grade voltage, insertion-head/cut-clinch mismatch, sleeve-end creepage path). |
| 5 | Added **5–6 page-specific engineering FAQ items** | FAQ markup is `fx-faq-list` / `fx-faq-item` / `fx-faq-body`; all answers are specific to the route. |
| 6 | Added a separate **FAQPage JSON-LD** to all 12 pages | One `FAQPage` per page, question count = visible FAQ count, `@id` = canonical + `#faq`. Existing WebPage/BreadcrumbList JSON-LD retained. |
| 7 | Added source notes and internal links | Each page ends with a source block linking only to the relevant official IEC/UL pages and independent technical notes; product-family links go to the same-language pages (ZH → `/products/...`, EN → `/en/products/...`). |
| 8 | FBT legacy numeric cleanup | Removed the unsupported `55%` PCB-footprint and `99.94%` auto-insertion-yield claims from this page's meta description, og description, JSON-LD description, hero lead and body. Replaced with a boundary statement: board-area and first-pass yield depend on the actual body/board/line and must be validated with a pre-production run. |
| 9 | Citation hygiene | The ANSI Webstore URL returned 403 to the automated check and was removed from the preformed/FBT source lists; J-STD-002 is still named in the prose. |

### 1.3 Measured content uplift (same `reports/audit_scan.py` measurement)

All rows now have **5 H2**, are no longer the 1-H2 shared template, and have a FAQ schema. EN EWU is the audit's English word-unit metric; ZH EWU includes the same mixed-script measurement.

| Route | EN EWU before → after | ZH EWU before → after | Tables | Visible FAQ | FAQ schema |
|---|---:|---:|---:|---:|---:|
| `ul-1412-fusible-resistors` | 458 → 1397 | 684 → 2154 | 2 | 5 | 5 |
| `iec-61000-4-5-surge-resistors` | 471 → 1605 | 698 → 2391 | 3 | 6 | 6 |
| `iec-62368-1-bleeder-resistors` | 462 → 1623 | 688 → 2371 | 3 | 6 | 6 |
| `preformed-axial-resistors` | 462 → 1443 | 697 → 2153 | 2 | 6 | 6 |
| `fbt-5mm-vertical-taped-resistors` | 454 → 1432 | 687 → 2202 | 2 | 6 | 6 |
| `insulated-sleeve-resistors` | 457 → 1497 | 691 → 2262 | 2 | 6 | 6 |

The six ZH pages also went from the shared 1-H2 block to 5 route-specific H2s; all 12 pages gained 2–3 real HTML tables (zero before) and 5–6 page-specific FAQ items (zero before). No page repeats another page's FAQ set.

### 1.4 External cross-check record

| Source (URL) | Used to verify |
|---|---|
| [UL 1412 official store page](https://shopulstandards.com/ProductDetail.aspx?UniqueKey=13678) — 5th ed., last revision 2022-02-07 | Scope and edition wording. |
| UL 1412 5th-edition text (1999; revisions through 2004), secondary copy at `http://u.dianyuan.com/upload/space/2012/01/09/1326071872-588485.pdf` | Clause 15 overload/cheesecloth sequence, clause 16 positive opening (≤1% residual current, 3–5 min) and clause 17 opening-time curve (4 points, 5 samples, 25 ± 3°C). Treated as a secondary copy, not an official UL publication. |
| [IEC 61000-4-5:2014 official page](https://webstore.iec.ch/en/publication/4223) | Edition existence/scope; cross-check anchor for the test description. |
| [TI SLYY152 — Demystifying surge protection](https://www.ti.com/lit/wp/slyy152/slyy152.pdf) | 1.2/50 µs open-circuit voltage + 8/20 µs short-circuit current combination-wave description. |
| [NoiseKen 2026–2027 EMC catalogue, IEC 61000-4-5 Ed.3 overview](https://www.noiseken.com/home/wp-content/uploads/2026/08/NoiseKen-EMC-general-catalog2026-2027-en.pdf) | 2 Ω effective generator impedance, Ed.3 line-to-line 18 µF / line-to-ground 9 µF + 10 Ω coupling, 5 positive + 5 negative pulses at 0°/90°/180°/270°, ≤1 min interval, 10/700 µs telecom-only scope and level table (level 4: 2 kV normal / 4 kV common mode). |
| [IEC 62368-1:2023 official page](https://webstore.iec.ch/en/publication/69308) (corrected version 2025) | Edition and 5.5.2.2 capacitor-discharge scope. |
| [IEC 62368-1:2023 preview](https://ilnas.services-publics.lu/ecnor/downloadPreview.action?documentReference=297192) | Clause 5.5.2.2 wording and Annex G.10 resistor test list from the preview contents. |
| [IEEE ESW 2025 — public electrical-safety paper](https://electricalsafetyworkshop.org/wp-content/uploads/sites/255/IEEE-ESW-Book-2025.pdf) | Independent confirmation of the UL/IEC 62368-1 2 s wording (accessible voltage measured 2 s after disconnection; Table 5 limits referenced). |
| TDK-Lambda application article, `https://www.us.lambda.tdk.com/resources/blogs/20180627.html` | Cross-check of the commonly quoted X-cap ≥300 nF / 60 V peak normal / 120 V peak single-fault example. Search-result text only; direct automated fetch returned 403. The page therefore labels it an industry example, not a replacement for Table 5. |
| [IEC 60115-1:2020 official page](https://webstore.iec.ch/en/publication/28476) | Fixed-resistor generic specification; used for the 4.13 short-time overload contrast and 4.16 termination-robustness scope. |
| [IEC 60286-2:2022 official page](https://webstore.iec.ch/en/publication/64486) | Tape packaging of components with two or more unidirectional leads for automatic handling, pre-forming and insertion. |
| [IEC 60684-1:2003 official page](https://webstore.iec.ch/en/publication/2872) and [IEC 60684-2:2025 official page](https://webstore.iec.ch/en/publication/67077) | Definitions/general requirements and test methods for flexible insulating sleeving. |
| [IEC 60684-3-100 Ed.2 preview](https://webstore.iec.ch/preview/info_iec60684-3-100%7Bed2.0%7Db.pdf) | Extruded PVC sleeving context (not quoted as a numeric product rating). |
| J-STD-002 via ANSI Webstore, `https://webstore.ansi.org/standards/ipc/ipcstd002f2026` | Solderability scope confirmed via search result. Automated GET returned 403; the link was therefore removed from the page source blocks. |

All outbound citations left in the 12 pages returned HTTP 200, except the removed ANSI link. The UL 1412 full-text copy and the TDK-Lambda example remain explicitly secondary and are not presented as official certificates or standard-language reproductions.

### 1.5 Verification and boundary notes

| Check | Result |
|---|---|
| `node tools/check-site.mjs` → `reports/batch1-check-site.log` | Static: 477 pages. Batch 0 guards: 477 HTML, 147 builders, 0 legacy-address hits, 0 7-Series hits, 0 locality errors. Browser 1440px and 390px both 477 pages. **8220 checks, 0 failures.** |
| Page counts | 477 HTML / 476 sitemap URLs unchanged. No new URL; no small-language pages. |
| FAQ/schema consistency | Visible FAQ count = FAQPage mainEntity count on all 12 pages (5 for UL, 6 for the other 11 pages). |
| Banner/typo clean-up | ZERO ``55%``/``99.94%`` in the 2 FBT files; no old generic H2 on any of the 12 pages. The words ``55%``/``99.94%`` still exist elsewhere (homepage/index layers and case-study pages/sources, 20 files reachable by the full-site grep for ``99.94``) — outside Batch 1 scope, flagged for the later guide/case-study cleanup rather than silently leaving new Batch 1 copy inconsistent. |
| New evidence IDs | No UL File No., certificate number, ISO number, SGS/report number or new measured result was invented. The only numeric additions are quoted standard/test conditions, existing Huaxing catalog limits (RI40 power/voltage table, internal ranges, tolerances) or clearly labelled illustrative RC arithmetic. |

**Batch 1 status:** DONE — awaiting user review of the 12 pages and the source notes before starting Batch 2 (brand-alternative pages).

## Batch 1 follow-up — 八大系列口径复核（2026-12-27）

The user asked why the site still mixed "seven" and "eight" series wording. A full re-scan confirmed the canonical truth is still **8 fixed-resistor series**: CF/RT, MF/RJ, MOF/RY, RI40/MG, KNP/RX21, NKNP, RXM and CR-L/CR-M. `ai/summary.json` has exactly these eight `productFamilies`; `ai/parametric-catalog.json` has eight `series`. The old check did not prove this: it matched only some localized "7-series" phrases and never verified that eight-series tables actually contained eight rows. See the standalone audit at `reports/eight-series-completeness-audit.md`.

### F1.1 Findings and fixes

| Finding | Fix |
|---|---|
| All 9 homepages had a `#series-tbody` with **7 rows** while the filter said "All (8)"; RI40 was absent. | Added RI40 to all 9 selector tables and to `seriesRows` in `tools/build-locales.mjs` + all 7 locale data files. |
| 7 locale technical-data tables had 7 rows. The zh/en RI40 rows were manual, without a detail link, `data-label`s or `fx-row-name`. | Rebuilt RI40 in all 9 technical-data tables in the same row structure as the other series. |
| All 9 `technical/spec-matrix.html` main tables had **7 rows** under an 8-series title; metadata lists had only 7 codes. | Added RI40 to all 9 matrix tables; added RI40 to all 8-family metadata enumerations (49 occurrences across pages/source). |
| 7 locale product hubs had **7 product cards** (zh/en hubs had 8). | Added the RI40 card to each of the 7 hubs; all 9 hubs now have 8 cards. Fixed both `seriesSlugs` arrays in `build-locales.mjs`. |
| 18 inquiry forms had no RI40 option; the new RI40 quote buttons had no JS mapping; all 9 RI40 product pages sent `?product=oxide` (metal oxide) for their own quote links. | Added `highVoltage` to all 18 forms; changed the 9 quote links; added `RI40 / MG → highVoltage` to `assets/js/flagship.js`; added `highVoltage` to `assets/js/agent-tools.js` product/enum data. |
| The homepage three-platform card listed `CF · MF · MOF · RXM` and its description omitted high-voltage glaze in all 9 languages. | Added RI40 to the film-platform token list and high-voltage glaze to the descriptions; added the missing dynamic `product.ri40.name` key and dynamic `fx.pillar2.desc` updates in `assets/i18n`. |
| Old "four core families" phrasing remained in all quality/certification pages, `agent-tools.js`, and the zh/en technical-data production copy. The English About paragraph listed only 7 families. | Changed to eight-series wording or the complete eight-family list. The RoHS/SVHC claim is backed by the existing `ai/faq.json` statement that all series comply. Corrected "Shenzhen facility" / "Shenzhen factory floor" to the Shunde, Foshan production base in the two affected text/alt occurrences. |
| Arabic homepage H2 and technical-data H1 still said **7** (`7 سلاسل رئيسية`, `سبع عائلات`). | Changed to `8 سلاسل رئيسية` / `ثماني عائلات` in both pages and `tools/i18n-data/ar.mjs`; added guard patterns for both Arabic forms. |

### F1.2 Guard added

`tools/check-site.mjs` now has **Rule 5** (in addition to the expanded seven-series regexes):

- 9 home selectors: exactly 8 `<tr>` rows in `#series-tbody` and RI40 present;
- 9 technical-data pages: 8 distinct `id="series-*"` rows;
- 9 spec matrices: 8 `fx-series-link` family links and RI40 present;
- 9 product hubs: 8 product cards and an RI40 product link;
- all pages with `#global-product`: a `value="highVoltage"` option.

The previous guard reported 0 seven-series hits while the selector tables still had seven rows; this structural check closes that blind spot. The new Rule 5 adds one assertion, so the pass count moves from 8220 to **8221**.

### F1.3 Verification

Command: `node tools/check-site.mjs` → `reports/eight-series-completeness-check.log`:

- Static: 477 pages; Batch 0 guards: 477 HTML, 147 builders, 0 legacy-address hits, 0 7-Series hits, 0 locality errors.
- Browser 1440px and 390px: 477 pages each.
- **8221 checks, 0 failures.**

Post-fix structure counts: 9/9 home selectors = 8 rows; 9/9 technical-data = 8 IDs; 9/9 spec matrices = 8 family links; 9/9 product hubs = 8 cards; 18/18 forms = `highVoltage`. Page counts remain 477 HTML / 476 sitemap URLs; no new page/URL.

### F1.4 Boundary

The broad scan still finds 60 pages whose copy mentions at least six of the old seven series codes but not RI40. Those were checked and are selective contexts, not "all eight series" lists: solution BOM subsets, chosen comparison topics, the derating calculator/table (families with published validated derating endpoints only), a counter cross-reference table, local product FAQ comparisons. I did not force RI40 into those metric-driven selective tables; that would need source-backed RI40 data and a separate editorial decision. The remaining legacy `55%` / `99.94%` FBT text outside Batch 1 is still recorded in §1.5 and not part of this correction.

### F1.5 Final hidden dictionary + live deployment

A second re-check after the user still saw seven-series copy found why the website appeared unchanged:

- `assets/i18n/vi.js` (dynamic client-side dictionary, not visible in the static HTML) still contained three Vietnamese seven-line strings: `hero.title1: "Bảy dòng điện trở."`, `products.technicalLink: "... cho 7 dòng sản phẩm"`, and `fx.selector.title: "Bộ chọn kỹ thuật 7 dòng"`. Changed to `Tám dòng điện trở.`, `8 dòng sản phẩm`, and `Bộ chọn kỹ thuật 8 dòng`. Added `bảy dòng` and `7 dòng` patterns to the seven-series guard.
- The local repo was **3 commits ahead of `origin/main`** (`origin/main` was `9acd19f`; local had Batch 0, Batch 1 and the eight-series correction). The live `https://hx-ohm.com/ar/index.html` still returned `7 سلاسل رئيسية` and live `assets/i18n/vi.js` still had the old strings. Hostinger had not received the changes; the earlier local fixes had not been pushed.
- After committing the Vietnamese fix as `5e4430e`, `git push origin main` succeeded (`9acd19f..5e4430e`). Hostinger auto-pulled the commit. A fresh live check confirmed:
  - `https://hx-ohm.com/ar/index.html` → `8 سلاسل رئيسية`, selector rows = 8, RI40 present;
  - `https://hx-ohm.com/assets/i18n/vi.js` → `Tám dòng điện trở.`, `8 dòng sản phẩm`, `Bộ chọn kỹ thuật 8 dòng`;
  - live `index.html` selector rows = 8; live `ar/technical-data.html` series IDs = 8; live `ar/technical/spec-matrix.html` family links = 8; live `ar/products.html` product cards = 8; live `ar/contact.html` has `highVoltage`.
- The local check after the Vietnamese edit remains **8221 checks, 0 failures**; `reports/eight-series-completeness-check.log` was refreshed.

### F1.6 KNP part-number builder layout fix (2026-12-27)

The user reported a huge empty area in the "型号命名与订购编码规则 / 交互式标准料号生成器" block on `products/knp.html`. Cause: `.fx-pn-builder` is generated **inside** `.fx-pn-decoder`, which is a CSS grid with `repeat(auto-fit, minmax(168px, 1fr))`. The builder became a sixth grid item in one narrow column; its controls collapsed vertically, making the whole grid row very tall and stretching the five decoder cards. It was not missing text or a JS failure. The same structure affects all 81 product-detail builder blocks (9 series × 9 languages).

Fix: added `.fx-pn-decoder > .fx-pn-builder { grid-column: 1 / -1; }` in `assets/css/flagship.css`. The builder now occupies a full-width row under the five segment cards. Because CSS and `flagship.js` changed in the earlier fixes, cache-busting versions were also unified and bumped across all 477 HTML files: CSS to `v=33`, JS to `v=15`; `tools/build-locales.mjs` `CSS_VER`/`JS_VER` updated to 33/15.

Evidence: before/after 1440px headless screenshots of `products/knp.html`; after the fix the five cards are normal height and the builder is a compact full-width panel below. `node tools/check-site.mjs` passes **8221 checks, 0 failures**. Details: `reports/knp-builder-layout-fix.md`.

### F1.7 RFQ mailbox correction (2026-12-27)

User clarified that RFQ messages should go to the hx-ohm enterprise mailbox, not the old 163 address. `rfq.php` was still sending to `szxyhx@163.com`, and the same old address was present in mailto fallbacks, agent tools, terms, README and 6 client i18n dictionaries.

Changed all 25 occurrences across 13 files to the site's published enterprise address **`sales@hx-ohm.com`**. `dig MX hx-ohm.com` returns `mx1.hostinger.com` / `mx2.hostinger.com`, so the domain has Hostinger mail routing. No database or message archive exists: old submissions (if any were delivered) remain only in the old 163 mailbox; new submissions after Hostinger deploys this change go to `sales@hx-ohm.com`.

Verification: no `szxyhx@163.com` remains in the repo (outside `.git`); JS syntax checks pass; `node tools/check-site.mjs` remains **8221 checks, 0 failures**. PHP CLI is not installed locally, so `php -l` could not be run; the PHP edits were string-only recipient/comment changes. Check log: `reports/rfq-mailbox-check.log`.
