# KNP 料号生成器区域“巨大空框”修复

Date: 2026-12-27

## Symptom

On the Chinese KNP product page, the five part-number decoder cards (KNP / 2W / J / 10R / FK-SL) became very tall, leaving a large blank area below their text. The interactive builder was squeezed into one narrow column alongside them. The same markup exists for all 81 product-detail builder blocks (9 series pages × 9 language versions).

## Cause

`.fx-pn-builder` is generated inside `.fx-pn-decoder` (the five part-number segment cards live there too). `.fx-pn-decoder` is a CSS grid:

```css
.fx-pn-decoder {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(168px, 1fr));
  gap: 14px;
}
```

The builder was therefore treated as a sixth grid item, taking the last narrow column. Its controls collapsed to one column inside it, making the grid row very tall; the five sibling segment cards were stretched to the same row height. That is the tall empty box the user saw. It is a layout/nesting issue — not missing text or a failed JavaScript builder.

The same pattern affected every locale and every product series page with this builder; it was not specific to KNP.

## Fix

Added a targeted CSS rule after the print-button styles:

```css
.fx-pn-decoder > .fx-pn-builder {
  grid-column: 1 / -1;
}
```

The builder now spans the full width on its own row below the five segment cards. The cards return to their normal height.

Also bumped cache-busting versions so browsers actually fetch the updated assets:

- `flagship.css`: v29/v30/v32 → **v33** across all 477 HTML files
- `flagship.js`: v11/v12/v13/v14 → **v15** across all 477 HTML files
- Source generator constants `CSS_VER` / `JS_VER` updated to 33 / 15

Changed files: `assets/css/flagship.css`, all `*.html` asset-version references, `tools/build-locales.mjs` constants, plus verification records.

## Verification

- Before/after headless screenshots of `products/knp.html` at 1440px show the five decoder cards compact above a full-width builder. Before: cards stretched to the builder's height and huge blank space below. After: normal cards and builder below them.
- `node tools/check-site.mjs`: **8221 checks, 0 failures**, browser 1440px and 390px both pass.
- `git diff --check`: clean.
- Pushed to `origin/main` and verified on the live site (see verification log).
