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

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const missing = !field("name") || !field("email") || !field("message");
      if (missing) {
        setStatus(isZh ? "请先填写姓名、邮箱和技术需求。" : "Please fill in your name, email, and requirements.");
        return;
      }
      const brief = buildBrief();
      const series = form.querySelector("#global-product")?.value || "RFQ";
      const subject = `${isZh ? "询价" : "RFQ"}: ${series}`;
      if (mailLink) {
        mailLink.href = `mailto:szxyhx@163.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
      }
      window.location.href = `mailto:szxyhx@163.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
      setStatus(isZh ? "已生成询价邮件，请在邮件客户端中发送。" : "RFQ email prepared. Please send it from your mail client.");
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
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
