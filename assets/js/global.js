(function () {
  "use strict";

  const supportedLocales = ["en", "zh", "es-mx", "vi", "pt-br", "es-ar", "fr"];
  const localeMeta = {
    en: { name: "English", code: "EN", lang: "en", ogLocale: "en_US" },
    zh: { name: "中文", code: "ZH", lang: "zh-CN", ogLocale: "zh_CN" },
    "es-mx": { name: "Español (México)", code: "MX", lang: "es-MX", ogLocale: "es_MX" },
    vi: { name: "Tiếng Việt", code: "VN", lang: "vi", ogLocale: "vi_VN" },
    "pt-br": { name: "Português (Brasil)", code: "BR", lang: "pt-BR", ogLocale: "pt_BR" },
    "es-ar": { name: "Español (Argentina)", code: "AR", lang: "es-AR", ogLocale: "es_AR" },
    fr: { name: "Français", code: "FR", lang: "fr", ogLocale: "fr_FR" }
  };
  const SITE = "https://hx-ohm.com/";
  const DEFAULT_TITLE = "Xianyang Huaxing | Precision Resistor Manufacturer";
  const DEFAULT_DESCRIPTION = "Shenzhen resistor manufacturer since 2006. Wirewound, film, metal oxide, MELF and cement resistors for power supplies, appliances and lighting.";

  const query = new URLSearchParams(window.location.search);
  let activeLocale = supportedLocales.includes(query.get("lang")) ? query.get("lang") : "en";
  const localeCache = { en: Object.assign({ messages: {} }, localeMeta.en) };
  const loadingLocales = new Map();
  const defaultText = new Map();
  const defaultPlaceholder = new Map();

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    defaultText.set(node, node.textContent);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    defaultPlaceholder.set(node, node.placeholder);
  });

  function loadLocale(locale) {
    if (localeCache[locale]) return Promise.resolve(localeCache[locale]);
    if (loadingLocales.has(locale)) return loadingLocales.get(locale);
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `assets/i18n/${locale}.js?v=7`;
      script.async = true;
      script.onload = () => {
        const data = window.HX_I18N && window.HX_I18N[locale];
        if (data && data.messages) {
          localeCache[locale] = data;
          resolve(data);
        } else {
          reject(new Error(`Locale pack missing: ${locale}`));
        }
      };
      script.onerror = () => reject(new Error(`Failed to load locale: ${locale}`));
      document.head.appendChild(script);
    }).catch((error) => {
      loadingLocales.delete(locale);
      console.warn(error);
      return null;
    });
    loadingLocales.set(locale, promise);
    return promise;
  }

  function message(key) {
    return localeCache[activeLocale]?.messages?.[key]
      || defaultText.get(document.querySelector(`[data-i18n="${key}"]`))
      || key;
  }

  function setMeta(selector, value) {
    const node = document.querySelector(selector);
    if (node && value) node.setAttribute("content", value);
  }

  function closeLanguageMenu(returnFocus = false) {
    const trigger = document.querySelector("[data-language-trigger]");
    const menu = document.querySelector("[data-language-menu]");
    if (trigger) trigger.setAttribute("aria-expanded", "false");
    if (menu) menu.hidden = true;
    if (returnFocus && trigger) trigger.focus({ preventScroll: true });
  }

  async function applyLocale(locale, updateUrl = true) {
    const next = supportedLocales.includes(locale) ? locale : "en";
    if (next === "zh" && document.querySelector("[data-language-picker]")) {
      window.location.assign("/");
      return true;
    }
    const localeData = next === "en" ? localeCache.en : await loadLocale(next);
    if (!localeData) return false;
    activeLocale = next;
    const meta = localeMeta[activeLocale];

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.dataset.i18n;
      node.textContent = localeData.messages?.[key] || defaultText.get(node) || node.textContent;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      const key = node.dataset.i18nPlaceholder;
      node.placeholder = localeData.messages?.[key] || defaultPlaceholder.get(node) || node.placeholder;
    });

    const title = localeData.title || DEFAULT_TITLE;
    const description = localeData.description || DEFAULT_DESCRIPTION;
    document.documentElement.lang = localeData.lang || meta.lang;
    document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:locale"]', meta.ogLocale);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    const localizedUrl = activeLocale === "en"
      ? `${SITE}index.html`
      : activeLocale === "zh"
        ? SITE
        : `${SITE}index.html?lang=${activeLocale}`;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", localizedUrl);
    setMeta('meta[property="og:url"]', localizedUrl);

    const languageName = document.querySelector("[data-language-name]");
    const languageCode = document.querySelector("[data-language-code]");
    if (languageName) languageName.textContent = localeData.name || meta.name;
    if (languageCode) languageCode.textContent = localeData.code || meta.code;

    document.querySelectorAll("[data-locale]").forEach((button) => {
      const isCurrent = button.dataset.locale === activeLocale;
      button.classList.toggle("is-current", isCurrent);
      button.setAttribute("aria-checked", String(isCurrent));
    });

    if (updateUrl) {
      const nextUrl = new URL(window.location.href);
      if (activeLocale === "en") nextUrl.searchParams.delete("lang");
      else nextUrl.searchParams.set("lang", activeLocale);
      window.history.replaceState(null, "", `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`);
    }
    document.querySelectorAll("[data-localized-home]").forEach((link) => {
      link.setAttribute("href", activeLocale === "en" ? "/index.html" : activeLocale === "zh" ? "/" : `/index.html?lang=${activeLocale}`);
    });
    closeLanguageMenu();
    return true;
  }

  function openLanguageMenu(focusCurrent = false) {
    const trigger = document.querySelector("[data-language-trigger]");
    const menu = document.querySelector("[data-language-menu]");
    if (!trigger || !menu) return;
    trigger.setAttribute("aria-expanded", "true");
    menu.hidden = false;
    if (focusCurrent) {
      const target = menu.querySelector(".is-current") || menu.querySelector("[data-locale]");
      target?.focus({ preventScroll: true });
    }
  }

  function initLanguagePicker() {
    const picker = document.querySelector("[data-language-picker]");
    const trigger = document.querySelector("[data-language-trigger]");
    const menu = document.querySelector("[data-language-menu]");
    if (!picker || !trigger || !menu) return;

    trigger.addEventListener("click", () => {
      const open = trigger.getAttribute("aria-expanded") === "true";
      if (open) closeLanguageMenu();
      else openLanguageMenu();
    });

    trigger.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        openLanguageMenu(true);
      }
    });

    menu.addEventListener("keydown", (event) => {
      const buttons = Array.from(menu.querySelectorAll("[data-locale]"));
      if (!buttons.length) return;
      const index = buttons.indexOf(document.activeElement);
      if (event.key === "ArrowDown") {
        event.preventDefault();
        buttons[(index + 1 + buttons.length) % buttons.length].focus();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        buttons[(index - 1 + buttons.length) % buttons.length].focus();
      } else if (event.key === "Home") {
        event.preventDefault();
        buttons[0].focus();
      } else if (event.key === "End") {
        event.preventDefault();
        buttons[buttons.length - 1].focus();
      } else if (event.key === "Escape") {
        event.preventDefault();
        closeLanguageMenu(true);
      } else if (event.key === "Tab") {
        closeLanguageMenu();
      }
    });

    picker.querySelectorAll("[data-locale]").forEach((button) => {
      button.addEventListener("click", async () => {
        const ok = await applyLocale(button.dataset.locale);
        if (ok) closeLanguageMenu(true);
      });
    });

    document.addEventListener("click", (event) => {
      if (!picker.contains(event.target)) closeLanguageMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeLanguageMenu();
    });
  }

  function initFilters() {
    const buttons = Array.from(document.querySelectorAll("[data-global-filter]"));
    const cards = Array.from(document.querySelectorAll(".global-product"));
    const count = document.querySelector("[data-product-count]");
    if (!buttons.length) return;

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const selected = button.dataset.globalFilter;
        let visible = 0;
        cards.forEach((card) => {
          const show = selected === "all" || card.dataset.group === selected;
          card.classList.toggle("is-filtered", !show);
          if (show) visible += 1;
        });
        buttons.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        if (count) count.textContent = String(visible);
      });
    });
  }

  function initProductRequests() {
    const select = document.querySelector("#global-product");
    document.querySelectorAll("[data-rfq-product]").forEach((button) => {
      button.addEventListener("click", () => {
        if (select) select.value = button.dataset.rfqProduct;
        const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        document.querySelector("#rfq")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        window.setTimeout(() => select?.focus({ preventScroll: true }), 500);
      });
    });
  }

  function mailSubject(data) {
    return `${message("form.mailSubject")} — ${data.get("company") || data.get("name") || "RFQ"}`;
  }

  function createMailBody(data) {
    const selectedOption = document.querySelector("#global-product option:checked");
    return [
      message("form.mailSubject"),
      "",
      `${message("form.name").replace(" *", "")}: ${data.get("name") || "-"}`,
      `${message("form.company")}: ${data.get("company") || "-"}`,
      `${message("form.email").replace(" *", "")}: ${data.get("email") || "-"}`,
      `Phone / WhatsApp: ${data.get("contact") || "-"}`,
      `${message("form.country")}: ${data.get("country") || "-"}`,
      `${message("form.product")}: ${selectedOption?.textContent || "-"}`,
      `${message("form.quantity")}: ${data.get("quantity") || "-"}`,
      "",
      `${message("form.message").replace(" *", "")}:`,
      data.get("message") || ""
    ].join("\n");
  }

  function initGlobalForm() {
    const form = document.querySelector("#global-inquiry-form");
    if (!form) return;
    const status = form.querySelector("[data-global-form-status]");
    const copyButton = form.querySelector("[data-global-copy]");
    const submitButton = form.querySelector('button[type="submit"]');

    function localized(key, english) {
      const value = message(key);
      return value === key ? english : value;
    }

    function setStatus(text) {
      if (!status) return;
      status.textContent = text;
      status.classList.add("is-visible");
    }

    function buildPayload(data) {
      const select = form.querySelector("#global-product");
      const option = select && select.selectedOptions ? select.selectedOptions[0] : null;
      return {
        name: data.get("name") || "",
        company: data.get("company") || "",
        email: data.get("email") || "",
        contact: data.get("contact") || "",
        country: data.get("country") || "",
        product: option ? option.textContent.trim() : (data.get("product") || ""),
        quantity: data.get("quantity") || "",
        message: data.get("message") || "",
        website: data.get("website") || "",
        language: activeLocale || document.documentElement.lang || "en"
      };
    }

    async function fallbackToEmail(data) {
      const subject = mailSubject(data);
      const body = createMailBody(data);
      setStatus(localized(
        "form.fallback",
        "The online form is unavailable. We prepared an email and copied the RFQ summary—please send it from your mail application."
      ));
      try {
        await navigator.clipboard.writeText(`Subject: ${subject}\n\n${body}`);
      } catch (error) {
        // The mailto link remains available if clipboard access is denied.
      }
      window.location.href = `mailto:sales@hx-ohm.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const payload = buildPayload(data);
      if (submitButton) submitButton.disabled = true;
      setStatus(localized("form.sending", "Sending your inquiry…"));
      try {
        const response = await fetch("/rfq.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        let result = null;
        try { result = await response.json(); } catch (error) { result = null; }
        if (!response.ok || !result || result.ok !== true) {
          throw new Error((result && result.message) || "RFQ service error");
        }
        setStatus(localized(
          "form.success",
          "Inquiry received. Our engineering team will reply within 24 hours."
        ));
      } catch (error) {
        await fallbackToEmail(data);
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });

    copyButton?.addEventListener("click", async () => {
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      try {
        await navigator.clipboard.writeText(`Subject: ${mailSubject(data)}\n\n${createMailBody(data)}`);
        copyButton.textContent = message("form.copied");
        setStatus(message("form.copied"));
      } catch {
        copyButton.textContent = message("form.copyError");
      }
      window.setTimeout(() => {
        copyButton.textContent = message("form.copy");
      }, 2400);
    });
  }

  function init() {
    document.querySelectorAll("[data-year]").forEach((node) => {
      node.textContent = String(new Date().getFullYear());
    });
    initLanguagePicker();
    initFilters();
    initProductRequests();
    initGlobalForm();
    applyLocale(activeLocale, false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
