# 八大系列口径复核（2026-12-27）

Repository: `/Users/a1-6/Downloads/华星机电_企业综合宣传册/huaxing-resistor`  
Baseline checked: commit `01f784e` (Batch 1). This review followed the user's question about remaining seven-series/eight-series conflicts.

## Verdict

**Canonical truth is eight fixed-resistor series:** CF/RT, MF/RJ, MOF/RY, RI40/MG, KNP/RX21, NKNP, RXM, CR-L/CR-M. `ai/summary.json` has exactly these eight `productFamilies` and `ai/parametric-catalog.json` has eight `series`.

The earlier "seven-series" cleanup was incomplete. The old `check-site` guard only matched a few English/localized phrasings; it did not verify that the actual eight-family tables contained RI40. The Arabic headings were one visible symptom; the larger problem was that most generated family lists had only seven rows or cards.

The follow-up below fixes the eight-series structural surfaces. The current full check is **8221 checks, 0 failures** (`reports/eight-series-completeness-check.log`). Page/URL counts remain 477/476.

## Findings and fixes

| # | Finding after the first re-audit | Fix applied |
|---|---|---|
| 1 | All 9 homepages (`index.html`, `zh.html`, 7 locale homepages) had a `#series-tbody` with **7 rows** while the filter label said "All (8)". RI40 was absent. | Added the RI40 row in all 9 selectors; source arrays `seriesRows` in `tools/build-locales.mjs` and the 7 locale data files now contain `series-ri40`. |
| 2 | 7 locale `technical-data.html` tables had 7 series rows. The zh/en rows existed but the RI40 row was a manual add: no detail link, no mobile `data-label`s, no `fx-row-name`. | Rebuilt the RI40 row in all 9 technical-data tables with the same link, labels and classes as the other rows. |
| 3 | All 9 `technical/spec-matrix.html` main tables had **7 rows** under an "8-Series" title. The 8-series meta descriptions listed only `(CF, MF, MOF, KNP, NKNP, RXM, CR)`. | Added the RI40 matrix row in all 9 languages; metadata family lists now include RI40 (49 wording occurrences across the site/source). |
| 4 | The 7 locale product hubs had **7 product cards** (zh/en hubs already had 8). | Added an RI40 product card to each locale hub using the localized row data; now all 9 hubs have 8 cards. Source `seriesSlugs` lists in `build-locales.mjs` now include `ri40` (2 places). |
| 5 | None of the 18 inquiry forms had an RI40/high-voltage option. The new RI40 row's quote button also had no JS mapping, and the 9 RI40 product pages sent `?product=oxide` (metal oxide) instead of the RI40 family. | Added `highVoltage` to all 18 forms; added `product=highVoltage`; added `RI40 / MG` to `assets/js/flagship.js`'s `SERIES_PRODUCT_MAP`; fixed 9 product pages; added `highVoltage` to the agent tool enum/product list. |
| 6 | The homepage three-platform card listed `CF · MF · MOF · RXM` and its description omitted high-voltage glaze in all 9 languages. | Added `RI40` to the film-platform label and high-voltage glaze to the description in all 9 homepages plus the locale i18n source. The three-platform grouping itself remains three *platforms*; it is not a series count. |
| 7 | Old "four core families" wording survived in quality/certification pages (9 languages), `assets/js/agent-tools.js`, and technical-data production copy (zh/en). The English About paragraph listed only seven families. | Changed these to eight-series wording, or to the complete eight-family list, while preserving the existing claim that all series comply with RoHS/SVHC (already in `ai/faq.json`). |
| 8 | Arabic homepage H2 and technical-data H1 still said **7** (`7 سلاسل رئيسية`, `سبع عائلات`). The old regex only caught `السلاسل السبع`. | Replaced with `8 سلاسل رئيسية` / `ثماني عائلات` in pages and `tools/i18n-data/ar.mjs`; added guard patterns for both Arabic forms. |
| 9 | The old guard's regex only checked for a few "7 series" spellings and never counted rows. It reported "0 7-Series hits" while the selector tables still had seven rows. | Added **Rule 5** to `tools/check-site.mjs`: 9 home selectors must have 8 rows and RI40; 9 technical-data tables must have 8 series IDs; 9 spec matrices must have 8 family links; 9 product hubs must have 8 cards; all 18 forms must have `value="highVoltage"`. |
| 10 | Incidental address-consistency leftovers: English technical-data called the production equipment "our Shenzhen facility", the English homepage image alt said "Shenzhen factory floor", and the zh/en technical-data production paragraph spoke of "four families". | Corrected to Shunde/Foshan production base wording and the eight-family list. |
| 11 | Hidden dynamic Vietnamese strings in `assets/i18n/vi.js` still said seven: `Bảy dòng điện trở.`, `7 dòng sản phẩm`, and `Bộ chọn kỹ thuật 7 dòng`. These were not in HTML and the prior language-word scan did not include Vietnamese. | Changed to `Tám dòng điện trở.`, `8 dòng sản phẩm`, and `Bộ chọn kỹ thuật 8 dòng`; added `bảy dòng` and `7 dòng` patterns to the guard. |

## Additional corrections recorded

- The quality/certification and About phrasing changes did not create new certificate numbers or coverage claims; they reuse the existing `ai/faq.json` statement that all series comply with RoHS 2.0 and REACH SVHC.
- Scope totals remain: **477 HTML / 476 sitemap URLs / 9 languages**, no new pages, no new URLs.
- The legacy `55%` / `99.94%` FBT claims remain outside this follow-up in the homepage/case-study layers (20 files). They were not part of this series-count correction.
- A live check of `https://hx-ohm.com/ar/index.html` still returned the old `7 سلاسل رئيسية`, and the live `assets/i18n/vi.js` still had the three seven-line strings. The local repo was **ahead of `origin/main` by three commits**, so Hostinger had not received the Batch 0/1/1-fix changes. This was the main reason the website still looked wrong after the local edits.
- **Deployment completed:** after the Vietnamese fix was committed as `5e4430e`, `git push origin main` succeeded. Hostinger auto-pulled it. A fresh live check confirmed `/ar/index.html` now returns `8 سلاسل رئيسية` and 8 selector rows; live `/en/technical/spec-matrix.html`, `/ar/technical-data.html`, `/ar/products.html`, `index.html` all contain RI40 in the structural positions; `assets/i18n/vi.js` now has `Tám dòng điện trở.`, `8 dòng sản phẩm`, and `Bộ chọn kỹ thuật 8 dòng`.

## Verification

```text
Static checks completed across 477 pages.
Batch 0 guards completed: 477 HTML, 147 builders, 0 legacy-address hits, 0 7-Series hits, 0 locality errors.
Browser 1440px checks completed across 477 pages.
Browser 390px checks completed across 477 pages.

8221 checks, 0 failures.
```

Post-fix structural counts:

- Homepage selectors: **9/9 = 8 rows, RI40 present**.
- Technical-data tables: **9/9 = 8 `series-*` rows**.
- Spec-matrix main tables: **9/9 = 8 family links**.
- Product hubs: **9/9 = 8 product cards**.
- Inquiry forms: **18/18 have the high-voltage option**.
- `node --check` passes for modified JS/MJS sources.

## Boundary after this pass

A broad scan still returns 60 pages where the main text mentions at least six of the old seven series codes but not RI40. I inspected these: they are selective contexts rather than "all eight series" lists, for example:

- SMPS/appliance lighting solution BOMs (recommended circuit subsets);
- four chosen comparison topics in `technical/comparisons.html`;
- the derating calculator (it only includes families with published validated derating endpoints; RI40 has no separate derating datum in the controlled truth);
- a counter cross-reference table on `technical/tools.html` and local FAQ comparisons;
- Chinese derating lookup table (only series with complete verified curves).

These selective pages were not forced to add RI40. If the requirement is that **every** cross-reference, comparison, calculator and recommendation table must include all eight series, that is a separate editorial/product-data decision and needs source-backed data for RI40 where the table is metric-driven (for example, derating endpoints).
