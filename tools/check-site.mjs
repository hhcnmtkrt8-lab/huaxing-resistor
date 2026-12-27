#!/usr/bin/env node
/**
 * Local verification for hx-ohm.com (9 languages, 477 static HTML pages).
 * - Static checks: 9-language switcher & link isolation, RTL checks, anchors, missing targets, single CSS.
 * - Batch 0 guards: legacy address / 7-Series scan, JSON-LD factory locality, 477-page truth sync,
 *   and all 147 part-number builder defaults within the parametric catalog.
 * - Browser checks: 1440px / 390px overflow, header fit, 404s, console errors across all pages.
 *
 * Usage: node tools/check-site.mjs
 * Requires Node 22+ (uses built-in WebSocket/fetch) and a local Chrome/Chromium.
 */
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import http from "node:http";
import net from "node:net";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SUB_LOCALES = ["pt", "es", "fr", "ar", "ru", "ko", "ja"];
const SUB_FILES = ["index.html", "products.html", "technical-data.html", "quality.html", "about.html", "contact.html"];
const PRODUCT_SLUGS = ["cf", "mf", "mof", "ri40", "knp", "nknp", "rxm", "cr", "forming"];
const EXTRA_SUBPAGES = [
  "technical/spec-matrix.html",
  "technical/knp-cr-rules.html",
  "technical/derating-curves.html",
  "technical/tools.html",
  "technical/app-notes.html",
  "technical/comparisons.html",
  "technical/glossary.html",
  "technical/e24-e96-chart.html",
  "technical/datasheets.html",
  "technical/notes/lightning-surge-knp-vs-mof.html",
  "technical/notes/rxm-melf-land-pattern-reflow.html",
  "technical/notes/wave-solder-forming-m-f-fk.html",
  "technical/notes/sealed-enclosure-thermal-derating.html",
  "technical/notes/nknp-non-inductive-current-sense.html",
  "technical/notes/ul1412-flameproof-fusing-safety.html",
  "quality/process.html",
  "quality/equipment.html",
  "quality/testing-lab.html",
  "quality/certifications.html",
  "quality/packaging.html",
  "solutions/smps.html",
  "solutions/ev-drives.html",
  "solutions/led-lighting.html",
  "solutions/audio-hifi.html",
  "solutions/appliances.html",
  "solutions/case-studies.html",
  "quality/audit-pack.html",
  "solutions/wholesale-distributors.html",
  "solutions/vishay-vr-alternative.html",
  "solutions/yageo-sqp-alternative.html",
  "solutions/firstohm-swm-alternative.html",
  "solutions/yageo-knp-alternative.html",
  "solutions/vishay-pr02-alternative.html",
  "solutions/vishay-ns-alternative.html",
  "solutions/cross-reference.html"
];

const ROOT_PAGES = [
  "index.html", "zh.html",
  "products.html", "products-en.html",
  "technical-data.html", "technical-data-zh.html",
  "quality.html", "quality-en.html",
  "about.html", "about-us.html",
  "contact.html", "contact-us.html",
  "terms.html", "terms-zh.html",
  "404.html",
  "news.html",
  "en/news.html",
  "technical/lead-forming-mold-checker.html",
  "en/technical/lead-forming-mold-checker.html",
  "technical/tco-savings-calculator.html",
  "en/technical/tco-savings-calculator.html",
  "solutions/ul-1412-fusible-resistors.html",
  "en/solutions/ul-1412-fusible-resistors.html",
  "solutions/iec-61000-4-5-surge-resistors.html",
  "en/solutions/iec-61000-4-5-surge-resistors.html",
  "solutions/iec-62368-1-bleeder-resistors.html",
  "en/solutions/iec-62368-1-bleeder-resistors.html",
  "solutions/ohmite-mox-alternative.html",
  "en/solutions/ohmite-mox-alternative.html",
  "solutions/koa-mos-alternative.html",
  "en/solutions/koa-mos-alternative.html",
  "solutions/ohmite-tww-alternative.html",
  "en/solutions/ohmite-tww-alternative.html",
  "solutions/fbt-5mm-vertical-taped-resistors.html",
  "en/solutions/fbt-5mm-vertical-taped-resistors.html",
  "solutions/preformed-axial-resistors.html",
  "en/solutions/preformed-axial-resistors.html",
  "solutions/insulated-sleeve-resistors.html",
  "en/solutions/insulated-sleeve-resistors.html"
];

const PRODUCT_PAGES = [
  ...PRODUCT_SLUGS.map((s) => `products/${s}.html`),
  ...PRODUCT_SLUGS.map((s) => `en/products/${s}.html`),
  ...SUB_LOCALES.flatMap((lang) => PRODUCT_SLUGS.map((s) => `${lang}/products/${s}.html`))
];

const SUB_PAGES = [
  ...EXTRA_SUBPAGES,
  ...EXTRA_SUBPAGES.map((p) => `en/${p}`),
  ...SUB_LOCALES.flatMap((lang) => EXTRA_SUBPAGES.map((p) => `${lang}/${p}`))
];

const PAGES = [
  ...ROOT_PAGES,
  ...SUB_LOCALES.flatMap((lang) => SUB_FILES.map((file) => `${lang}/${file}`)),
  ...PRODUCT_PAGES,
  ...SUB_PAGES
];

let failures = 0;
let checks = 0;
function pass(msg) { checks += 1; if (process.env.VERBOSE) console.log("PASS", msg); }
function fail(msg) { checks += 1; failures += 1; console.error("FAIL", msg); }
function assert(condition, msg) { if (condition) pass(msg); else fail(msg); }

function stripNoise(html) {
  return html.replace(/<!--[\s\S]*?-->/g, "").replace(/<script\b[\s\S]*?<\/script>/gi, "");
}

function readPages() {
  const map = new Map();
  for (const name of PAGES) {
    const file = path.join(ROOT, name);
    assert(fs.existsSync(file), `page exists: ${name}`);
    if (!fs.existsSync(file)) continue;
    map.set(name, fs.readFileSync(file, "utf8"));
  }
  return map;
}

function pageLanguage(html) {
  const m = html.match(/<html[^>]*\blang="([^"]+)"/i);
  if (!m) return "en";
  const raw = m[1].toLowerCase();
  return raw.startsWith("zh") ? "zh" : raw.split("-")[0];
}

function idsOf(html) {
  const set = new Set();
  for (const m of html.matchAll(/\bid="([^"]+)"/g)) set.add(m[1]);
  return set;
}

function resolvePageTarget(sourcePage, rawPath) {
  if (!rawPath) return sourcePage;
  let resolved;
  if (rawPath.startsWith("/")) {
    resolved = rawPath.slice(1);
  } else {
    const baseDir = path.posix.dirname(sourcePage);
    resolved = path.posix.normalize(baseDir === "." ? rawPath : path.posix.join(baseDir, rawPath));
  }
  if (resolved === "" || resolved === ".") return "zh.html";
  if (resolved.endsWith("/")) return `${resolved}index.html`;
  return resolved;
}

function checkStatic() {
  const pages = readPages();
  const langs = new Map();
  const ids = new Map();
  for (const [name, html] of pages) {
    langs.set(name, pageLanguage(html));
    ids.set(name, idsOf(html));
  }

  for (const [name, html] of pages) {
    const clean = stripNoise(html);
    const styles = [...clean.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*>/gi)].map((m) => m[0]);
    assert(styles.length === 1, `${name} has exactly one stylesheet`);
    assert(styles.every((tag) => /assets\/css\/flagship\.css/.test(tag)), `${name} only references flagship.css`);
    assert(!/fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.tailwindcss\.com/.test(clean), `${name} has no external font/Tailwind dependency`);

    const sourceLang = langs.get(name);
    if (name.startsWith("ar/")) {
      assert(/<html[^>]*\bdir="rtl"/i.test(html), `${name} declares dir="rtl"`);
      assert(sourceLang === "ar", `${name} declares lang="ar"`);
    }

    let langSwitchLinks = 0;
    for (const tag of clean.matchAll(/<a\b[^>]*>/gi)) {
      const full = tag[0];
      const hrefMatch = full.match(/\bhref="([^"]*)"/i);
      if (!hrefMatch) continue;
      const href = hrefMatch[1];
      if (/^(https?:|mailto:|tel:|javascript:)/i.test(href)) continue;
      const isLanguageSwitch = /\bclass="[^"]*\bfx-lang-link\b/i.test(full);
      const isSharedLink = /\bclass="[^"]*\bfx-shared-link\b/i.test(full);
      if (isLanguageSwitch) langSwitchLinks += 1;

      const [targetPath, ...hashParts] = href.split("#");
      const fragment = hashParts.join("#");
      const [rawPath] = targetPath.split("?");

      if (!rawPath) {
        if (fragment && !ids.get(name).has(fragment)) fail(`${name}: missing same-page anchor #${fragment}`);
        continue;
      }

      const target = resolvePageTarget(name, rawPath);
      if (!target.endsWith(".html")) continue;

      if (!pages.has(target)) {
        fail(`${name}: link target missing: ${href} (resolved: ${target})`);
        continue;
      }
      if (fragment && !ids.get(target).has(fragment)) {
        fail(`${name}: missing anchor #${fragment} in ${target}`);
      }
      const targetLang = langs.get(target);
      if (!isLanguageSwitch && !isSharedLink && sourceLang !== targetLang) {
        fail(`${name}: ${sourceLang} page links to ${targetLang} page ${href}`);
      }
    }

    assert(langSwitchLinks === 9, `${name} has all 9 language switch links (found ${langSwitchLinks})`);
    const brand = clean.match(/<a\b[^>]*class="[^"]*\bfx-brand\b[^>]*>/i);
    assert(Boolean(brand), `${name} has a brand logo link`);
    if (brand) {
      const href = (brand[0].match(/\bhref="([^"]*)"/i) || [])[1] || "";
      if (sourceLang === "zh") assert(href === "/", `${name} Chinese logo returns to /`);
      else if (sourceLang === "en") assert(href === "index.html" || href === "/index.html", `${name} English logo returns to index.html`);
      else assert(href === "index.html" || href === `/${sourceLang}/`, `${name} logo returns to locale home`);
    }
  }
  console.log(`Static checks completed across ${pages.size} pages.`);
}

// ---------------------------------------------------------------------------
// Batch 0 truth-sync guards. These are intentionally local, deterministic,
// dependency-free checks so content regressions fail the existing CI command.
// ---------------------------------------------------------------------------

const BATCH0_EXTS = new Set([".html", ".js", ".mjs", ".json", ".txt", ".md", ".php"]);
const BATCH0_LEGACY_ADDRESS = /(?:Bao(?:&#x27;|&#39;|&apos;|’|')?an|宝安|寶安|Yanluo|燕罗|燕羅|Honghu\s*Road|洪湖路|紅湖路|燕川|باوآن|Баоан|바오안)/i;
const BATCH0_LEGACY_PHONE = /(?:0755-8178556[235]|8178556[23]|\+86-755-81785561|\+86 755 8178 5561)/;
const BATCH0_SEVEN_SERIES = [
  /(?<!\d)7\s*[-–]?\s*series\b/i,
  /(?<!\d)7\s*[-–]?\s*s[eé]ries\b/i,
  /(?<!\d)7\s*[-–]?\s*сери(?:й|я|ям)\b/i,
  /(?<!\d)7\s*つ(?:の)?(?:抵抗器)?シリーズ/,
  /(?<!\d)7\s*대[^<\n]{0,15}시리즈/,
  /(?<!\d)7\s*(?:大)?(?:固定电阻|电阻)?系列/,
  /七\s*大(?:电阻|系列)/,
  /السلاسل\s+السبع/,
  /(?:سبع|سبعة)\s+عائلات/,
  /(?<!\d)7\s*سلاسل/,
  /\bseven\s+(?:core\s+)?(?:resistor\s+)?(?:families|series)\b/i,
  /\b(?:siete|sete|sept)\s+(?:familias|famílias|familles|séries|series)\b/i,
  /(?<![А-Яа-яЁё])(?:семь|семи)\s+сери(?:й|я|ям)/i,
  /\bbảy\s+dòng/i,
  /(?<![0-9])7\s+dòng(?:\s+sản phẩm)?/i
];

function batch0SiteFiles() {
  const out = [];
  const walk = (dir) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (ent.name === ".git" || ent.name === "reports" || ent.name === "node_modules") continue;
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        // tools/ contains source generators and this test file itself; it is not public site content.
        if (path.relative(ROOT, full).split(path.sep)[0] === "tools") continue;
        walk(full);
      } else if (BATCH0_EXTS.has(path.extname(ent.name).toLowerCase())) {
        out.push(full);
      }
    }
  };
  walk(ROOT);
  return out;
}

function batch0HtmlFiles() {
  const out = [];
  const walk = (dir) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (ent.name === ".git" || ent.name === "reports" || ent.name === "node_modules" || ent.name === "tools") continue;
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(full);
      else if (ent.name.endsWith(".html")) out.push(full);
    }
  };
  walk(ROOT);
  return out;
}

function batch0BuilderBlocks(html) {
  const blocks = [];
  const open = /<div class="fx-pn-builder" data-series="([^"]+)">/g;
  let m;
  while ((m = open.exec(html))) {
    let depth = 1;
    const tag = /<\/?div\b[^>]*>/gi;
    tag.lastIndex = m.index + m[0].length;
    let t;
    while ((t = tag.exec(html))) {
      if (t[0].startsWith("</")) depth -= 1;
      else depth += 1;
      if (depth === 0) {
        blocks.push({ series: m[1], html: html.slice(m.index, t.index + t[0].length) });
        open.lastIndex = t.index + t[0].length;
        break;
      }
    }
  }
  return blocks;
}

function batch0Select(block, name) {
  const m = block.match(new RegExp(`<select[^>]*data-pn="${name}"[^>]*>([\\s\\S]*?)</select>`, "i"));
  if (!m) return null;
  const values = [];
  let selected = null;
  for (const om of m[1].matchAll(/<option\b[^>]*>/gi)) {
    const tag = om[0];
    const v = (tag.match(/\bvalue="([^"]*)"/i) || [])[1] || "";
    values.push(v);
    if (/\bselected\b/i.test(tag)) selected = v;
  }
  return { values, value: selected || values[0] || "" };
}

function batch0Ohms(raw) {
  const v = String(raw || "").toUpperCase().replace(/\s+/g, "");
  let m = v.match(/^(\d+(?:\.\d+)?)([KMR]?)$/);
  if (m) return parseFloat(m[1]) * ({ "": 1, K: 1e3, M: 1e6, R: 1 }[m[2]]);
  m = v.match(/^(\d*)R(\d+)$/);
  if (m) return parseFloat((m[1] || "0") + "." + m[2]);
  return null;
}

function checkBatch0Guards() {
  const htmlFiles = batch0HtmlFiles();
  assert(htmlFiles.length === 477, `Batch 0 guard: expected 477 HTML files, found ${htmlFiles.length}`);

  // Rule 1: no legacy Bao'an/Yanluo address, old 0755 numbers, or 7-Series naming in public content.
  const legacyHits = [];
  const phoneHits = [];
  const sevenHits = [];
  for (const file of batch0SiteFiles()) {
    const rel = path.relative(ROOT, file).split(path.sep).join("/");
    let txt;
    try { txt = fs.readFileSync(file, "utf8"); } catch { continue; }
    if (BATCH0_LEGACY_ADDRESS.test(txt)) legacyHits.push(rel);
    if (BATCH0_LEGACY_PHONE.test(txt)) phoneHits.push(rel);
    if (BATCH0_SEVEN_SERIES.some((re) => re.test(txt))) sevenHits.push(rel);
  }
  assert(legacyHits.length === 0, `Batch 0 guard: legacy Bao'an/Yanluo address found in ${legacyHits.slice(0, 15).join(", ")}${legacyHits.length > 15 ? " …" : ""}`);
  assert(phoneHits.length === 0, `Batch 0 guard: legacy 0755 phone found in ${phoneHits.slice(0, 15).join(", ")}${phoneHits.length > 15 ? " …" : ""}`);
  assert(sevenHits.length === 0, `Batch 0 guard: 7-Series naming found in ${sevenHits.slice(0, 15).join(", ")}${sevenHits.length > 15 ? " …" : ""}`);

  // Rule 2: any JSON-LD PostalAddress with a Shunde factory street must use a Foshan locality.
  const badLocality = [];
  for (const file of htmlFiles) {
    const rel = path.relative(ROOT, file).split(path.sep).join("/");
    const raw = fs.readFileSync(file, "utf8");
    for (const sm of raw.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
      let obj;
      try { obj = JSON.parse(sm[1]); } catch { badLocality.push(`${rel}: invalid JSON-LD`); continue; }
      const stack = [obj];
      while (stack.length) {
        const cur = stack.pop();
        if (Array.isArray(cur)) { for (const v of cur) stack.push(v); continue; }
        if (!cur || typeof cur !== "object") continue;
        if (cur["@type"] === "PostalAddress") {
          const street = String(cur.streetAddress || "");
          const locality = String(cur.addressLocality || "");
          if (/Shunde Zhifu Park|顺德智富园/.test(street) && !/^(?:Foshan|Shunde District, Foshan|佛山市)$/.test(locality)) {
            badLocality.push(`${rel}: ${locality || "(empty)"}`);
          }
        }
        for (const v of Object.values(cur)) stack.push(v);
      }
    }
  }
  assert(badLocality.length === 0, `Batch 0 guard: Shunde factory PostalAddress has wrong addressLocality: ${badLocality.slice(0, 15).join(", ")}${badLocality.length > 15 ? " …" : ""}`);

  // Rule 3: llms.txt and ai/summary.json must carry the 8-series / 477-page truth.
  const llms = fs.readFileSync(path.join(ROOT, "llms.txt"), "utf8");
  const summary = JSON.parse(fs.readFileSync(path.join(ROOT, "ai", "summary.json"), "utf8"));
  const eight = ["CF", "MF", "MOF", "RI40", "KNP", "NKNP", "RXM", "CR"];
  assert(/477\s+HTML\s+pages/i.test(llms) && /476\s+sitemap\s+URLs/i.test(llms), "Batch 0 guard: llms.txt page count is not 477 HTML / 476 sitemap URLs");
  assert(eight.every((s) => llms.includes(s)), "Batch 0 guard: llms.txt is missing one of the 8 core series (including RI40)");
  assert(summary.totalPages === 477 && summary.sitemapUrls === 476, "Batch 0 guard: ai/summary.json page counts are not 477/476");
  const famCodes = (summary.productFamilies || []).map((x) => x.code || "").join(" | ");
  assert((summary.productFamilies || []).length === 8 && /RI40/.test(famCodes) &&
    eight.every((s) => (summary.productFamilies || []).some((x) => String(x.code || "").includes(s))),
    `Batch 0 guard: ai/summary.json does not contain exactly the 8 core series: ${famCodes}`);

  // Rule 4: every builder's options and static default must obey ai/parametric-catalog.json.
  const rules = JSON.parse(fs.readFileSync(path.join(ROOT, "ai", "parametric-catalog.json"), "utf8")).builder_rules;
  let builderCount = 0;
  const builderErrors = [];
  for (const file of htmlFiles) {
    const rel = path.relative(ROOT, file).split(path.sep).join("/");
    const html = fs.readFileSync(file, "utf8");
    for (const b of batch0BuilderBlocks(html)) {
      builderCount += 1;
      const sp = rules[b.series];
      const power = batch0Select(b.html, "power");
      const tol = batch0Select(b.html, "tol");
      const pack = batch0Select(b.html, "pack");
      const inputTag = (b.html.match(/<input\b[^>]*\bdata-pn="value"[^>]*>/i) || [])[0] || "";
      const value = (inputTag.match(/\bvalue="([^"]*)"/i) || [])[1] || "";
      const code = ((b.html.match(/<span class="fx-pn-code">([^<]*)<\/span>/i) || [])[1] || "").trim();
      if (!sp || !power || !tol || !pack) { builderErrors.push(`${rel}: missing spec/controls for ${b.series}`); continue; }
      const ohms = batch0Ohms(value);
      const range = sp.power_ohm_ranges && sp.power_ohm_ranges[power.value];
      const lo = range ? range[0] : sp.min_ohm;
      const hi = range ? range[1] : sp.max_ohm;
      const valid = power.value && sp.power.includes(power.value) &&
        tol.value && sp.tolerance.includes(tol.value) &&
        pack.value && sp.packaging.includes(pack.value) &&
        ohms !== null && ohms >= lo && ohms <= hi &&
        code === `${b.series}-${power.value}-${value}-${tol.value}-${pack.value}` &&
        power.values.every((v) => sp.power.includes(v)) &&
        tol.values.every((v) => sp.tolerance.includes(v)) &&
        pack.values.every((v) => sp.packaging.includes(v));
      if (!valid) builderErrors.push(`${rel}: ${b.series} default ${code} (${power.value}/${value}/${tol.value}/${pack.value})`);
    }
  }
  assert(builderCount === 147, `Batch 0 guard: expected 147 part-number builders, found ${builderCount}`);
  assert(builderErrors.length === 0, `Batch 0 guard: builder defaults/options out of catalog: ${builderErrors.slice(0, 15).join(" | ")}${builderErrors.length > 15 ? " …" : ""}`);

  // Rule 5: every eight-family surface must actually contain RI40, not just the word "eight".
  const homeSelectorPages = ["index.html", "zh.html", ...SUB_LOCALES.map((l) => `${l}/index.html`)];
  const technicalDataPages = ["technical-data-zh.html", "technical-data.html", ...SUB_LOCALES.map((l) => `${l}/technical-data.html`)];
  const specMatrixPages = ["technical/spec-matrix.html", "en/technical/spec-matrix.html", ...SUB_LOCALES.map((l) => `${l}/technical/spec-matrix.html`)];
  const productHubPages = ["products.html", "products-en.html", ...SUB_LOCALES.map((l) => `${l}/products.html`)];
  const eightSlugs = ["cf", "mf", "mof", "ri40", "knp", "nknp", "rxm", "cr"];
  const eightSurfaceErrors = [];
  for (const rel of homeSelectorPages) {
    const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
    const m = html.match(/<tbody[^>]*id="series-tbody"[^>]*>([\s\S]*?)<\/tbody>/i);
    const rows = m ? (m[1].match(/<tr\b/gi) || []).length : 0;
    if (!m || rows !== 8 || !/RI40\s*\/\s*MG/.test(m[1])) {
      eightSurfaceErrors.push(`${rel}: selector has ${rows} rows${m && /RI40\s*\/\s*MG/.test(m[1]) ? "" : ", RI40 missing"}`);
    }
  }
  for (const rel of technicalDataPages) {
    const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
    const found = [...html.matchAll(/<tr id="series-(cf|mf|mof|ri40|knp|nknp|rxm|cr)">/g)].map((m) => m[1]);
    if (new Set(found).size !== 8) eightSurfaceErrors.push(`${rel}: ${new Set(found).size}/8 series IDs`);
  }
  for (const rel of specMatrixPages) {
    const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
    const links = (html.match(/<a class="fx-series-link"[^>]+href="[^"]*\/(?:cf|mf|mof|ri40|knp|nknp|rxm|cr)\.html"/g) || []).length;
    if (links !== 8 || !/RI40\s*\/\s*MG/.test(html)) eightSurfaceErrors.push(`${rel}: ${links} family rows, RI40 evidence missing`);
  }
  for (const rel of productHubPages) {
    const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
    const cards = (html.match(/<article class="fx-product-card"/g) || []).length;
    if (cards !== 8 || !/\/products\/ri40\.html/.test(html)) eightSurfaceErrors.push(`${rel}: ${cards} product cards, RI40 missing`);
  }
  const formPages = htmlFiles
    .map((file) => path.relative(ROOT, file).split(path.sep).join("/"))
    .filter((rel) => {
      const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
      return /id="global-product"/.test(html);
    });
  for (const rel of formPages) {
    const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
    if (!/value="highVoltage"/.test(html)) eightSurfaceErrors.push(`${rel}: inquiry select missing highVoltage option`);
  }
  assert(eightSurfaceErrors.length === 0, `Batch 0 guard: an eight-series surface is missing RI40: ${eightSurfaceErrors.slice(0, 15).join(" | ")}${eightSurfaceErrors.length > 15 ? " …" : ""}`);

  console.log(`Batch 0 guards completed: 477 HTML, ${builderCount} builders, ${legacyHits.length} legacy-address hits, ${sevenHits.length} 7-Series hits, ${badLocality.length} locality errors.`);
}

function sleep(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }

function getFreePort() {
  return new Promise((resolve, reject) => {
    const s = net.createServer();
    s.unref();
    s.on("error", reject);
    s.listen(0, "127.0.0.1", () => {
      const { port } = s.address();
      s.close(() => resolve(port));
    });
  });
}

function contentType(file) {
  if (file.endsWith(".html")) return "text/html; charset=utf-8";
  if (file.endsWith(".css")) return "text/css; charset=utf-8";
  if (file.endsWith(".js") || file.endsWith(".mjs")) return "text/javascript; charset=utf-8";
  if (file.endsWith(".svg")) return "image/svg+xml";
  if (file.endsWith(".webp")) return "image/webp";
  if (file.endsWith(".jpg") || file.endsWith(".jpeg")) return "image/jpeg";
  if (file.endsWith(".png")) return "image/png";
  if (file.endsWith(".woff2")) return "font/woff2";
  if (file.endsWith(".txt")) return "text/plain; charset=utf-8";
  if (file.endsWith(".xml")) return "application/xml; charset=utf-8";
  return "application/octet-stream";
}

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const url = new URL(req.url, "http://127.0.0.1");
      let pathname = decodeURIComponent(url.pathname);
      if (pathname === "/") pathname = "/zh.html";
      else if (pathname.endsWith("/")) pathname += "index.html";
      const file = path.join(ROOT, pathname);
      if (!file.startsWith(ROOT) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not found");
        return;
      }
      res.writeHead(200, { "Content-Type": contentType(file), "Cache-Control": "no-store" });
      fs.createReadStream(file).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => resolve({ server, port: server.address().port }));
  });
}

function findChrome() {
  const candidates = [
    process.env.CHROME_BIN,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser"
  ].filter(Boolean);
  return candidates.find((candidate) => fs.existsSync(candidate));
}

async function connectCdp(port) {
  for (let i = 0; i < 60; i += 1) {
    try {
      const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      const page = targets.find((t) => t.type === "page");
      if (page) {
        const ws = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise((resolve, reject) => {
          ws.onopen = resolve;
          ws.onerror = reject;
        });
        return ws;
      }
    } catch { /* Chrome is still starting. */ }
    await sleep(150);
  }
  throw new Error("Chrome CDP did not become ready");
}

function makeCdp(ws) {
  let id = 0;
  const pending = new Map();
  const listeners = [];
  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result);
      return;
    }
    for (const listener of listeners) listener(message);
  };
  return {
    send(method, params = {}) {
      return new Promise((resolve, reject) => {
        const callId = ++id;
        pending.set(callId, { resolve, reject });
        ws.send(JSON.stringify({ id: callId, method, params }));
      });
    },
    on(listener) { listeners.push(listener); }
  };
}

async function checkBrowser() {
  const chrome = findChrome();
  if (!chrome) {
    console.warn("WARN: Chrome/Chromium not found; skipping browser checks. Set CHROME_BIN to enable them.");
    return;
  }
  const { server, port: httpPort } = await startServer();
  const debugPort = await getFreePort();
  const userDir = fs.mkdtempSync(path.join(os.tmpdir(), "hx-check-"));
  const chromeProcess = spawn(chrome, [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${userDir}`,
    "--window-size=1440,1000",
    "about:blank"
  ], { stdio: "ignore" });

  try {
    const ws = await connectCdp(debugPort);
    const cdp = makeCdp(ws);
    const errors = [];
    let loadResolver = null;
    cdp.on((message) => {
      if (message.method === "Page.loadEventFired" && loadResolver) {
        loadResolver();
        loadResolver = null;
      }
      if (message.method === "Runtime.exceptionThrown") {
        errors.push("exception: " + (message.params.exceptionDetails.text || ""));
      }
      if (message.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(message.params.type)) {
        errors.push("console." + message.params.type + ": " + message.params.args.map((arg) => arg.value || arg.description || "").join(" "));
      }
      if (message.method === "Network.responseReceived" && message.params.response.status >= 400) {
        errors.push("HTTP " + message.params.response.status + " " + message.params.response.url);
      }
    });

    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Network.enable");

    for (const [width, height, mobile] of [[1440, 1000, false], [390, 844, true]]) {
      await cdp.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile });
      for (const name of PAGES) {
        errors.length = 0;
        const loaded = new Promise((resolve) => { loadResolver = resolve; });
        await cdp.send("Page.navigate", { url: `http://127.0.0.1:${httpPort}/${name}` });
        await Promise.race([loaded, sleep(2500)]);
        await sleep(180);
        const result = await cdp.send("Runtime.evaluate", {
          returnByValue: true,
          awaitPromise: true,
          expression: `(() => {
            const viewportWidth = innerWidth;
            const bad = [];
            for (const element of document.querySelectorAll("body *")) {
              const style = getComputedStyle(element);
              if (style.display === "none" || style.visibility === "hidden") continue;
              const rect = element.getBoundingClientRect();
              if (!rect.width || !rect.height) continue;
              if (rect.right <= viewportWidth + 0.5 && rect.left >= -0.5) continue;
              let ancestor = element;
              let insideScrollArea = false;
              while (ancestor && ancestor !== document.body) {
                const overflowX = getComputedStyle(ancestor).overflowX;
                if (overflowX === "auto" || overflowX === "scroll") { insideScrollArea = true; break; }
                ancestor = ancestor.parentElement;
              }
              if (!insideScrollArea) bad.push(element.tagName + "." + (typeof element.className === "string" ? element.className : ""));
            }
            const header = document.querySelector(".fx-header-inner");
            const headerOverflow = header ? header.scrollWidth > header.clientWidth + 1 : false;
            return {
              innerWidth: viewportWidth,
              scrollWidth: document.documentElement.scrollWidth,
              bodyScrollWidth: document.body.scrollWidth,
              headerOverflow,
              bad: bad.slice(0, 5)
            };
          })()`
        });
        const value = result.result.value;
        assert(value.scrollWidth <= value.innerWidth, `${width}px ${name} document width fits viewport`);
        assert(value.bodyScrollWidth <= value.innerWidth, `${width}px ${name} body width fits viewport`);
        assert(!value.headerOverflow, `${width}px ${name} header fits without clipping`);
        assert(value.bad.length === 0, `${width}px ${name} has no overflowing children${value.bad.length ? ": " + value.bad.join(", ") : ""}`);
        assert(errors.length === 0, `${width}px ${name} has no console/network errors${errors.length ? ": " + errors.slice(0, 3).join(" | ") : ""}`);
      }
      console.log(`Browser ${width}px checks completed across ${PAGES.length} pages.`);
    }
    ws.close();
  } finally {
    chromeProcess.kill("SIGTERM");
    server.close();
    await sleep(250);
    try { fs.rmSync(userDir, { recursive: true, force: true }); } catch { /* Chrome may still hold files briefly. */ }
  }
}

checkStatic();
checkBatch0Guards();
await checkBrowser();
console.log(`\n${checks} checks, ${failures} failure${failures === 1 ? "" : "s"}.`);
process.exit(failures ? 1 : 0);
