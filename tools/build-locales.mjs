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
 *     de-cluttered Product Hub (8 studio series + dedicated OEM feature banner), and clickable homepage series links.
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
import { DEEP_UI, PRODUCT_DEEP, RELIABILITY_MATRIX, SUBPAGE_DEEP } from "./i18n-data/deep-content.mjs";
import { SOLUTION_SLUGS, SOLUTIONS_NAV, SOLUTIONS_CONTENT, CROSS_REFERENCE_ROWS } from "./i18n-data/solutions-data.mjs";
import { V19_NAV, APP_NOTES, PACKAGING_DATA } from "./i18n-data/knowledge-data.mjs";
import { V25_NAV, COMPARISONS, GLOSSARY_TERMS, E24_VALUES, E96_VALUES, WATTAGE_SIZE_ROWS, CASE_STUDIES, BUYER_GUIDE_CARDS } from "./i18n-data/geo-authority-data.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://hx-ohm.com";
const CSS_VER = "32";
const JS_VER = "14";
const MAIN_JS_VER = "10";
const OG_VER = "20261223";
const DATE_MODIFIED = "2026-12-26";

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

const SUBPAGE_LEDES = {
  "tech-matrix": {
    zh: "系统对照华星 8 大固定电阻系列（CF、MF、MOF、RI40、KNP、NKNP、RXM、CR）的功率分档、阻值范围、精度温漂与 IEC 60062 色环编码规范。",
    en: "Complete engineering comparison across all 8 Huaxing resistor families (CF, MF, MOF, RI40, KNP, NKNP, RXM, CR), series selection decision matrix, and IEC 60062 color code chart."
  },
  "tech-knp-cr": {
    zh: "详解 KNP 阻燃绕线、NKNP 无感绕线与 CR 水泥电阻的功率分档、三段式 TCR、电容预充浪涌能量计算公式与 UL 1412 安全熔断规则。",
    en: "In-depth selection guide comparing KNP wirewound, NKNP non-inductive, and CR ceramic cement resistors, including inrush energy sizing and UL 1412 flameproof rules."
  },
  "tech-derating": {
    zh: "覆盖 −55°C 至 +275°C 的多系列功率降额曲线、表面温升 ΔT 与单脉冲过载曲线，配套定量降额速查表与 PCB 热设计间距规范。",
    en: "Multi-family power derating curves (−55°C to +275°C), surface temperature rise (ΔT) and single-pulse overload charts, quantitative lookup table, and PCB thermal layout rules."
  },
  "tech-tools": {
    zh: "免费在线硬件选型工具箱：内置功率降额与浪涌能量计算器、IEC 60062 四/五色环实时解码器，以及国巨/威世/KOA 料号平替检索。",
    en: "Interactive B2B resistor engineering toolkit: live power derating & inrush energy calculator, 4/5-band IEC 60062 color code decoder, and global brand cross-reference lookup."
  },
  "tech-app-notes": {
    zh: "汇总 6 篇一线硬件工程师实战应用笔记：覆盖 1.2/50μs 雷击浪涌选型、RXM 贴片焊盘设计、波峰焊成型防浮高、密闭温升避坑与无感采样。",
    en: "Six hands-on hardware engineering application notes covering 1.2/50μs lightning surge selection, RXM MELF reflow land patterns, wave-solder forming, thermal margins, and NKNP sensing."
  },
  "tech-datasheets": {
    zh: "一站式浏览与导出华星 8 大系列统一品牌版 A4 工程承认书 PDF，含完整外形尺寸、降额曲线、IEC 60115-1 试验矩阵与审厂文件包。",
    en: "One-click access to branded A4 print-ready engineering datasheets for all 8 Huaxing resistor series, complete with dimensions, derating curves, and B2B audit documentation."
  },
  "qual-process": {
    zh: "透明呈现从来料白棒/合金丝检验、自动化刻槽绕线、多道阻燃涂装到 100% 机选分档的 8 步制程路径与 IQC/IPQC/FQC/OQC 抽样控制计划。",
    en: "Transparent 8-step resistor manufacturing workflow from incoming wire and core IQC through automated winding, flameproof coating, 100% inline sorting, and AQL outgoing control."
  },
  "qual-equipment": {
    zh: "公示华星自有 110 台绕线机、40 台刻槽机、37 台碰焊机、8 条涂装线与 24 台成型套管机配置，以及打样/量产交期 SLA 与 第三方 CNAS 认可实验室测试报告。",
    en: "Full factory equipment inventory (110 winders, 40 trimmers, 37 welders, 8 coating lines, 24 forming units), sampling and mass-production lead-time SLAs, and third-party CNAS-accredited lab test reports available."
  },
  "qual-lab": {
    zh: "依托 10 类专业实验室检测装备（含恒流熔断仪、雷击浪涌发生器与高低温箱），执行 10 项 IEC 60115-1 型式试验并提供 24h/72h 8D 闭环响应。",
    en: "In-house reliability lab equipped with 10 specialized instruments executing 10 IEC 60115-1 / GB/T 5729 qualification tests with 24h containment and 72h root-cause 8D response."
  },
  "qual-certs": {
    zh: "展示 ISO 9001 质量体系、RXM UL 1412 不燃认证、CQC 与年度 SGS RoHS 2.0 / REACH SVHC 211+ 限用物质合规限值清单及审厂文件包。",
    en: "ISO 9001 quality management, UL 1412 flameproof compliance for RXM MELF, CQC, and annual SGS RoHS 2.0 / REACH SVHC 211+ restricted substance limit matrix."
  },
  "qual-packaging": {
    zh: "提供 T52/T63 轴向编带、FBT 5.0mm 立式编带与 RXM 压纹载带卷盘标准尺寸工程图，以及外箱装箱数、12 个月可焊性仓储与全球出口贸易条款。",
    en: "EIA-296-E T52/T63 axial tape, IEC 60286-2 FBT radial ammo, and EIA-481-D RXM SMT reel drawings, master carton packing matrix, moisture shelf-life, and global export Incoterms."
  },
  "sol-smps": {
    zh: "针对开关电源、适配器与氮化镓快充的完整电阻 BOM 方案：AC 输入抗雷击 KNP/RXM、反激 RCD 吸收 MOF 与 ±1% 精密反馈 MF。",
    en: "Complete resistor BOM architecture for SMPS, adapters, and GaN fast chargers: AC surge KNP/RXM, flyback RCD snubber MOF, HV bleeder CF, and ±1% feedback MF."
  },
  "sol-ev-drives": {
    zh: "面向新能源充电桩、储能与工业变频驱动的大功率电阻方案：5W–40W CR 水泥母线预充制动、高压 KNP 绕线与 NKNP 高频无感电流采样。",
    en: "High-energy resistor solutions for EV chargers, storage, and motor drives: 5–40W CR ceramic pre-charge and braking dump, HV KNP wirewound, and NKNP current sensing."
  },
  "sol-led-lighting": {
    zh: "专为密闭高温 LED 驱动与户外路灯电源打造：UL 1412 贴片抗雷击 RXM MELF、235°C 阻燃小型化 MOF WS 与防烤板 FK 立式架高成型。",
    en: "Engineered for sealed high-ambient LED drivers and outdoor lighting: UL 1412 SMT RXM MELF surge inputs, 235°C miniaturized MOF WS, and FK anti-scorch vertical forming."
  },
  "sol-audio-hifi": {
    zh: "面向专业功放与高保真无源音箱分频器：NKNP 双向反绕无感电阻消除 20Hz–20kHz 高频相移，配合 MF 超低噪声金属膜与 CR 衰减网络。",
    en: "Precision audio resistor solutions for Class-AB amplifiers and speaker crossovers: zero-inductance NKNP wirewound, ultra-low-noise MF metal film, and CR power networks."
  },
  "sol-appliances": {
    zh: "聚焦白色家电主控板与智能电表大批量自动化插件：T52 轴向 + FBT 5.0mm 立式编带、防波峰焊浮高 FK 脚型与 1.2/50μs 防雷绕线配套。",
    en: "High-volume auto-insertion resistor supply for white goods and smart meters: T52 axial and FBT 5.0mm radial ammo tape, anti-tilt FK forming, and surge-verified KNP."
  },
  "tech-comparisons": {
    zh: "硬件工程师横向选型对比指南：系统评测 KNP 绕线 vs MOF 氧化膜 vs CF 碳膜、RXM MELF vs 2512 片阻、无感 NKNP 与 CR 水泥 vs 铝壳电阻。",
    en: "Side-by-side resistor technology comparisons: KNP wirewound vs. MOF oxide vs. CF carbon, RXM MELF vs. 2512 thick-film SMD, NKNP non-inductive, and CR cement vs. aluminum."
  },
  "tech-glossary": {
    zh: "系统收录 RCWV、STOL、TCR、Ayrton-Perry 无感绕法、MELF、UL 1412、FBT 立式编带与 RoHS 2.0 等 20 项固定电阻器核心工程术语。",
    en: "Authoritative engineering glossary defining 20 core fixed-resistor terms including RCWV, STOL, TCR, Ayrton-Perry winding, MELF, UL 1412, FBT radial tape, and E24/E96."
  },
  "tech-e24-e96": {
    zh: "提供完整的 IEC 60063 标准 E24（±5%）与 E96（±1%）首选阻值速查全表，以及 1/8W 至 40W 插件与 MELF 电阻外形尺寸对照表。",
    en: "Complete IEC 60063 E24 (±5%) and E96 (±1%) preferred resistance value charts paired with a 1/8W to 40W axial, MELF, and ceramic cement mechanical dimension chart."
  },
  "sol-cases": {
    zh: "精选 65W 氮化镓快充、30kW 充电桩、Hi-Fi 功放与变频空调 4 大脱敏量产实战案例，附海外 B2B 电阻原厂审厂与降本采购指南。",
    en: "Four anonymized B2B engineering case studies (65W GaN charger, 30kW EV charger, Hi-Fi amp, inverter AC) plus an overseas resistor factory audit & sourcing guide."
  }
};

const SUBPAGE_SEO_TITLES = {
  "tech-matrix": {
    zh: "8大电阻系列参数矩阵与IEC 60062色环对照表",
    en: "8-Series Resistor Spec Matrix & IEC 60062 Color Code Chart"
  },
  "tech-knp-cr": {
    zh: "KNP绕线・NKNP无感与CR水泥电阻选型规则及浪涌计算",
    en: "KNP Wirewound, NKNP Non-Inductive & CR Cement Selection Rules"
  },
  "tech-derating": {
    zh: "电阻功率降额曲线(-55~275°C)、温升ΔT与单脉冲过载图谱",
    en: "Resistor Power Derating Curves (-55 to 275°C), ΔT Rise & Pulse Load"
  },
  "tech-tools": {
    zh: "电阻色环在线计算器・功率降额与Yageo/Vishay料号平替查询",
    en: "Resistor Color Code Calculator, Power Derating & Yageo/Vishay Cross-Reference"
  },
  "tech-app-notes": {
    zh: "电阻工程应用笔记：1.2/50μs浪涌、RXM贴片焊盘与波峰焊成型指南",
    en: "Resistor Engineering Application Notes: Surge, RXM MELF Pads & Wave Forming"
  },
  "tech-datasheets": {
    zh: "电阻器PDF规格书与工程承认书下载中心（CF/MF/MOF/KNP/RXM/CR）",
    en: "Resistor PDF Datasheet & Approval Sheet Center (CF/MF/MOF/KNP/RXM/CR)"
  },
  "qual-process": {
    zh: "电阻器8步制造工艺流程与IQC/IPQC/FQC/OQC抽样控制计划",
    en: "8-Step Resistor Manufacturing Process & IQC/IPQC/OQC Control Plan"
  },
  "qual-equipment": {
    zh: "电阻制造设备清单（110台绕线机/40台刻槽机）与打样量产交期SLA",
    en: "Resistor Factory Equipment (110 Winders, 40 Trimmers) & Lead-Time SLA"
  },
  "qual-lab": {
    zh: "电阻可靠性检测实验室：IEC 60115-1十项试验标准与8D响应",
    en: "Resistor Reliability Testing Lab: IEC 60115-1 Standards & 8D SLA"
  },
  "qual-certs": {
    zh: "ISO 9001・UL 1412不燃认证・CQC与RoHS 2.0/REACH合规清单",
    en: "ISO 9001, UL 1412 Flameproof, CQC & RoHS 2.0 / REACH Compliance"
  },
  "qual-packaging": {
    zh: "电阻编带尺寸图（T52/FBT/RXM卷盘）、外箱规范与外贸出口条款",
    en: "Resistor Taping Drawings (T52/FBT/RXM Reel), Cartons & Export Logistics"
  },
  "sol-smps": {
    zh: "开关电源与快充适配器电阻BOM方案（KNP抗浪涌/MOF吸收/UL1412）",
    en: "SMPS & Fast Charger Resistor BOM Solutions (KNP Surge / MOF / UL1412)"
  },
  "sol-ev-drives": {
    zh: "新能源充电桩与工业变频驱动大功率电阻方案（CR水泥预充制动）",
    en: "EV Charger & Motor Drive Power Resistor Solutions (CR Cement Pre-Charge)"
  },
  "sol-led-lighting": {
    zh: "LED驱动电源与工业照明电阻方案（UL1412贴片RXM/阻燃MOF）",
    en: "LED Driver & Industrial Lighting Resistor Solutions (UL1412 RXM / MOF)"
  },
  "sol-audio-hifi": {
    zh: "专业功放与高保真音响分频电阻方案（NKNP无感绕线/MF低噪）",
    en: "Hi-Fi Audio & Amplifier Crossover Resistor Solutions (NKNP / MF)"
  },
  "sol-appliances": {
    zh: "白色家电与智能电表自动插件电阻方案（FBT立式编带/FK防倾倒）",
    en: "Smart Appliance & Metering Auto-Insertion Resistor Solutions (FBT / FK)"
  },
  "tech-comparisons": {
    zh: "电阻选型横向对比：KNP绕线 vs MOF氧化膜 · RXM MELF vs 2512片阻",
    en: "Resistor Comparisons: KNP vs MOF · RXM MELF vs 2512 · NKNP · CR Cement"
  },
  "tech-glossary": {
    zh: "固定电阻器工程术语百科（RCWV・TCR・STOL・UL1412・MELF全解）",
    en: "Fixed Resistor Engineering Glossary (RCWV, TCR, STOL, UL 1412, MELF)"
  },
  "tech-e24-e96": {
    zh: "E24与E96标准阻值对照表（IEC 60063）及1/8W–40W电阻尺寸速查",
    en: "E24 & E96 Standard Resistor Values Chart (IEC 60063) & 1/8W–40W Sizes"
  },
  "sol-cases": {
    zh: "电阻工程实战案例库（快充/充电桩/功放/家电）与B2B审厂采购指南",
    en: "B2B Resistor Case Studies (GaN/EV/Audio/Appliances) & Factory Audit Guide"
  }
};

const SUBPAGE_DEFS = [
  { key: "tech-matrix", section: "technical", path: "technical/spec-matrix.html" },
  { key: "tech-knp-cr", section: "technical", path: "technical/knp-cr-rules.html" },
  { key: "tech-derating", section: "technical", path: "technical/derating-curves.html" },
  { key: "tech-tools", section: "technical", path: "technical/tools.html" },
  { key: "tech-app-notes", section: "technical", path: "technical/app-notes.html" },
  { key: "tech-comparisons", section: "technical", path: "technical/comparisons.html" },
  { key: "tech-glossary", section: "technical", path: "technical/glossary.html" },
  { key: "tech-e24-e96", section: "technical", path: "technical/e24-e96-chart.html" },
  { key: "tech-datasheets", section: "technical", path: "technical/datasheets.html" },
  ...APP_NOTES.map((note) => ({ key: `note-${note.slug}`, section: "notes", note, path: `technical/notes/${note.slug}.html` })),
  { key: "qual-process", section: "quality", path: "quality/process.html" },
  { key: "qual-equipment", section: "quality", path: "quality/equipment.html" },
  { key: "qual-lab", section: "quality", path: "quality/testing-lab.html" },
  { key: "qual-certs", section: "quality", path: "quality/certifications.html" },
  { key: "qual-packaging", section: "quality", path: "quality/packaging.html" },
  ...SOLUTION_SLUGS.map((slug) => ({ key: `sol-${slug}`, section: "solutions", slug, path: `solutions/${slug}.html` })),
  { key: "sol-cases", section: "solutions", path: "solutions/case-studies.html" }
];

for (const def of SUBPAGE_DEFS) {
  ROUTE_MAP[def.key] = {
    zh: `/${def.path}`,
    en: `/en/${def.path}`,
    pt: `/pt/${def.path}`,
    es: `/es/${def.path}`,
    fr: `/fr/${def.path}`,
    ar: `/ar/${def.path}`,
    ru: `/ru/${def.path}`,
    ko: `/ko/${def.path}`,
    ja: `/ja/${def.path}`
  };
}

const PHOTO_UPGRADE_MAP = {
  "series-cf.webp": "studio-packaging-export.webp",
  "series-mf.webp": "pillar-film-melf.webp",
  "series-mof.webp": "studio-smps-board.webp",
  "series-knp.webp": "studio-power-load.webp",
  "series-nknp.webp": "studio-audio-amp.webp",
  "series-rxm.webp": "studio-led-melf.webp",
  "series-cr.webp": "studio-ev-power.webp",
  "pillar-wirewound.webp": "studio-power-load.webp"
};
function upgradeImg(name) {
  return PHOTO_UPGRADE_MAP[name] || name;
}

const RXM_ROWS = [
  ["RXM 0207", "1/4W, 1/2WS, 1WSS", "6.1 ± 0.3 mm", "2.5 mm", "2.6 mm", "2,000 / 6,500 pcs"],
  ["RXM 0309", "1/2W, 1WS, 2WSS", "8.9 ± 0.3 mm", "3.4 mm", "3.45 mm", "2,500 pcs"],
  ["RXM 0410", "1W, 2WS, 3WSS", "10 ± 0.5 mm", "3.8 mm", "4.0 mm", "2,000 pcs"],
  ["RXM 0411", "1W, 2WS, 3WSS", "11 ± 0.5 mm", "4.6 mm", "4.7 mm", "1,500 pcs"]
];

const GALLERY_IMAGES = [
  "studio-factory.webp",
  "studio-forming.webp",
  "studio-lab.webp",
  "studio-power-load.webp"
];

const CERT_BADGES = [
  "badge-iso9001.svg",
  "badge-ul1412.svg",
  "badge-cqc.svg",
  "badge-rohs.svg"
];

const ZH_META = {
  slug: "zh", lang: "zh-CN", ogLocale: "zh_CN", dir: "ltr", code: "中文",
  brandName: "咸阳华星", brandSub: "HUAXING RESISTORS",
  skipText: "跳至主要内容", navLabel: "主导航", menuOpenLabel: "打开导航菜单", langAria: "语言切换：中文",
  nav: { home: "首页", products: "产品中心", technical: "技术资料", quality: "制造与品质", about: "关于华星", contact: "联系我们", cta: "获取报价" },
  footer: { company: "深圳市咸阳华星机电有限公司 · Shenzhen Xianyang Huaxing Electromechanical Co., Ltd.", icp: "粤ICP备07500667号", terms: "条款与隐私", privacy: "隐私政策" },
  seriesRows: [
    { cat: "film", id: "series-cf", code: "CF / RT", name: "碳膜电阻器", construction: "碳膜，轴向引线", power: "1/8W–5W", resistance: "1Ω–10MΩ", tol: "±2% (G) / ±5% (J)；+350 至 −1000 ppm/°C", pack: "T 编带；B/P 散装" },
    { cat: "film", id: "series-mf", code: "MF / RJ", name: "金属膜电阻器", construction: "金属膜，低噪声", power: "1/8W–3W", resistance: "1Ω–1MΩ", tol: "±0.5% (D) / ±1% (F)；±100 ppm/°C", pack: "T 编带；B/P 散装；FBT 立式" },
    { cat: "film", id: "series-mof", code: "MOF / RY", name: "金属氧化膜电阻器", construction: "金属氧化膜，阻燃涂装", power: "1/4W–5W (含 WS)", resistance: "0.1Ω–560kΩ", tol: "±2% (G) / ±5% (J)；±350 ppm/°C", pack: "T 编带；B/P 散装" },
    { cat: "film", id: "series-ri40", code: "RI40 / MG", name: "高压玻璃釉电阻器", construction: "粉漆/灰漆高压金属玻璃釉", power: "1/4W–5W", resistance: "10kΩ–1000MΩ", tol: "±1% / ±2% / ±5%", pack: "T52/T63 编带；B/P 散装" },
    { cat: "wirewound", id: "series-knp", code: "KNP / RX21", name: "阻燃涂装绕线电阻器", construction: "合金丝绕制，阻燃绝缘漆", power: "1/4W–5W (含 WS)", resistance: "0.1Ω–2.2kΩ (按功率分档)", tol: "±2% (G) / ±5% (J)；±300 / ±500 ppm/°C", pack: "B/P 散装；T 编带" },
    { cat: "wirewound", id: "series-nknp", code: "NKNP", name: "无感绕线电阻器", construction: "反向无感绕制，低寄生电感", power: "1/2W–5W (含 5WS)", resistance: "0.1Ω–43Ω (按功率分档)", tol: "±5% (J)；以承认书为准", pack: "T 编带；B/P 散装" },
    { cat: "power", id: "series-rxm", code: "RXM", name: "双端帽晶圆 MELF (UL1412)", construction: "双金属端帽圆柱贴片", power: "0207 / 0309 / 0410 / 0411", resistance: "1Ω–100Ω", tol: "F ±1% / G ±2% / J ±5%", pack: "压纹载带卷盘包装" },
    { cat: "power", id: "series-cr", code: "CR", name: "水泥大功率电阻器", construction: "绕线芯或膜芯，陶瓷水泥壳", power: "CR-L 1–40W；CR-M 2–10W", resistance: "0.1Ω–330kΩ (按芯体)", tol: "J ±5% / K ±10%；±300/±700 ppm", pack: "按承认书确认" }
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
  equipHeads: ["设备类别", "数量", "功率分档 / 机型配置", "配套仪表与辅助设施"],
  equipRows: [
    ["全自动电阻产线", "8 条", "覆盖绕线与膜式核心系列批量生产", "独立于 8 条涂装线单独统计"],
    ["绕线机", "110 台", "8 台无引线单头专机 + 102 台引线绕线机", "产线配 4 台在线电阻测试仪"],
    ["刻槽机", "40 台", "1/4W (4) · 1/2W (11) · 1W (11) · 2W (9) · 3W (3) · 5W (2)", "配 9330 精密测试仪 1 台"],
    ["碰焊机", "37 台", "1/4W (3) · 1/2W (12) · 1W (11) · 2W (6) · 3W (4) · 5W (1)", "端帽与引线高强度精密焊接"],
    ["分功率涂装线", "8 条", "1/4W–1/2W T60 (1) · 1/2W–1W T60 (2) · 1W–2W T70 (3) · 2W–3W T80 (1) · 3W–5W T94/T90 (1)", "配 9330 仪 1 台 + 在线测试仪 14 台"],
    ["成型加工机", "24 台", "卧式 (5) · 立式散装 (5) · 立式编带 (3) · 手摇 (3) · 套管成型 (8)", "75P/30P 空压机 2 台、冷干机 1 台、储气罐 2 台"]
  ],
  processSteps: [
    ["01 · IQC", "来料检验", "核对带帽瓷棒、合金电阻丝与镀锡铜引线材质及尺寸，合格后放行投产。"],
    ["02 · 焊接", "引线碰焊", "37 台分功率碰焊机完成端帽与引线高强度焊接，保障拉拔力与接触可靠性。"],
    ["03 · 绕线/刻槽", "阻值修调", "110 台绕线机与 40 台刻槽机将阻值精准修调至目标精度与温漂范围。"],
    ["04 · 涂装", "阻燃绝缘涂装", "8 条分功率涂装线涂覆绝缘阻燃漆、高温烘干并印制色环或型号标印。"],
    ["05 · 成型", "引脚成型与套管", "24 台成型专机执行 M/F/FK 成型、青蛙腿折弯与绝缘套管包覆。"],
    ["06 · 包装", "编带与盒装", "按产线需求提供 B/P 散装、T 型轴向编带、FBT 立式编带或 RXM 载带卷盘。"],
    ["07 · OQC", "实验室与出厂检验", "10 类品管仪器执行 2.5× 过载、介电耐压、可焊性、TCR 与抽检放行。"],
    ["08 · 交付", "分系列仓储与发运", "按系列分区仓储并随批次检验标签交付，支持全流程批号追溯。"]
  ],
  labSummary: [
    ["01", "10 类内部检测仪器", "熔断电阻器测试仪（恒流源）、2546 测试仪、温度系数测量系统、LCR 电桥、直流稳压电源、过载测试仪、可焊性测试仪、高低温恒温箱、雷击浪涌发生器与工业显微镜。"],
    ["02", "6 项产品专项试验", "2.5 倍额定电压短时过载、涂层介电耐压、引线可焊性与耐焊接热、电阻温度系数（TCR）、熔断电阻熔断时间以及特殊规格雷击浪涌试验。"],
    ["03", "品质方针与内部目标", "品质方针：诚信服务、客户满意、开拓创新、持续改进。内部管理目标：顾客满意度 > 80 分；月度成品批退率 < 0.5%；准时交付率 > 98%。"]
  ],
  labItems: [
    ["01", "熔断电阻测试仪", "恒流源熔断时间验证"],
    ["02", "2546 精密测试仪", "阻值分选与电气筛查"],
    ["03", "TCR 温漂系统", "电阻温度系数测定"],
    ["04", "LCR 数字电桥", "寄生电感与电容核验"],
    ["05", "直流稳压电源", "额定负载稳态老化试验"],
    ["06", "短时过载测试仪", "2.5× 额定电压过载试验"],
    ["07", "可焊性测试仪", "引线润湿与耐焊接热检查"],
    ["08", "高低温恒温箱", "热循环与高温耐久试验"],
    ["09", "雷击浪涌发生器", "特殊抗脉冲与浪涌验证"],
    ["10", "工业显微镜", "涂装、刻槽与焊点外观检视"]
  ],
  certCards: [
    ["ISO 9001", "质量管理体系", "自 2006 年起实行 ISO 9001 质量管理体系，持续完善来料至出厂的过程控制与批次记录。"],
    ["UL", "绕线电阻安规认证", "绕线电阻器于 2013 年 2 月通过美国 UL 安全认证，RXM 系列通过 UL1412 不燃性测试。"],
    ["CQC", "中国质量认证中心", "官网公开列出 CQC23001411224、11226、11228 系列产品认证信息，可按项目核验。"],
    ["SGS", "RoHS / SVHC 环保合规", "八大电阻系列持续开展 RoHS、SVHC 等环保检测。"]
  ],
  nknpCalloutTitle: "NKNP 无感绕线说明：",
  nknpCalloutBody: "涵盖 6 档经核实规格（1/2W、1W、2W、3W、5WS、5W），阻值由 0.1Ω–6.8Ω（1/2W）递进至 0.1Ω–43Ω（5W）；其中 3W 与 5WS 共用 Φ6.5×18 mm 紧凑机身，标称精度 ±5% (J)。",
  tableHeads: ["系列 / 型号", "工艺结构", "功率 / 封装", "阻值范围", "精度与温漂", "包装形态"]
};

const EN_META = {
  slug: "en", lang: "en", ogLocale: "en_US", dir: "ltr", code: "EN",
  brandName: "XIANYANG HUAXING", brandSub: "HUAXING RESISTORS",
  skipText: "Skip to content", navLabel: "Primary navigation", menuOpenLabel: "Open navigation menu", langAria: "Language: EN",
  nav: { home: "Home", products: "Products", technical: "Technical Data", quality: "Quality", about: "About", contact: "Contact", cta: "Request a Quote" },
  footer: { company: "Shenzhen Xianyang Huaxing Electromechanical Co., Ltd.", icp: "ICP 07500667", terms: "Terms & privacy", privacy: "Privacy Policy" },
  seriesRows: [
    { cat: "film", id: "series-cf", code: "CF / RT", name: "Carbon Film Resistor", construction: "Carbon film, axial", power: "1/8W–5W", resistance: "1Ω–10MΩ", tol: "±2% (G) / ±5% (J); +350 to −1000 ppm/°C", pack: "T taped; B/P bulk" },
    { cat: "film", id: "series-mf", code: "MF / RJ", name: "Metal Film Resistor", construction: "Metal film, low noise", power: "1/8W–3W", resistance: "1Ω–1MΩ", tol: "±0.5% (D) / ±1% (F); ±100 ppm/°C", pack: "T taped; B/P bulk; FBT radial" },
    { cat: "film", id: "series-mof", code: "MOF / RY", name: "Metal Oxide Film Resistor", construction: "Metal oxide film, flame-retardant", power: "1/4W–5W (incl. WS)", resistance: "0.1Ω–560kΩ", tol: "±2% (G) / ±5% (J); ±350 ppm/°C", pack: "T taped; B/P bulk" },
    { cat: "film", id: "series-ri40", code: "RI40 / MG", name: "High-Voltage Metal Glaze Resistor", construction: "Pink/Grey high-voltage metal glaze", power: "1/4W–5W", resistance: "10kΩ–1000MΩ", tol: "±1% / ±2% / ±5%", pack: "T52/T63 tape; B/P bulk" },
    { cat: "wirewound", id: "series-knp", code: "KNP / RX21", name: "Flame-Retardant Wirewound", construction: "Alloy wire, flame-retardant lacquer", power: "1/4W–5W (incl. WS)", resistance: "0.1Ω–2.2kΩ (by power)", tol: "±2% (G) / ±5% (J); ±300 / ±500 ppm/°C", pack: "B/P bulk; T taped" },
    { cat: "wirewound", id: "series-nknp", code: "NKNP", name: "Non-Inductive Wirewound", construction: "Non-inductive winding, lacquer", power: "1/2W–5W (incl. 5WS)", resistance: "0.1Ω–43Ω (by power)", tol: "±5% (J); per acknowledgement", pack: "T taped; B/P bulk" },
    { cat: "power", id: "series-rxm", code: "RXM", name: "Wirewound MELF (UL1412)", construction: "Dual end-cap cylindrical MELF", power: "0207 / 0309 / 0410 / 0411", resistance: "1Ω–100Ω", tol: "F ±1% / G ±2% / J ±5%", pack: "Embossed carrier tape; reel" },
    { cat: "power", id: "series-cr", code: "CR", name: "Cement Power Resistor", construction: "Wirewound or film core, cement", power: "CR-L 1–40W; CR-M 2–10W", resistance: "0.1Ω–330kΩ (by core)", tol: "J ±5% / K ±10%; ±300/±700 ppm", pack: "Per acknowledgement" }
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
  equipHeads: ["Equipment Category", "Total", "Allocation by Power / Type", "Inline Instrumentation & Utilities"],
  equipRows: [
    ["Automated Lines", "8 lines", "Continuous production across wirewound and film core families", "Separate metric from the 8 coating lines"],
    ["Winding Machines", "110 units", "8 leadless single-head + 102 leaded winding machines", "4 inline test meters"],
    ["Grooving Machines", "40 units", "1/4W (4) · 1/2W (11) · 1W (11) · 2W (9) · 3W (3) · 5W (2)", "1 × 9330 resistance tester"],
    ["Spot Welders", "37 units", "1/4W (3) · 1/2W (12) · 1W (11) · 2W (6) · 3W (4) · 5W (1)", "Dedicated end-cap & lead welding"],
    ["Coating Lines", "8 lines", "1/4W–1/2W T60 (1) · 1/2W–1W T60 (2) · 1W–2W T70 (3) · 2W–3W T80 (1) · 3W–5W T94/T90 (1)", "1 × 9330 tester + 14 inline test meters"],
    ["Forming Machines", "24 units", "Horizontal (5) · Vertical bulk (5) · Vertical taped (3) · Manual (3) · Sleeving (8)", "75P & 30P compressors (2), dehumidifier (1), air tanks (2)"]
  ],
  processSteps: [
    ["01 · IQC", "Incoming Material Check", "Verify capped ceramic cores, resistance alloy wire, and terminals before entering production batches."],
    ["02 · WELDING", "Terminal Spot Welding", "37 power-graded spot welding machines secure end caps and leads for mechanical pull strength."],
    ["03 · WINDING / CUT", "Winding & Grooving", "110 winding machines and 40 grooving machines wind alloy wire or trim film to target tolerance."],
    ["04 · COATING", "Flame-Retardant Coating", "8 dedicated coating lines apply insulating lacquer, bake curing, and colour-band or part marking."],
    ["05 · FORMING", "Lead Forming & Sleeving", "24 forming machines execute M/F/FK bends, frog-leg radial profiles, and insulated sleeving."],
    ["06 · PACKAGING", "Taping & Packing", "Pack into B/P bulk boxes, T axial tape, FBT radial tape, or embossed carrier reels for RXM MELF."],
    ["07 · OQC & LAB", "Final Inspection & Testing", "10 in-house QC instrument types verify 2.5× overload, dielectric withstand, solderability, and TCR."],
    ["08 · DELIVERY", "Warehousing & Dispatch", "Finished lots are stocked by series and released with batch labels and inspection traceability."]
  ],
  labSummary: [
    ["01", "In-house quality instruments (10)", "Fusing-resistor tester (constant-current source), 2546 precision tester, TCR test setup, LCR meter, DC regulated supply, overload tester, solderability tester, temperature chamber, lightning-surge generator and microscope."],
    ["02", "Product test items (6)", "Overload at 2.5× rated voltage, coating dielectric withstand, lead solderability, temperature coefficient (TCR), fusing-resistor fusing time, and lightning-surge testing for special-request parts."],
    ["03", "Quality policy & targets", "Policy: honest service, customer satisfaction, innovation and continuous improvement. Internal targets: satisfaction > 80 pts; monthly defect rate < 0.5%; on-time delivery > 98%."]
  ],
  labItems: [
    ["01", "Fusing Resistor Tester", "Constant-current fusing time verification"],
    ["02", "2546 Precision Tester", "Resistance and electrical lot screening"],
    ["03", "TCR Test Setup", "Temperature coefficient drift checks"],
    ["04", "LCR Meter", "Inductance and capacitance checks"],
    ["05", "DC Regulated Supply", "Rated load & steady-state testing"],
    ["06", "Overload Tester", "2.5× rated voltage short-time overload"],
    ["07", "Solderability Tester", "Lead wetting & soldering heat checks"],
    ["08", "Temperature Chamber", "Thermal endurance & cycling tests"],
    ["09", "Surge Generator", "Lightning surge tests for special specs"],
    ["10", "Inspection Microscope", "Coating, groove & weld visual checks"]
  ],
  certCards: [
    ["ISO 9001", "Quality Management System", "ISO 9001 quality management system since 2006 with ongoing process control and lot traceability."],
    ["UL", "Wirewound Resistor Safety", "Wirewound resistors passed US UL safety certification in February 2013; RXM tested to UL1412."],
    ["CQC", "CQC Product Certification", "Published CQC23001411224, 11226 and 11228 series certification records confirmed per project."],
    ["SGS", "RoHS / SVHC Compliance", "Ongoing RoHS and SVHC environmental compliance testing across all eight resistor series."]
  ],
  nknpCalloutTitle: "NKNP Non-Inductive Note:",
  nknpCalloutBody: "Covers 6 verified sizes (1/2W, 1W, 2W, 3W, 5WS, 5W) from 0.1Ω–6.8Ω (1/2W) up to 0.1Ω–43Ω (5W). Both 3W and 5WS share a compact Φ6.5×18 mm body; nominal tolerance ±5% (J).",
  tableHeads: ["Series / Model", "Construction", "Power / Package", "Resistance", "Tolerance & TCR", "Packaging"]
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

  const filmLinks = ["cf", "mf", "mof", "ri40"]
    .map((s) => `            <a href="${ROUTE_MAP[`product-${s}`][langKey]}"><strong>${esc(m.productsItems[s][0])}</strong><span>${esc(m.productsItems[s][1])}</span></a>`)
    .join("\n");
  const powerLinks = ["knp", "nknp", "rxm", "cr"]
    .map((s) => `            <a href="${ROUTE_MAP[`product-${s}`][langKey]}"><strong>${esc(m.productsItems[s][0])}</strong><span>${esc(m.productsItems[s][1])}</span></a>`)
    .join("\n");
  const sNav = SOLUTIONS_NAV[langKey] || SOLUTIONS_NAV.en;
  const v19 = V19_NAV[langKey] || V19_NAV.en;
  const v25 = V25_NAV[langKey] || V25_NAV.en;
  const techLinks = [...m.techItems, sNav.toolsMenu, v19.appNotes, v25.comparisons, v25.glossary, v25.e24e96, v19.datasheets]
    .map(([routeKey, title, sub]) => `          <a href="${ROUTE_MAP[routeKey][langKey]}"><strong>${esc(title)}</strong><span>${esc(sub)}</span></a>`)
    .join("\n");
  const solLinks = [...sNav.items, v25.cases]
    .map(([routeKey, title, sub]) => `          <a href="${ROUTE_MAP[routeKey][langKey]}"><strong>${esc(title)}</strong><span>${esc(sub)}</span></a>`)
    .join("\n");
  const qualLinks = [...m.qualityItems, v19.packaging]
    .map(([routeKey, title, sub]) => `          <a href="${ROUTE_MAP[routeKey][langKey]}"><strong>${esc(title)}</strong><span>${esc(sub)}</span></a>`)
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
            <a href="${ROUTE_MAP["sol-smps"][langKey]}">${esc(sNav.label)}</a>
            <button class="fx-sub-toggle" type="button" aria-expanded="false" aria-label="${esc(m.expandAria)}">${CHEVRON_SVG}</button>
          </div>
          <div class="fx-nav-drop">
${solLinks}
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
    email: "sales@hx-ohm.com",
    telephone: "+86-757-27783601",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Room 601, Bldg 36, Shunde Zhifu Park, No. 8 Erhuan Rd, Xingtan, Shunde, Foshan",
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

function renderHead(L, pageKey, { title, description, pageType = "WebPage", breadcrumbLabel = "", parentBreadcrumb = null, preloadHero = false, assetPrefix = "../", productSchema = null, ogImage = null, faqSchema = null, webAppSchema = null, articleSchema = null, glossarySchema = null }) {
  const canonicalPath = ROUTE_MAP[pageKey][L.slug];
  const canonicalUrl = `${SITE}${canonicalPath}`;
  const homeUrl = `${SITE}${ROUTE_MAP.home[L.slug]}`;
  const resolvedOgImg = ogImage || (productSchema ? productSchema.image : (preloadHero ? "hero-flagship.webp" : "og-cover.jpg"));
  const ogImgUrl = `${SITE}/assets/images/${resolvedOgImg}${resolvedOgImg === "og-cover.jpg" ? `?v=${OG_VER}` : ""}`;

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

  if (faqSchema && faqSchema.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: faqSchema.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a }
      }))
    });
  }

  if (webAppSchema) {
    graph.push({
      "@type": "WebApplication",
      "@id": `${canonicalUrl}#webapp`,
      name: webAppSchema.name,
      description: webAppSchema.description,
      url: canonicalUrl,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      provider: { "@id": `${SITE}/#organization` }
    });
  }

  if (articleSchema) {
    graph.push({
      "@type": "TechArticle",
      "@id": `${canonicalUrl}#article`,
      headline: articleSchema.headline,
      description: articleSchema.description,
      image: ogImgUrl,
      inLanguage: L.lang,
      datePublished: "2026-04-01",
      dateModified: DATE_MODIFIED,
      author: { "@id": `${SITE}/#organization` },
      publisher: { "@id": `${SITE}/#organization` },
      mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` }
    });
  }

  if (glossarySchema && glossarySchema.length) {
    graph.push({
      "@type": "DefinedTermSet",
      "@id": `${canonicalUrl}#glossary`,
      name: title,
      description,
      url: canonicalUrl,
      hasDefinedTerm: glossarySchema.map(([term, zhTitle, defEn, defZh]) => ({
        "@type": "DefinedTerm",
        name: L.slug === "zh" ? `${term} — ${zhTitle}` : term,
        description: L.slug === "zh" ? defZh : defEn
      }))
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
  <meta property="og:image" content="${ogImgUrl}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(title)}">
  <meta property="og:locale" content="${esc(L.ogLocale)}">
${altOg}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${ogImgUrl}">
  <link rel="icon" href="${assetPrefix}assets/images/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="${assetPrefix}assets/images/logo-512.png">
  <script type="application/ld+json">
${ldJson}
  </script>
${preloadHero ? `  <link rel="preload" href="${assetPrefix}assets/images/hero-flagship.webp" as="image" type="image/webp">\n` : ""}  <link rel="preload" href="${assetPrefix}assets/fonts/Manrope-Variable.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${assetPrefix}assets/css/flagship.css?v=${CSS_VER}">
</head>`;
}

function renderHeader(L, pageKey, brandHrefOverride = null, assetPrefix = "../") {
  const brandHref = brandHrefOverride || ROUTE_MAP.home[L.slug];
  const contactHref = `${ROUTE_MAP.contact[L.slug]}#inquiry`;
  return `  <a class="fx-skip" href="#main-content">${esc(L.skipText)}</a>
  <header class="fx-header">
    <div class="fx-shell fx-header-inner">
      <a class="fx-brand" href="${brandHref}">
        <span class="fx-brand-mark" aria-hidden="true"><img src="${assetPrefix}assets/images/brand-logo.svg" alt="" width="24" height="24"></span>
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
      <div class="fx-footer-meta"><a href="mailto:sales@hx-ohm.com">sales@hx-ohm.com</a><span>·</span><a class="fx-shared-link" href="${termsUrl}">${esc(L.footer.terms)}</a><span>·</span><span>hx-ohm.com</span></div>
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
  <script src="${assetPrefix}assets/js/bom-rfq.js?v=1" defer></script>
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
    ["highVoltage", f.options.highVoltage],
    ["forming", f.options.forming],
    ["highPower", f.options.highPower]
  ]
    .map(([val, label]) => `<option value="${esc(val)}">${esc(label)}</option>`)
    .join("");

  return `        <form class="${cls}" id="global-inquiry-form" data-fx-form="standalone" novalidate>
          <input type="hidden" name="language" value="${esc(L.lang)}">
          <div class="fx-hp" aria-hidden="true"><label>Website <input name="website" type="text" tabindex="-1" autocomplete="off"></label></div>
          <div class="fx-form-topline"><span>${esc(f.topline)}</span><span>01</span></div>
          <details class="fx-bom-details" data-bom-builder>
            <summary>${esc((V19_NAV[L.slug] || V19_NAV.en).bomToggle)}</summary>
            <div class="fx-bom-body">
              <div data-bom-rows></div>
              <div class="fx-bom-actions">
                <button type="button" class="fx-bom-btn" data-bom-add>${esc((V19_NAV[L.slug] || V19_NAV.en).bomAdd)}</button>
                <button type="button" class="fx-bom-btn fx-bom-btn--primary" data-bom-apply>${esc((V19_NAV[L.slug] || V19_NAV.en).bomApply)}</button>
              </div>
              <p class="fx-bom-status" data-bom-status role="status" aria-live="polite"></p>
            </div>
          </details>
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
            <a class="fx-form-btn fx-form-btn--secondary" data-fx-mailto href="mailto:sales@hx-ohm.com">sales@hx-ohm.com</a>
          </div>
          <p class="fx-form-status" data-fx-status role="status" aria-live="polite"></p>
          <p class="fx-form-note">${esc(String(f.note || "").replace(/szxyhx@163\.com/g, "sales@hx-ohm.com"))}</p>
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
            <div class="fx-pillar-frame"><img src="../assets/images/${esc(upgradeImg(p.img))}" alt="${esc(p.alt)}" width="1280" height="720" loading="lazy" decoding="async"></div>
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
      ([title, desc], i) => `          <div class="fx-cert-strip-row">
            <img class="fx-cert-strip-icon" src="../assets/images/${CERT_BADGES[i]}" alt="${esc(title)}" width="40" height="40" loading="lazy">
            <div>
              <div class="fx-cert-title"><span>${esc(title)}</span></div>
              <div class="fx-cert-desc" style="padding-left:0">${esc(desc)}</div>
            </div>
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
    <section class="fx-section fx-section--white" id="industry-solutions">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">INDUSTRY SOLUTIONS</p>
            <h2 class="fx-h2">Five core application sectors &amp; proven BOMs</h2>
          </div>
          <p class="fx-section-desc">Resistor architectures matched to real circuit surge, thermal derating, and safety boundaries—from 65W GaN chargers to 30kW EV DC charging piles.</p>
        </div>
        <div class="fx-sol-grid">
          <a class="fx-sol-card" href="solutions/smps.html">
            <div class="fx-sol-media">
              <img src="../assets/images/application-1.webp" alt="Power supplies and GaN fast charger resistor solutions" loading="lazy">
              <span class="fx-sol-tag">01 · SMPS &amp; GAN</span>
            </div>
            <div class="fx-sol-body">
              <h3>Power Supplies &amp; Fast Chargers</h3>
              <p>AC input 1.2/50μs surge limiting, flyback RCD snubbers, X-cap bleeders, and secondary TL431 ±1% feedback with UL 1412 flameproof compliance.</p>
              <div class="fx-sol-meta"><span>KNP · RXM · MOF · MF</span><span>→</span></div>
            </div>
          </a>
          <a class="fx-sol-card" href="solutions/ev-drives.html">
            <div class="fx-sol-media">
              <img src="../assets/images/application-2.webp" alt="EV charging piles, energy storage and industrial drive resistors" loading="lazy">
              <span class="fx-sol-tag">02 · EV &amp; DRIVES</span>
            </div>
            <div class="fx-sol-body">
              <h3>EV Chargers, ESS &amp; Servo Drives</h3>
              <p>DC-bus pre-charge, braking dummy loads, and IGBT/SiC current sensing using 1–40W wirewound-core cement and non-inductive wirewound series.</p>
              <div class="fx-sol-meta"><span>CR-L/M · NKNP · KNP</span><span>→</span></div>
            </div>
          </a>
          <a class="fx-sol-card" href="solutions/led-lighting.html">
            <div class="fx-sol-media">
              <img src="../assets/images/application-3.webp" alt="LED driver and outdoor industrial lighting resistors" loading="lazy">
              <span class="fx-sol-tag">03 · LED LIGHTING</span>
            </div>
            <div class="fx-sol-body">
              <h3>LED Drivers &amp; Industrial Lighting</h3>
              <p>Engineered for 85–105°C enclosed driver housings and outdoor lightning surges with 235°C/275°C ratings and FK standoff forming.</p>
              <div class="fx-sol-meta"><span>RXM · MOF WS · KNP</span><span>→</span></div>
            </div>
          </a>
          <a class="fx-sol-card" href="solutions/audio-hifi.html">
            <div class="fx-sol-media">
              <img src="../assets/images/application-4.webp" alt="Audio amplifier and Hi-Fi crossover non-inductive resistors" loading="lazy">
              <span class="fx-sol-tag">04 · AUDIO &amp; HI-FI</span>
            </div>
            <div class="fx-sol-body">
              <h3>Audio Amplifiers &amp; Crossovers</h3>
              <p>Ayrton-Perry opposing bifilar winding eliminates 20Hz–20kHz phase shift and high-frequency ringing, paired with low-noise metal film gain stages.</p>
              <div class="fx-sol-meta"><span>NKNP · MF · CR-L</span><span>→</span></div>
            </div>
          </a>
          <a class="fx-sol-card" href="solutions/appliances.html">
            <div class="fx-sol-media">
              <img src="../assets/images/application-5.webp" alt="Smart home appliances and metering PCB resistors" loading="lazy">
              <span class="fx-sol-tag">05 · APPLIANCES</span>
            </div>
            <div class="fx-sol-body">
              <h3>Smart Appliances &amp; Metering</h3>
              <p>T52 axial and FBT 5.0mm vertical auto-insertion taping, frog-leg/FK anti-tilt forming, and ≥1.5kV insulated sleeving for high wave-solder yield.</p>
              <div class="fx-sol-meta"><span>CF · MF FBT · KNP</span><span>→</span></div>
            </div>
          </a>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="case-studies">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">MASS PRODUCTION PROOF</p>
            <h2 class="fx-h2">Quantified B2B mass-production case studies</h2>
          </div>
          <p class="fx-section-desc">Real engineering outcomes delivered with power supply, EV charging, pro-audio, and HVAC appliance manufacturers.</p>
        </div>
        <div class="fx-case-grid">
          <article class="fx-case-card">
            <span class="fx-case-kpi">−3 Operators/Line · 2kV Surge</span>
            <h3>65W GaN Fast Charger: Axial to SMD MELF</h3>
            <p>Replacing a manual-insertion 1W axial wirewound with <strong>RXM 0309 dual-cap MELF</strong> moved assembly onto automated SMT lines while passing 1.2/50μs 2kV surge and UL 1412 flameproof testing.</p>
            <div class="fx-case-spec">Part: RXM 0309 · 1WS · UL 1412 Flameproof</div>
          </article>
          <article class="fx-case-card">
            <span class="fx-case-kpi">10,000+ Cycles · −62% BOM Cost</span>
            <h3>30kW EV DC Charger: Cement vs. Aluminum-Housed</h3>
            <p>Switching DC-bus pre-charge to <strong>CR-L 20W wirewound-core cement</strong> achieved 10,000+ surge cycles with zero failures, ΔR &lt; 0.8%, and 62% lower unit cost than aluminum-housed resistors.</p>
            <div class="fx-case-spec">Part: CR-L 20W · Wirewound Core ±300 ppm/°C</div>
          </article>
          <article class="fx-case-card">
            <span class="fx-case-kpi">Zero 250kHz Ringing · Flat Phase</span>
            <h3>Class-AB Pro Amplifier: Non-Inductive Ballast</h3>
            <p>Adopting <strong>NKNP 3W 0.22Ω</strong> with Ayrton-Perry opposing bifilar winding eliminated 250kHz switching ringing and phase shift across 20Hz–20kHz.</p>
            <div class="fx-case-spec">Part: NKNP 3W · 0.22Ω ±5%</div>
          </article>
          <article class="fx-case-card">
            <span class="fx-case-kpi">−55% PCB Footprint · 99.94% Yield</span>
            <h3>Inverter AC Control Board: FBT 5.0mm Radial</h3>
            <p>Converting horizontal resistors to <strong>MF 1W FBT 5.0mm vertical radial tape</strong> cut PCB area by 55% and sustained 99.94% high-speed auto-insertion yield.</p>
            <div class="fx-case-spec">Part: MF 1W · ±1% · FBT 5.0mm Ammo</div>
          </article>
        </div>
        <p class="fx-section-action"><a href="solutions/case-studies.html"><span>Case Studies</span><span aria-hidden="true">→</span></a></p>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="cross-reference">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">BRAND CROSS-REFERENCE</p>
            <h2 class="fx-h2">Interactive 8-Series Global Brand Cross-Reference</h2>
          </div>
          <p class="fx-section-desc">Search any Vishay, Yageo, KOA Speer, TE (Neohm), Ohmite, Stackpole, Firstohm, or RoyalOhm family to find your direct Huaxing equivalent and request free samples.</p>
        </div>
        <div class="fx-xref-toolbar">
          <div class="fx-xref-search-wrap">
            <svg class="fx-xref-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input type="search" class="fx-xref-search" placeholder="Search brand or series: VR37, SQP, PR02, KNP, SWM, MOX..." aria-label="Search global resistor cross-reference">
          </div>
          <div class="fx-xref-chips" role="tablist" aria-label="Filter by global brand">
            <button type="button" class="fx-xref-chip is-active" data-brand="all">All Brands</button>
            <button type="button" class="fx-xref-chip" data-brand="vishay">Vishay</button>
            <button type="button" class="fx-xref-chip" data-brand="yageo">Yageo</button>
            <button type="button" class="fx-xref-chip" data-brand="koa">KOA Speer</button>
            <button type="button" class="fx-xref-chip" data-brand="te">TE (Neohm)</button>
            <button type="button" class="fx-xref-chip" data-brand="ohmite">Ohmite</button>
            <button type="button" class="fx-xref-chip" data-brand="stackpole">Stackpole</button>
            <button type="button" class="fx-xref-chip" data-brand="firstohm">Firstohm</button>
            <button type="button" class="fx-xref-chip" data-brand="royalohm">RoyalOhm</button>
          </div>
        </div>
        <div class="fx-xref-wrap">
          <table class="fx-xref-table">
            <thead>
              <tr>
                <th>Huaxing Series</th>
                <th>Technology</th>
                <th>Equivalent Global Families</th>
                <th>Key Ratings</th>
                <th>Direct Factory Edge</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr data-brands="yageo koa stackpole te royalohm">
                <td class="fx-xref-hx">CF / RT</td>
                <td>Carbon Film</td>
                <td><strong>Yageo</strong> CFR · <strong>KOA</strong> CF/CFS · <strong>Stackpole</strong> CF/CFM · <strong>TE</strong> CFR · <strong>RoyalOhm</strong> CFR</td>
                <td>1/8W–5W · 1Ω–10MΩ · ±2%/±5%</td>
                <td>Stocked standard values · T52/T63 ammo</td>
                <td><button type="button" class="fx-xref-cta-btn" data-series="CF/RT Carbon Film">Sample →</button></td>
              </tr>
              <tr data-brands="vishay yageo koa te stackpole">
                <td class="fx-xref-hx">MF / RJ</td>
                <td>Metal Film</td>
                <td><strong>Vishay</strong> MBA/MBB/MRS25/CMF · <strong>Yageo</strong> MFR · <strong>KOA</strong> MF/MFS · <strong>TE</strong> LR/YR · <strong>Stackpole</strong> RNF</td>
                <td>1/8W–3W · ±1%/±0.5% · ±100 ppm/°C</td>
                <td>40 in-house groovers · FBT 5.0mm radial</td>
                <td><button type="button" class="fx-xref-cta-btn" data-series="MF/RJ Metal Film">Sample →</button></td>
              </tr>
              <tr data-brands="yageo koa vishay te stackpole royalohm">
                <td class="fx-xref-hx">MOF / RY</td>
                <td>Metal Oxide Film</td>
                <td><strong>Yageo</strong> RSF/WS · <strong>KOA</strong> MOS/MOSX · <strong>Vishay</strong> PR01/PR02/PR03 · <strong>TE</strong> ROX · <strong>Stackpole</strong> RSMF</td>
                <td>1/4W–5W (incl. WS) · +235°C · Flameproof</td>
                <td>6×–35× pulse &amp; thermal shock endurance</td>
                <td><button type="button" class="fx-xref-cta-btn" data-series="MOF/RY Metal Oxide">Sample →</button></td>
              </tr>
              <tr data-brands="vishay koa te ohmite stackpole">
                <td class="fx-xref-hx"><a href="products/ri40.html" style="color:inherit;text-decoration:underline">RI40 / MG</a></td>
                <td>High-Voltage Glaze</td>
                <td><strong>Vishay</strong> VR25/VR37/VR68 · <strong>KOA</strong> RK92/RKH · <strong>TE</strong> HVR · <strong>Ohmite</strong> MOX/Mini-Mox · <strong>Stackpole</strong> HVC</td>
                <td>Max 5000V · 10 kV Surge · 10kΩ–1000MΩ</td>
                <td>In-house 10 kV surge lab · Short lead time</td>
                <td><button type="button" class="fx-xref-cta-btn" data-series="RI40/MG High-Voltage Glaze">Sample →</button></td>
              </tr>
              <tr data-brands="yageo vishay te koa stackpole royalohm">
                <td class="fx-xref-hx">KNP / RX21</td>
                <td>Flameproof Wirewound</td>
                <td><strong>Yageo</strong> KNP/FKN · <strong>Vishay</strong> AC01/AC03/AC05/PAC · <strong>TE</strong> EP/FRN · <strong>KOA</strong> BWR/RF · <strong>Stackpole</strong> WW</td>
                <td>1/4W–5W (incl. WS) · 0.1Ω–2.2kΩ · UL Certified</td>
                <td>110 winding machines · Custom fusing &amp; forming</td>
                <td><button type="button" class="fx-xref-cta-btn" data-series="KNP/RX21 Wirewound">Sample →</button></td>
              </tr>
              <tr data-brands="yageo vishay ohmite stackpole">
                <td class="fx-xref-hx">NKNP</td>
                <td>Non-Inductive Wirewound</td>
                <td><strong>Yageo</strong> NKN · <strong>Vishay Dale</strong> NS-2B/NS-5 · <strong>Ohmite</strong> 20/40 Non-Inductive · <strong>Stackpole</strong> NS/NWW</td>
                <td>1/2W–5W · 0.1Ω–43Ω · Ayrton-Perry Winding</td>
                <td>Eliminates >50kHz ringing · −40%+ cost vs. OEM</td>
                <td><button type="button" class="fx-xref-cta-btn" data-series="NKNP Non-Inductive">Sample →</button></td>
              </tr>
              <tr data-brands="vishay te stackpole firstohm">
                <td class="fx-xref-hx">RXM MELF</td>
                <td>Wirewound SMD MELF</td>
                <td><strong>Firstohm</strong> SWM/SWM-F · <strong>TE</strong> SMW1/SMW2/SMW3 · <strong>Vishay</strong> MMB/SMM (surge) · <strong>Stackpole</strong> SMR/SMW</td>
                <td>0207–0411 · 1Ω–100Ω · UL 1412 · +275°C</td>
                <td>EIA-481-D reel · 1kV–2kV+ 1.2/50μs surge</td>
                <td><button type="button" class="fx-xref-cta-btn" data-series="RXM Wirewound MELF">Sample →</button></td>
              </tr>
              <tr data-brands="yageo te koa ohmite royalohm">
                <td class="fx-xref-hx">CR-L / CR-M</td>
                <td>Cement Power</td>
                <td><strong>Yageo</strong> SQP/SQM/SQZ · <strong>TE</strong> SQP/SQM/SQW · <strong>KOA</strong> BWR/BGR · <strong>Ohmite</strong> TWW/TW · <strong>RoyalOhm</strong> PRW/PRM</td>
                <td>Axial 1–40W / Vertical 2–10W · Dual-Core</td>
                <td>RoHS alumina case · Custom forming · Factory direct</td>
                <td><button type="button" class="fx-xref-cta-btn" data-series="CR-L/CR-M Cement Power">Sample →</button></td>
              </tr>
            </tbody>
          </table>
          <div class="fx-xref-empty">No exact match? Email your BOM or reference part numbers to <strong>sales@hx-ohm.com</strong> for a 24-hour engineering cross-reference sheet.</div>
        </div>
        <p class="fx-section-action"><a href="technical/tools.html"><span>Explore full engineering tools</span><span aria-hidden="true">→</span></a></p>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="factory-proof">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">FACTORY &amp; QUALITY SLA</p>
            <h2 class="fx-h2">Foshan Shunde manufacturing base &amp; audited quality commitments</h2>
          </div>
          <p class="fx-section-desc">21 years (2006–2027) of in-house winding, grooving, welding, coating &amp; forming (219+ machines, LCSC core supplier)—backed by lot-traceable CoA reports.</p>
        </div>
        <div class="fx-factory-grid">
          <figure class="fx-factory-fig"><img src="../assets/images/factory-winding.webp" alt="110 winding machines" loading="lazy"><figcaption><strong>110 Winding Machines</strong>8 leadless + 102 leaded winders with 4 inline resistance monitors.</figcaption></figure>
          <figure class="fx-factory-fig"><img src="../assets/images/factory-welding.webp" alt="37 welders and 40 groovers" loading="lazy"><figcaption><strong>37 Welders + 40 Groovers</strong>Automated spiral trimming and end-cap welding from 1/4W to 5W.</figcaption></figure>
          <figure class="fx-factory-fig"><img src="../assets/images/factory-cut.webp" alt="8 graded coating lines" loading="lazy"><figcaption><strong>8 Graded Coating Lines</strong>T60–T94 curing tunnels and flameproof lacquer with 14 test meters.</figcaption></figure>
          <figure class="fx-factory-fig"><img src="../assets/images/factory-taping.webp" alt="24 forming and taping units" loading="lazy"><figcaption><strong>24 Forming &amp; Taping Units</strong>Ready M12.5–M22.5 molds with zero tooling fee and 3–5 day samples.</figcaption></figure>
        </div>
        <div class="fx-kpi-strip">
          <div class="fx-kpi-box"><div class="fx-kpi-val">&lt; 0.5%</div><div class="fx-kpi-lbl">Monthly finished-lot rejection ceiling; 100% 4-wire auto-sorted</div></div>
          <div class="fx-kpi-box"><div class="fx-kpi-val">&gt; 98%</div><div class="fx-kpi-lbl">On-time volume delivery under EXW / FOB Shenzhen / CIF / DDP</div></div>
          <div class="fx-kpi-box"><div class="fx-kpi-val">24h / 72h / 7d</div><div class="fx-kpi-lbl">8D SLA: 24h containment, 72h lab root cause, 7-day closure</div></div>
          <div class="fx-kpi-box"><div class="fx-kpi-val">12 Months</div><div class="fx-kpi-lbl">Solderability storage (15–35°C, ≤70% RH); vacuum + HIC for SMT</div></div>
        </div>
        <div class="fx-badge-wall">
          <div class="fx-badge-item"><img src="../assets/images/badge-iso9001.svg" alt="ISO 9001" loading="lazy"><div><strong>ISO 9001 Quality System</strong><span>Since 2006 with full lot traceability</span></div></div>
          <div class="fx-badge-item"><img src="../assets/images/badge-ul1412.svg" alt="UL 1412" loading="lazy"><div><strong>UL / UL 1412 Flameproof</strong><span>Wirewound safety &amp; MELF flameproof verified</span></div></div>
          <div class="fx-badge-item"><img src="../assets/images/badge-cqc.svg" alt="CQC" loading="lazy"><div><strong>CQC Product Safety</strong><span>Certs CQC23001411224 / 26 / 28</span></div></div>
          <div class="fx-badge-item"><img src="../assets/images/badge-rohs.svg" alt="RoHS 2.0" loading="lazy"><div><strong>SGS RoHS 2.0 &amp; REACH</strong><span>Annual audit; SVHC 211+ &lt;0.1% w/w</span></div></div>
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
    <section class="fx-section fx-section--white" id="home-faq">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">TOOLS &amp; BUYER FAQ</p>
            <h2 class="fx-h2">Engineering tools &amp; buyer frequently asked questions</h2>
          </div>
          <p class="fx-section-desc">Free online calculators, A-vs-B engineering comparisons, and answers on samples, CoA reports, and export logistics.</p>
        </div>
        <div class="fx-res-grid">
          <a class="fx-res-card" href="technical/tools.html"><strong>Derating &amp; Color Code Tool →</strong><span>Calculate ambient power derating, 1.2/50μs surge margin, and 4/5-band codes.</span></a>
          <a class="fx-res-card" href="technical/comparisons.html"><strong>A-vs-B Series Comparisons →</strong><span>Carbon vs. Metal Film, MOF vs. Wirewound, and KNP vs. NKNP trade-offs.</span></a>
          <a class="fx-res-card" href="technical/e24-e96-chart.html"><strong>E24 / E96 &amp; Dimension Chart →</strong><span>Standard resistance series and mechanical outlines from 1/8W to 40W.</span></a>
          <a class="fx-res-card" href="technical/glossary.html"><strong>20-Term Resistor Glossary →</strong><span>TCR, pulse overload, dielectric withstand, and Ayrton-Perry winding.</span></a>
        </div>
        <div class="fx-home-faq">
          <details open><summary>What is the sample lead time and tooling fee for lead forming?</summary><p>Standard values and M12.5/M15/M20/M22.5 horizontal molds carry zero tooling fee with 3–5 business day sample turnaround, shipped with bilingual approval sheets.</p></details>
          <details><summary>What quality and compliance documents ship with orders?</summary><p>We provide lot-specific CoA reports (100% 4-wire sorted, third-party CNAS-accredited lab test reports available), ISO 9001 / UL / CQC certificates, and annual SGS RoHS 2.0 &amp; REACH SVHC 211+ declarations.</p></details>
          <details><summary>How do I verify a drop-in replacement for Yageo, Vishay, or KOA?</summary><p>Send your BOM or reference part numbers to sales@hx-ohm.com or via the RFQ form below. Our factory engineers reply within 24 weekday hours with a parameter match and sample plan.</p></details>
          <details><summary>What packaging and export Incoterms are supported?</summary><p>B/P bulk, T52/T63 axial ammo (EIA-296-E), FBT 5.0mm radial ammo (IEC 60286-2), and RXM SMT carrier reels (EIA-481-D vacuum + HIC). Export terms include EXW, FOB Shenzhen, CIF, and DDP.</p></details>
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
              <a class="fx-contact-value" href="tel:+8675727783601">+86 757 2778 3601</a>
            </div>
            <div class="fx-contact-item">
              <div class="fx-contact-label">${esc(h.contactLabels.email)}</div>
              <a class="fx-contact-value" href="mailto:sales@hx-ohm.com">sales@hx-ohm.com</a>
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
  const seriesSlugs = ["cf", "mf", "mof", "ri40", "knp", "nknp", "rxm", "cr"];

  const cardsHtml = seriesSlugs
    .map((slug) => {
      const meta = PRODUCT_META[slug];
      const row = L.seriesRows.find((r) => r.id === `series-${slug}`);
      const cardData = p.cards.find((c) => upgradeImg(c.img) === meta.img);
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
        <p class="fx-product-count"><span id="fx-product-count">8</span> ${esc(p.countSuffix)}</p>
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
            <img src="../assets/images/studio-forming.webp" alt="${esc(ui.oemTitle)}" width="1280" height="720" loading="lazy" decoding="async">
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
          <img src="../assets/images/derating-curve.svg" alt="${esc(t.deratingTitle)}" width="1080" height="540" loading="lazy" decoding="async">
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
          <p>${esc(String(t.howToBody || "").replace(/szxyhx@163\.com/g, "sales@hx-ohm.com"))}</p>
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
      ([kicker, title, desc], i) => `          <article class="fx-card">
            <div class="fx-cert-card-head">
              <img class="fx-cert-badge" src="../assets/images/${CERT_BADGES[i]}" alt="${esc(kicker)}" width="58" height="58" loading="lazy">
              <div>
                <div class="fx-card-kicker" style="margin-bottom:4px">${esc(kicker)}</div>
                <h3>${esc(title)}</h3>
              </div>
            </div>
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
        <div class="fx-card-grid fx-card-grid--two">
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
      const mainRaw = card.main.replace(/szxyhx@163\.com/g, "sales@hx-ohm.com");
      const hrefRaw = card.href.replace(/szxyhx@163\.com/g, "sales@hx-ohm.com");
      const mainText = L.dir === "rtl" ? mainRaw.replace(/→/g, "←") : mainRaw;
      const mainNode = hrefRaw
        ? `<a class="fx-contact-main" href="${esc(hrefRaw)}">${esc(mainText)}</a>`
        : `<strong>${esc(mainText)}</strong>`;
      return `          <article class="fx-contact-card">
            <div class="fx-contact-label">${esc(card.label)}</div>
            ${mainNode}
            <span class="fx-contact-sub">${esc(card.sub)}</span>
          </article>`;
    })
    .join("\n");

  const checklistHtml = c.checklist.map((item) => `          <li>${esc(item)}</li>`).join("\n");

  return `${renderHead(L, "contact", { title: c.title, description: String(c.description || "").replace(/szxyhx@163\.com/g, "sales@hx-ohm.com"), pageType: "ContactPage", breadcrumbLabel: L.nav.contact })}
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

  const row = pSlug !== "forming"
    ? (L.seriesRows.find((r) => r.id === `series-${pSlug}`) || (pSlug === "ri40" ? {
        id: "series-ri40",
        code: "RI40 / MG",
        name: L.slug === "zh" ? "高压玻璃釉电阻器" : "High-Voltage Metal Glaze Resistor",
        construction: L.slug === "zh" ? "粉漆/灰漆高压玻璃釉结构" : "Pink/Grey High-Voltage Metal Glaze",
        power: "1/4W–5W (Max 5000V)",
        resistance: "10kΩ–1000MΩ",
        tol: "±1% / ±2% / ±5%",
        tcr: "±200 ppm/°C",
        pack: "T52 / T63 / B·P",
        notes: L.slug === "zh" ? "最高耐压 5000V · 10 kV 雷击浪涌 · 替代 Vishay VR37" : "Max 5000V · 10 kV Surge · Vishay VR37 Alternative"
      } : null))
    : null;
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
      : L.products.cards.find((c) => upgradeImg(c.img) === meta.img);
    leadText = cardMatch ? cardMatch.desc : (row ? `${row.construction} · ${row.power} · ${row.resistance}` : ui.oemDesc);
    highlights = pSlug === "forming"
      ? L.home.formingCards.slice(0, 3)
      : L.products.compareCards;
  }

  if (pSlug === "forming") {
    kpis = ["24 Units", "M / F / FK", "T52 / F Sleeve", "B/P · T · FBT"];
  } else if (pSlug === "ri40") {
    kpis = ["1/4W–5W (5000V)", "10kΩ–1000MΩ", "±1% / ±2% / ±5%", "T52/T63 · B/P"];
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
          <img src="${assetPrefix}assets/images/derating-curve.svg" alt="RXM MELF derating curve" width="1080" height="540" loading="lazy" decoding="async">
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
        </div>${meta.diagram === "derating" ? `\n        <div class="fx-diagram-box">\n          <img src="${assetPrefix}assets/images/derating-curve.svg" alt="${esc(titleText)}" width="1080" height="540" loading="lazy" decoding="async">\n          <p class="fx-diagram-caption">${esc(dcap)}</p>\n        </div>` : ""}`;
  }

  // Deep engineering sections (v17): Dimensions & Voltage Table, Part Number Decoder,
  // IEC 60115-1 Reliability Matrix, Application Circuits, and Engineering FAQ.
  const dUi = DEEP_UI[L.slug] || DEEP_UI.en;
  const dLang = L.slug === "zh" ? "zh" : "en";
  const pd = PRODUCT_DEEP[pSlug];
  const dimHeads = pd.dimHeads[dLang];
  const dimRows = Array.isArray(pd.dimRows) ? pd.dimRows : pd.dimRows[dLang];
  const dimTableHtml = `        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>${esc(meta.code)} — ${esc(dUi.dimTitle)}</caption>
              <thead><tr>${dimHeads.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>
${dimRows.map((r) => `                <tr><td><span class="fx-code">${esc(r[0])}</span></td>${r.slice(1).map((cell, ci) => `<td class="${ci < 4 ? "fx-mono" : ""}" data-label="${esc(dimHeads[ci + 1])}">${esc(cell)}</td>`).join("")}</tr>`).join("\n")}
              </tbody>
            </table>
          </div>
        </div>`;

  const pnSeriesCode = pSlug === "forming" ? "KNP" : pSlug.toUpperCase();
  const isZh = L.slug === "zh";
  const pnBuilderHtml = `
        <div class="fx-pn-builder" data-series="${esc(pnSeriesCode)}">
          <div class="fx-pn-builder-head">
            <h3>${isZh ? "交互式标准料号生成器（Orderable Part Number Builder）" : "Interactive Orderable Part Number Builder"}</h3>
            <button type="button" class="fx-print-btn fx-print-btn--light" data-fx-print>${isZh ? "🖨 导出 / 打印 PDF 规格书" : "🖨 Export / Print PDF Datasheet"}</button>
          </div>
          <div class="fx-pn-controls">
            <div class="fx-pn-field">
              <label>${isZh ? "功率 / 封装" : "Power / Size"}</label>
              <select data-pn="power">
                ${pSlug === "rxm"
                  ? `<option value="0207">0207 (1/4W–1WSS)</option><option value="0309" selected>0309 (1/2W–2WSS)</option><option value="0410">0410 (1W–3WSS)</option><option value="0411">0411 (1W–3WSS)</option>`
                  : pSlug === "cr"
                    ? `<option value="5W">5W</option><option value="10W" selected>10W</option><option value="15W">15W</option><option value="20W">20W</option><option value="30W">30W</option><option value="40W">40W</option>`
                    : `<option value="1/4W">1/4W</option><option value="1/2W">1/2W</option><option value="1W" selected>1W</option><option value="2W">2W</option><option value="3W">3W</option><option value="5W">5W</option>`}
              </select>
            </div>
            <div class="fx-pn-field">
              <label>${isZh ? "标称阻值" : "Resistance"}</label>
              <input type="text" data-pn="value" value="${pSlug === "ri40" ? "10M" : pSlug === "nknp" ? "0R22" : "10K"}" placeholder="e.g. 10R, 4K7, 10M">
            </div>
            <div class="fx-pn-field">
              <label>${isZh ? "允许偏差" : "Tolerance"}</label>
              <select data-pn="tol">
                <option value="F">F (±1%)</option>
                <option value="G">G (±2%)</option>
                <option value="J" selected>J (±5%)</option>
                <option value="K">K (±10%)</option>
              </select>
            </div>
            <div class="fx-pn-field">
              <label>${isZh ? "包装 / 成型" : "Packaging / Forming"}</label>
              <select data-pn="pack">
                <option value="T52" selected>T52 Axial Ammo</option>
                <option value="T63">T63 Axial Ammo</option>
                <option value="FBT">FBT 5.0mm Radial</option>
                <option value="M15">M15 Horizontal Form</option>
                <option value="FK">FK Vertical Standoff</option>
                <option value="B">B / P Bulk Box</option>
              </select>
            </div>
          </div>
          <div class="fx-pn-output-bar">
            <span class="fx-pn-code">${esc(pnSeriesCode)}-1W-10K-J-T52</span>
            <div class="fx-pn-actions">
              <button type="button" class="fx-pn-btn" data-pn-copy>${isZh ? "复制料号" : "Copy P/N"}</button>
              <a class="fx-pn-btn" href="${isZh ? "https://list.szlcsc.com/brand/12344.html" : "https://www.lcsc.com/brand-detail/12344.html"}" target="_blank" rel="noopener">${isZh ? "立创购样" : "LCSC Global"}</a>
              <a class="fx-pn-btn fx-pn-btn--primary" data-pn-rfq data-base-href="${contactUrl}" href="${contactUrl}">${isZh ? "免费领样 / 询价 →" : "Free Sample / Quote →"}</a>
            </div>
          </div>
          <div class="fx-sample-note" style="color:var(--ink-muted);margin-top:10px;">${isZh ? "* 免费样品：限企业邮箱申请 · 快递到付（客户 DHL/FedEx 账号）· 常规阻值 3–5 个工作日发出。" : "* Free samples (10–50 pcs): Corporate email verification · Freight collect (DHL/FedEx account) · Standard values ship in 3–5 business days."}</div>
        </div>`;

  const pnSegsHtml = pd.pnSegments[dLang]
    .map(([code, label, desc]) => `          <div class="fx-pn-seg"><div class="fx-pn-code">${esc(code)}</div><div class="fx-pn-label">${esc(label)}</div><div class="fx-pn-desc">${esc(desc)}</div></div>`)
    .join("\n") + pnBuilderHtml;

  const relHeads = RELIABILITY_MATRIX.heads[dLang];
  const relRows = RELIABILITY_MATRIX.rows[dLang].slice(0, 8);
  const relTableHtml = `        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>IEC 60115-1 / GB/T 5729</caption>
              <thead><tr>${relHeads.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>
${relRows.map(([item, cond, crit, scope]) => `                <tr><td><strong>${esc(item)}</strong></td><td data-label="${esc(relHeads[1])}">${esc(cond)}</td><td class="fx-mono" data-label="${esc(relHeads[2])}">${esc(crit)}</td><td class="fx-mono-muted" data-label="${esc(relHeads[3])}">${esc(scope)}</td></tr>`).join("\n")}
              </tbody>
            </table>
          </div>
        </div>`;

  const appsHtml = pd.apps[dLang]
    .map(([k, t, d]) => `          <article class="fx-card"><div class="fx-card-kicker">${esc(k)}</div><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`)
    .join("\n");

  const sceneMap = {
    cf: "studio-packaging-export.webp",
    mf: "studio-audio-amp.webp",
    mof: "studio-smps-board.webp",
    knp: "studio-smps-board.webp",
    nknp: "studio-audio-amp.webp",
    rxm: "studio-led-melf.webp",
    cr: "studio-ev-power.webp",
    forming: "studio-packaging-export.webp"
  };
  const sceneImg = sceneMap[pSlug] || "studio-power-load.webp";
  const appBulletsHtml = pd.apps[dLang]
    .map(([, t, d]) => `            <li><strong>${esc(t)}</strong> — ${esc(d)}</li>`)
    .join("\n");

  const faqsHtml = pd.faqs[dLang]
    .map(([q, a], idx) => `          <details class="fx-faq-item"${idx === 0 ? " open" : ""}><summary>${esc(q)}</summary><div class="fx-faq-body">${esc(a)}</div></details>`)
    .join("\n");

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
    ogImage: meta.img,
    faqSchema: pd.faqs[dLang],
    productSchema: { name: titleText, description: leadText, image: meta.img, code: meta.code }
  })}
<body class="flagship-page">
${renderHeader(L, pageKey, null, assetPrefix)}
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
              <button class="fx-btn fx-btn--ghost fx-print-btn" type="button" onclick="window.print()">${esc((V19_NAV[L.slug] || V19_NAV.en).printPdfBtn)}</button>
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
    <section class="fx-section fx-section--white" id="dimensions">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.dimEyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.dimTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(dUi.dimDesc)}</p>
        </div>
${dimTableHtml}
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="part-numbering">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.pnEyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.pnTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(dUi.pnDesc)}</p>
        </div>
        <div class="fx-pn-decoder">
${pnSegsHtml}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="reliability">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.relEyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.relTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(dUi.relDesc)}</p>
        </div>
${relTableHtml}
        <div class="fx-diagram-box" style="margin-top:28px">
          <img src="${assetPrefix}assets/images/resistor-cutaway.svg" alt="${esc(titleText)} internal architecture" width="1080" height="380" loading="lazy" decoding="async">
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="applications">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.appEyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.appTitle)}</h2>
          </div>
        </div>
        <div class="fx-media-split" style="margin-top:0;margin-bottom:32px">
          <div class="fx-media-frame">
            <img src="${assetPrefix}assets/images/${sceneImg}" alt="${esc(titleText)}" width="1280" height="720" loading="lazy" decoding="async">
          </div>
          <div class="fx-media-copy">
            <h3>${esc(titleText)}</h3>
            <p>${esc(leadText)}</p>
            <ul class="fx-media-bullets">
${appBulletsHtml}
            </ul>
          </div>
        </div>
        <div class="fx-card-grid">
${appsHtml}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="faq">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.faqEyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.faqTitle)}</h2>
          </div>
        </div>
        <div class="fx-faq-list">
${faqsHtml}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="related">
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

function renderSubPage(L, def) {
  const m = NAV_MENUS[L.slug];
  const ui = m.ui;
  const arrow = L.dir === "rtl" ? "←" : "→";
  const depth = (L.slug === "zh" ? 0 : 1) + def.path.split("/").length - 1;
  const assetPrefix = "../".repeat(depth);
  const isZhEn = L.slug === "zh" || L.slug === "en";
  const isTech = def.section === "technical";
  const isSol = def.section === "solutions";
  const isNote = def.section === "notes";
  const sNav = SOLUTIONS_NAV[L.slug] || SOLUTIONS_NAV.en;
  const v19 = V19_NAV[L.slug] || V19_NAV.en;
  const v25 = V25_NAV[L.slug] || V25_NAV.en;
  const dLang = L.slug === "zh" ? "zh" : "en";
  const parentName = isNote ? v19.appNotes[1] : isSol ? sNav.label : isTech ? L.nav.technical : L.nav.quality;
  const parentUrl = isNote ? ROUTE_MAP["tech-app-notes"][L.slug] : isSol ? ROUTE_MAP["sol-smps"][L.slug] : ROUTE_MAP[def.section][L.slug];
  const contactUrl = ROUTE_MAP.contact[L.slug];

  let titleText = "";
  let subDesc = "";
  let pageTitle = "";

  if (isNote) {
    titleText = def.note.title[dLang];
    subDesc = def.note.summary[dLang];
    pageTitle = `${titleText} | ${L.brandName}`;
  } else {
    const menuList = isSol
      ? [...sNav.items, v25.cases]
      : isTech
        ? [...m.techItems, sNav.toolsMenu, v19.appNotes, v25.comparisons, v25.glossary, v25.e24e96, v19.datasheets]
        : [...m.qualityItems, v19.packaging];
    const [, rawTitle, shortSubDesc] = menuList.find(([k]) => k === def.key);
    titleText = rawTitle;
    const richLede = SUBPAGE_LEDES[def.key] ? SUBPAGE_LEDES[def.key][dLang] : shortSubDesc;
    subDesc = (L.slug === "zh" || L.slug === "en") ? richLede : `${shortSubDesc} — ${richLede}`;
    const seoTitle = SUBPAGE_SEO_TITLES[def.key] ? SUBPAGE_SEO_TITLES[def.key][dLang] : titleText;
    pageTitle = (L.slug === "zh" || L.slug === "en")
      ? `${seoTitle} | ${L.brandName}`
      : `${titleText} — ${shortSubDesc} | ${L.brandName}`;
  }

  const dUi = DEEP_UI[L.slug] || DEEP_UI.en;
  let bodySections = "";

  if (def.key === "tech-matrix") {
    const th = isZhEn ? L.tableHeads : L.home.tableHeads.slice(0, 6);
    const rowsHtml = L.seriesRows
      .map((r) => {
        const pSlug = seriesSlugFromId(r.id);
        return `              <tr>
                <td><a class="fx-series-link" href="${ROUTE_MAP[`product-${pSlug}`][L.slug]}"><span class="fx-code">${esc(r.code)}</span><div class="fx-row-name">${esc(r.name)}</div></a></td>
                <td data-label="${esc(th[1])}">${esc(r.construction)}</td>
                <td class="fx-mono" data-label="${esc(th[2])}">${esc(r.power)}</td>
                <td class="fx-mono" data-label="${esc(th[3])}">${esc(r.resistance)}</td>
                <td class="fx-mono-muted" data-label="${esc(th[4])}">${esc(r.tol)}</td>
                <td data-label="${esc(th[5])}">${esc(r.pack)}</td>
              </tr>`;
      })
      .join("\n");
    const dmH = SUBPAGE_DEEP.decisionMatrix.heads[dLang];
    const dmR = SUBPAGE_DEEP.decisionMatrix.rows[dLang];
    const ccH = SUBPAGE_DEEP.colorCode.heads[dLang];
    const ccR = SUBPAGE_DEEP.colorCode.rows;
    bodySections = `    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-visual-banner">
          <img src="${assetPrefix}assets/images/studio-power-load.webp" alt="${esc(titleText)}" width="1280" height="720" fetchpriority="high" decoding="async">
        </div>
        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>${esc(titleText)}</caption>
              <thead><tr>${th.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>
${rowsHtml}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="decision-matrix">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.decisionEyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.decisionTitle)}</h2>
          </div>
        </div>
        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>${esc(dUi.decisionTitle)}</caption>
              <thead><tr>${dmH.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>
${dmR.map(([goal, pri, alt, why]) => `                <tr><td><strong>${esc(goal)}</strong></td><td><span class="fx-code">${esc(pri)}</span></td><td class="fx-mono-muted" data-label="${esc(dmH[2])}">${esc(alt)}</td><td data-label="${esc(dmH[3])}">${esc(why)}</td></tr>`).join("\n")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="color-code">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.colorEyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.colorTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(dUi.colorDesc)}</p>
        </div>
        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>IEC 60062 Color Code</caption>
              <thead><tr>${ccH.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>
${ccR.map(([hex, name, dig, mul, tol, tcr]) => `                <tr><td><span class="fx-color-cell"><span class="fx-color-swatch" style="background:${hex}"></span>${esc(name)}</span></td><td class="fx-mono" data-label="${esc(ccH[1])}">${esc(dig)}</td><td class="fx-mono" data-label="${esc(ccH[2])}">${esc(mul)}</td><td class="fx-mono" data-label="${esc(ccH[3])}">${esc(tol)}</td><td class="fx-mono-muted" data-label="${esc(ccH[4])}">${esc(tcr)}</td></tr>`).join("\n")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>`;
  } else if (def.key === "tech-knp-cr") {
    const kh = isZhEn ? L.knpHeads : L.technical.knpHeads;
    const kr = isZhEn ? L.knpRows : L.technical.knpRows;
    const nTitle = isZhEn ? L.nknpCalloutTitle : L.technical.nknpCalloutTitle;
    const nBody = isZhEn ? L.nknpCalloutBody : L.technical.nknpCalloutBody;
    const ck = isZhEn ? L.crKicker : L.technical.crKicker;
    const ct = isZhEn ? L.crTitle : L.technical.crTitle;
    const ci = isZhEn ? L.crIntro : L.technical.crIntro;
    const cb = isZhEn ? L.crBullets : L.technical.crBullets;
    const pcH = SUBPAGE_DEEP.powerCompare.heads[dLang];
    const pcR = SUBPAGE_DEEP.powerCompare.rows[dLang];
    const sc = SUBPAGE_DEEP.surgeCards[dLang];
    bodySections = `    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-visual-banner">
          <img src="${assetPrefix}assets/images/studio-power-load.webp" alt="${esc(titleText)}" width="1280" height="720" fetchpriority="high" decoding="async">
        </div>
        <div class="fx-two-grid">
          <div>
            <div class="fx-table-wrap">
              <div class="fx-table-scroll">
                <table class="fx-table fx-table--responsive">
                  <caption>KNP / RX21</caption>
                  <thead><tr>${kh.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
                  <tbody>
${kr.map(([pw, res, ins, tol]) => `                    <tr><td><span class="fx-code">${esc(pw)}</span></td><td class="fx-mono" data-label="${esc(kh[1])}">${esc(res)}</td><td class="fx-mono" data-label="${esc(kh[2])}">${esc(ins)}</td><td class="fx-mono-muted" data-label="${esc(kh[3])}">${esc(tol)}</td></tr>`).join("\n")}
                  </tbody>
                </table>
              </div>
            </div>
            <div class="fx-callout"><strong>${esc(nTitle)}</strong> ${esc(nBody)}</div>
          </div>
          <div>
            <div class="fx-card" style="height:100%">
              <div class="fx-card-kicker">${esc(ck)}</div>
              <h3>${esc(ct)}</h3>
              <p>${esc(ci)}</p>
              <ul class="fx-check-list">
${cb.map((b) => `                <li>${esc(b)}</li>`).join("\n")}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="power-compare">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.compareEyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.compareTitle)}</h2>
          </div>
        </div>
        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>KNP vs. NKNP vs. CR</caption>
              <thead><tr>${pcH.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>
${pcR.map(([dim, k1, k2, k3]) => `                <tr><td><strong>${esc(dim)}</strong></td><td data-label="${esc(pcH[1])}">${esc(k1)}</td><td data-label="${esc(pcH[2])}">${esc(k2)}</td><td data-label="${esc(pcH[3])}">${esc(k3)}</td></tr>`).join("\n")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="surge-sizing">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.surgeEyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.surgeTitle)}</h2>
          </div>
        </div>
        <div class="fx-card-grid">
${sc.map(([k, t, d]) => `          <article class="fx-card"><div class="fx-card-kicker">${esc(k)}</div><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("\n")}
        </div>
        <div class="fx-diagram-box" style="margin-top:32px">
          <img src="${assetPrefix}assets/images/thermal-pulse-curves.svg" alt="${esc(dUi.pulseChartTitle)}" width="1080" height="440" loading="lazy" decoding="async">
          <p class="fx-diagram-caption">${esc(dUi.pulseChartDesc)}</p>
        </div>
      </div>
    </section>`;
  } else if (def.key === "tech-derating") {
    const dcap = isZhEn ? L.deratingCaption : L.technical.deratingCaption;
    const dtH = SUBPAGE_DEEP.deratingTable.heads[dLang];
    const dtR = SUBPAGE_DEEP.deratingTable.rows[dLang];
    const pcbG = SUBPAGE_DEEP.pcbGuidelines[dLang];
    const dFaq = SUBPAGE_DEEP.deratingFaqs[dLang];
    bodySections = `    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-diagram-stack">
          <div class="fx-diagram-box" style="margin-top:0">
            <img src="${assetPrefix}assets/images/derating-curve.svg" alt="${esc(titleText)}" width="1080" height="540" fetchpriority="high" decoding="async">
            <p class="fx-diagram-caption">${esc(dcap)}</p>
          </div>
          <div class="fx-section-head" style="margin-top:16px">
            <div>
              <p class="fx-eyebrow">${esc(dUi.pulseChartEyebrow)}</p>
              <h2 class="fx-h2">${esc(dUi.pulseChartTitle)}</h2>
            </div>
            <p class="fx-section-desc">${esc(dUi.pulseChartDesc)}</p>
          </div>
          <div class="fx-diagram-box" style="margin-top:0">
            <img src="${assetPrefix}assets/images/thermal-pulse-curves.svg" alt="${esc(dUi.pulseChartTitle)}" width="1080" height="440" loading="lazy" decoding="async">
            <p class="fx-diagram-caption">${esc(dUi.pulseChartDesc)}</p>
          </div>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="derating-lookup">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.deratingTableEyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.deratingTableTitle)}</h2>
          </div>
          <p class="fx-section-desc">${esc(dUi.deratingTableDesc)}</p>
        </div>
        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>${esc(dUi.deratingTableTitle)}</caption>
              <thead><tr>${dtH.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>
${dtR.map(([ta, c1, c2, c3, c4]) => `                <tr><td><span class="fx-code">${esc(ta)}</span></td><td class="fx-mono" data-label="${esc(dtH[1])}">${esc(c1)}</td><td class="fx-mono" data-label="${esc(dtH[2])}">${esc(c2)}</td><td class="fx-mono" data-label="${esc(dtH[3])}">${esc(c3)}</td><td class="fx-mono" data-label="${esc(dtH[4])}">${esc(c4)}</td></tr>`).join("\n")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="pcb-thermal">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.pcbEyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.pcbTitle)}</h2>
          </div>
        </div>
        <div class="fx-card-grid fx-card-grid--two">
${pcbG.map(([k, t, d]) => `          <article class="fx-card"><div class="fx-card-kicker">${esc(k)}</div><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("\n")}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="thermal-faq">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.faqEyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.faqTitle)}</h2>
          </div>
        </div>
        <div class="fx-faq-list">
${dFaq.map(([q, a], idx) => `          <details class="fx-faq-item"${idx === 0 ? " open" : ""}><summary>${esc(q)}</summary><div class="fx-faq-body">${esc(a)}</div></details>`).join("\n")}
        </div>
      </div>
    </section>`;
  } else if (def.key === "qual-process") {
    const steps = isZhEn ? L.processSteps : L.quality.processSteps;
    const qpH = SUBPAGE_DEEP.qcPlan.heads[dLang];
    const qpR = SUBPAGE_DEEP.qcPlan.rows[dLang];
    const trC = SUBPAGE_DEEP.traceCards[dLang];
    bodySections = `    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-visual-banner">
          <img src="${assetPrefix}assets/images/studio-factory.webp" alt="${esc(titleText)}" width="1280" height="720" fetchpriority="high" decoding="async">
        </div>
        <div class="fx-step-grid fx-step-grid--four">
${steps.map(([idx, t, d]) => `          <article class="fx-step"><span class="fx-step-index">${esc(idx)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("\n")}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="qc-plan">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.qcPlanEyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.qcPlanTitle)}</h2>
          </div>
        </div>
        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>IQC · IPQC · FQC · OQC</caption>
              <thead><tr>${qpH.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>
${qpR.map(([st, pt, smp, inst, crit]) => `                <tr><td><span class="fx-code">${esc(st)}</span></td><td data-label="${esc(qpH[1])}">${esc(pt)}</td><td class="fx-mono" data-label="${esc(qpH[2])}">${esc(smp)}</td><td data-label="${esc(qpH[3])}">${esc(inst)}</td><td data-label="${esc(qpH[4])}">${esc(crit)}</td></tr>`).join("\n")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="traceability">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.traceEyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.traceTitle)}</h2>
          </div>
        </div>
        <div class="fx-card-grid">
${trC.map(([k, t, d]) => `          <article class="fx-card"><div class="fx-card-kicker">${esc(k)}</div><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("\n")}
        </div>
      </div>
    </section>`;
  } else if (def.key === "qual-equipment") {
    const eh = isZhEn ? L.equipHeads : L.quality.equipHeads;
    const er = isZhEn ? L.equipRows : L.quality.equipRows;
    const slH = SUBPAGE_DEEP.slaTable.heads[dLang];
    const slR = SUBPAGE_DEEP.slaTable.rows[dLang];
    const mtC = SUBPAGE_DEEP.metroCards[dLang];
    bodySections = `    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-visual-banner">
          <img src="${assetPrefix}assets/images/studio-factory.webp" alt="${esc(titleText)}" width="1280" height="720" fetchpriority="high" decoding="async">
        </div>
        <div class="fx-fact-grid">
${er.map(([name, total, dist]) => `          <div class="fx-fact"><div class="fx-fact-value">${esc(total)}</div><div class="fx-fact-label">${esc(name)}</div><p>${esc(dist)}</p></div>`).join("\n")}
        </div>
        <div class="fx-table-wrap" style="margin-top:28px">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>${esc(titleText)}</caption>
              <thead><tr>${eh.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>
${er.map(([name, total, dist, util]) => `                <tr><td><span class="fx-code">${esc(name)}</span></td><td class="fx-mono" data-label="${esc(eh[1])}">${esc(total)}</td><td data-label="${esc(eh[2])}">${esc(dist)}</td><td data-label="${esc(eh[3])}">${esc(util)}</td></tr>`).join("\n")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="delivery-sla">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.slaEyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.slaTitle)}</h2>
          </div>
        </div>
        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>${esc(dUi.slaTitle)}</caption>
              <thead><tr>${slH.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>
${slR.map(([tier, lt, moq, pk, sup]) => `                <tr><td><strong>${esc(tier)}</strong></td><td class="fx-mono" data-label="${esc(slH[1])}">${esc(lt)}</td><td class="fx-mono" data-label="${esc(slH[2])}">${esc(moq)}</td><td data-label="${esc(slH[3])}">${esc(pk)}</td><td data-label="${esc(slH[4])}">${esc(sup)}</td></tr>`).join("\n")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="metrology">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.metroEyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.metroTitle)}</h2>
          </div>
        </div>
        <div class="fx-card-grid">
${mtC.map(([k, t, d]) => `          <article class="fx-card"><div class="fx-card-kicker">${esc(k)}</div><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("\n")}
        </div>
      </div>
    </section>`;
  } else if (def.key === "qual-lab") {
    const ls = isZhEn ? L.labSummary : L.quality.labSummary;
    const li = isZhEn ? L.labItems : L.quality.labItems;
    const relH = RELIABILITY_MATRIX.heads[dLang];
    const relR = RELIABILITY_MATRIX.rows[dLang];
    const d8C = SUBPAGE_DEEP.d8Cards[dLang];
    bodySections = `    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-visual-banner">
          <img src="${assetPrefix}assets/images/studio-lab.webp" alt="${esc(titleText)}" width="1280" height="720" fetchpriority="high" decoding="async">
        </div>
        <div class="fx-card-grid">
${ls.map(([k, t, d]) => `          <article class="fx-card"><div class="fx-card-kicker">${esc(k)}</div><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("\n")}
        </div>
        <div class="fx-lab-grid" aria-label="${esc(titleText)}">
${li.map(([n, t, d]) => `          <div class="fx-lab-item"><span class="fx-lab-num">${esc(n)}</span><div><strong>${esc(t)}</strong><span>${esc(d)}</span></div></div>`).join("\n")}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="lab-standards">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.labStdEyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.labStdTitle)}</h2>
          </div>
        </div>
        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>IEC 60115-1 / GB/T 5729 Qualification Matrix</caption>
              <thead><tr>${relH.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>
${relR.map(([item, cond, crit, scope]) => `                <tr><td><strong>${esc(item)}</strong></td><td data-label="${esc(relH[1])}">${esc(cond)}</td><td class="fx-mono" data-label="${esc(relH[2])}">${esc(crit)}</td><td class="fx-mono-muted" data-label="${esc(relH[3])}">${esc(scope)}</td></tr>`).join("\n")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="response-8d">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.d8Eyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.d8Title)}</h2>
          </div>
        </div>
        <div class="fx-card-grid">
${d8C.map(([k, t, d]) => `          <article class="fx-card"><div class="fx-card-kicker">${esc(k)}</div><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("\n")}
        </div>
      </div>
    </section>`;
  } else if (def.key === "qual-certs") {
    const cc = isZhEn ? L.certCards : L.quality.certCards;
    const rh = isZhEn ? L.rxmHeads : L.quality.rxmHeads;
    const rn = isZhEn ? L.rxmNote : L.quality.rxmNote;
    const roH = SUBPAGE_DEEP.rohsTable.heads[dLang];
    const roR = SUBPAGE_DEEP.rohsTable.rows[dLang];
    const auC = SUBPAGE_DEEP.auditCards[dLang];
    bodySections = `    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-visual-banner">
          <img src="${assetPrefix}assets/images/studio-qc-audit.webp" alt="${esc(titleText)}" width="1280" height="720" fetchpriority="high" decoding="async">
        </div>
        <div class="fx-card-grid fx-card-grid--two">
${cc.map(([k, t, d], i) => `          <article class="fx-card"><div class="fx-cert-card-head"><img class="fx-cert-badge" src="${assetPrefix}assets/images/${CERT_BADGES[i]}" alt="${esc(k)}" width="58" height="58" loading="lazy"><div><div class="fx-card-kicker" style="margin-bottom:4px">${esc(k)}</div><h3>${esc(t)}</h3></div></div><p>${esc(d)}</p></article>`).join("\n")}
        </div>
        <div class="fx-table-wrap" style="margin-top:32px">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>RXM 0207 / 0309 / 0410 / 0411 · UL1412</caption>
              <thead><tr>${rh.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>
${RXM_ROWS.map(([model, pw, len, dia, cap, pack]) => `                <tr><td><span class="fx-code">${esc(model)}</span></td><td class="fx-mono" data-label="${esc(rh[1])}">${esc(pw)}</td><td class="fx-mono" data-label="${esc(rh[2])}">${esc(len)}</td><td class="fx-mono" data-label="${esc(rh[3])}">${esc(dia)}</td><td class="fx-mono" data-label="${esc(rh[4])}">${esc(cap)}</td><td class="fx-mono" data-label="${esc(rh[5])}">${esc(pack)}</td></tr>`).join("\n")}
              </tbody>
            </table>
          </div>
        </div>
        <p class="fx-table-note">${esc(rn)}</p>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="rohs-matrix">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.rohsEyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.rohsTitle)}</h2>
          </div>
        </div>
        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>RoHS 2.0 (2011/65/EU &amp; 2015/863)</caption>
              <thead><tr>${roH.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>
${roR.map(([sub, sym, lim, st]) => `                <tr><td><strong>${esc(sub)}</strong></td><td class="fx-mono" data-label="${esc(roH[1])}">${esc(sym)}</td><td class="fx-mono" data-label="${esc(roH[2])}">${esc(lim)}</td><td class="fx-mono-muted" data-label="${esc(roH[3])}">${esc(st)}</td></tr>`).join("\n")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="audit-pack">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.auditEyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.auditTitle)}</h2>
          </div>
        </div>
        <div class="fx-card-grid">
${auC.map(([k, t, d]) => `          <article class="fx-card"><div class="fx-card-kicker">${esc(k)}</div><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("\n")}
        </div>
      </div>
    </section>`;
  } else if (def.key === "tech-tools") {
    const isZh = dLang === "zh";
    const xrefRowsHtml = CROSS_REFERENCE_ROWS.map(([brandZh, brandEn, part, tech, hxSlug, hxCode, noteZh, noteEn]) => {
      const href = ROUTE_MAP[`product-${hxSlug}`][L.slug];
      return `                <tr>
                  <td><strong>${esc(isZh ? brandZh : brandEn)}</strong></td>
                  <td class="fx-mono" data-label="${isZh ? "原厂系列" : "Legacy Series"}">${esc(part)}</td>
                  <td data-label="${isZh ? "工艺类型" : "Technology"}">${esc(tech)}</td>
                  <td data-label="${isZh ? "华星替代系列" : "Huaxing Series"}"><a class="fx-series-link" href="${href}"><span class="fx-code">${esc(hxCode)}</span></a></td>
                  <td data-label="${isZh ? "平替优势" : "Drop-in Advantage"}">${esc(isZh ? noteZh : noteEn)}</td>
                </tr>`;
    }).join("\n");

    bodySections = `    <section class="fx-section fx-section--white" id="derating-calculator">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">01 · INTERACTIVE DERATING &amp; SURGE CALCULATOR</p>
            <h2 class="fx-h2">${isZh ? "功率降额与浪涌能量在线计算器" : "Power Derating &amp; Inrush Surge Calculator"}</h2>
          </div>
          <p class="fx-section-desc">${isZh ? "输入机箱内局部环境温度 Ta、持续功耗与母线预充电容参数，即时核算允许负载率与推荐功率档位。" : "Enter enclosure ambient temperature Ta, continuous load, and optional bus capacitance to compute allowable load ratio and recommended wattage."}</p>
        </div>
        <div class="fx-tool-panel fx-tool-panel--split" id="hx-derating-calc" data-contact-url="${contactUrl}">
          <div class="fx-tool-controls">
            <div class="fx-tool-field fx-tool-field--wide">
              <label for="dc-series">${isZh ? "目标电阻系列" : "Target Resistor Family"}</label>
              <select id="dc-series">
                <option value="knp">${isZh ? "KNP/RX21 绕线 · RXM 晶圆 (上限 275°C)" : "KNP/RX21 Wirewound · RXM MELF (Max 275°C)"}</option>
                <option value="cr">${isZh ? "CR-L / CR-M 水泥电阻 (上限 250°C)" : "CR-L / CR-M Ceramic Cement (Max 250°C)"}</option>
                <option value="mof">${isZh ? "MOF / RY 金属氧化膜 (上限 235°C)" : "MOF / RY Flameproof Oxide (Max 235°C)"}</option>
                <option value="cf_mf">${isZh ? "CF / RT 碳膜 · MF / RJ 金属膜 (上限 125°C)" : "CF / RT Carbon · MF / RJ Metal Film (Max 125°C)"}</option>
              </select>
            </div>
            <div class="fx-tool-field fx-tool-field--wide">
              <label for="dc-temp"><span>${isZh ? "局部环境温度 Ta (°C)" : "Local Ambient Temperature Ta (°C)"}</span><strong id="dc-temp-val">85°C</strong></label>
              <input id="dc-temp" type="range" min="-55" max="250" step="5" value="85">
            </div>
            <div class="fx-tool-field">
              <label for="dc-power">${isZh ? "持续功耗 P (W)" : "Continuous Load P (W)"}</label>
              <input id="dc-power" type="number" min="0.05" max="30" step="0.1" value="1.0">
            </div>
            <div class="fx-tool-field">
              <label for="dc-cap">${isZh ? "预充电容 C (μF, 可选)" : "Bus Capacitance C (μF, opt.)"}</label>
              <input id="dc-cap" type="number" min="0" max="10000" step="10" value="470">
            </div>
            <div class="fx-tool-field fx-tool-field--wide">
              <label for="dc-volt">${isZh ? "母线电压 V (V DC, 可选)" : "Bus Voltage V (V DC, opt.)"}</label>
              <input id="dc-volt" type="number" min="0" max="1000" step="10" value="380">
            </div>
          </div>
          <div class="fx-tool-result">
            <div class="fx-tool-metrics">
              <div class="fx-tool-metric"><span>${isZh ? "允许负载率" : "ALLOWABLE LOAD"}</span><strong id="dc-out-ratio">92.7% PR</strong></div>
              <div class="fx-tool-metric"><span>${isZh ? "单次浪涌能量" : "PULSE ENERGY"}</span><strong id="dc-out-energy">33.93 J</strong></div>
              <div class="fx-tool-metric fx-tool-metric--full"><span>${isZh ? "推荐最低功率档位" : "RECOMMENDED RATING"}</span><strong id="dc-out-rec">10W (KNP)</strong></div>
            </div>
            <p class="fx-tool-advice" id="dc-out-advice"></p>
            <a class="fx-btn fx-btn--primary" id="dc-out-cta" href="${contactUrl}#inquiry"><span>${isZh ? "一键询价此推荐规格" : "Request Quote for This Rating"}</span><span aria-hidden="true">${arrow}</span></a>
          </div>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="color-code-decoder">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">02 · IEC 60062 COLOR CODE DECODER</p>
            <h2 class="fx-h2">${isZh ? "四色环 / 五色环阻值在线解码器" : "Interactive 4-Band &amp; 5-Band Resistor Color Decoder"}</h2>
          </div>
          <p class="fx-section-desc">${isZh ? "切换 4 色环（碳膜/氧化膜）或 5 色环（±1% 精密金属膜），实时预览本体色环并换算标称阻值。" : "Toggle 4-band (CF/MOF) or 5-band (±1% MF) coding to preview bands and calculate exact resistance."}</p>
        </div>
        <div class="fx-tool-panel fx-tool-panel--split" id="hx-color-calc">
          <div>
            <div class="fx-mode-pills">
              <button type="button" class="fx-mode-pill is-active" id="cc-mode-4">${isZh ? "4 色环 (CF ±5%)" : "4-Band (CF ±5%)"}</button>
              <button type="button" class="fx-mode-pill" id="cc-mode-5">${isZh ? "5 色环 (MF ±1%)" : "5-Band (MF ±1%)"}</button>
            </div>
            <div class="fx-resistor-preview" style="margin:14px 0 20px">
              <svg viewBox="0 0 420 110" role="img" aria-label="Resistor color band preview">
                <rect x="10" y="50" width="90" height="10" rx="3" fill="#94a3b8"/>
                <rect x="320" y="50" width="90" height="10" rx="3" fill="#94a3b8"/>
                <rect id="cc-svg-body" x="96" y="24" width="228" height="62" rx="22" fill="#e7d3b1" stroke="#64748b" stroke-width="2"/>
                <rect id="cc-svg-b1" x="134" y="25" width="16" height="60" fill="#78350f"/>
                <rect id="cc-svg-b2" x="168" y="25" width="16" height="60" fill="#18181b"/>
                <rect id="cc-svg-b3" x="202" y="25" width="16" height="60" fill="#18181b" style="display:none"/>
                <rect id="cc-svg-mul" x="236" y="25" width="16" height="60" fill="#dc2626"/>
                <rect id="cc-svg-tol" x="280" y="25" width="14" height="60" fill="#d4a017"/>
              </svg>
            </div>
            <div class="fx-tool-controls">
              <div class="fx-tool-field"><label for="cc-b1">${isZh ? "第 1 环" : "Band 1"}</label><select id="cc-b1"></select></div>
              <div class="fx-tool-field"><label for="cc-b2">${isZh ? "第 2 环" : "Band 2"}</label><select id="cc-b2"></select></div>
              <div class="fx-tool-field" id="cc-b3-wrap" style="display:none"><label for="cc-b3">${isZh ? "第 3 环" : "Band 3"}</label><select id="cc-b3"></select></div>
              <div class="fx-tool-field"><label for="cc-mul">${isZh ? "倍率环" : "Multiplier"}</label><select id="cc-mul"></select></div>
              <div class="fx-tool-field"><label for="cc-tol">${isZh ? "精度环" : "Tolerance"}</label><select id="cc-tol"></select></div>
            </div>
          </div>
          <div class="fx-tool-result">
            <div class="fx-tool-metrics">
              <div class="fx-tool-metric fx-tool-metric--full"><span>${isZh ? "标称阻值" : "RESISTANCE VALUE"}</span><strong id="cc-out-val">1 kΩ</strong></div>
              <div class="fx-tool-metric"><span>${isZh ? "阻值精度" : "TOLERANCE"}</span><strong id="cc-out-tol">±5%</strong></div>
              <div class="fx-tool-metric"><span>IEC 60062</span><strong>E24 / E96</strong></div>
            </div>
            <p class="fx-tool-advice" id="cc-out-rec"></p>
            <a class="fx-btn fx-btn--primary" href="${ROUTE_MAP.products[L.slug]}"><span>${isZh ? "浏览全系电阻规格" : "Browse All Series"}</span><span aria-hidden="true">${arrow}</span></a>
          </div>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="cross-reference">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">03 · GLOBAL BRAND CROSS-REFERENCE</p>
            <h2 class="fx-h2">${isZh ? "主流品牌电阻料号快速平替查询" : "Global Brand Resistor Cross-Reference Lookup"}</h2>
          </div>
          <p class="fx-section-desc">${isZh ? "输入 Yageo、Vishay、KOA、RoyalOhm、Stackpole 型号（如 CFR、PR02、SQP、KNP）即可筛选华星直接兼容替代系列。" : "Filter Yageo, Vishay, KOA, RoyalOhm, or Stackpole series (e.g., CFR, PR02, SQP, KNP) to locate drop-in Huaxing equivalents."}</p>
        </div>
        <div class="fx-tool-field fx-xref-bar">
          <label for="hx-xref-search">${isZh ? "关键词检索" : "Filter by Brand or Series"}</label>
          <input id="hx-xref-search" type="search" placeholder="${isZh ? "输入品牌或型号，如 Yageo / PR02 / SQP / MELF..." : "Search brand or part, e.g. Yageo / PR02 / SQP / MELF..."}">
        </div>
        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>Cross-Reference Matrix</caption>
              <thead><tr><th>${isZh ? "参考品牌" : "Reference Brand"}</th><th>${isZh ? "原厂系列" : "Legacy Series"}</th><th>${isZh ? "工艺类型" : "Technology"}</th><th>${isZh ? "华星替代系列" : "Huaxing Series"}</th><th>${isZh ? "平替工程优势" : "Drop-in Advantage"}</th></tr></thead>
              <tbody id="hx-xref-body">
${xrefRowsHtml}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>`;
  } else if (def.section === "solutions" && def.key !== "sol-cases") {
    const sol = SOLUTIONS_CONTENT[def.slug];
    const isZh = dLang === "zh";
    const bh = sol.bomHeads[dLang];
    const otherSols = sNav.items.filter(([k]) => k !== def.key);
    const uniqueSlugs = [...new Set(sol.bomRows.map((r) => r[1]))];
    const lineupHtml = uniqueSlugs.map((ps) => {
      const pm = PRODUCT_META[ps];
      const href = ROUTE_MAP[`product-${ps}`][L.slug];
      const pName = ps === "forming" ? m.oemFootTitle : m.productsItems[ps][0];
      return `          <a class="fx-sol-mini" href="${href}"><div class="fx-sol-mini-img"><img src="${assetPrefix}assets/images/${esc(pm.img)}" alt="${esc(pName)}" width="${pm.w}" height="${pm.h}" loading="lazy" decoding="async"></div><div class="fx-sol-mini-body"><strong>${esc(pm.code)}</strong><span>${esc(pName)}</span></div></a>`;
    }).join("\n");
    bodySections = `    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-visual-banner">
          <img src="${assetPrefix}assets/images/${sol.banner}" alt="${esc(titleText)}" width="1280" height="720" fetchpriority="high" decoding="async">
        </div>
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.appEyebrow)}</p>
            <h2 class="fx-h2">${esc(sol.title[dLang])}</h2>
          </div>
          <p class="fx-section-desc">${esc(sol.lead[dLang])}</p>
        </div>
        <div class="fx-card-grid">
${sol.roles[dLang].map(([k, t, d]) => `          <article class="fx-card"><div class="fx-card-kicker">${esc(k)}</div><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("\n")}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="solution-bom">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">RECOMMENDED BOM ARCHITECTURE</p>
            <h2 class="fx-h2">${isZh ? "关键电路节点与推荐华星电阻 BOM 清单" : "Recommended Resistor BOM by Circuit Function"}</h2>
          </div>
        </div>
        <div class="fx-sol-lineup" style="margin-top:0;margin-bottom:28px">
${lineupHtml}
        </div>
        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>${esc(sol.title[dLang])}</caption>
              <thead><tr>${bh.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>
${sol.bomRows.map(([pos, pSlug, pCode, rating, valZh, valEn]) => `                <tr><td><strong>${esc(pos)}</strong></td><td data-label="${esc(bh[1])}"><a class="fx-series-link" href="${ROUTE_MAP[`product-${pSlug}`][L.slug]}"><span class="fx-code">${esc(pCode)}</span></a></td><td class="fx-mono" data-label="${esc(bh[2])}">${esc(rating)}</td><td data-label="${esc(bh[3])}">${esc(isZh ? valZh : valEn)}</td></tr>`).join("\n")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="cutaway">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">INTERNAL ANATOMY</p>
            <h2 class="fx-h2">${isZh ? "华星固定电阻五层精密结构剖面图" : "5-Layer Internal Cutaway Architecture"}</h2>
          </div>
        </div>
        <div class="fx-diagram-box" style="margin-top:0">
          <img src="${assetPrefix}assets/images/resistor-cutaway.svg" alt="5-layer resistor cutaway" width="1080" height="380" loading="lazy" decoding="async">
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="more-solutions">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(sNav.label)}</p>
            <h2 class="fx-h2">${isZh ? "探索更多行业应用方案" : "Explore More Industry Solutions"}</h2>
          </div>
          <p class="fx-section-action" style="margin-top:0"><a href="${ROUTE_MAP["tech-tools"][L.slug]}"><span>${esc(sNav.toolsMenu[1])}</span><span aria-hidden="true">${arrow}</span></a></p>
        </div>
        <div class="fx-card-grid fx-card-grid--two">
${otherSols.map(([rk, t, s]) => `          <article class="fx-card"><div class="fx-card-kicker">${esc(sNav.label)}</div><h3><a class="fx-series-link" href="${ROUTE_MAP[rk][L.slug]}">${esc(t)}</a></h3><p>${esc(s)}</p></article>`).join("\n")}
        </div>
      </div>
    </section>`;
  } else if (def.key === "tech-app-notes") {
    const isZh = dLang === "zh";
    const tocHtml = APP_NOTES.map((n) => `          <a href="#${n.id}"><span>${esc(n.code)}</span><strong>${esc(n.title[dLang])}</strong></a>`).join("\n");
    const articlesHtml = APP_NOTES.map((n) => {
      const prodHref = ROUTE_MAP[`product-${n.productSlug}`][L.slug];
      const tableBlock = n.tableHeads
        ? `\n          <div class="fx-table-wrap" style="margin-top:20px"><div class="fx-table-scroll"><table class="fx-table fx-table--responsive"><thead><tr>${n.tableHeads[dLang].map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${n.tableRows.map((r) => `<tr><td><strong>${esc(r[0])}</strong></td>${r.slice(1).map((c, idx) => `<td class="${idx === 0 ? "fx-mono" : ""}" data-label="${esc(n.tableHeads[dLang][idx + 1])}">${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`
        : "";
      const mediaBlock = n.media
        ? `\n          <div class="fx-an-media${n.media.photo ? " fx-an-media--photo" : ""}"><img src="${assetPrefix}assets/images/${n.media.img}" alt="${esc(n.title[dLang])}" width="${n.media.w}" height="${n.media.h}" loading="lazy" decoding="async"></div>`
        : "";
      return `        <article class="fx-an-article" id="${n.id}">
          <p class="fx-eyebrow" style="margin-bottom:8px">${esc(n.code)}</p>
          <h2 class="fx-h2" style="margin-bottom:14px;font-size:clamp(22px,2.4vw,28px)">${esc(n.title[dLang])}</h2>
          <p style="font-size:15.5px;font-weight:500;color:var(--ink-strong);margin:0 0 18px;line-height:1.7">${esc(n.summary[dLang])}</p>${mediaBlock}
          <div class="fx-an-prose">
${n.body[dLang].map((p) => `            <p>${esc(p)}</p>`).join("\n")}
          </div>${tableBlock}
          <div class="fx-an-foot">
            <a class="fx-product-link" href="${ROUTE_MAP[`note-${n.slug}`][L.slug]}"><span>${isZh ? "阅读独立专题全文" : "Read Standalone Article"}</span><span aria-hidden="true">${arrow}</span></a>
            <a class="fx-product-link" href="${prodHref}"><span>${isZh ? "查看相关华星电阻规格页" : "View Related Product Datasheet"}</span><span aria-hidden="true">${arrow}</span></a>
            <a class="fx-product-link" href="${ROUTE_MAP["tech-tools"][L.slug]}"><span>${esc(sNav.toolsMenu[1])}</span><span aria-hidden="true">${arrow}</span></a>
          </div>
        </article>`;
    }).join("\n");
    bodySections = `    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-an-toc" aria-label="Application Notes Index">
${tocHtml}
        </div>
${articlesHtml}
      </div>
    </section>`;
  } else if (def.key === "tech-datasheets") {
    const isZh = dLang === "zh";
    const dsCards = PRODUCT_SLUGS.map((pSlug) => {
      const pm = PRODUCT_META[pSlug];
      const href = ROUTE_MAP[`product-${pSlug}`][L.slug];
      const pName = pSlug === "forming" ? m.oemFootTitle : m.productsItems[pSlug][0];
      const pSub = pSlug === "forming" ? m.oemFootSub : m.productsItems[pSlug][1];
      return `          <article class="fx-ds-card">
            <div class="fx-ds-thumb"><img src="${assetPrefix}assets/images/${esc(pm.img)}" alt="${esc(pName)}" width="${pm.w}" height="${pm.h}" loading="lazy" decoding="async"></div>
            <div>
              <div class="fx-card-kicker">${esc(pm.code)} · REV 2026</div>
              <h3 style="margin:0 0 8px;font-size:18px;color:#0d1117">${esc(pName)}</h3>
              <p style="margin:0;font-size:14px;color:#4b5563;line-height:1.65">${esc(pSub)}</p>
              <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:10px">
                <a class="fx-btn fx-btn--primary" style="min-height:38px;padding:8px 16px;font-size:13px" href="${href}"><span>${isZh ? "打开并导出 PDF" : "Open &amp; Print PDF"}</span><span aria-hidden="true">${arrow}</span></a>
              </div>
            </div>
          </article>`;
    }).join("\n");
    bodySections = `    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">BRANDED PRINT-READY DATASHEETS</p>
            <h2 class="fx-h2">${isZh ? "8 大系列统一品牌版工程承认书（一键打印 / 保存 A4 PDF）" : "Branded A4 Engineering Datasheets (One-Click Print / Save PDF)"}</h2>
          </div>
          <p class="fx-section-desc">${isZh ? "点击任意系列进入完整规格页，点击页面顶部「导出 / 打印 PDF 规格书」即可自动排版为无导航干扰的 A4 规格书 PDF。" : "Open any series below and click 'Export / Print PDF Datasheet' to generate a clean, A4-formatted Huaxing engineering PDF with tables and derating curves."}</p>
        </div>
        <div class="fx-card-grid fx-card-grid--two">
${dsCards}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(dUi.auditEyebrow)}</p>
            <h2 class="fx-h2">${esc(dUi.auditTitle)}</h2>
          </div>
        </div>
        <div class="fx-card-grid">
${SUBPAGE_DEEP.auditCards[dLang].map(([k, t, d]) => `          <article class="fx-card"><div class="fx-card-kicker">${esc(k)}</div><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("\n")}
        </div>
      </div>
    </section>`;
  } else if (def.key === "qual-packaging") {
    const isZh = dLang === "zh";
    const ch = PACKAGING_DATA.cartonHeads[dLang];
    bodySections = `    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-visual-banner">
          <img src="${assetPrefix}assets/images/studio-packaging-export.webp" alt="${esc(titleText)}" width="1280" height="720" fetchpriority="high" decoding="async">
        </div>
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">EIA-296-E · IEC 60286-2 · EIA-481-D</p>
            <h2 class="fx-h2">${isZh ? "编带与载带标准尺寸工程图（T52 / FBT / RXM 卷盘）" : "Standard Taping &amp; Reel Dimensional Drawings (T52 / FBT / RXM)"}</h2>
          </div>
        </div>
        <div class="fx-diagram-box" style="margin-top:0">
          <img src="${assetPrefix}assets/images/packaging-taping.svg" alt="${esc(titleText)}" width="1080" height="420" fetchpriority="high" decoding="async">
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="carton-specs">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">CARTON &amp; MOQ STANDARDS</p>
            <h2 class="fx-h2">${isZh ? "标准盒装 / 卷盘 / 外箱数量与防潮标识规范" : "Standard Box, Reel &amp; Master Carton Packing Matrix"}</h2>
          </div>
        </div>
        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>Standard Export Packaging</caption>
              <thead><tr>${ch.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>
${PACKAGING_DATA.cartonRows.map(([ser, typ, box, ctn, lbl]) => `                <tr><td><strong>${esc(ser)}</strong></td><td data-label="${esc(ch[1])}">${esc(typ)}</td><td class="fx-mono" data-label="${esc(ch[2])}">${esc(box)}</td><td class="fx-mono" data-label="${esc(ch[3])}">${esc(ctn)}</td><td data-label="${esc(ch[4])}">${esc(lbl)}</td></tr>`).join("\n")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="export-logistics">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">STORAGE &amp; GLOBAL EXPORT LOGISTICS</p>
            <h2 class="fx-h2">${isZh ? "防潮仓储规范与全球出口贸易条款" : "Storage Shelf-Life &amp; Global Export Incoterms"}</h2>
          </div>
        </div>
        <div class="fx-card-grid">
${PACKAGING_DATA.storageCards[dLang].map(([k, t, d]) => `          <article class="fx-card"><div class="fx-card-kicker">${esc(k)}</div><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("\n")}
        </div>
      </div>
    </section>`;
  } else if (isNote) {
    const n = def.note;
    const isZh = dLang === "zh";
    const prodHref = ROUTE_MAP[`product-${n.productSlug}`][L.slug];
    const mediaBlock = n.media
      ? `\n        <div class="fx-an-media${n.media.photo ? " fx-an-media--photo" : ""}" style="margin-top:0"><img src="${assetPrefix}assets/images/${n.media.img}" alt="${esc(n.title[dLang])}" width="${n.media.w}" height="${n.media.h}" fetchpriority="high" decoding="async"></div>`
      : "";
    const tableBlock = n.tableHeads
      ? `\n        <div class="fx-table-wrap" style="margin-top:24px"><div class="fx-table-scroll"><table class="fx-table fx-table--responsive"><caption>${esc(n.code)}</caption><thead><tr>${n.tableHeads[dLang].map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${n.tableRows.map((r) => `<tr><td><strong>${esc(r[0])}</strong></td>${r.slice(1).map((c, idx) => `<td class="${idx === 0 ? "fx-mono" : ""}" data-label="${esc(n.tableHeads[dLang][idx + 1])}">${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`
      : "";
    const siblingNotes = APP_NOTES.filter((x) => x.slug !== n.slug);
    bodySections = `    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <article class="fx-an-article" style="margin-bottom:0">${mediaBlock}
          <div class="fx-an-prose" style="margin-top:24px">
${n.body[dLang].map((p) => `            <p>${esc(p)}</p>`).join("\n")}
          </div>${tableBlock}
          <div class="fx-an-foot">
            <a class="fx-btn fx-btn--primary" href="${prodHref}"><span>${isZh ? "查看推荐华星产品规格页" : "View Recommended Product Datasheet"}</span><span aria-hidden="true">${arrow}</span></a>
            <a class="fx-product-link" href="${ROUTE_MAP["tech-tools"][L.slug]}"><span>${esc(sNav.toolsMenu[1])}</span><span aria-hidden="true">${arrow}</span></a>
          </div>
        </article>
      </div>
    </section>
    <section class="fx-section fx-section--subtle">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">${esc(v19.appNotes[1])}</p>
            <h2 class="fx-h2">${isZh ? "继续阅读更多工程应用笔记" : "More Engineering Application Notes"}</h2>
          </div>
        </div>
        <div class="fx-an-toc" style="margin-bottom:0">
${siblingNotes.map((sn) => `          <a href="${ROUTE_MAP[`note-${sn.slug}`][L.slug]}"><span>${esc(sn.code)}</span><strong>${esc(sn.title[dLang])}</strong></a>`).join("\n")}
        </div>
      </div>
    </section>`;
  } else if (def.key === "tech-comparisons") {
    const isZh = dLang === "zh";
    const tocHtml = COMPARISONS.map((c) => `          <a href="#${c.id}"><span>${esc(c.code)}</span><strong>${esc(c.title[dLang])}</strong></a>`).join("\n");
    const blocksHtml = COMPARISONS.map((c) => {
      const ch = c.heads[dLang];
      const linksHtml = c.links.map((slug) => {
        const pm = PRODUCT_META[slug];
        return `<a class="fx-product-link" href="${ROUTE_MAP[`product-${slug}`][L.slug]}"><span>${esc(pm.code)}</span><span aria-hidden="true">${arrow}</span></a>`;
      }).join("");
      return `        <article class="fx-an-article" id="${c.id}">
          <p class="fx-eyebrow" style="margin-bottom:8px">${esc(c.code)}</p>
          <h2 class="fx-h2" style="margin-bottom:16px;font-size:clamp(22px,2.4vw,28px)">${esc(c.title[dLang])}</h2>
          <div class="fx-tldr-box">${esc(c.tldr[dLang])}</div>
          <div class="fx-table-wrap">
            <div class="fx-table-scroll">
              <table class="fx-table fx-table--responsive">
                <caption>${esc(c.code)}</caption>
                <thead><tr>${ch.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
                <tbody>
${c.rows.map((r) => `                  <tr><td><strong>${esc(r[0])}</strong></td>${r.slice(1).map((cell, ci) => `<td class="${ci === 0 ? "fx-mono" : ""}" data-label="${esc(ch[ci + 1])}">${esc(cell)}</td>`).join("")}</tr>`).join("\n")}
                </tbody>
              </table>
            </div>
          </div>
          <div class="fx-an-foot">${linksHtml}</div>
        </article>`;
    }).join("\n");
    bodySections = `    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-visual-banner">
          <img src="${assetPrefix}assets/images/studio-power-load.webp" alt="${esc(titleText)}" width="1280" height="720" fetchpriority="high" decoding="async">
        </div>
        <div class="fx-an-toc" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
${tocHtml}
        </div>
${blocksHtml}
      </div>
    </section>`;
  } else if (def.key === "tech-glossary") {
    const isZh = dLang === "zh";
    bodySections = `    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">DEFINED TERM SET · 20 CORE TERMS</p>
            <h2 class="fx-h2">${isZh ? "固定电阻器核心工程术语与 IEC 规范速查" : "20 Core Fixed-Resistor Engineering Terms &amp; Standards"}</h2>
          </div>
          <p class="fx-section-desc">${isZh ? "每个词条均附带典型工程参数与直达华星相关技术页链接，便于研发与采购快速对齐技术口径。" : "Concise, standards-aligned definitions with practical ratings and direct links to Huaxing datasheets."}</p>
        </div>
        <div class="fx-glossary-grid">
${GLOSSARY_TERMS.map(([term, zhTitle, defEn, defZh, targetKey]) => `          <article class="fx-card">
            <div class="fx-card-kicker">${esc(term)}</div>
            <h3>${esc(isZh ? zhTitle : term)}</h3>
            <p>${esc(isZh ? defZh : defEn)}</p>
            <div style="margin-top:14px"><a class="fx-product-link" href="${ROUTE_MAP[targetKey][L.slug]}"><span>${isZh ? "查看相关技术页" : "Related Technical Page"}</span><span aria-hidden="true">${arrow}</span></a></div>
          </article>`).join("\n")}
        </div>
      </div>
    </section>`;
  } else if (def.key === "tech-e24-e96") {
    const isZh = dLang === "zh";
    const sh = isZh
      ? ["额定功率 / 封装", "适用华星系列", "典型本体尺寸 (L × ΦD)", "引线规格", "最高工作电压", "标准包装形态"]
      : ["Power / Package", "Huaxing Series", "Typical Body (L × ΦD)", "Lead Spec", "Max Working V", "Packaging"];
    bodySections = `    <section class="fx-section fx-section--white" id="e24-table">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">IEC 60063 · ±5% (J) &amp; ±2% (G)</p>
            <h2 class="fx-h2">${isZh ? "E24 标准阻值序列（每十倍频程 24 个阻值）" : "E24 Preferred Resistance Values (24 Values / Decade)"}</h2>
          </div>
          <p class="fx-section-desc">${isZh ? "适用于 CF 碳膜、MOF 金属氧化膜、KNP/NKNP 绕线、RXM 晶圆及 CR 水泥电阻的标准阻值倍乘基底。" : "Standard decade multipliers for CF carbon film, MOF oxide, KNP/NKNP wirewound, RXM MELF, and CR cement."}</p>
        </div>
        <div class="fx-e-grid">
${E24_VALUES.map((v) => `          <div class="fx-e-chip fx-e-chip--e24">${esc(v)}</div>`).join("\n")}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="e96-table">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">IEC 60063 · ±1% (F) PRECISION</p>
            <h2 class="fx-h2">${isZh ? "E96 精密阻值序列（每十倍频程 96 个阻值 · MF 金属膜）" : "E96 Precision Resistance Values (96 Values / Decade · MF Metal Film)"}</h2>
          </div>
          <p class="fx-section-desc">${isZh ? "适用于 MF / RJ ±1%（±100 ppm/°C）精密金属膜反馈分压与仪表测量电路；华星支持 3–5 天快速刻槽打样。" : "Precision 1% decade multipliers for MF/RJ metal film dividers and instrumentation; 3–5 day helical-trimmed samples."}</p>
        </div>
        <div class="fx-e-grid">
${E96_VALUES.map((v) => `          <div class="fx-e-chip">${esc(v)}</div>`).join("\n")}
        </div>
      </div>
    </section>
    <section class="fx-section fx-section--white" id="wattage-sizes">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">MECHANICAL SIZE COMPARISON</p>
            <h2 class="fx-h2">${isZh ? "1/8W 至 40W 插件、MELF 与水泥电阻外形尺寸速查表" : "1/8W to 40W Through-Hole, MELF &amp; Cement Size Comparison"}</h2>
          </div>
        </div>
        <div class="fx-table-wrap">
          <div class="fx-table-scroll">
            <table class="fx-table fx-table--responsive">
              <caption>1/8W – 40W Size Guide</caption>
              <thead><tr>${sh.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
              <tbody>
${WATTAGE_SIZE_ROWS.map((r) => `                <tr><td><span class="fx-code">${esc(r[0])}</span></td><td data-label="${esc(sh[1])}">${esc(r[1])}</td><td class="fx-mono" data-label="${esc(sh[2])}">${esc(r[2])}</td><td class="fx-mono" data-label="${esc(sh[3])}">${esc(r[3])}</td><td class="fx-mono" data-label="${esc(sh[4])}">${esc(r[4])}</td><td data-label="${esc(sh[5])}">${esc(r[5])}</td></tr>`).join("\n")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>`;
  } else if (def.key === "sol-cases") {
    const isZh = dLang === "zh";
    bodySections = `    <section class="fx-section fx-section--white">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">VERIFIED B2B CASE STUDIES</p>
            <h2 class="fx-h2">${isZh ? "4 大行业脱敏量产实战案例（痛点 → 方案 → 量化结果）" : "4 Anonymized B2B Engineering Case Studies"}</h2>
          </div>
          <p class="fx-section-desc">${isZh ? "从氮化镓快充全贴片升级、充电桩预充抗开裂到功放无感降噪，展示华星电阻在真实产线中的可靠性与降本价值。" : "Real-world manufacturing outcomes across GaN chargers, EV modules, Hi-Fi amplifiers, and high-volume appliance lines."}</p>
        </div>
${CASE_STUDIES.map((cs) => `        <article class="fx-case-card">
          <div class="fx-media-frame">
            <img src="${assetPrefix}assets/images/${cs.img}" alt="${esc(cs.title[dLang])}" width="1280" height="720" loading="lazy" decoding="async">
          </div>
          <div>
            <p class="fx-eyebrow" style="margin-bottom:8px">${esc(cs.code)}</p>
            <h3 style="margin:0 0 14px;font-size:clamp(20px,2.2vw,24px);line-height:1.3;color:#0d1117">${esc(cs.title[dLang])}</h3>
            <p style="margin:0 0 10px;font-size:14.5px;line-height:1.7;color:#4b5563"><strong>${isZh ? "原有痛点：" : "Challenge: "}</strong>${esc(cs.problem[dLang])}</p>
            <p style="margin:0;font-size:14.5px;line-height:1.7;color:#1f2937"><strong>${isZh ? "华星方案：" : "Solution: "}</strong>${esc(cs.solution[dLang])}</p>
            <div class="fx-case-metrics">
${cs.metrics[dLang].map(([val, lbl]) => `              <div class="fx-case-metric"><strong>${esc(val)}</strong><span>${esc(lbl)}</span></div>`).join("\n")}
            </div>
            <a class="fx-product-link" href="${ROUTE_MAP[`product-${cs.productSlug}`][L.slug]}"><span>${isZh ? "查看本案采用的华星产品规格页" : "View Featured Huaxing Product"}</span><span aria-hidden="true">${arrow}</span></a>
          </div>
        </article>`).join("\n")}
      </div>
    </section>
    <section class="fx-section fx-section--subtle" id="buyers-guide">
      <div class="fx-shell">
        <div class="fx-section-head">
          <div>
            <p class="fx-eyebrow">B2B PROCUREMENT &amp; AUDIT GUIDE</p>
            <h2 class="fx-h2">${isZh ? "海外与国内 B2B 采购经理：电阻原厂审厂与降本指南" : "B2B Buyer's Guide: Auditing &amp; Sourcing Fixed Resistors from China"}</h2>
          </div>
        </div>
        <div class="fx-card-grid fx-card-grid--two">
${BUYER_GUIDE_CARDS[dLang].map(([k, t, d]) => `          <article class="fx-card"><div class="fx-card-kicker">${esc(k)}</div><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join("\n")}
        </div>
      </div>
    </section>`;
  }

  const ogMap = {
    "tech-matrix": "studio-power-load.webp",
    "tech-knp-cr": "studio-power-load.webp",
    "tech-derating": "studio-lab.webp",
    "tech-tools": "studio-smps-board.webp",
    "tech-app-notes": "studio-smps-board.webp",
    "tech-comparisons": "studio-power-load.webp",
    "tech-glossary": "studio-qc-audit.webp",
    "tech-e24-e96": "studio-forming.webp",
    "tech-datasheets": "studio-qc-audit.webp",
    "qual-process": "studio-factory.webp",
    "qual-equipment": "studio-factory.webp",
    "qual-lab": "studio-lab.webp",
    "qual-certs": "studio-qc-audit.webp",
    "qual-packaging": "studio-packaging-export.webp",
    "sol-cases": "studio-ev-power.webp"
  };
  const pageOgImg = isNote
    ? (def.note.media && def.note.media.photo ? def.note.media.img : "studio-smps-board.webp")
    : (isSol && def.key !== "sol-cases")
      ? SOLUTIONS_CONTENT[def.slug].banner
      : (ogMap[def.key] || "og-cover.jpg");

  return `${renderHead(L, def.key, {
    title: pageTitle,
    description: subDesc,
    breadcrumbLabel: titleText,
    parentBreadcrumb: { name: parentName, url: parentUrl },
    assetPrefix,
    ogImage: pageOgImg,
    faqSchema: def.key === "tech-derating"
      ? SUBPAGE_DEEP.deratingFaqs[dLang]
      : def.key === "tech-comparisons"
        ? COMPARISONS.map((c) => [c.title[dLang], c.tldr[dLang]])
        : null,
    webAppSchema: def.key === "tech-tools" ? { name: titleText, description: subDesc } : null,
    articleSchema: isNote ? { headline: titleText, description: subDesc } : null,
    glossarySchema: def.key === "tech-glossary" ? GLOSSARY_TERMS : null
  })}
<body class="flagship-page">
${renderHeader(L, def.key, null, assetPrefix)}
  <main id="main-content" class="fx-page-main">
    <section class="fx-page-hero">
      <div class="fx-shell">
        <nav class="fx-breadcrumbs" aria-label="Breadcrumb">
          <a href="${ROUTE_MAP.home[L.slug]}">${esc(L.nav.home)}</a><span aria-hidden="true">/</span><a href="${parentUrl}">${esc(parentName)}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(titleText)}</span>
        </nav>
        <div class="fx-page-hero-grid">
          <div>
            <p class="fx-eyebrow">${esc(parentName)}</p>
            <h1 class="fx-page-title">${esc(titleText)}</h1>
          </div>
          <p class="fx-page-lede">${esc(subDesc)}</p>
        </div>
      </div>
    </section>
${bodySections}
    <section class="fx-section fx-section--subtle">
      <div class="fx-shell">
        <div class="fx-cta-panel">
          <div>
            <h2>${esc(ui.requestSheet)}</h2>
            <p>${esc(subDesc)}</p>
          </div>
          <div class="fx-cta-actions">
            <a class="fx-btn fx-btn--primary" href="${contactUrl}#inquiry"><span>${esc(L.nav.cta)}</span><span aria-hidden="true">${arrow}</span></a>
            <a class="fx-btn fx-btn--ghost" href="${parentUrl}">${esc(parentName)}</a>
          </div>
        </div>
      </div>
    </section>
  </main>
${renderFooter(L, assetPrefix).replace("</body>", def.key === "tech-tools" ? `  <script src="${assetPrefix}assets/js/eng-tools.js?v=1" defer></script>\n</body>` : "</body>")}`;
}

function generateSubPages() {
  let count = 0;
  for (const L of ALL_LANGS) {
    for (const def of SUBPAGE_DEFS) {
      const relOut = L.slug === "zh" ? def.path : path.join(L.slug, def.path);
      const fullOut = path.join(ROOT, relOut);
      fs.mkdirSync(path.dirname(fullOut), { recursive: true });
      fs.writeFileSync(fullOut, renderSubPage(L, def), "utf8");
      count += 1;
    }
  }
  console.log(`Generated ${count} dedicated Technical & Quality sub-pages across ${ALL_LANGS.length} languages.`);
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
  const seriesSlugs = ["cf", "mf", "mof", "ri40", "knp", "nknp", "rxm", "cr"];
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
        <p class="fx-product-count"><span id="fx-product-count">8</span> ${isZh ? "大核心系列" : "core series"}</p>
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
            <img src="assets/images/studio-forming.webp" alt="${esc(ui.oemTitle)}" width="1280" height="720" loading="lazy" decoding="async">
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

    // 5. De-clutter root products.html & products-en.html into 8 studio series + dedicated OEM banner
    if (cfg.file === "products.html" || cfg.file === "products-en.html") {
      const prodSecRe = /[ \t]*<section class="fx-section fx-section--white" id="products">[\s\S]*?<\/section>/;
      if (prodSecRe.test(html)) {
        html = html.replace(prodSecRe, renderRootProductHubSection(cfg.lang));
      }
    }

    // 6. Link homepage 8-series selector rows directly to dedicated product pages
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

    // 7. Replace text HX logo mark with vector brand-logo.svg, remove legacy ICP & 163 email shadows
    html = html.replace(
      /<span class="fx-brand-mark" aria-hidden="true">HX<\/span>/g,
      '<span class="fx-brand-mark" aria-hidden="true"><img src="assets/images/brand-logo.svg" alt="" width="24" height="24"></span>'
    );
    html = html.replace(
      /<a href="https:\/\/beian\.miit\.gov\.cn\/"[^>]*>[^<]*<\/a><span>·<\/span>/g,
      '<a href="mailto:sales@hx-ohm.com">sales@hx-ohm.com</a><span>·</span>'
    );
    html = html.replace(/<span>·<\/span><a href="llms\.txt">llms\.txt<\/a>/g, "");
    html = html.replace(/<span>·<\/span><a[^>]*href="(?:\/)?terms(?:-zh)?\.html#privacy"[^>]*>[^<]*<\/a>/g, "");
    html = html.replace(/szxyhx@163\.com/g, "sales@hx-ohm.com");

    // Upgrade legacy 2D brochure illustrations & off-brand golden aluminum pillar to photorealistic studio photography
    for (const [oldImg, newImg] of Object.entries(PHOTO_UPGRADE_MAP)) {
      html = html.replace(new RegExp(`assets/images/${oldImg.replace(".", "\\.")}`, "g"), `assets/images/${newImg}`);
    }
    html = html.replace(/width="655" height="491"/g, 'width="1280" height="720"');

    // Upgrade about gallery images to modern studio renders
    if (cfg.file === "about.html" || cfg.file === "about-us.html") {
      html = html.replace(/assets\/images\/factory-winding\.webp/g, "assets/images/studio-factory.webp");
      html = html.replace(/assets\/images\/factory-cut\.webp/g, "assets/images/studio-forming.webp");
      html = html.replace(/assets\/images\/factory-taping\.webp/g, "assets/images/studio-lab.webp");
      html = html.replace(/assets\/images\/factory-welding\.webp/g, "assets/images/studio-power-load.webp");
    }

    // Update font preload to Manrope Variable & bump CSS/JS cache-busting query versions
    html = html.replace(
      /[ \t]*<link rel="preload" href="assets\/fonts\/SpaceGrotesk-Regular-400-latin\.woff2"[^>]*>\r?\n[ \t]*<link rel="preload" href="assets\/fonts\/Inter-Regular-400-latin\.woff2"[^>]*>/g,
      '  <link rel="preload" href="assets/fonts/Manrope-Variable.woff2" as="font" type="font/woff2" crossorigin>'
    );
    html = html.replace(/assets\/css\/flagship\.css(\?v=\d+)?/g, `assets/css/flagship.css?v=${CSS_VER}`);
    html = html.replace(/assets\/js\/flagship\.js(\?v=\d+)?/g, `assets/js/flagship.js?v=${JS_VER}`);

    // Inject Multi-Line BOM Batch RFQ Builder on root contact/home forms (idempotent)
    if (["contact.html", "contact-us.html", "zh.html", "index.html"].includes(cfg.file)) {
      const v19 = V19_NAV[cfg.lang] || V19_NAV.en;
      if (!html.includes("data-bom-builder")) {
        const bomHtml = `<details class="fx-bom-details" data-bom-builder>
            <summary>${esc(v19.bomToggle)}</summary>
            <div class="fx-bom-body">
              <div data-bom-rows></div>
              <div class="fx-bom-actions">
                <button type="button" class="fx-bom-btn" data-bom-add>${esc(v19.bomAdd)}</button>
                <button type="button" class="fx-bom-btn fx-bom-btn--primary" data-bom-apply>${esc(v19.bomApply)}</button>
              </div>
              <p class="fx-bom-status" data-bom-status role="status" aria-live="polite"></p>
            </div>
          </details>
          <div class="fx-form-grid">`;
        html = html.replace(/<div class="fx-form-grid">/, bomHtml);
      }
      if (!html.includes("assets/js/bom-rfq.js")) {
        html = html.replace("</body>", '  <script src="assets/js/bom-rfq.js?v=1" defer></script>\n</body>');
      }
    }

    fs.writeFileSync(filePath, html, "utf8");
  }
  console.log(`Updated ${ROOT_PAGES.length} root ZH/EN HTML pages with multi-level nav & product links.`);
}

function writeSitemap() {
  const groups = [
    "home", "products", "technical", "quality", "about", "contact",
    ...PRODUCT_SLUGS.map((s) => `product-${s}`),
    ...SUBPAGE_DEFS.map((d) => d.key)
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
generateSubPages();
patchRootPages();
writeSitemap();
