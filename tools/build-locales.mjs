#!/usr/bin/env node
/**
 * Static 9-language generator & root page updater for hx-ohm.com.
 *
 * Generates:
 *   - 42 localized core pages across /{pt,es,fr,ar,ru,ko,ja}/{index,products,technical-data,quality,about,contact}.html
 *   - 72 dedicated product detail pages across:
 *       /products/{cf,mf,mof,knp,nknp,rxm,cr,forming}.html (zh-CN)
 *       /en/products/{cf,mf,mof,knp,nknp,rxm,cr,forming}.html (en)
 *       /{pt,es,fr,ar,ru,ko,ja}/products/{cf,mf,mof,knp,nknp,rxm,cr,forming}.html
 * Updates:
 *   - All 15 root ZH/EN HTML pages with multi-level dropdown navigation, 9-language switcher,
 *     de-cluttered Product Hub (7 studio series + dedicated OEM feature banner), and clickable homepage series links.
 *   - sitemap.xml with all 128 multilingual indexable URLs.
 *
 * Usage: node tools/build-locales.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import pt from "./i18n-data/pt.mjs";
import es from "./i18n-data/es.mjs";
import fr from "./i18n-data/fr.mjs";
import ar from "./i18n-data/ar.mjs";
import ru from "./i18n-data/ru.mjs";
import ko from "./i18n-data/ko.mjs";
import ja from "./i18n-data/ja.mjs";
import { NAV_MENUS } from "./i18n-data/nav-menus.mjs";
import { PRODUCT_SLUGS, PRODUCT_META, PRODUCT_COPY } from "./i18n-data/product-pages.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://hx-ohm.com";
const CSS_VER = "13";
const JS_VER = "8";
const MAIN_JS_VER = "10";
const OG_VER = "20261223";
const DATE_MODIFIED = "2026-12-24";

const NEW_LOCALES = [pt, es, fr, ar, ru, ko, ja];
const LOCALE_BY_KEY = Object.fromEntries(NEW_LOCALES.map((l) => [l.slug, l]));

const LANG_MENU = [
  { key: "zh", hreflang: "zh-CN", code: "中文", autonym: "简体中文", og: "zh_CN" },
  { key: "en", hreflang: "en", code: "EN", autonym: "English", og: "en_US" },
  { key: "pt", hreflang: "pt", code: "PT", autonym: "Português", og: "pt_BR" },
  { key: "es", hreflang: "es", code: "ES", autonym: "Español", og: "es_ES" },
  { key: "fr", hreflang: "fr", code: "FR", autonym: "Français", og: "fr_FR" },
  { key: "ar", hreflang: "ar", code: "AR", autonym: "العربية", og: "ar_SA" },
  { key: "ru", hreflang: "ru", code: "RU", autonym: "Русский", og: "ru_RU" },
  { key: "ko", hreflang: "ko", code: "KO", autonym: "한국어", og: "ko_KR" },
  { key: "ja", hreflang: "ja", code: "JA", autonym: "日本語", og: "ja_JP" }
];

const ROUTE_MAP = {
  home: { zh: "/", en: "/index.html", pt: "/pt/", es: "/es/", fr: "/fr/", ar: "/ar/", ru: "/ru/", ko: "/ko/", ja: "/ja/" },
  products: { zh: "/products.html", en: "/products-en.html", pt: "/pt/products.html", es: "/es/products.html", fr: "/fr/products.html", ar: "/ar/products.html", ru: "/ru/products.html", ko: "/ko/products.html", ja: "/ja/products.html" },
  technical: { zh: "/technical-data-zh.html", en: "/technical-data.html", pt: "/pt/technical-data.html", es: "/es/technical-data.html", fr: "/fr/technical-data.html", ar: "/ar/technical-data.html", ru: "/ru/technical-data.html", ko: "/ko/technical-data.html", ja: "/ja/technical-data.html" },
  quality: { zh: "/quality.html", en: "/quality-en.html", pt: "/pt/quality.html", es: "/es/quality.html", fr: "/fr/quality.html", ar: "/ar/quality.html", ru: "/ru/quality.html", ko: "/ko/quality.html", ja: "/ja/quality.html" },
  about: { zh: "/about.html", en: "/about-us.html", pt: "/pt/about.html", es: "/es/about.html", fr: "/fr/about.html", ar: "/ar/about.html", ru: "/ru/about.html", ko: "/ko/about.html", ja: "/ja/about.html" },
  contact: { zh: "/contact.html", en: "/contact-us.html", pt: "/pt/contact.html", es: "/es/contact.html", fr: "/fr/contact.html", ar: "/ar/contact.html", ru: "/ru/contact.html", ko: "/ko/contact.html", ja: "/ja/contact.html" },
  terms: { zh: "/terms-zh.html", en: "/terms.html", pt: "/pt/", es: "/es/", fr: "/fr/", ar: "/ar/", ru: "/ru/", ko: "/ko/", ja: "/ja/" },
  notfound: { zh: "/", en: "/index.html", pt: "/pt/", es: "/es/", fr: "/fr/", ar: "/ar/", ru: "/ru/", ko: "/ko/", ja: "/ja/" }
};

for (const slug of PRODUCT_SLUGS) {
  ROUTE_MAP[`product-${slug}`] = {
    zh: `/products/${slug}.html`,
    en: `/en/products/${slug}.html`,
    pt: `/pt/products/${slug}.html`,
    es: `/es/products/${slug}.html`,
    fr: `/fr/products/${slug}.html`,
    ar: `/ar/products/${slug}.html`,
    ru: `/ru/products/${slug}.html`,
    ko: `/ko/products/${slug}.html`,
    ja: `/ja/products/${slug}.html`
  };
}

const RXM_ROWS = [
  ["RXM 0207", "1/4W, 1/2WS, 1WSS", "6.1 ± 0.3 mm", "2.5 mm", "2.6 mm", "2,000 / 6,500 pcs"],
  ["RXM 0309", "1/2W, 1WS, 2WSS", "8.9 ± 0.3 mm", "3.4 mm", "3.45 mm", "2,500 pcs"],
  ["RXM 0410", "1W, 2WS, 3WSS", "10 ± 0.5 mm", "3.8 mm", "4.0 mm", "2,000 pcs"],
  ["RXM 0411", "1W, 2WS, 3WSS", "11 ± 0.5 mm", "4.6 mm", "4.7 mm", "1,500 pcs"]
];

const GALLERY_IMAGES = [
  "factory-winding.webp",
  "factory-cut.webp",
  "factory-taping.webp",
  "factory-welding.webp"
];

const ZH_META = {
  slug: "zh", lang: "zh-CN", ogLocale: "zh_CN", dir: "ltr", code: "中文",
  brandName: "咸阳华星", brandSub: "HUAXING RESISTORS",
  skipText: "跳至主要内容", navLabel: "主导航", menuOpenLabel: "打开导航菜单", langAria: "语言切换：中文",
  nav: { home: "首页", products: "产品中心", technical: "技术资料", quality: "制造与品质", about: "关于华星", contact: "联系我们", cta: "获取报价" },
  footer: { company: "深圳市咸阳华星机电有限公司 · Shenzhen Xianyang Huaxing Electromechanical Co., Ltd.", icp: "粤ICP备07500667号", terms: "条款与隐私", privacy: "隐私政策" },
  seriesRows: [
    { cat: "film", id: "series-cf", code: "CF / RT", name: "碳膜电阻器", construction: "碳膜，轴向引线", power: "1/8W–5W", resistance: "1Ω–10MΩ", tol: "±5% (J)；+350 至 −1000 ppm/°C", pack: "T 编带；B/P 散装" },
    { cat: "film", id: "series-mf", code: "MF / RJ", name: "金属膜电阻器", construction: "金属膜，低噪声", power: "1/8W–3W", resistance: "1Ω–1MΩ", tol: "±1%；±100 ppm/°C", pack: "T 编带；B/P 散装；FBT 立式" },
    { cat: "film", id: "series-mof", code: "MOF / RY", name: "金属氧化膜电阻器", construction: "金属氧化膜，阻燃涂装", power: "1/4W–5W (含 WS)", resistance: "0.1Ω–560kΩ", tol: "±2% (G) / ±5% (J)；±350 ppm/°C", pack: "T 编带；B/P 散装" },
    { cat: "wirewound", id: "series-knp", code: "KNP / RX21", name: "阻燃涂装绕线电阻器", construction: "合金丝绕制，阻燃绝缘漆", power: "1/4W–5W (含 WS)", resistance: "0.1Ω–2.2kΩ (按功率分档)", tol: "±5% (J)；±300 / ±500 ppm/°C", pack: "B/P 散装；T 编带" },
    { cat: "wirewound", id: "series-nknp", code: "NKNP", name: "无感绕线电阻器", construction: "反向无感绕制，低寄生电感", power: "1/2W–5W (含 5WS)", resistance: "0.1Ω–43Ω (按功率分档)", tol: "±5% (J)；以承认书为准", pack: "T 编带；B/P 散装" },
    { cat: "power", id: "series-rxm", code: "RXM", name: "双端帽晶圆 MELF (UL1412)", construction: "双金属端帽圆柱贴片", power: "0207 / 0309 / 0410 / 0411", resistance: "1Ω–100Ω", tol: "F ±1% / G ±2% / J ±5%", pack: "压纹载带卷盘包装" },
    { cat: "power", id: "series-cr", code: "CR", name: "水泥大功率电阻器", construction: "绕线芯或膜芯，陶瓷水泥壳", power: "CR-L 1–40W；CR-M 2–10W", resistance: "0.1Ω–56kΩ (按芯体)", tol: "J ±5% / K ±10%；±300/±700 ppm", pack: "按承认书确认" }
  ],
  knpHeads: ["额定功率", "阻值范围", "绝缘耐压", "精度与温漂"],
  knpRows: [
    ["1/4W", "0.1Ω–68Ω", "350V", "±5% (J) · 三段式 TCR"],
    ["1/2W", "0.1Ω–300Ω", "350V", "R≥10Ω: ±300 ppm/°C"],
    ["1W", "0.1Ω–470Ω", "350V", "5Ω<R<10Ω: ±500 ppm/°C"],
    ["2W", "0.1Ω–820Ω", "350V", "R<5Ω: 未规定"],
    ["3W", "0.1Ω–1.2kΩ", "500V", "B/P 散装 · T 编带"],
    ["5W", "0.1Ω–2.2kΩ", "500V", "阻燃绝缘漆涂装"]
  ],
  rxmHeads: ["封装型号", "参考额定功率", "本体长度 L", "最大外径 D", "端帽高 D2", "典型包装"],
  rxmNote: "其他关键数据：阻值范围 1Ω–100Ω；精度 F ±1%、G ±2%、J ±5%；工作温度 −55°C 至 +275°C；不燃性测试参考 UL1412。具体数量与功率以承认书为准。",
  deratingCaption: "CF/RT 与 MF/RJ 在 −55°C 至 +70°C 保持 100% 额定功率，+70°C 至 +125°C 线性降额至 0%；RXM 晶圆 MELF 在 +70°C 以下满额输出，线性降额至 +275°C。",
  formingCaption: "示意参考（非按比例）：样板涵盖 M 卧式（M12.5/M15/M20/M22.5 参考跨距）、F 立式、FK 立式内 K、内弯/青蛙腿立式编带及散装/T52/F 型绝缘套管；具体尺寸公差以承认书为准。",
  crKicker: "CR 系列 · 水泥大功率 (A0)",
  crTitle: "CR 水泥电阻选型与环温降额规则",
  crIntro: "符合 RoHS 的矩形陶瓷水泥外壳电阻器，提供 CR-L 轴向与 CR-M 立式两种封装，按阻值需求匹配绕线芯或金属氧化膜芯。",
  crBullets: [
    "CR-L 轴向（10 档功率）：1W、2W、3W、5W、7W、10W、15W、20W、30W、40W。以 1W 为例：绕线芯 0.1Ω–22Ω；膜芯 25Ω–56kΩ。",
    "CR-M 立式插装：2W、3W、5W、7W、10W（10W 提供窄壳与宽壳选项，按承认书确认）。",
    "精度与芯体 TCR：J ±5% 或 K ±10%；绕线芯 ±300 ppm/°C；膜芯 ±700 ppm/°C。",
    "额定环温分界规则：1W–10W 按 70°C 环境温度评估，15W 及以上按 25°C 环境温度评估，密闭机箱需留足散热余量。"
  ],
  equipHeads: ["成型类别", "设备数量", "工艺说明"],
  formingEquipRows: [
    ["卧式成型机", "5 台", "M 卧式跨距成型（参考 M12.5 / M15 / M20 / M22.5）"],
    ["立式散装成型机", "5 台", "F 立式、FK 带内折防倾倒成型与青蛙腿成型"],
    ["立式编带成型机", "3 台", "FBT 立式编带（含 MF/RJ 1/2W–3W）直配自动插件机"],
    ["手摇成型机", "3 台", "打样、小批量与非标异形引脚快速制样"],
    ["套管成型专机", "8 台", "散装套管、T52 编带套管与 F 型立式绝缘套管"]
  ]
};

const EN_META = {
  slug: "en", lang: "en", ogLocale: "en_US", dir: "ltr", code: "EN",
  brandName: "XIANYANG HUAXING", brandSub: "HUAXING RESISTORS",
  skipText: "Skip to content", navLabel: "Primary navigation", menuOpenLabel: "Open navigation menu", langAria: "Language: EN",
  nav: { home: "Home", products: "Products", technical: "Technical Data", quality: "Quality", about: "About", contact: "Contact", cta: "Request a Quote" },
  footer: { company: "Shenzhen Xianyang Huaxing Electromechanical Co., Ltd.", icp: "ICP 07500667", terms: "Terms & privacy", privacy: "Privacy Policy" },
  seriesRows: [
    { cat: "film", id: "series-cf", code: "CF / RT", name: "Carbon Film Resistor", construction: "Carbon film, axial", power: "1/8W–5W", resistance: "1Ω–10MΩ", tol: "±5% (J); +350 to −1000 ppm/°C", pack: "T taped; B/P bulk" },
    { cat: "film", id: "series-mf", code: "MF / RJ", name: "Metal Film Resistor", construction: "Metal film, low noise", power: "1/8W–3W", resistance: "1Ω–1MΩ", tol: "±1%; ±100 ppm/°C", pack: "T taped; B/P bulk; FBT radial" },
    { cat: "film", id: "series-mof", code: "MOF / RY", name: "Metal Oxide Film Resistor", construction: "Metal oxide film, flame-retardant", power: "1/4W–5W (incl. WS)", resistance: "0.1Ω–560kΩ", tol: "±2% (G) / ±5% (J); ±350 ppm/°C", pack: "T taped; B/P bulk" },
    { cat: "wirewound", id: "series-knp", code: "KNP / RX21", name: "Flame-Retardant Wirewound", construction: "Alloy wire, flame-retardant lacquer", power: "1/4W–5W (incl. WS)", resistance: "0.1Ω–2.2kΩ (by power)", tol: "±5% (J); ±300 / ±500 ppm/°C", pack: "B/P bulk; T taped" },
    { cat: "wirewound", id: "series-nknp", code: "NKNP", name: "Non-Inductive Wirewound", construction: "Non-inductive winding, lacquer", power: "1/2W–5W (incl. 5WS)", resistance: "0.1Ω–43Ω (by power)", tol: "±5% (J); per acknowledgement", pack: "T taped; B/P bulk" },
    { cat: "power", id: "series-rxm", code: "RXM", name: "Wirewound MELF (UL1412)", construction: "Dual end-cap cylindrical MELF", power: "0207 / 0309 / 0410 / 0411", resistance: "1Ω–100Ω", tol: "F ±1% / G ±2% / J ±5%", pack: "Embossed carrier tape; reel" },
    { cat: "power", id: "series-cr", code: "CR", name: "Cement Power Resistor", construction: "Wirewound or film core, cement", power: "CR-L 1–40W; CR-M 2–10W", resistance: "0.1Ω–56kΩ (by core)", tol: "J ±5% / K ±10%; ±300/±700 ppm", pack: "Per acknowledgement" }
  ],
  knpHeads: ["Power", "Resistance Range", "Insulation", "Tolerance & TCR"],
  knpRows: [
    ["1/4W", "0.1Ω–68Ω", "350V", "±5% (J) · 3-band TCR"],
    ["1/2W", "0.1Ω–300Ω", "350V", "R≥10Ω: ±300 ppm/°C"],
    ["1W", "0.1Ω–470Ω", "350V", "5Ω<R<10Ω: ±500 ppm/°C"],
    ["2W", "0.1Ω–820Ω", "350V", "R<5Ω: unspecified"],
    ["3W", "0.1Ω–1.2kΩ", "500V", "B/P bulk · T taped"],
    ["5W", "0.1Ω–2.2kΩ", "500V", "Flame-retardant lacquer"]
  ],
  rxmHeads: ["Size / model", "Rated power reference", "Body length L", "Max diameter D", "Cap height D2", "Typical packaging"],
  rxmNote: "Other key data: resistance range 1Ω–100Ω; tolerance F ±1%, G ±2%, J ±5%; operating temperature −55°C to +275°C; non-flammability tested to UL1412.",
  deratingCaption: "CF/RT and MF/RJ hold 100% rated power from −55°C to +70°C and derate linearly to 0% at +125°C. RXM MELF holds 100% load to 70°C and derates linearly to 0% at +275°C.",
  formingCaption: "Non-proportional schematic: M horizontal (M12.5/M15/M20/M22.5 pitch references), F vertical, FK inner-kink, frog-leg radial taping, and bulk/T52/F-type insulated sleeving.",
  crKicker: "CR SERIES · CEMENT POWER (A0)",
  crTitle: "CR Cement Power Ratings & Ambient Rules",
  crIntro: "RoHS-compliant rectangular ceramic cement resistors offered in CR-L axial and CR-M vertical formats with wirewound or metal-oxide film cores.",
  crBullets: [
    "CR-L Axial (10 steps): 1W, 2W, 3W, 5W, 7W, 10W, 15W, 20W, 30W, 40W. Example at 1W: wirewound core 0.1Ω–22Ω; film core 25Ω–56kΩ.",
    "CR-M Vertical Radial: 2W, 3W, 5W, 7W, 10W (10W available in narrow and wide body options confirmed per datasheet).",
    "Tolerance & TCR by Core: J ±5% or K ±10%; wirewound core ±300 ppm/°C; film core ±700 ppm/°C.",
    "Rated Ambient Temperature Split: 1W–10W rated at 70°C ambient, while 15W+ is rated at 25°C ambient — factor this into enclosed thermal budgets."
  ],
  equipHeads: ["Machine Category", "Units", "Process Capability"],
  formingEquipRows: [
    ["Horizontal Forming", "5 units", "M-type horizontal bends (M12.5 / M15 / M20 / M22.5 pitch references)"],
    ["Vertical Bulk Forming", "5 units", "F vertical, FK inner-kink anti-tilt, and frog-leg bends"],
    ["Vertical Taped Forming", "3 units", "FBT radial vertical taping (incl. MF/RJ 1/2W–3W) for auto-insertion"],
    ["Manual Forming", "3 units", "Rapid prototyping, small batches, and non-standard lead profiles"],
    ["Insulated Sleeving", "8 units", "Bulk sleeved, T52 taped sleeved, and F-type vertical sleeved builds"]
  ]
};

const ALL_LANGS = [ZH_META, EN_META, ...NEW_LOCALES];

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderHreflangBlock(pageKey) {
  const routes = ROUTE_MAP[pageKey];
  const lines = LANG_MENU.map(
    (item) => `  <link rel="alternate" hreflang="${item.hreflang}" href="${SITE}${routes[item.key]}">`
  );
  const xDefault = pageKey === "home" ? `${SITE}/` : `${SITE}${routes.en}`;
  lines.push(`  <link rel="alternate" hreflang="x-default" href="${xDefault}">`);
  return lines.join("\n");
}

function renderLangSwitcher(pageKey, currentKey, summaryAria) {
  const routes = ROUTE_MAP[pageKey];
  const current = LANG_MENU.find((item) => item.key === currentKey) || LANG_MENU[1];
  const links = LANG_MENU.map((item) => {
    const isCurrent = item.key === currentKey;
    const cls = isCurrent ? "fx-lang-link is-current" : "fx-lang-link";
    const curAttr = isCurrent ? ' aria-current="page"' : "";
    return `            <a class="${cls}" href="${routes[item.key]}" hreflang="${item.hreflang}"${curAttr}><span>${esc(item.autonym)}</span><em>${esc(item.code)}</em></a>`;
  }).join("\n");

  return [
    `        <details class="fx-lang-switch">`,
    `          <summary aria-label="${esc(summaryAria)}"><span>${esc(current.code)}</span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.25 6 7.75l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>`,
    `          <div class="fx-lang-panel" role="menu">`,
    links,
    `          </div>`,
    `        </details>`
  ].join("\n");
}

const CHEVRON_SVG = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.25 6 7.75l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function renderMultiLevelNav(langKey, navLabels, navAria) {
  const m = NAV_MENUS[langKey];
  const arrow = langKey === "ar" ? "←" : "→";
  const prodUrl = ROUTE_MAP.products[langKey];
  const techUrl = ROUTE_MAP.technical[langKey];
  const qualUrl = ROUTE_MAP.quality[langKey];
  const aboutUrl = ROUTE_MAP.about[langKey];
  const contactUrl = ROUTE_MAP.contact[langKey];
  const formingUrl = ROUTE_MAP["product-forming"][langKey];

  const filmLinks = ["cf", "mf", "mof"]
    .map((s) => `            <a href="${ROUTE_MAP[`product-${s}`][langKey]}"><strong>${esc(m.productsItems[s][0])}</strong><span>${esc(m.productsItems[s][1])}</span></a>`)
    .join("\n");
  const powerLinks = ["knp", "nknp", "rxm", "cr"]
    .map((s) => `            <a href="${ROUTE_MAP[`product-${s}`][langKey]}"><strong>${esc(m.productsItems[s][0])}</strong><span>${esc(m.productsItems[s][1])}</span></a>`)
    .join("\n");
  const techLinks = m.techItems
    .map(([anchor, title, sub]) => {
      const href = anchor === "FORMING" ? formingUrl : `${techUrl}${anchor}`;
      return `          <a href="${href}"><strong>${esc(title)}</strong><span>${esc(sub)}</span></a>`;
    })
    .join("\n");
  const qualLinks = m.qualityItems
    .map(([anchor, title, sub]) => `          <a href="${qualUrl}${anchor}"><strong>${esc(title)}</strong><span>${esc(sub)}</span></a>`)
    .join("\n");

  return `      <nav class="fx-nav" id="primary-nav" aria-label="${esc(navAria)}">
        <div class="fx-nav-group">
          <div class="fx-nav-trigger">
            <a href="${prodUrl}">${esc(navLabels.products)}</a>
            <button class="fx-sub-toggle" type="button" aria-expanded="false" aria-label="${esc(m.expandAria)}">${CHEVRON_SVG}</button>
          </div>
          <div class="fx-nav-drop fx-nav-drop--mega">
            <div class="fx-nav-drop-col">
              <div class="fx-nav-drop-label">${esc(m.filmGroup)}</div>
${filmLinks}
            </div>
            <div class="fx-nav-drop-col">
              <div class="fx-nav-drop-label">${esc(m.powerGroup)}</div>
${powerLinks}
            </div>
            <div class="fx-nav-drop-foot">
              <a href="${formingUrl}"><strong>${esc(m.oemFootTitle)}</strong><span>${esc(m.oemFootSub)} ${arrow}</span></a>
            </div>
          </div>
        </div>
        <div class="fx-nav-group">
          <div class="fx-nav-trigger">
            <a href="${techUrl}">${esc(navLabels.technical)}</a>
            <button class="fx-sub-toggle" type="button" aria-expanded="false" aria-label="${esc(m.expandAria)}">${CHEVRON_SVG}</button>
          </div>
          <div class="fx-nav-drop">
${techLinks}
          </div>
        </div>
        <div class="fx-nav-group">
          <div class="fx-nav-trigger">
            <a href="${qualUrl}">${esc(navLabels.quality)}</a>
            <button class="fx-sub-toggle" type="button" aria-expanded="false" aria-label="${esc(m.expandAria)}">${CHEVRON_SVG}</button>
          </div>
          <div class="fx-nav-drop">
${qualLinks}
          </div>
        </div>
        <a href="${aboutUrl}">${esc(navLabels.about)}</a>
        <a href="${contactUrl}">${esc(navLabels.contact)}</a>
      </nav>`;
}

function renderOrgJsonLd() {
  return {
    "@type": "Organization",
    "@id": `${SITE}/#organization`,
    name: "Shenzhen Xianyang Huaxing Electromechanical Co., Ltd.",
    alternateName: ["Xianyang Huaxing", "咸阳华星", "深圳市咸阳华星机电有限公司"],
    url: `${SITE}/`,
    logo: `${SITE}/assets/images/logo-512.png`,
    foundingDate: "2006",
    email: "szxyhx@163.com",
    telephone: "+86-755-81785561",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Building 1, 4/F, 168 Honghu Road, Yanluo Subdistrict, Bao'an District",
      addressLocality: "Shenzhen",
      addressRegion: "Guangdong",
      addressCountry: "CN"
    },
    sameAs: [
      "https://list.szlcsc.com/brand/12344.html",
      "https://m.dzsc.com/company/926955/index.html",
      "https://m.hi1718.com/company/363018/",
      "http://cps800.com/company/companyinfo_8246.htm",
      "https://www.tianyancha.com/company/837358091"
    ]
  };
}

function renderHead(L, pageKey, { title, description, pageType = "WebPage", breadcrumbLabel = "", parentBreadcrumb = null, preloadHero = false, assetPrefix = "../", productSchema = null }) {
  const canonicalPath = ROUTE_MAP[pageKey][L.slug];
  const canonicalUrl = `${SITE}${canonicalPath}`;
  const homeUrl = `${SITE}${ROUTE_MAP.home[L.slug]}`;

  const graph = [
    renderOrgJsonLd(),
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: `${SITE}/`,
      name: "Xianyang Huaxing",
      publisher: { "@id": `${SITE}/#organization` },
      inLanguage: LANG_MENU.map((m) => m.hreflang)
    },
    {
      "@type": pageType,
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      description,
      inLanguage: L.lang,
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": `${SITE}/#organization` },
      author: { "@id": `${SITE}/#organization` },
      publisher: { "@id": `${SITE}/#organization` },
      dateModified: DATE_MODIFIED,
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE}/assets/images/${preloadHero ? "hero-flagship.webp" : (productSchema ? productSchema.image : "og-cover.jpg")}`
      },
      ...(breadcrumbLabel ? { breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` } } : {})
    }
  ];

  if (breadcrumbLabel) {
    const items = [{ "@type": "ListItem", position: 1, name: L.nav.home, item: homeUrl }];
    if (parentBreadcrumb) {
      items.push({ "@type": "ListItem", position: 2, name: parentBreadcrumb.name, item: `${SITE}${parentBreadcrumb.url}` });
      items.push({ "@type": "ListItem", position: 3, name: breadcrumbLabel, item: canonicalUrl });
    } else {
      items.push({ "@type": "ListItem", position: 2, name: breadcrumbLabel, item: canonicalUrl });
    }
    graph.push({ "@type": "BreadcrumbList", "@id": `${canonicalUrl}#breadcrumb`, itemListElement: items });
  }

  if (productSchema) {
    graph.push({
      "@type": "Product",
      "@id": `${canonicalUrl}#product`,
      name: productSchema.name,
      description: productSchema.description,
      image: `${SITE}/assets/images/${productSchema.image}`,
      sku: productSchema.code,
      brand: { "@id": `${SITE}/#organization` },
      manufacturer: { "@id": `${SITE}/#organization` },
      url: canonicalUrl
    });
  }

  const ldJson = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2);
  const altOg = LANG_MENU.filter((m) => m.key !== L.slug)
    .map((m) => `  <meta property="og:locale:alternate" content="${m.og}">`)
    .join("\n");

  return `<!doctype html>
<html lang="${esc(L.lang)}"${L.dir === "rtl" ? ' dir="rtl"' : ""}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#090b0e">
  <meta name="author" content="Shenzhen Xianyang Huaxing Electromechanical Co., Ltd.">
  <link rel="canonical" href="${canonicalUrl}">
${renderHreflangBlock(pageKey)}
  <link rel="alternate" type="application/rss+xml" title="Xianyang Huaxing site updates" href="${SITE}/feed.xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Xianyang Huaxing">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="${SITE}/assets/images/og-cover.jpg?v=${OG_VER}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(title)}">
  <meta property="og:locale" content="${esc(L.ogLocale)}">
${altOg}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${SITE}/assets/images/og-cover.jpg?v=${OG_VER}">
  <link rel="icon" href="${assetPrefix}assets/images/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="${assetPrefix}assets/images/logo-512.png">
  <script type="application/ld+json">
${ldJson}
  </script>
${preloadHero ? `  <link rel="preload" href="${assetPrefix}assets/images/hero-flagship.webp" as="image" type="image/webp">\n` : ""}  <link rel="preload" href="${assetPrefix}assets/fonts/SpaceGrotesk-Regular-400-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${assetPrefix}assets/fonts/Inter-Regular-400-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${assetPrefix}assets/css/flagship.css?v=${CSS_VER}">
</head>`;
}

function renderHeader(L, pageKey, brandHrefOverride = null) {
  const brandHref = brandHrefOverride || ROUTE_MAP.home[L.slug];
  const contactHref = `${ROUTE_MAP.contact[L.slug]}#inquiry`;
  return `  <a class="fx-skip" href="#main-content">${esc(L.skipText)}</a>
  <header class="fx-header">
    <div class="fx-shell fx-header-inner">
      <a class="fx-brand" href="${brandHref}">
        <span class="fx-brand-mark" aria-hidden="true">HX</span>
        <span class="fx-brand-copy">
          <strong>${esc(L.brandName)}</strong><span>${esc(L.brandSub)}</span>
        </span>
      </a>
${renderMultiLevelNav(L.slug, L.nav, L.navLabel)}
      <div class="fx-actions">
${renderLangSwitcher(pageKey, L.slug, L.langAria)}
        <a class="fx-cta" href="${contactHref}">${esc(L.nav.cta)}</a>
        <button class="fx-nav-toggle" type="button" data-nav-toggle aria-controls="primary-nav" aria-expanded="false" aria-label="${esc(L.menuOpenLabel)}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        </button>
      </div>
    </div>
  </header>`;
}

function renderFooter(L, assetPrefix = "../") {
  const termsUrl = L.slug === "zh" ? "/terms-zh.html" : "/terms.html";
  return `  <footer class="fx-footer">
    <div class="fx-shell fx-footer-inner">
      <div class="fx-footer-company">© <span data-year>2026</span> ${esc(L.footer.company)}</div>
      <div class="fx-footer-meta"><a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener">${esc(L.footer.icp)}</a><span>·</span><a class="fx-shared-link" href="${termsUrl}">${esc(L.footer.terms)}</a><span>·</span><a class="fx-shared-link" href="${termsUrl}#privacy">${esc(L.footer.privacy)}</a><span>·</span><a href="/llms.txt">llms.txt</a><span>·</span><span>hx-ohm.com</span></div>
    </div>
    <div class="fx-shell fx-footer-nav">
      <a href="${ROUTE_MAP.products[L.slug]}">${esc(L.nav.products)}</a>
      <a href="${ROUTE_MAP.technical[L.slug]}">${esc(L.nav.technical)}</a>
      <a href="${ROUTE_MAP.quality[L.slug]}">${esc(L.nav.quality)}</a>
      <a href="${ROUTE_MAP.about[L.slug]}">${esc(L.nav.about)}</a>
      <a href="${ROUTE_MAP.contact[L.slug]}">${esc(L.nav.contact)}</a>
    </div>
  </footer>
  <script src="${assetPrefix}assets/js/main.js?v=${MAIN_JS_VER}" defer></script>
  <script src="${assetPrefix}assets/js/flagship.js?v=${JS_VER}" defer></script>
</body>
</html>
`;
}

function renderForm(L, isPageForm = false) {
  const f = L.form;
  const arrow = L.dir === "rtl" ? "←" : "→";
  const cls = isPageForm ? "fx-form fx-form--page" : "fx-form";
  const opts = [
    ["", f.selectProduct],
    ["nonInductive", f.options.nonInductive],
    ["wirewound", f.options.wirewound],
    ["rxm", f.options.rxm],
    ["carbon", f.options.carbon],
    ["metal", f.options.metal],
    ["oxide", f.options.oxide],
    ["forming", f.options.forming],
    ["highPower", f.options.highPower]
  ]
    .map(([val, label]) => `<option value="${esc(val)}">${esc(label)}</option>`)
    .join("");

  return `        <form class="${cls}" id="global-inquiry-form" data-fx-form="standalone" novalidate>
          <input type="hidden" name="language" value="${esc(L.lang)}">
          <div class="fx-hp" aria-hidden="true"><label>Website <input name="website" type="text" tabindex="-1" autocomplete="off"></label></div>
          <div class="fx-form-topline"><span>${esc(f.topline)}</span><span>01</span></div>
          <div class="fx-form-grid">
            <label class="fx-field"><span>${esc(f.name)}</span><input name="name" type="text" autocomplete="name" required></label>
            <label class="fx-field"><span>${esc(f.company)}</span><input name="company" type="text" autocomplete="organization"></label>
            <label class="fx-field"><span>${esc(f.email)}</span><input name="email" type="email" autocomplete="email" required></label>
            <label class="fx-field"><span>${esc(f.contact)}</span><input name="contact" type="tel" autocomplete="tel" placeholder="${esc(f.contactPh)}"></label>
            <label class="fx-field"><span>${esc(f.country)}</span><input name="country" type="text" autocomplete="country-name"></label>
            <label class="fx-field"><span>${esc(f.quantity)}</span><input name="quantity" type="text" inputmode="numeric" placeholder="1,000 pcs"></label>
            <label class="fx-field fx-field--wide"><span>${esc(f.product)}</span><select name="product" id="global-product">${opts}</select></label>
            <label class="fx-field fx-field--wide"><span>${esc(f.message)}</span><textarea name="message" required placeholder="${esc(f.messagePh)}"></textarea></label>
          </div>
          <div class="fx-form-sla"><span>${esc(f.sla1)}</span><span>·</span><span>${esc(f.sla2)}</span></div>
          <div class="fx-form-actions">
            <button class="fx-form-btn" type="submit"><span>${esc(f.submit)}</span> <span aria-hidden="true">${arrow}</span></button>
            <button class="fx-form-btn fx-form-btn--secondary" type="button" data-fx-copy>${esc(f.copy)}</button>
            <a class="fx-form-btn fx-form-btn--secondary" data-fx-mailto href="mailto:szxyhx@163.com">szxyhx@163.com</a>
          </div>
          <p class="fx-form-status" data-fx-status role="status" aria-live="polite"></p>
          <p class="fx-form-note">${esc(f.note)}</p>
        </form>`;
}

function seriesSlugFromId(id) {
  return id.replace(/^series-/, "");
}

function renderHome(L) {
  const h = L.home;
  const arrow = L.dir === "rtl" ? "←" : "→";
  const statsHtml = h.stats
    .map(([val, lbl], i) => {
      const monoCls = i === 1 || i === 3 ? " fx-stat-label--mono" : "";
      return `          <div><div class="fx-stat-value">${esc(val)}</div><div class="fx-stat-label${monoCls}">${esc(lbl)}</div></div>`;
    })
    .join("\n");

  const pillarsHtml = h.pillars
    .map(
      (p) => `          <article class="fx-pillar-card" data-jump-filter="${esc(p.filter)}" tabindex="0" role="link">
            <div class="fx-pillar-frame"><img src="../assets/images/${esc(p.img)}" alt="${esc(p.alt)}" width="1152" height="864" loading="lazy" decoding="async"></div>
            <div class="fx-pillar-body">
              <div class="fx-pillar-meta"><span>${esc(p.metaL)}</span><span>${esc(p.metaR)}</span></div>
              <h3>${esc(p.title)}</h3>
              <p>${esc(p.desc)}</p>
              <div class="fx-pillar-link"><span>${esc(p.link)}</span><span aria-hidden="true">${arrow}</span></div>
            </div>
          </article>`
    )
    .join("\n");

  const th = h.tableHeads;
  const seriesRowsHtml = L.seriesRows
    .map((r) => {
      const pSlug = seriesSlugFromId(r.id);
      const detailUrl = ROUTE_MAP[`product-${pSlug}`][L.slug];
      return `            <tr data-cat="${esc(r.cat)}">
              <td><a class="fx-series-link" href="${detailUrl}"><div class="fx-code">${esc(r.code)}</div><span class="fx-row-name">${esc(r.name)}</span></a></td>
              <td data-label="${esc(th[1])}">${esc(r.construction)}</td>
              <td class="fx-mono" data-label="${esc(th[2])}">${esc(r.power)}</td>
              <td class="fx-mono" data-label="${esc(th[3])}">${esc(r.resistance)}</td>
              <td class="fx-mono-muted" data-label="${esc(th[4])}">${esc(r.tol)}</td>
              <td data-label="${esc(th[5])}">${esc(r.pack)}</td>
              <td class="fx-cell-action"><button class="fx-quote-btn" type="button" data-select-series="${esc(r.code)}">${esc(h.quoteBtn)}</button></td>
            </tr>`;
    })
    .join("\n");

  const formingCardsHtml = h.formingCards
    .map(
      ([kicker, title, desc]) => `          <article class="fx-card">
            <div class="fx-card-kicker">${esc(kicker)}</div>
            <h3>${esc(title)}</h3>
            <p>${esc(desc)}</p>
          </article>`
    )
    .join("\n");

  const targetsHtml = h.mfgTargets
    .map(([v, label]) => `<div class="fx-target"><strong>${esc(v)}</strong><span>${esc(label)}</span></div>`)
    .join("");

  const panelsHtml = h.mfgPanels
    .map(
      ([topL, topR, num, unit, sub]) => `            <div class="fx-mfg-panel">
              <div class="fx-panel-top"><span>${esc(topL)}</span><span>${esc(topR)}</span></div>
              <div class="fx-panel-mid"><span class="fx-panel-num">${esc(num)}</span><span class="fx-panel-unit">${esc(unit)}</span></div>
              <p class="fx-panel-sub">${esc(sub)}</p>
            </div>`
    )
    .join("\n");

  const ledgerHtml = h.mfgLedger
    .map(
      ([idx, title, sub, num, unit, pct]) => `              <div class="fx-ledger-row">
                <div class="fx-ledger-main">
                  <div class="fx-ledger-head"><span class="fx-ledger-index">${esc(idx)}</span><h3>${esc(title)}</h3></div>
                  <p class="fx-ledger-sub">${esc(sub)}</p>
                </div>
                <div class="fx-ledger-metric">
                  <div class="fx-ledger-bar" aria-hidden="true"><i style="width:${Number(pct)}%"></i></div>
                  <div class="fx-ledger-value"><span class="fx-ledger-num">${esc(num)}</span><span class="fx-ledger-unit">${esc(unit)}</span></div>
                </div>
              </div>`
    )
    .join("\n");

  const appsHtml = h.apps
    .map(
      ([kicker, title, desc, series]) => `          <article class="fx-app-card fx-app-card--dark">
            <div class="fx-app-kicker">${esc(kicker)}</div>
            <h3>${esc(title)}</h3>
            <p>${esc(desc)}</p>
            <p class="fx-app-series">${esc(series)}</p>
          </article>`
    )
    .join("\n");

  const certsHtml = h.certs
    .map(
      ([title, desc]) => `          <div>
            <div class="fx-cert-title"><span class="fx-cert-dot" aria-hidden="true"></span><span>${esc(title)}</span></div>
            <div class="fx-cert-desc">${esc(desc)}</div>
          </div>`
    )
    .join("\n");

  const stepsHtml = h.steps
    .map(
      ([idx, title, desc]) => `          <article class="fx-step">
            <span class="fx-step-index">${esc(idx)}</span>
            <h3>${esc(title)}</h3>
            <p>${esc(desc)}</p>
          </article>`
    )
    .join("\n");

  return `${renderHead(L, "home", { title: h.title, description: h.description, preloadHero: true })}
<body class="flagship-home">
${renderHeader(L, "home", "index.html")}
  <main id="main-content">
    <section class="fx-hero" id="top">
      <img class="fx-hero-bg" src="../assets/images/hero-flagship.webp" alt="${esc(h.title)}" width="1344" height="756" fetchpriority="high" decoding="async">
      <div class="fx-hero-scrim" aria-hidden="true"></div>
      <div class="fx-shell fx-hero-content">
        <div class="fx-hero-copy">
          <div class="fx-hero-eyebrow"><span>${esc(h.eyebrow)}</span></div>
          <h1 class="fx-hero-title"><span>${esc(h.h1a)}</span><br><em>${esc(h.h1b)}</em></h1>
          <p class="fx-hero-desc">${esc(h.desc)}</p>
          <div class="fx-hero-actions">
            <a class="fx-btn fx-btn--primary" href="#selector"><span>${esc(h.cta1)}</span><span aria-hidden="true">${arrow}</span></a>
            <a class="fx-btn fx-btn--ghost" href="#rfq">${esc(h.cta2)}</a>
          </div>
        </div>
      </div>
      <div class="fx-hero-stats-wrap">
        <div class="fx-shell fx-hero-stats">
${statsHtml}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="families">
      <span id="products" class="fx-anchor" aria-hidden="true"></span>
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(h.pillarsEyebrow)}</p>
            <h2 class="fx-h2">${esc(h.pillarsTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(h.pillarsDesc)}</p>
        </div>
        <div class="fx-pillars-grid">
${pillarsHtml}
        </div>
        <p class="fx-section-action"><a href="products.html"><span>${esc(h.pillarsAction)}</span><span aria-hidden="true">${arrow}</span></a></p>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="selector">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(h.selectorEyebrow)}</p>
            <h2 class="fx-h2">${esc(h.selectorTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(h.selectorDesc)}</p>
        </div>
        <div class="fx-selector-bar">
          <div class="fx-filter-row" role="group" aria-label="${esc(h.selectorEyebrow)}"><button class="fx-filter-btn is-active" type="button" data-fx-filter="all" aria-pressed="true">${esc(h.filters.all)}</button><button class="fx-filter-btn" type="button" data-fx-filter="film" aria-pressed="false">${esc(h.filters.film)}</button><button class="fx-filter-btn" type="button" data-fx-filter="wirewound" aria-pressed="false">${esc(h.filters.wirewound)}</button><button class="fx-filter-btn" type="button" data-fx-filter="power" aria-pressed="false">${esc(h.filters.power)}</button></div>
          <div class="fx-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5" stroke-linecap="round"/></svg>
            <input id="series-search" type="text" placeholder="${esc(h.searchPlaceholder)}" aria-label="${esc(h.searchPlaceholder)}">
          </div>
        </div>
        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <thead><tr>${th.map((col) => `<th>${esc(col)}</th>`).join("")}</tr></thead>
              <tbody id="series-tbody">
${seriesRowsHtml}
              </tbody>
            </table>
          </div>
          <div class="fx-table-empty" id="series-empty" hidden>${esc(h.tableEmpty)}</div>
        </div>
        <p class="fx-selector-note">${esc(h.selectorNote)}</p>
        <p class="fx-section-action"><a href="technical-data.html"><span>${esc(h.selectorAction)}</span><span aria-hidden="true">${arrow}</span></a></p>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="forming-packaging">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(h.formingEyebrow)}</p>
            <h2 class="fx-h2">${esc(h.formingTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(h.formingDesc)}</p>
        </div>
        <div class="fx-diagram-box">
          <img src="../assets/images/forming-guide.svg" alt="${esc(h.formingTitle)}" width="960" height="260" loading="lazy" decoding="async">
          <p class="fx-diagram-caption">${esc(h.formingCaption)}</p>
        </div>
        <div class="fx-four-grid">
${formingCardsHtml}
        </div>
        <p class="fx-section-action"><a href="${ROUTE_MAP["product-forming"][L.slug]}"><span>${esc(h.formingAction)}</span><span aria-hidden="true">${arrow}</span></a></p>
      </div>
    </section>
    <section class="fx-mfg" id="manufacturing">
      <span id="quality" class="fx-anchor" aria-hidden="true"></span>
      <span id="applications" class="fx-anchor" aria-hidden="true"></span>
      <div class="fx-shell">
        <div class="fx-mfg-top">
          <div>
            <p class="fx-eyebrow">${esc(h.mfgEyebrow)}</p>
            <h2 class="fx-h2"><span>${esc(h.mfgTitle1)}</span><br><em>${esc(h.mfgTitle2)}</em></h2>
          </div>
          <div>
            <p class="fx-mfg-desc">${esc(h.mfgDesc)}</p>
            <div class="fx-mfg-targets">${targetsHtml}</div>
          </div>
        </div>
        <div class="fx-mfg-grid">
          <div class="fx-mfg-capacity">
${panelsHtml}
          </div>
          <div>
            <div class="fx-ledger">
${ledgerHtml}
            </div>
            <div class="fx-apps-strip">
              <span class="fx-apps-label">${esc(h.appsLabelL)}</span>
              <span class="fx-apps-label">${esc(h.appsLabelR)}</span>
            </div>
          </div>
        </div>
        <div class="fx-app-grid" style="margin-bottom:40px">
${appsHtml}
        </div>
        <div class="fx-cert-strip">
${certsHtml}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="selection-guide">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(h.stepsEyebrow)}</p>
            <h2 class="fx-h2">${esc(h.stepsTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(h.stepsDesc)}</p>
        </div>
        <div class="fx-step-grid fx-step-grid--four">
${stepsHtml}
        </div>
      </div>
    </section>
    <section class="fx-rfq" id="rfq">
      <div class="fx-shell fx-rfq-grid">
        <div class="fx-rfq-copy">
          <p class="fx-eyebrow">${esc(h.rfqEyebrow)}</p>
          <h2 class="fx-h2">${esc(h.rfqTitle)}</h2>
          <p>${esc(h.rfqDesc)}</p>
          <div class="fx-contact-list">
            <div class="fx-contact-item">
              <div class="fx-contact-label">${esc(h.contactLabels.phone)}</div>
              <a class="fx-contact-value" href="tel:+8675581785561">+86 755 8178 5561</a>
            </div>
            <div class="fx-contact-item">
              <div class="fx-contact-label">${esc(h.contactLabels.email)}</div>
              <a class="fx-contact-value" href="mailto:szxyhx@163.com">szxyhx@163.com</a>
            </div>
            <div class="fx-contact-item">
              <div class="fx-contact-label">${esc(h.contactLabels.factory)}</div>
              <div class="fx-contact-value fx-contact-value--sans">${esc(h.addressText)}</div>
            </div>
          </div>
        </div>
${renderForm(L, false)}
      </div>
    </section>
  </main>
${renderFooter(L)}`;
}

function renderProducts(L) {
  const p = L.products;
  const ui = NAV_MENUS[L.slug].ui;
  const arrow = L.dir === "rtl" ? "←" : "→";
  const seriesSlugs = ["cf", "mf", "mof", "knp", "nknp", "rxm", "cr"];

  const cardsHtml = seriesSlugs
    .map((slug) => {
      const meta = PRODUCT_META[slug];
      const row = L.seriesRows.find((r) => r.id === `series-${slug}`);
      const cardData = p.cards.find((c) => c.img === meta.img);
      const detailHref = ROUTE_MAP[`product-${slug}`][L.slug];
      const desc = cardData ? cardData.desc : `${row.construction} · ${row.power} · ${row.resistance}`;
      const tags = cardData ? cardData.tags : [row.power, row.resistance, row.tol.split(";")[0]];
      const tagsHtml = tags.map((t) => `<span>${esc(t)}</span>`).join("");
      return `          <article class="fx-product-card" data-cat="${esc(meta.cat)}">
            <div class="fx-product-media fx-product-media--render">
              <img src="../assets/images/${esc(meta.img)}" alt="${esc(row.name)}" width="${meta.w}" height="${meta.h}" loading="lazy" decoding="async">
              <span class="fx-product-badge">${esc(meta.code)}</span>
            </div>
            <div class="fx-product-body">
              <div class="fx-product-meta">${esc(row.code)}</div>
              <h3>${esc(row.name)}</h3>
              <p>${esc(desc)}</p>
              <div class="fx-product-tags">${tagsHtml}</div>
              <div class="fx-product-actions">
                <a class="fx-product-spec-link" href="${detailHref}">${esc(ui.viewDetail)}</a>
                <a class="fx-product-link" href="contact.html?product=${esc(meta.prodQuery)}#inquiry"><span>${esc(p.quoteBtn)}</span><span aria-hidden="true">${arrow}</span></a>
              </div>
            </div>
          </article>`;
    })
    .join("\n");

  const compareHtml = p.compareCards
    .map(
      ([kicker, title, desc]) => `          <article class="fx-card">
            <div class="fx-card-kicker">${esc(kicker)}</div>
            <h3>${esc(title)}</h3>
            <p>${esc(desc)}</p>
          </article>`
    )
    .join("\n");

  return `${renderHead(L, "products", { title: p.title, description: p.description, breadcrumbLabel: L.nav.products })}
<body class="flagship-page">
${renderHeader(L, "products", "index.html")}
  <main id="main-content" class="fx-page-main">
    <section class="fx-page-hero">
      <div class="fx-shell">
        <nav class="fx-breadcrumbs" aria-label="Breadcrumb">
          <a href="index.html">${esc(L.nav.home)}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(L.nav.products)}</span>
        </nav>
        <div class="fx-page-hero-grid">
          <div>
            <p class="fx-eyebrow">${esc(p.eyebrow)}</p>
            <h1 class="fx-page-title">${esc(p.h1a)} <em>${esc(p.h1b)}</em></h1>
          </div>
          <p class="fx-page-lede">${esc(p.lede)}</p>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="products">
      <div class="fx-shell">
        <h2 class="sr-only">${esc(L.nav.products)}</h2>
        <div class="fx-product-toolbar">
          <div class="fx-filter-row" role="group" aria-label="${esc(p.eyebrow)}"><button class="fx-filter-btn is-active" type="button" data-fx-product-filter="all" aria-pressed="true">${esc(ui.filterAll)}</button><button class="fx-filter-btn" type="button" data-fx-product-filter="film" aria-pressed="false">${esc(p.filters.film)}</button><button class="fx-filter-btn" type="button" data-fx-product-filter="wirewound" aria-pressed="false">${esc(p.filters.wirewound)}</button><button class="fx-filter-btn" type="button" data-fx-product-filter="power" aria-pressed="false">${esc(L.home.filters.power)}</button></div>
          <div class="fx-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5" stroke-linecap="round"/></svg>
            <input id="fx-product-search" type="text" placeholder="${esc(p.searchPh)}" aria-label="${esc(p.searchPh)}">
          </div>
        </div>
        <p class="fx-product-count"><span id="fx-product-count">7</span> ${esc(p.countSuffix)}</p>
        <div class="fx-product-grid" id="fx-product-grid">
${cardsHtml}
        </div>
        <div class="fx-product-empty" id="fx-product-empty" hidden>${esc(p.empty)}</div>
        <div class="fx-oem-banner">
          <div>
            <p class="fx-eyebrow" style="color:var(--copper-on-dark)">${esc(ui.oemEyebrow)}</p>
            <h2>${esc(ui.oemTitle)}</h2>
            <p>${esc(ui.oemDesc)}</p>
            <div class="fx-hero-actions" style="margin-top:24px">
              <a class="fx-btn fx-btn--primary" href="${ROUTE_MAP["product-forming"][L.slug]}"><span>${esc(ui.oemCta)}</span><span aria-hidden="true">${arrow}</span></a>
              <a class="fx-btn fx-btn--ghost" href="contact.html?product=forming#inquiry">${esc(p.quoteBtn)}</a>
            </div>
          </div>
          <div class="fx-oem-banner-media">
            <img src="../assets/images/factory-taping.webp" alt="${esc(ui.oemTitle)}" width="800" height="533" loading="lazy" decoding="async">
          </div>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(p.compareEyebrow)}</p>
            <h2 class="fx-h2">${esc(p.compareTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(p.compareDesc)}</p>
        </div>
        <div class="fx-card-grid">
${compareHtml}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-cta-panel">
          <div>
            <h2>${esc(p.ctaTitle)}</h2>
            <p>${esc(p.ctaDesc)}</p>
          </div>
          <div class="fx-cta-actions">
            <a class="fx-btn fx-btn--primary" href="contact.html#inquiry">${esc(p.ctaPrimary)}</a>
            <a class="fx-btn fx-btn--ghost" href="technical-data.html">${esc(p.ctaSecondary)}</a>
          </div>
        </div>
      </div>
    </section>
  </main>
${renderFooter(L)}`;
}

function renderTechnical(L) {
  const t = L.technical;
  const h = L.home;
  const q = L.quality;
  const arrow = L.dir === "rtl" ? "←" : "→";
  const th = h.tableHeads.slice(0, 6);

  const mainRowsHtml = L.seriesRows
    .map((r) => {
      const pSlug = seriesSlugFromId(r.id);
      const detailHref = ROUTE_MAP[`product-${pSlug}`][L.slug];
      return `              <tr id="${esc(r.id)}">
                <td><a class="fx-series-link" href="${detailHref}"><span class="fx-code">${esc(r.code)}</span><div class="fx-row-name">${esc(r.name)}</div></a></td>
                <td data-label="${esc(th[1])}">${esc(r.construction)}</td>
                <td class="fx-mono" data-label="${esc(th[2])}">${esc(r.power)}</td>
                <td class="fx-mono" data-label="${esc(th[3])}">${esc(r.resistance)}</td>
                <td class="fx-mono-muted" data-label="${esc(th[4])}">${esc(r.tol)}</td>
                <td data-label="${esc(th[5])}">${esc(r.pack)}</td>
              </tr>`;
    })
    .join("\n");

  const knpRowsHtml = t.knpRows
    .map(
      ([pw, res, ins, tol]) => `                    <tr><td><span class="fx-code">${esc(pw)}</span></td><td class="fx-mono" data-label="${esc(t.knpHeads[1])}">${esc(res)}</td><td class="fx-mono" data-label="${esc(t.knpHeads[2])}">${esc(ins)}</td><td class="fx-mono-muted" data-label="${esc(t.knpHeads[3])}">${esc(tol)}</td></tr>`
    )
    .join("\n");

  const crBulletsHtml = t.crBullets.map((b) => `                <li>${esc(b)}</li>`).join("\n");

  const formingCardsHtml = h.formingCards
    .map(
      ([kicker, title, desc]) => `          <article class="fx-card">
            <div class="fx-card-kicker">${esc(kicker)}</div>
            <h3>${esc(title)}</h3>
            <p>${esc(desc)}</p>
          </article>`
    )
    .join("\n");

  const equipFactsHtml = q.equipRows
    .map(
      ([name, total, dist]) => `          <div class="fx-fact">
            <div class="fx-fact-value">${esc(total)}</div>
            <div class="fx-fact-label">${esc(name)}</div>
            <p>${esc(dist)}</p>
          </div>`
    )
    .join("\n");

  const labSummaryHtml = q.labSummary
    .map(
      ([kicker, title, desc]) => `          <article class="fx-card">
            <div class="fx-card-kicker">${esc(kicker)}</div>
            <h3>${esc(title)}</h3>
            <p>${esc(desc)}</p>
          </article>`
    )
    .join("\n");

  return `${renderHead(L, "technical", { title: t.title, description: t.description, breadcrumbLabel: L.nav.technical })}
<body class="flagship-page">
${renderHeader(L, "technical", "index.html")}
  <main id="main-content" class="fx-page-main">
    <section class="fx-page-hero">
      <div class="fx-shell">
        <nav class="fx-breadcrumbs" aria-label="Breadcrumb">
          <a href="index.html">${esc(L.nav.home)}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(L.nav.technical)}</span>
        </nav>
        <div class="fx-page-hero-grid">
          <div>
            <p class="fx-eyebrow">${esc(t.eyebrow)}</p>
            <h1 class="fx-page-title">${esc(t.h1a)} <em>${esc(t.h1b)}</em></h1>
          </div>
          <p class="fx-page-lede">${esc(t.lede)}</p>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="spec-table">
      <div class="fx-shell">
        <div class="fx-prose">
          <p>${esc(t.intro1)}</p>
          <p>${esc(t.intro2)}</p>
          <h2>${esc(t.mainTableH2)}</h2>
        </div>
        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>${esc(t.mainTableCaption)}</caption>
              <thead><tr>${th.map((col) => `<th>${esc(col)}</th>`).join("")}</tr></thead>
              <tbody>
${mainRowsHtml}
              </tbody>
            </table>
          </div>
        </div>
        <p class="fx-table-note">${esc(h.selectorNote)}</p>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="knp-table">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(t.knpEyebrow)}</p>
            <h2 class="fx-h2">${esc(t.knpTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(t.knpDesc)}</p>
        </div>
        <div class="fx-two-grid">
          <div>
            <div class="fx-table-wrap">
              <div class="fx-table-scroll">
                <table class="fx-table fx-table--responsive">
                  <caption>${esc(t.knpCaption)}</caption>
                  <thead><tr>${t.knpHeads.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
                  <tbody>
${knpRowsHtml}
                  </tbody>
                </table>
              </div>
            </div>
            <div class="fx-callout">
              <strong>${esc(t.nknpCalloutTitle)}</strong> ${esc(t.nknpCalloutBody)}
            </div>
          </div>
          <div id="cr-cement">
            <div class="fx-card" style="height:100%">
              <div class="fx-card-kicker">${esc(t.crKicker)}</div>
              <h3>${esc(t.crTitle)}</h3>
              <p>${esc(t.crIntro)}</p>
              <ul class="fx-check-list">
${crBulletsHtml}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="derating">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(t.deratingEyebrow)}</p>
            <h2 class="fx-h2">${esc(t.deratingTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(t.deratingDesc)}</p>
        </div>
        <div class="fx-diagram-box">
          <img src="../assets/images/derating-curve.svg" alt="${esc(t.deratingTitle)}" width="960" height="320" loading="lazy" decoding="async">
          <p class="fx-diagram-caption">${esc(t.deratingCaption)}</p>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="forming-packaging">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(h.formingEyebrow)}</p>
            <h2 class="fx-h2">${esc(h.formingTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(h.formingDesc)}</p>
        </div>
        <div class="fx-diagram-box">
          <img src="../assets/images/forming-guide.svg" alt="${esc(h.formingTitle)}" width="960" height="260" loading="lazy" decoding="async">
          <p class="fx-diagram-caption">${esc(h.formingCaption)}</p>
        </div>
        <div class="fx-four-grid">
${formingCardsHtml}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(q.equipEyebrow)}</p>
            <h2 class="fx-h2">${esc(q.equipTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(q.equipDesc)}</p>
        </div>
        <div class="fx-fact-grid">
${equipFactsHtml}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(q.labEyebrow)}</p>
            <h2 class="fx-h2">${esc(q.labTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(q.labDesc)}</p>
        </div>
        <div class="fx-card-grid">
${labSummaryHtml}
        </div>
        <div class="fx-prose">
          <h2>${esc(t.howToTitle)}</h2>
          <p>${esc(t.howToBody)}</p>
        </div>
        <p class="fx-section-action"><a href="quality.html"><span>${esc(t.ctaSecondary)}</span><span aria-hidden="true">${arrow}</span></a></p>
      </div>
    </section>
    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-cta-panel">
          <div>
            <h2>${esc(t.ctaTitle)}</h2>
            <p>${esc(t.ctaDesc)}</p>
          </div>
          <div class="fx-cta-actions">
            <a class="fx-btn fx-btn--primary" href="contact.html#inquiry">${esc(t.ctaPrimary)}</a>
            <a class="fx-btn fx-btn--ghost" href="quality.html">${esc(t.ctaSecondary)}</a>
          </div>
        </div>
      </div>
    </section>
  </main>
${renderFooter(L)}`;
}

function renderQuality(L) {
  const q = L.quality;
  const t = L.technical;

  const principlesHtml = q.principles
    .map(
      ([kicker, title, desc]) => `          <article class="fx-card">
            <div class="fx-card-kicker">${esc(kicker)}</div>
            <h3>${esc(title)}</h3>
            <p>${esc(desc)}</p>
          </article>`
    )
    .join("\n");

  const stepsHtml = q.processSteps
    .map(
      ([idx, title, desc]) => `          <article class="fx-step">
            <span class="fx-step-index">${esc(idx)}</span>
            <h3>${esc(title)}</h3>
            <p>${esc(desc)}</p>
          </article>`
    )
    .join("\n");

  const equipFactsHtml = q.equipRows
    .map(
      ([name, total, dist]) => `          <div class="fx-fact">
            <div class="fx-fact-value">${esc(total)}</div>
            <div class="fx-fact-label">${esc(name)}</div>
            <p>${esc(dist)}</p>
          </div>`
    )
    .join("\n");

  const equipRowsHtml = q.equipRows
    .map(
      ([name, total, dist, util]) =>
        `                <tr><td><span class="fx-code">${esc(name)}</span></td><td class="fx-mono" data-label="${esc(q.equipHeads[1])}">${esc(total)}</td><td data-label="${esc(q.equipHeads[2])}">${esc(dist)}</td><td data-label="${esc(q.equipHeads[3])}">${esc(util)}</td></tr>`
    )
    .join("\n");

  const labSummaryHtml = q.labSummary
    .map(
      ([kicker, title, desc]) => `          <article class="fx-card">
            <div class="fx-card-kicker">${esc(kicker)}</div>
            <h3>${esc(title)}</h3>
            <p>${esc(desc)}</p>
          </article>`
    )
    .join("\n");

  const labItemsHtml = q.labItems
    .map(
      ([num, title, desc]) =>
        `          <div class="fx-lab-item"><span class="fx-lab-num">${esc(num)}</span><div><strong>${esc(title)}</strong><span>${esc(desc)}</span></div></div>`
    )
    .join("\n");

  const certCardsHtml = q.certCards
    .map(
      ([kicker, title, desc]) => `          <article class="fx-card">
            <div class="fx-card-kicker">${esc(kicker)}</div>
            <h3>${esc(title)}</h3>
            <p>${esc(desc)}</p>
          </article>`
    )
    .join("\n");

  const rh = q.rxmHeads;
  const rxmRowsHtml = RXM_ROWS.map(
    ([model, power, len, dia, cap, pack]) => `              <tr>
                <td><span class="fx-code">${esc(model)}</span></td>
                <td class="fx-mono" data-label="${esc(rh[1])}">${esc(power)}</td>
                <td class="fx-mono" data-label="${esc(rh[2])}">${esc(len)}</td>
                <td class="fx-mono" data-label="${esc(rh[3])}">${esc(dia)}</td>
                <td class="fx-mono" data-label="${esc(rh[4])}">${esc(cap)}</td>
                <td class="fx-mono" data-label="${esc(rh[5])}">${esc(pack)}</td>
              </tr>`
  ).join("\n");

  return `${renderHead(L, "quality", { title: q.title, description: q.description, breadcrumbLabel: L.nav.quality })}
<body class="flagship-page">
${renderHeader(L, "quality", "index.html")}
  <main id="main-content" class="fx-page-main">
    <section class="fx-page-hero">
      <div class="fx-shell">
        <nav class="fx-breadcrumbs" aria-label="Breadcrumb">
          <a href="index.html">${esc(L.nav.home)}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(L.nav.quality)}</span>
        </nav>
        <div class="fx-page-hero-grid">
          <div>
            <p class="fx-eyebrow">${esc(q.eyebrow)}</p>
            <h1 class="fx-page-title">${esc(q.h1a)} <em>${esc(q.h1b)}</em></h1>
          </div>
          <p class="fx-page-lede">${esc(q.lede)}</p>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(q.principlesEyebrow)}</p>
            <h2 class="fx-h2">${esc(q.principlesTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(q.principlesDesc)}</p>
        </div>
        <div class="fx-card-grid">
${principlesHtml}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="process">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(q.processEyebrow)}</p>
            <h2 class="fx-h2">${esc(q.processTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(q.processDesc)}</p>
        </div>
        <div class="fx-step-grid fx-step-grid--four">
${stepsHtml}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="equipment">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(q.equipEyebrow)}</p>
            <h2 class="fx-h2">${esc(q.equipTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(q.equipDesc)}</p>
        </div>
        <div class="fx-fact-grid">
${equipFactsHtml}
        </div>
        <div class="fx-table-wrap" style="margin-top:28px">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>${esc(q.equipCaption)}</caption>
              <thead><tr>${q.equipHeads.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>
${equipRowsHtml}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="lab">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(q.labEyebrow)}</p>
            <h2 class="fx-h2">${esc(q.labTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(q.labDesc)}</p>
        </div>
        <div class="fx-card-grid">
${labSummaryHtml}
        </div>
        <div class="fx-lab-grid" aria-label="${esc(q.labEyebrow)}">
${labItemsHtml}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="certifications">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(q.certEyebrow)}</p>
            <h2 class="fx-h2">${esc(q.certTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(q.certDesc)}</p>
        </div>
        <div class="fx-card-grid">
${certCardsHtml}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="rxm-reference">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(q.rxmEyebrow)}</p>
            <h2 class="fx-h2">${esc(q.rxmTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(q.rxmDesc)}</p>
        </div>
        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>RXM 0207 / 0309 / 0410 / 0411</caption>
              <thead><tr>${rh.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>
${rxmRowsHtml}
              </tbody>
            </table>
          </div>
        </div>
        <p class="fx-table-note">${esc(q.rxmNote)}</p>
      </div>
    </section>
    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-cta-panel">
          <div>
            <h2>${esc(t.ctaTitle)}</h2>
            <p>${esc(t.ctaDesc)}</p>
          </div>
          <div class="fx-cta-actions">
            <a class="fx-btn fx-btn--primary" href="contact.html#inquiry">${esc(t.ctaPrimary)}</a>
            <a class="fx-btn fx-btn--ghost" href="technical-data.html">${esc(L.nav.technical)}</a>
          </div>
        </div>
      </div>
    </section>
  </main>
${renderFooter(L)}`;
}

function renderAbout(L) {
  const a = L.about;
  const arrow = L.dir === "rtl" ? "←" : "→";

  const tenetsHtml = a.tenets
    .map(([k, v]) => `          <div class="fx-tenet-item"><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`)
    .join("\n");

  const factsHtml = a.facts
    .map(
      ([val, small, lbl, desc]) => `          <div class="fx-fact">
            <div class="fx-fact-value">${esc(val)}<small>${esc(small)}</small></div>
            <div class="fx-fact-label">${esc(lbl)}</div>
            <p>${esc(desc)}</p>
          </div>`
    )
    .join("\n");

  const milestonesHtml = a.milestones
    .map(
      ([yr, title, desc]) => `          <article class="fx-timeline-item">
            <div class="fx-timeline-year">${esc(yr)}</div>
            <h3>${esc(title)}</h3>
            <p>${esc(desc)}</p>
          </article>`
    )
    .join("\n");

  const valuesHtml = a.values
    .map(
      ([kicker, title, desc]) => `          <article class="fx-card">
            <div class="fx-card-kicker">${esc(kicker)}</div>
            <h3>${esc(title)}</h3>
            <p>${esc(desc)}</p>
          </article>`
    )
    .join("\n");

  const appsHtml = L.home.apps
    .map(
      ([kicker, title, desc, series]) => `          <article class="fx-app-card">
            <div class="fx-app-kicker">${esc(kicker)}</div>
            <h3>${esc(title)}</h3>
            <p>${esc(desc)}</p>
            <p class="fx-app-series">${esc(series)}</p>
          </article>`
    )
    .join("\n");

  const galleryHtml = a.galleryCaptions
    .map(
      (cap, i) => `          <figure class="fx-gallery-item">
            <img src="../assets/images/${GALLERY_IMAGES[i]}" alt="${esc(cap)}" width="800" height="533" loading="lazy" decoding="async">
            <figcaption>${esc(cap)}</figcaption>
          </figure>`
    )
    .join("\n");

  return `${renderHead(L, "about", { title: a.title, description: a.description, pageType: "AboutPage", breadcrumbLabel: L.nav.about })}
<body class="flagship-page">
${renderHeader(L, "about", "index.html")}
  <main id="main-content" class="fx-page-main">
    <section class="fx-page-hero">
      <div class="fx-shell">
        <nav class="fx-breadcrumbs" aria-label="Breadcrumb">
          <a href="index.html">${esc(L.nav.home)}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(L.nav.about)}</span>
        </nav>
        <div class="fx-page-hero-grid">
          <div>
            <p class="fx-eyebrow">${esc(a.eyebrow)}</p>
            <h1 class="fx-page-title">${esc(a.h1a)} <em>${esc(a.h1b)}</em></h1>
          </div>
          <p class="fx-page-lede">${esc(a.lede)}</p>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(a.eyebrow)}</p>
            <h2 class="fx-h2">${esc(a.storyTitle)}</h2>
          </div>
        </div>
        <div class="fx-prose">
          <p>${esc(a.storyP1)}</p>
          <p>${esc(a.storyP2)}</p>
          <p>${esc(a.storyP3)}</p>
        </div>
        <div class="fx-tenet-bar">
${tenetsHtml}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(a.factsEyebrow)}</p>
            <h2 class="fx-h2">${esc(a.factsTitle)}</h2>
          </div>
        </div>
        <div class="fx-fact-grid">
${factsHtml}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(a.milestonesEyebrow)}</p>
            <h2 class="fx-h2">${esc(a.milestonesTitle)}</h2>
          </div>
        </div>
        <div class="fx-timeline">
${milestonesHtml}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(a.valuesEyebrow)}</p>
            <h2 class="fx-h2">${esc(a.valuesTitle)}</h2>
          </div>
        </div>
        <div class="fx-card-grid">
${valuesHtml}
        </div>
        <p class="fx-section-action"><a href="quality.html"><span>${esc(a.valuesAction)}</span><span aria-hidden="true">${arrow}</span></a></p>
      </div>
    </section>
    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(a.appsEyebrow)}</p>
            <h2 class="fx-h2">${esc(a.appsTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(a.appsDesc)}</p>
        </div>
        <div class="fx-app-grid">
${appsHtml}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(a.galleryEyebrow)}</p>
            <h2 class="fx-h2">${esc(a.galleryTitle)}</h2>
          </div>
        </div>
        <div class="fx-gallery-grid">
${galleryHtml}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-cta-panel">
          <div>
            <h2>${esc(a.ctaTitle)}</h2>
            <p>${esc(a.ctaDesc)}</p>
          </div>
          <div class="fx-cta-actions">
            <a class="fx-btn fx-btn--primary" href="contact.html#inquiry">${esc(a.ctaPrimary)}</a>
            <a class="fx-btn fx-btn--ghost" href="products.html">${esc(a.ctaSecondary)}</a>
          </div>
        </div>
      </div>
    </section>
  </main>
${renderFooter(L)}`;
}

function renderContact(L) {
  const c = L.contact;
  const h = L.home;

  const cardsHtml = c.cards
    .map((card) => {
      const mainText = L.dir === "rtl" ? card.main.replace(/→/g, "←") : card.main;
      const mainNode = card.href
        ? `<a class="fx-contact-main" href="${esc(card.href)}">${esc(mainText)}</a>`
        : `<strong>${esc(mainText)}</strong>`;
      return `          <article class="fx-contact-card">
            <div class="fx-contact-label">${esc(card.label)}</div>
            ${mainNode}
            <span class="fx-contact-sub">${esc(card.sub)}</span>
          </article>`;
    })
    .join("\n");

  const checklistHtml = c.checklist.map((item) => `          <li>${esc(item)}</li>`).join("\n");

  return `${renderHead(L, "contact", { title: c.title, description: c.description, pageType: "ContactPage", breadcrumbLabel: L.nav.contact })}
<body class="flagship-page">
${renderHeader(L, "contact", "index.html")}
  <main id="main-content" class="fx-page-main">
    <section class="fx-page-hero">
      <div class="fx-shell">
        <nav class="fx-breadcrumbs" aria-label="Breadcrumb">
          <a href="index.html">${esc(L.nav.home)}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(L.nav.contact)}</span>
        </nav>
        <div class="fx-page-hero-grid">
          <div>
            <p class="fx-eyebrow">${esc(c.eyebrow)}</p>
            <h1 class="fx-page-title">${esc(c.h1a)} <em>${esc(c.h1b)}</em></h1>
          </div>
          <p class="fx-page-lede">${esc(c.lede)}</p>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-contact-grid">
${cardsHtml}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="inquiry">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(h.rfqEyebrow)}</p>
            <h2 class="fx-h2">${esc(h.rfqTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(h.rfqDesc)}</p>
        </div>
${renderForm(L, true)}
      </div>
    </section>
    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(c.checklistEyebrow)}</p>
            <h2 class="fx-h2">${esc(c.checklistTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(c.checklistDesc)}</p>
        </div>
        <ul class="fx-check-list">
${checklistHtml}
        </ul>
      </div>
    </section>
  </main>
${renderFooter(L)}`;
}

/**
 * Render one dedicated product/service detail page for any of the 9 languages.
 */
function renderProductDetail(L, pSlug) {
  const meta = PRODUCT_META[pSlug];
  const m = NAV_MENUS[L.slug];
  const ui = m.ui;
  const arrow = L.dir === "rtl" ? "←" : "→";
  const pageKey = `product-${pSlug}`;
  const assetPrefix = L.slug === "zh" ? "../" : "../../";
  const contactUrl = ROUTE_MAP.contact[L.slug];
  const productsUrl = ROUTE_MAP.products[L.slug];
  const techUrl = ROUTE_MAP.technical[L.slug];
  const isZhEn = L.slug === "zh" || L.slug === "en";

  const row = pSlug !== "forming" ? L.seriesRows.find((r) => r.id === `series-${pSlug}`) : null;
  const customCopy = PRODUCT_COPY[L.slug]?.[pSlug];

  let titleText;
  let leadText;
  let kpis;
  let highlights;

  if (customCopy) {
    titleText = customCopy.title;
    leadText = customCopy.lead;
    highlights = customCopy.highlights;
  } else {
    titleText = pSlug === "forming" ? ui.oemTitle : m.productsItems[pSlug][0];
    const cardMatch = pSlug === "forming"
      ? { desc: ui.oemDesc }
      : L.products.cards.find((c) => c.img === meta.img);
    leadText = cardMatch ? cardMatch.desc : (row ? `${row.construction} · ${row.power} · ${row.resistance}` : ui.oemDesc);
    highlights = pSlug === "forming"
      ? L.home.formingCards.slice(0, 3)
      : L.products.compareCards;
  }

  if (pSlug === "forming") {
    kpis = ["24 Units", "M / F / FK", "T52 / F Sleeve", "B/P · T · FBT"];
  } else {
    kpis = [row.power, row.resistance, row.tol, row.pack];
  }

  const pageTitle = `${titleText} | ${L.brandName}`;
  const kpiHtml = kpis
    .map((val, i) => `            <div class="fx-pd-kpi"><span>${esc(ui.kpiLabels[i])}</span><strong>${esc(val)}</strong></div>`)
    .join("\n");

  const badgesHtml = meta.badges.map((b) => `<span>${esc(b)}</span>`).join("");

  // Build focused series-specific technical detail section
  let specSectionInner = "";
  if (pSlug === "knp") {
    const kh = isZhEn ? L.knpHeads : L.technical.knpHeads;
    const kr = isZhEn ? L.knpRows : L.technical.knpRows;
    specSectionInner = `        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>KNP / RX21</caption>
              <thead><tr>${kh.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>
${kr.map(([pw, res, ins, tol]) => `                <tr><td><span class="fx-code">${esc(pw)}</span></td><td class="fx-mono" data-label="${esc(kh[1])}">${esc(res)}</td><td class="fx-mono" data-label="${esc(kh[2])}">${esc(ins)}</td><td class="fx-mono-muted" data-label="${esc(kh[3])}">${esc(tol)}</td></tr>`).join("\n")}
              </tbody>
            </table>
          </div>
        </div>`;
  } else if (pSlug === "rxm") {
    const rh = isZhEn ? L.rxmHeads : L.quality.rxmHeads;
    const rnote = isZhEn ? L.rxmNote : L.quality.rxmNote;
    const dcap = isZhEn ? L.deratingCaption : L.technical.deratingCaption;
    specSectionInner = `        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>RXM 0207 / 0309 / 0410 / 0411</caption>
              <thead><tr>${rh.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>
${RXM_ROWS.map(([model, pw, len, dia, cap, pack]) => `                <tr><td><span class="fx-code">${esc(model)}</span></td><td class="fx-mono" data-label="${esc(rh[1])}">${esc(pw)}</td><td class="fx-mono" data-label="${esc(rh[2])}">${esc(len)}</td><td class="fx-mono" data-label="${esc(rh[3])}">${esc(dia)}</td><td class="fx-mono" data-label="${esc(rh[4])}">${esc(cap)}</td><td class="fx-mono" data-label="${esc(rh[5])}">${esc(pack)}</td></tr>`).join("\n")}
              </tbody>
            </table>
          </div>
        </div>
        <p class="fx-table-note">${esc(rnote)}</p>
        <div class="fx-diagram-box">
          <img src="${assetPrefix}assets/images/derating-curve.svg" alt="RXM MELF derating curve" width="960" height="320" loading="lazy" decoding="async">
          <p class="fx-diagram-caption">${esc(dcap)}</p>
        </div>`;
  } else if (pSlug === "cr") {
    const ck = isZhEn ? L.crKicker : L.technical.crKicker;
    const ct = isZhEn ? L.crTitle : L.technical.crTitle;
    const ci = isZhEn ? L.crIntro : L.technical.crIntro;
    const cb = isZhEn ? L.crBullets : L.technical.crBullets;
    specSectionInner = `        <div class="fx-card">
          <div class="fx-card-kicker">${esc(ck)}</div>
          <h3>${esc(ct)}</h3>
          <p>${esc(ci)}</p>
          <ul class="fx-check-list">
${cb.map((b) => `            <li>${esc(b)}</li>`).join("\n")}
          </ul>
        </div>`;
  } else if (pSlug === "forming") {
    const fcap = isZhEn ? L.formingCaption : L.home.formingCaption;
    const fcards = isZhEn
      ? [
          ["01 · M / F / FK", L.slug === "zh" ? "卧式与立式成型" : "Horizontal & Vertical Bends", L.slug === "zh" ? "M 卧式、F 立式、FK 带内折防倾倒立式成型与青蛙腿成型。" : "M horizontal, F vertical, FK inner-kink anti-tilt, and frog-leg radial profiles."],
          ["02 · SLEEVING", L.slug === "zh" ? "绝缘套管专机 (8 台)" : "Insulated Sleeving (8 Units)", L.slug === "zh" ? "支持散装套管、T52 编带套管与 F 型立式套管，增强高压爬电防护。" : "Bulk sleeved, T52 taped sleeved, and F-type vertical sleeved builds."],
          ["03 · AXIAL & BULK", L.slug === "zh" ? "B/P 散装与 T 轴向编带" : "B/P Bulk & T Axial Tape", L.slug === "zh" ? "B/P 盒装适配打样与灵活排产，T 型轴向编带适配自动卧式插件机。" : "B/P boxes for prototyping and flexible kitting; T axial ammo tape for auto-insertion."],
          ["04 · FBT & REEL", L.slug === "zh" ? "FBT 立式编带与卷盘" : "FBT Radial & SMT Reel", L.slug === "zh" ? "FBT 立式编带覆盖 MF/RJ 1/2W–3W；RXM 晶圆采用压纹载带卷盘。" : "FBT radial tape for MF/RJ 1/2W–3W; embossed carrier reel for RXM MELF."]
        ]
      : L.home.formingCards;
    specSectionInner = `        <div class="fx-diagram-box" style="margin-top:0">
          <img src="${assetPrefix}assets/images/forming-guide.svg" alt="${esc(titleText)}" width="960" height="260" loading="lazy" decoding="async">
          <p class="fx-diagram-caption">${esc(fcap)}</p>
        </div>
        <div class="fx-four-grid">
${fcards.map(([k, t, d]) => `          <article class="fx-card"><div class="fx-card-kicker">${esc(k)}</div><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("\n")}
        </div>`;
  } else {
    // Focused single-series summary table (+ derating curve for CF/MF)
    const dcap = isZhEn ? L.deratingCaption : L.technical.deratingCaption;
    specSectionInner = `        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>${esc(row.code)} — ${esc(row.name)}</caption>
              <thead><tr><th>${esc(ui.kpiLabels[0])}</th><th>${esc(ui.kpiLabels[1])}</th><th>${esc(ui.kpiLabels[2])}</th><th>${esc(ui.kpiLabels[3])}</th></tr></thead>
              <tbody>
                <tr>
                  <td class="fx-mono" data-label="${esc(ui.kpiLabels[0])}">${esc(row.power)}</td>
                  <td class="fx-mono" data-label="${esc(ui.kpiLabels[1])}">${esc(row.resistance)}</td>
                  <td class="fx-mono-muted" data-label="${esc(ui.kpiLabels[2])}">${esc(row.tol)}</td>
                  <td data-label="${esc(ui.kpiLabels[3])}">${esc(row.pack)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>${meta.diagram === "derating" ? `\n        <div class="fx-diagram-box">\n          <img src="${assetPrefix}assets/images/derating-curve.svg" alt="${esc(titleText)}" width="960" height="320" loading="lazy" decoding="async">\n          <p class="fx-diagram-caption">${esc(dcap)}</p>\n        </div>` : ""}`;
  }

  const highlightsHtml = highlights
    .map(([k, t, d]) => `          <article class="fx-card"><div class="fx-card-kicker">${esc(k)}</div><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`)
    .join("\n");

  const relatedHtml = meta.related
    .map((relSlug) => {
      const rm = PRODUCT_META[relSlug];
      const relHref = ROUTE_MAP[`product-${relSlug}`][L.slug];
      const relTitle = relSlug === "forming" ? m.oemFootTitle : m.productsItems[relSlug][0];
      const relSub = relSlug === "forming" ? m.oemFootSub : m.productsItems[relSlug][1];
      return `          <article class="fx-product-card">
            <div class="fx-product-media ${rm.render ? "fx-product-media--render" : ""}">
              <img src="${assetPrefix}assets/images/${esc(rm.img)}" alt="${esc(relTitle)}" width="${rm.w}" height="${rm.h}" loading="lazy" decoding="async">
              <span class="fx-product-badge">${esc(rm.code)}</span>
            </div>
            <div class="fx-product-body">
              <h3>${esc(relTitle)}</h3>
              <p>${esc(relSub)}</p>
              <div class="fx-product-actions">
                <a class="fx-product-link" href="${relHref}"><span>${esc(ui.viewDetail)}</span><span aria-hidden="true">${arrow}</span></a>
              </div>
            </div>
          </article>`;
    })
    .join("\n");

  return `${renderHead(L, pageKey, {
    title: pageTitle,
    description: leadText,
    breadcrumbLabel: meta.code,
    parentBreadcrumb: { name: L.nav.products, url: productsUrl },
    assetPrefix,
    productSchema: { name: titleText, description: leadText, image: meta.img, code: meta.code }
  })}
<body class="flagship-page">
${renderHeader(L, pageKey)}
  <main id="main-content" class="fx-page-main">
    <section class="fx-pd-hero">
      <div class="fx-shell">
        <nav class="fx-breadcrumbs" aria-label="Breadcrumb">
          <a href="${ROUTE_MAP.home[L.slug]}">${esc(L.nav.home)}</a><span aria-hidden="true">/</span><a href="${productsUrl}">${esc(L.nav.products)}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(meta.code)}</span>
        </nav>
        <div class="fx-pd-grid">
          <div class="fx-pd-stage ${meta.render ? "" : "fx-pd-stage--photo"}">
            <img src="${assetPrefix}assets/images/${esc(meta.img)}" alt="${esc(titleText)}" width="${meta.w}" height="${meta.h}" fetchpriority="high" decoding="async">
            <div class="fx-pd-badges">${badgesHtml}</div>
          </div>
          <div class="fx-pd-info">
            <p class="fx-eyebrow">${esc(meta.code)}</p>
            <h1>${esc(titleText)}</h1>
            <p class="fx-pd-lead">${esc(leadText)}</p>
            <div class="fx-pd-kpis">
${kpiHtml}
            </div>
            <div class="fx-pd-actions">
              <a class="fx-btn fx-btn--primary" href="${contactUrl}?product=${esc(meta.prodQuery)}#inquiry"><span>${esc(ui.quoteBtn)}</span><span aria-hidden="true">${arrow}</span></a>
              <a class="fx-btn fx-btn--ghost" href="${techUrl}">${esc(ui.requestSheet)}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="specs">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(ui.specsEyebrow)}</p>
            <h2 class="fx-h2">${esc(ui.specsTitle)}</h2>
          </div>
        </div>
${specSectionInner}
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="highlights">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(ui.highlightsEyebrow)}</p>
            <h2 class="fx-h2">${esc(ui.highlightsTitle)}</h2>
          </div>
        </div>
        <div class="fx-card-grid">
${highlightsHtml}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="related">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(ui.relatedEyebrow)}</p>
            <h2 class="fx-h2">${esc(ui.relatedTitle)}</h2>
          </div>
          <p class="fx-section-action" style="margin-top:0"><a href="${productsUrl}"><span>${esc(ui.backCatalog)}</span><span aria-hidden="true">${arrow}</span></a></p>
        </div>
        <div class="fx-card-grid">
${relatedHtml}
        </div>
      </div>
    </section>
  </main>
${renderFooter(L, assetPrefix)}`;
}

function generateLocales() {
  let coreCount = 0;
  for (const L of NEW_LOCALES) {
    const outDir = path.join(ROOT, L.slug);
    fs.mkdirSync(outDir, { recursive: true });
    const files = [
      ["index.html", renderHome(L)],
      ["products.html", renderProducts(L)],
      ["technical-data.html", renderTechnical(L)],
      ["quality.html", renderQuality(L)],
      ["about.html", renderAbout(L)],
      ["contact.html", renderContact(L)]
    ];
    for (const [name, content] of files) {
      fs.writeFileSync(path.join(outDir, name), content, "utf8");
      coreCount += 1;
    }
  }
  console.log(`Generated ${coreCount} localized core HTML pages across ${NEW_LOCALES.length} languages.`);
}

function generateProductPages() {
  let prodCount = 0;
  for (const L of ALL_LANGS) {
    const subDir = L.slug === "zh" ? "products" : path.join(L.slug, "products");
    const outDir = path.join(ROOT, subDir);
    fs.mkdirSync(outDir, { recursive: true });
    for (const pSlug of PRODUCT_SLUGS) {
      fs.writeFileSync(path.join(outDir, `${pSlug}.html`), renderProductDetail(L, pSlug), "utf8");
      prodCount += 1;
    }
  }
  console.log(`Generated ${prodCount} dedicated product detail pages across ${ALL_LANGS.length} languages.`);
}

const ROOT_PAGES = [
  { file: "zh.html", lang: "zh", pageKey: "home", updateHreflang: true },
  { file: "index.html", lang: "en", pageKey: "home", updateHreflang: true },
  { file: "products.html", lang: "zh", pageKey: "products", updateHreflang: true },
  { file: "products-en.html", lang: "en", pageKey: "products", updateHreflang: true },
  { file: "technical-data-zh.html", lang: "zh", pageKey: "technical", updateHreflang: true },
  { file: "technical-data.html", lang: "en", pageKey: "technical", updateHreflang: true },
  { file: "quality.html", lang: "zh", pageKey: "quality", updateHreflang: true },
  { file: "quality-en.html", lang: "en", pageKey: "quality", updateHreflang: true },
  { file: "about.html", lang: "zh", pageKey: "about", updateHreflang: true },
  { file: "about-us.html", lang: "en", pageKey: "about", updateHreflang: true },
  { file: "contact.html", lang: "zh", pageKey: "contact", updateHreflang: true },
  { file: "contact-us.html", lang: "en", pageKey: "contact", updateHreflang: true },
  { file: "terms-zh.html", lang: "zh", pageKey: "terms", updateHreflang: false },
  { file: "terms.html", lang: "en", pageKey: "terms", updateHreflang: false },
  { file: "404.html", lang: "en", pageKey: "notfound", updateHreflang: false }
];

function renderRootProductHubSection(langKey) {
  const L = langKey === "zh" ? ZH_META : EN_META;
  const ui = NAV_MENUS[langKey].ui;
  const isZh = langKey === "zh";
  const seriesSlugs = ["cf", "mf", "mof", "knp", "nknp", "rxm", "cr"];
  const cardsHtml = seriesSlugs
    .map((slug) => {
      const meta = PRODUCT_META[slug];
      const row = L.seriesRows.find((r) => r.id === `series-${slug}`);
      const copy = PRODUCT_COPY[langKey][slug];
      const detailHref = ROUTE_MAP[`product-${slug}`][langKey];
      const contactHref = `${ROUTE_MAP.contact[langKey]}?product=${meta.prodQuery}#inquiry`;
      const tagsHtml = meta.badges.slice(0, 3).map((t) => `<span>${esc(t)}</span>`).join("");
      return `          <article class="fx-product-card" data-cat="${esc(meta.cat)}">
            <div class="fx-product-media fx-product-media--render">
              <img src="assets/images/${esc(meta.img)}" alt="${esc(copy.title)}" width="${meta.w}" height="${meta.h}" loading="lazy" decoding="async">
              <span class="fx-product-badge">${esc(meta.code)}</span>
            </div>
            <div class="fx-product-body">
              <div class="fx-product-meta">${esc(row.code)}</div>
              <h3>${esc(row.name)}</h3>
              <p>${esc(copy.lead)}</p>
              <div class="fx-product-tags">${tagsHtml}</div>
              <div class="fx-product-actions">
                <a class="fx-product-spec-link" href="${detailHref}">${esc(ui.viewDetail)}</a>
                <a class="fx-product-link" href="${contactHref}"><span>${isZh ? "询价此系列" : "Request Quote"}</span><span aria-hidden="true">→</span></a>
              </div>
            </div>
          </article>`;
    })
    .join("\n");

  return `    <section class="fx-section fx-section--white" id="products">
      <div class="fx-shell">
        <h2 class="sr-only">${isZh ? "全部产品目录" : "Resistor product catalog"}</h2>
        <div class="fx-product-toolbar">
          <div class="fx-filter-row" role="group" aria-label="${isZh ? "产品筛选" : "Product filters"}"><button class="fx-filter-btn is-active" type="button" data-fx-product-filter="all" aria-pressed="true">${esc(ui.filterAll)}</button><button class="fx-filter-btn" type="button" data-fx-product-filter="film" aria-pressed="false">${isZh ? "膜式电阻" : "Film"}</button><button class="fx-filter-btn" type="button" data-fx-product-filter="wirewound" aria-pressed="false">${isZh ? "绕线电阻" : "Wirewound"}</button><button class="fx-filter-btn" type="button" data-fx-product-filter="power" aria-pressed="false">${isZh ? "MELF 与大功率" : "MELF & Power"}</button></div>
          <div class="fx-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5" stroke-linecap="round"/></svg>
            <input id="fx-product-search" type="text" placeholder="${isZh ? "搜索系列、阻值或功率..." : "Search series, ohms, wattage..."}">
          </div>
        </div>
        <p class="fx-product-count"><span id="fx-product-count">7</span> ${isZh ? "大核心系列" : "core series"}</p>
        <div class="fx-product-grid" id="fx-product-grid">
${cardsHtml}
        </div>
        <div class="fx-product-empty" id="fx-product-empty" hidden>${isZh ? "未找到匹配的产品系列。" : "No matching resistor series found."}</div>
        <div class="fx-oem-banner">
          <div>
            <p class="fx-eyebrow" style="color:var(--copper-on-dark)">${esc(ui.oemEyebrow)}</p>
            <h2>${esc(ui.oemTitle)}</h2>
            <p>${esc(ui.oemDesc)}</p>
            <div class="fx-hero-actions" style="margin-top:24px">
              <a class="fx-btn fx-btn--primary" href="${ROUTE_MAP["product-forming"][langKey]}"><span>${esc(ui.oemCta)}</span><span aria-hidden="true">→</span></a>
              <a class="fx-btn fx-btn--ghost" href="${ROUTE_MAP.contact[langKey]}?product=forming#inquiry">${isZh ? "咨询二次加工" : "Inquire Forming"}</a>
            </div>
          </div>
          <div class="fx-oem-banner-media">
            <img src="assets/images/factory-taping.webp" alt="${esc(ui.oemTitle)}" width="800" height="533" loading="lazy" decoding="async">
          </div>
        </div>
      </div>
    </section>`;
}

function patchRootPages() {
  for (const cfg of ROOT_PAGES) {
    const filePath = path.join(ROOT, cfg.file);
    let html = fs.readFileSync(filePath, "utf8");
    const L = cfg.lang === "zh" ? ZH_META : EN_META;

    // 1. Upgrade <nav id="primary-nav"> to multi-level dropdown navigation
    const navRe = /[ \t]*<nav class="fx-nav" id="primary-nav"[\s\S]*?<\/nav>/;
    if (!navRe.test(html)) throw new Error(`Could not find primary-nav in ${cfg.file}`);
    html = html.replace(navRe, renderMultiLevelNav(cfg.lang, L.nav, L.navLabel));

    // 2. Replace language switcher
    const switcher = renderLangSwitcher(cfg.pageKey, cfg.lang, L.langAria);
    const detailsRe = /[ \t]*<details class="fx-lang-switch">[\s\S]*?<\/details>/;
    const singleLinkRe = /[ \t]*<a class="fx-lang-link"[^>]*>[\s\S]*?<\/a>/;
    if (detailsRe.test(html)) html = html.replace(detailsRe, switcher);
    else if (singleLinkRe.test(html)) html = html.replace(singleLinkRe, switcher);
    else throw new Error(`Could not find language switch slot in ${cfg.file}`);

    // 3. Replace hreflang block on the 12 core bilingual pages
    if (cfg.updateHreflang) {
      const hreflangRe = /([ \t]*<link rel="alternate" hreflang="[^"]+" href="[^"]+">\r?\n)+/;
      if (!hreflangRe.test(html)) throw new Error(`Could not find hreflang block in ${cfg.file}`);
      html = html.replace(hreflangRe, `${renderHreflangBlock(cfg.pageKey)}\n`);
    }

    // 4. Add section IDs on quality.html & quality-en.html for multi-level nav anchors
    if (cfg.file === "quality.html" || cfg.file === "quality-en.html") {
      if (!html.includes('id="process"')) {
        html = html.replace(
          /<section class="fx-section fx-section--subtle">([\s\S]*?PROCESS CONTROL)/,
          '<section class="fx-section fx-section--subtle" id="process">$1'
        );
      }
      if (!html.includes('id="equipment"')) {
        html = html.replace(
          /<section class="fx-section fx-section--white">([\s\S]*?MANUFACTURING FOOTPRINT)/,
          '<section class="fx-section fx-section--white" id="equipment">$1'
        );
      }
      if (!html.includes('id="lab"')) {
        html = html.replace(
          /<section class="fx-section fx-section--subtle">([\s\S]*?INSPECTION &amp; TESTING)/,
          '<section class="fx-section fx-section--subtle" id="lab">$1'
        );
      }
    }

    // 5. De-clutter root products.html & products-en.html into 7 studio series + dedicated OEM banner
    if (cfg.file === "products.html" || cfg.file === "products-en.html") {
      const prodSecRe = /[ \t]*<section class="fx-section fx-section--white" id="products">[\s\S]*?<\/section>/;
      if (prodSecRe.test(html)) {
        html = html.replace(prodSecRe, renderRootProductHubSection(cfg.lang));
      }
    }

    // 6. Link homepage 7-series selector rows directly to dedicated product pages
    if (cfg.file === "zh.html" || cfg.file === "index.html") {
      const codeMap = [
        ["CF / RT", "cf"],
        ["MF / RJ", "mf"],
        ["MOF / RY", "mof"],
        ["KNP / RX21", "knp"],
        ["NKNP", "nknp"],
        ["RXM", "rxm"],
        ["CR", "cr"]
      ];
      for (const [code, slug] of codeMap) {
        const href = ROUTE_MAP[`product-${slug}`][cfg.lang];
        const re = new RegExp(`<td><div class="fx-code">${code.replace("/", "\\/")}</div>(<span class="fx-row-name"[^>]*>[^<]*</span>)</td>`, "g");
        html = html.replace(re, `<td><a class="fx-series-link" href="${href}"><div class="fx-code">${code}</div>$1</a></td>`);
      }
    }

    // 7. Bump CSS & flagship.js cache-busting query versions
    html = html.replace(/assets\/css\/flagship\.css(\?v=\d+)?/g, `assets/css/flagship.css?v=${CSS_VER}`);
    html = html.replace(/assets\/js\/flagship\.js(\?v=\d+)?/g, `assets/js/flagship.js?v=${JS_VER}`);

    fs.writeFileSync(filePath, html, "utf8");
  }
  console.log(`Updated ${ROOT_PAGES.length} root ZH/EN HTML pages with multi-level nav & product links.`);
}

function writeSitemap() {
  const groups = [
    "home", "products", "technical", "quality", "about", "contact",
    ...PRODUCT_SLUGS.map((s) => `product-${s}`)
  ];
  const blocks = [];

  for (const pageKey of groups) {
    const routes = ROUTE_MAP[pageKey];
    const xDefault = pageKey === "home" ? `${SITE}/` : `${SITE}${routes.en}`;
    const altLinks = [
      ...LANG_MENU.map((m) => `    <xhtml:link rel="alternate" hreflang="${m.hreflang}" href="${SITE}${routes[m.key]}"/>`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${xDefault}"/>`
    ].join("\n");

    for (const m of LANG_MENU) {
      const priority = pageKey === "home" ? "1.0" : pageKey.startsWith("product-") ? "0.85" : "0.8";
      blocks.push([
        "  <url>",
        `    <loc>${SITE}${routes[m.key]}</loc>`,
        `    <lastmod>${DATE_MODIFIED}</lastmod>`,
        "    <changefreq>monthly</changefreq>",
        `    <priority>${priority}</priority>`,
        altLinks,
        "  </url>"
      ].join("\n"));
    }
  }

  for (const locPath of ["/terms-zh.html", "/terms.html"]) {
    blocks.push([
      "  <url>",
      `    <loc>${SITE}${locPath}</loc>`,
      `    <lastmod>${DATE_MODIFIED}</lastmod>`,
      "    <changefreq>yearly</changefreq>",
      "    <priority>0.4</priority>",
      `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${SITE}/terms-zh.html"/>`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${SITE}/terms.html"/>`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/terms.html"/>`,
      "  </url>"
    ].join("\n"));
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${blocks.join("\n")}\n</urlset>\n`;
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), xml, "utf8");
  console.log(`Updated sitemap.xml with ${blocks.length} multilingual URLs.`);
}

generateLocales();
generateProductPages();
patchRootPages();
writeSitemap();
