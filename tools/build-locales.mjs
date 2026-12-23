#!/usr/bin/env node
/**
 * Static 9-language generator & root page updater for hx-ohm.com.
 *
 * Generates 42 static HTML pages across:
 *   /pt/, /es/, /fr/, /ar/ (dir="rtl"), /ru/, /ko/, /ja/
 *   x { index.html, products.html, technical-data.html, quality.html, about.html, contact.html }
 *
 * Updates all 15 root ZH/EN HTML pages with:
 *   - 9-language context-preserving <details class="fx-lang-switch"> dropdown
 *   - 9-language <link rel="alternate" hreflang="..."> tags (on core 12 pages)
 *   - flagship.css?v=11 and flagship.js?v=7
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

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://hx-ohm.com";
const CSS_VER = "12";
const JS_VER = "7";
const MAIN_JS_VER = "10";
const OG_VER = "20261223";
const DATE_MODIFIED = "2026-12-24";

const NEW_LOCALES = [pt, es, fr, ar, ru, ko, ja];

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
  home: {
    zh: "/",
    en: "/index.html",
    pt: "/pt/",
    es: "/es/",
    fr: "/fr/",
    ar: "/ar/",
    ru: "/ru/",
    ko: "/ko/",
    ja: "/ja/"
  },
  products: {
    zh: "/products.html",
    en: "/products-en.html",
    pt: "/pt/products.html",
    es: "/es/products.html",
    fr: "/fr/products.html",
    ar: "/ar/products.html",
    ru: "/ru/products.html",
    ko: "/ko/products.html",
    ja: "/ja/products.html"
  },
  technical: {
    zh: "/technical-data-zh.html",
    en: "/technical-data.html",
    pt: "/pt/technical-data.html",
    es: "/es/technical-data.html",
    fr: "/fr/technical-data.html",
    ar: "/ar/technical-data.html",
    ru: "/ru/technical-data.html",
    ko: "/ko/technical-data.html",
    ja: "/ja/technical-data.html"
  },
  quality: {
    zh: "/quality.html",
    en: "/quality-en.html",
    pt: "/pt/quality.html",
    es: "/es/quality.html",
    fr: "/fr/quality.html",
    ar: "/ar/quality.html",
    ru: "/ru/quality.html",
    ko: "/ko/quality.html",
    ja: "/ja/quality.html"
  },
  about: {
    zh: "/about.html",
    en: "/about-us.html",
    pt: "/pt/about.html",
    es: "/es/about.html",
    fr: "/fr/about.html",
    ar: "/ar/about.html",
    ru: "/ru/about.html",
    ko: "/ko/about.html",
    ja: "/ja/about.html"
  },
  contact: {
    zh: "/contact.html",
    en: "/contact-us.html",
    pt: "/pt/contact.html",
    es: "/es/contact.html",
    fr: "/fr/contact.html",
    ar: "/ar/contact.html",
    ru: "/ru/contact.html",
    ko: "/ko/contact.html",
    ja: "/ja/contact.html"
  },
  terms: {
    zh: "/terms-zh.html",
    en: "/terms.html",
    pt: "/pt/",
    es: "/es/",
    fr: "/fr/",
    ar: "/ar/",
    ru: "/ru/",
    ko: "/ko/",
    ja: "/ja/"
  },
  notfound: {
    zh: "/",
    en: "/index.html",
    pt: "/pt/",
    es: "/es/",
    fr: "/fr/",
    ar: "/ar/",
    ru: "/ru/",
    ko: "/ko/",
    ja: "/ja/"
  }
};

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

function renderHead(L, pageKey, { title, description, pageType = "WebPage", breadcrumbLabel = "", preloadHero = false }) {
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
        url: `${SITE}/assets/images/${preloadHero ? "hero-flagship.webp" : "og-cover.jpg"}`
      },
      ...(breadcrumbLabel ? { breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` } } : {})
    }
  ];

  if (breadcrumbLabel) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: L.nav.home, item: homeUrl },
        { "@type": "ListItem", position: 2, name: breadcrumbLabel, item: canonicalUrl }
      ]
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
  <link rel="icon" href="../assets/images/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="../assets/images/logo-512.png">
  <script type="application/ld+json">
${ldJson}
  </script>
${preloadHero ? '  <link rel="preload" href="../assets/images/hero-flagship.webp" as="image" type="image/webp">\n' : ""}  <link rel="preload" href="../assets/fonts/SpaceGrotesk-Regular-400-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="../assets/fonts/Inter-Regular-400-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="../assets/css/flagship.css?v=${CSS_VER}">
</head>`;
}

function renderHeader(L, pageKey) {
  return `  <a class="fx-skip" href="#main-content">${esc(L.skipText)}</a>
  <header class="fx-header">
    <div class="fx-shell fx-header-inner">
      <a class="fx-brand" href="index.html">
        <span class="fx-brand-mark" aria-hidden="true">HX</span>
        <span class="fx-brand-copy">
          <strong>${esc(L.brandName)}</strong><span>${esc(L.brandSub)}</span>
        </span>
      </a>
      <nav class="fx-nav" id="primary-nav" aria-label="${esc(L.navLabel)}">
        <a href="products.html">${esc(L.nav.products)}</a>
        <a href="technical-data.html">${esc(L.nav.technical)}</a>
        <a href="quality.html">${esc(L.nav.quality)}</a>
        <a href="about.html">${esc(L.nav.about)}</a>
        <a href="contact.html">${esc(L.nav.contact)}</a>
      </nav>
      <div class="fx-actions">
${renderLangSwitcher(pageKey, L.slug, L.langAria)}
        <a class="fx-cta" href="contact.html#inquiry">${esc(L.nav.cta)}</a>
        <button class="fx-nav-toggle" type="button" data-nav-toggle aria-controls="primary-nav" aria-expanded="false" aria-label="${esc(L.menuOpenLabel)}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        </button>
      </div>
    </div>
  </header>`;
}

function renderFooter(L) {
  return `  <footer class="fx-footer">
    <div class="fx-shell fx-footer-inner">
      <div class="fx-footer-company">© <span data-year>2026</span> ${esc(L.footer.company)}</div>
      <div class="fx-footer-meta"><a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener">${esc(L.footer.icp)}</a><span>·</span><a class="fx-shared-link" href="../terms.html">${esc(L.footer.terms)}</a><span>·</span><a class="fx-shared-link" href="../terms.html#privacy">${esc(L.footer.privacy)}</a><span>·</span><a href="../llms.txt">llms.txt</a><span>·</span><span>hx-ohm.com</span></div>
    </div>
    <div class="fx-shell fx-footer-nav">
      <a href="products.html">${esc(L.nav.products)}</a>
      <a href="technical-data.html">${esc(L.nav.technical)}</a>
      <a href="quality.html">${esc(L.nav.quality)}</a>
      <a href="about.html">${esc(L.nav.about)}</a>
      <a href="contact.html">${esc(L.nav.contact)}</a>
    </div>
  </footer>
  <script src="../assets/js/main.js?v=${MAIN_JS_VER}" defer></script>
  <script src="../assets/js/flagship.js?v=${JS_VER}" defer></script>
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
    .map(
      (r) => `            <tr data-cat="${esc(r.cat)}">
              <td><div class="fx-code">${esc(r.code)}</div><span class="fx-row-name">${esc(r.name)}</span></td>
              <td data-label="${esc(th[1])}">${esc(r.construction)}</td>
              <td class="fx-mono" data-label="${esc(th[2])}">${esc(r.power)}</td>
              <td class="fx-mono" data-label="${esc(th[3])}">${esc(r.resistance)}</td>
              <td class="fx-mono-muted" data-label="${esc(th[4])}">${esc(r.tol)}</td>
              <td data-label="${esc(th[5])}">${esc(r.pack)}</td>
              <td class="fx-cell-action"><button class="fx-quote-btn" type="button" data-select-series="${esc(r.code)}">${esc(h.quoteBtn)}</button></td>
            </tr>`
    )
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
${renderHeader(L, "home")}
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
        <p class="fx-section-action"><a href="technical-data.html#forming-packaging"><span>${esc(h.formingAction)}</span><span aria-hidden="true">${arrow}</span></a></p>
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
  const arrow = L.dir === "rtl" ? "←" : "→";
  const cardsHtml = p.cards
    .map((c) => {
      const mediaCls = c.render ? "fx-product-media fx-product-media--render" : "fx-product-media";
      const tagsHtml = c.tags.map((t) => `<span>${esc(t)}</span>`).join("");
      return `          <article class="fx-product-card" data-cat="${esc(c.cat)}">
            <div class="${mediaCls}">
              <img src="../assets/images/${esc(c.img)}" alt="${esc(c.title)}" width="${c.w}" height="${c.h}" loading="lazy" decoding="async">
              <span class="fx-product-badge">${esc(c.badge)}</span>
            </div>
            <div class="fx-product-body">
              <div class="fx-product-meta">${esc(c.meta)}</div>
              <h3>${esc(c.title)}</h3>
              <p>${esc(c.desc)}</p>
              <div class="fx-product-tags">${tagsHtml}</div>
              <div class="fx-product-actions">
                <a class="fx-product-spec-link" href="${esc(c.specHref)}">${esc(p.specBtn)}</a>
                <a class="fx-product-link" href="contact.html?product=${esc(c.prod)}#inquiry"><span>${esc(p.quoteBtn)}</span><span aria-hidden="true">${arrow}</span></a>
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
${renderHeader(L, "products")}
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
          <div class="fx-filter-row" role="group" aria-label="${esc(p.eyebrow)}"><button class="fx-filter-btn is-active" type="button" data-fx-product-filter="all" aria-pressed="true">${esc(p.filters.all)}</button><button class="fx-filter-btn" type="button" data-fx-product-filter="wirewound" aria-pressed="false">${esc(p.filters.wirewound)}</button><button class="fx-filter-btn" type="button" data-fx-product-filter="film" aria-pressed="false">${esc(p.filters.film)}</button><button class="fx-filter-btn" type="button" data-fx-product-filter="processing" aria-pressed="false">${esc(p.filters.processing)}</button><button class="fx-filter-btn" type="button" data-fx-product-filter="other" aria-pressed="false">${esc(p.filters.other)}</button></div>
          <div class="fx-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5" stroke-linecap="round"/></svg>
            <input id="fx-product-search" type="text" placeholder="${esc(p.searchPh)}" aria-label="${esc(p.searchPh)}">
          </div>
        </div>
        <p class="fx-product-count"><span id="fx-product-count">${p.cards.length}</span> ${esc(p.countSuffix)}</p>
        <div class="fx-product-grid" id="fx-product-grid">
${cardsHtml}
        </div>
        <div class="fx-product-empty" id="fx-product-empty" hidden>${esc(p.empty)}</div>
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
        <div class="fx-diagram-box">
          <img src="../assets/images/forming-guide.svg" alt="${esc(L.home.formingTitle)}" width="960" height="260" loading="lazy" decoding="async">
          <p class="fx-diagram-caption">${esc(L.home.formingCaption)}</p>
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
    .map(
      (r) => `              <tr id="${esc(r.id)}">
                <td><span class="fx-code">${esc(r.code)}</span><div class="fx-row-name">${esc(r.name)}</div></td>
                <td data-label="${esc(th[1])}">${esc(r.construction)}</td>
                <td class="fx-mono" data-label="${esc(th[2])}">${esc(r.power)}</td>
                <td class="fx-mono" data-label="${esc(th[3])}">${esc(r.resistance)}</td>
                <td class="fx-mono-muted" data-label="${esc(th[4])}">${esc(r.tol)}</td>
                <td data-label="${esc(th[5])}">${esc(r.pack)}</td>
              </tr>`
    )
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
${renderHeader(L, "technical")}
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
${renderHeader(L, "quality")}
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
    <section class="fx-section fx-section--subtle">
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
${renderHeader(L, "about")}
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
${renderHeader(L, "contact")}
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

function generateLocales() {
  let count = 0;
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
      count += 1;
    }
  }
  console.log(`Generated ${count} localized HTML pages across ${NEW_LOCALES.length} languages.`);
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

function patchRootPages() {
  for (const cfg of ROOT_PAGES) {
    const filePath = path.join(ROOT, cfg.file);
    let html = fs.readFileSync(filePath, "utf8");

    // 1. Replace single .fx-lang-link or existing .fx-lang-switch with 9-language dropdown
    const aria = cfg.lang === "zh" ? "语言切换：中文" : "Language: EN";
    const switcher = renderLangSwitcher(cfg.pageKey, cfg.lang, aria);
    const detailsRe = /[ \t]*<details class="fx-lang-switch">[\s\S]*?<\/details>/;
    const singleLinkRe = /[ \t]*<a class="fx-lang-link"[^>]*>[\s\S]*?<\/a>/;

    if (detailsRe.test(html)) {
      html = html.replace(detailsRe, switcher);
    } else if (singleLinkRe.test(html)) {
      html = html.replace(singleLinkRe, switcher);
    } else {
      throw new Error(`Could not find language switch slot in ${cfg.file}`);
    }

    // 2. Replace hreflang block on the 12 core bilingual pages
    if (cfg.updateHreflang) {
      const hreflangRe = /([ \t]*<link rel="alternate" hreflang="[^"]+" href="[^"]+">\r?\n)+/;
      if (!hreflangRe.test(html)) {
        throw new Error(`Could not find hreflang block in ${cfg.file}`);
      }
      html = html.replace(hreflangRe, `${renderHreflangBlock(cfg.pageKey)}\n`);
    }

    // 3. Bump CSS & flagship.js cache-busting query versions
    html = html.replace(/assets\/css\/flagship\.css(\?v=\d+)?/g, `assets/css/flagship.css?v=${CSS_VER}`);
    html = html.replace(/assets\/js\/flagship\.js(\?v=\d+)?/g, `assets/js/flagship.js?v=${JS_VER}`);

    fs.writeFileSync(filePath, html, "utf8");
  }
  console.log(`Updated ${ROOT_PAGES.length} root ZH/EN HTML pages with 9-language switcher & hreflang.`);
}

function writeSitemap() {
  const groups = ["home", "products", "technical", "quality", "about", "contact"];
  const blocks = [];

  for (const pageKey of groups) {
    const routes = ROUTE_MAP[pageKey];
    const xDefault = pageKey === "home" ? `${SITE}/` : `${SITE}${routes.en}`;
    const altLinks = [
      ...LANG_MENU.map((m) => `    <xhtml:link rel="alternate" hreflang="${m.hreflang}" href="${SITE}${routes[m.key]}"/>`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${xDefault}"/>`
    ].join("\n");

    for (const m of LANG_MENU) {
      const priority = pageKey === "home" ? "1.0" : "0.8";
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
patchRootPages();
writeSitemap();
