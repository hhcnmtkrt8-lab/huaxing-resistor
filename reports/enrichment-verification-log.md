# hx-ohm.com（v45）内容充实与核验台账

Last updated: 2026-12-27 (Asia/Shanghai)
Repository: `/Users/a1-6/Downloads/华星机电_企业综合宣传册/huaxing-resistor`
Scope locked: 477 HTML / 476 sitemap URLs / 9 languages / **0 new pages, 0 new URLs**.

| Batch | Scope | Status |
|---|---|---|
| 0 | 真源统一 + 阻断项清零（仅内部参数/数据一致性，不扩写正文） | **DONE — awaiting user review** |
| 1 | 12 安规/成型护城河页 | Not started (awaiting instruction) |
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
- **Not started / waiting for user:** Batch 1 content expansion (12 safety/forming moat pages). No thesis-level content module was added in Batch 0.
- **Pending before any external claim is added:** use the source list in `reports/thin-content-audit.md` §6 and record actual URLs in the next batch rows of this log.
