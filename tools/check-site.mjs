#!/usr/bin/env node
/**
 * Local verification for hx-ohm.com (9 languages, 57 static HTML pages).
 * - Static checks: 9-language switcher & link isolation, RTL checks, anchors, missing targets, single CSS.
 * - Browser checks: 1440px / 390px overflow, header fit, 404s, console errors across all 57 pages.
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
await checkBrowser();
console.log(`\n${checks} checks, ${failures} failure${failures === 1 ? "" : "s"}.`);
process.exit(failures ? 1 : 0);
