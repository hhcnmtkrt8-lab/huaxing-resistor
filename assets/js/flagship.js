(function () {
  "use strict";

  const SERIES_PRODUCT_MAP = {
    "CF / RT": "carbon",
    "MF / RJ": "metal",
    "MOF / RY": "oxide",
    "KNP / RX21": "wirewound",
    "NKNP": "nonInductive",
    "RXM": "rxm",
    "CR": "highPower"
  };

  function initSelector() {
    const rows = Array.from(document.querySelectorAll("#series-tbody tr[data-cat]"));
    const buttons = Array.from(document.querySelectorAll("[data-fx-filter]"));
    const search = document.querySelector("#series-search");
    const empty = document.querySelector("#series-empty");
    if (!rows.length || !buttons.length) return;

    let activeFilter = "all";
    let query = "";

    function apply() {
      const q = query.trim().toLowerCase();
      let visible = 0;
      rows.forEach((row) => {
        const catMatch = activeFilter === "all" || row.dataset.cat === activeFilter;
        const textMatch = !q || row.textContent.toLowerCase().includes(q);
        const show = catMatch && textMatch;
        row.hidden = !show;
        if (show) visible += 1;
      });
      if (empty) empty.hidden = visible > 0;
      buttons.forEach((button) => {
        const selected = button.dataset.fxFilter === activeFilter;
        button.classList.toggle("is-active", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
    }

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        activeFilter = button.dataset.fxFilter || "all";
        apply();
      });
    });

    if (search) {
      search.addEventListener("input", () => {
        query = search.value;
        apply();
      });
    }

    document.querySelectorAll("[data-jump-filter]").forEach((card) => {
      const jump = () => {
        const filter = card.dataset.jumpFilter;
        activeFilter = filter || "all";
        apply();
        document.querySelector("#selector")?.scrollIntoView({ behavior: "smooth", block: "start" });
      };
      card.addEventListener("click", (event) => {
        if (event.target.closest("a, button")) return;
        jump();
      });
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          jump();
        }
      });
    });

    apply();
  }

  function scrollToRfqAndFocus(seriesCode) {
    const select = document.querySelector("#global-product");
    if (select && SERIES_PRODUCT_MAP[seriesCode]) {
      select.value = SERIES_PRODUCT_MAP[seriesCode];
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
    const target = document.querySelector("#rfq");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => select?.focus({ preventScroll: true }), 520);
  }

  function initSelectorQuoteButtons() {
    document.querySelectorAll("[data-select-series]").forEach((button) => {
      button.addEventListener("click", () => {
        scrollToRfqAndFocus(button.dataset.selectSeries || "");
      });
    });
  }

  function initStandaloneForm() {
    const form = document.querySelector('form[data-fx-form="standalone"]');
    if (!form) return;

    const isZh = (document.documentElement.lang || "").toLowerCase().startsWith("zh");
    const status = form.querySelector("[data-fx-status]");
    const copyButton = form.querySelector("[data-fx-copy]");
    const mailLink = form.querySelector("[data-fx-mailto]");
    const requestedProduct = new URLSearchParams(window.location.search).get("product");
    const productSelect = form.querySelector("#global-product");
    if (requestedProduct && productSelect && Array.from(productSelect.options).some((option) => option.value === requestedProduct)) {
      productSelect.value = requestedProduct;
    }

    function field(name) {
      const node = form.querySelector(`[name="${name}"]`);
      return node ? String(node.value || "").trim() : "";
    }

    function buildBrief() {
      const product = form.querySelector("#global-product");
      const productLabel = product?.selectedOptions?.[0]?.textContent?.trim() || "-";
      return [
        isZh ? "询价 — 咸阳华星 (hx-ohm.com)" : "RFQ — Xianyang Huaxing (hx-ohm.com)",
        `${isZh ? "产品系列" : "Series"}: ${productLabel}`,
        `${isZh ? "姓名" : "Name"}: ${field("name")}${field("company") ? ` (${field("company")})` : ""}`,
        `${isZh ? "邮箱" : "Email"}: ${field("email")}`,
        `${isZh ? "电话 / 微信" : "Phone / WhatsApp"}: ${field("contact") || "-"}`,
        `${isZh ? "国家/地区" : "Country / Region"}: ${field("country") || "-"}`,
        `${isZh ? "预计数量" : "Quantity"}: ${field("quantity") || "-"}`,
        "",
        `${isZh ? "技术需求" : "Requirements"}:`,
        field("message")
      ].join("\n");
    }

    function setStatus(text) {
      if (!status) return;
      status.textContent = text;
    }

    const submitButton = form.querySelector('button[type="submit"]');

    function buildPayload() {
      const product = form.querySelector("#global-product");
      const productLabel = product?.selectedOptions?.[0]?.textContent?.trim() || "";
      return {
        name: field("name"),
        company: field("company"),
        email: field("email"),
        contact: field("contact"),
        country: field("country"),
        product: productLabel || field("product"),
        quantity: field("quantity"),
        message: field("message"),
        website: field("website"),
        language: document.documentElement.lang || (isZh ? "zh-CN" : "en")
      };
    }

    async function fallbackToEmail() {
      const brief = buildBrief();
      const product = form.querySelector("#global-product");
      const subject = `${isZh ? "询价" : "RFQ"}: ${product?.selectedOptions?.[0]?.textContent?.trim() || product?.value || "Resistor"}`;
      if (mailLink) {
        mailLink.href = `mailto:szxyhx@163.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
      }
      setStatus(isZh
        ? "在线提交暂时不可用，已为您准备好邮件并复制询价摘要，请通过邮件客户端发送。"
        : "The online form is unavailable. We prepared an email and copied the RFQ summary—please send it from your mail application.");
      try {
        await navigator.clipboard.writeText(brief);
      } catch (error) {
        // The mailto link still works if clipboard permission is denied.
      }
      window.location.href = `mailto:szxyhx@163.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const missing = !field("name") || !field("email") || !field("message");
      if (missing) {
        setStatus(isZh ? "请先填写姓名、邮箱和技术需求。" : "Please fill in your name, email, and requirements.");
        return;
      }
      if (submitButton) submitButton.disabled = true;
      setStatus(isZh ? "正在提交询价…" : "Sending your inquiry…");
      try {
        const response = await fetch("/rfq.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(buildPayload())
        });
        let result = null;
        try { result = await response.json(); } catch (error) { result = null; }
        if (!response.ok || !result || result.ok !== true) {
          throw new Error((result && result.message) || "RFQ service error");
        }
        setStatus(isZh
          ? "已收到您的询价，工程团队将在 24 小时内回复。"
          : "Inquiry received. Our engineering team will reply within 24 hours.");
      } catch (error) {
        await fallbackToEmail();
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });

    copyButton?.addEventListener("click", async () => {
      if (!form.reportValidity()) return;
      const missing = !field("name") || !field("email") || !field("message");
      if (missing) {
        setStatus(isZh ? "请先填写姓名、邮箱和技术需求。" : "Please fill in your name, email, and requirements.");
        return;
      }
      const brief = buildBrief();
      try {
        await navigator.clipboard.writeText(brief);
        setStatus(isZh ? "询价摘要已复制到剪贴板。" : "RFQ brief copied to clipboard.");
      } catch (error) {
        setStatus(isZh ? "复制失败，请手动复制表单内容。" : "Copy failed. Please copy the form content manually.");
      }
    });
  }


  function initProductBrowser() {
    const cards = Array.from(document.querySelectorAll(".fx-product-card"));
    const buttons = Array.from(document.querySelectorAll("[data-fx-product-filter]"));
    const search = document.querySelector("#fx-product-search");
    const count = document.querySelector("#fx-product-count");
    const empty = document.querySelector("#fx-product-empty");
    if (!cards.length || !buttons.length) return;

    let active = "all";
    let query = "";

    function apply() {
      const q = query.trim().toLowerCase();
      let visible = 0;
      cards.forEach((card) => {
        const catMatch = active === "all" || card.dataset.cat === active;
        const textMatch = !q || card.textContent.toLowerCase().includes(q);
        const show = catMatch && textMatch;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (count) count.textContent = String(visible);
      if (empty) empty.hidden = visible > 0;
      buttons.forEach((button) => {
        const selected = button.dataset.fxProductFilter === active;
        button.classList.toggle("is-active", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
    }

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        active = button.dataset.fxProductFilter || "all";
        apply();
      });
    });

    if (search) {
      search.addEventListener("input", () => {
        query = search.value;
        apply();
      });
    }

    apply();
  }

  function initYear() {
    document.querySelectorAll("[data-year]").forEach((node) => {
      node.textContent = String(new Date().getFullYear());
    });
  }

  function init() {
    initYear();
    initSelector();
    initSelectorQuoteButtons();
    initStandaloneForm();
    initProductBrowser();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
