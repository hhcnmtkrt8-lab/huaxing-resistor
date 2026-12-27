(function () {
  "use strict";

  const SERIES_PRODUCT_MAP = {
    "CF / RT": "carbon",
    "MF / RJ": "metal",
    "MOF / RY": "oxide",
    "RI40 / MG": "highVoltage",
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

  function getFormStrings() {
    const raw = (document.documentElement.lang || "en").toLowerCase();
    const lang = raw.startsWith("zh") ? "zh" : raw.split("-")[0];
    const table = {
      zh: {
        header: "询价 — 咸阳华星 (hx-ohm.com)",
        subjectPrefix: "询价",
        series: "产品系列",
        name: "姓名",
        email: "邮箱",
        contact: "电话 / 微信",
        country: "国家/地区",
        qty: "预计数量",
        req: "技术需求",
        missing: "请先填写姓名、邮箱和技术需求。",
        sending: "正在提交询价…",
        success: "已收到您的询价，工程团队将在 1 个工作日内回复。",
        fallback: "在线提交暂时不可用，已为您准备好邮件并复制询价摘要，请通过邮件客户端发送。",
        copied: "询价摘要已复制到剪贴板。",
        copyFail: "复制失败，请手动复制表单内容。"
      },
      en: {
        header: "RFQ — Xianyang Huaxing (hx-ohm.com)",
        subjectPrefix: "RFQ",
        series: "Series",
        name: "Name",
        email: "Email",
        contact: "Phone / WhatsApp",
        country: "Country / Region",
        qty: "Quantity",
        req: "Requirements",
        missing: "Please fill in your name, work email, and requirements.",
        sending: "Sending your inquiry…",
        success: "Inquiry received. Our engineering team will reply within 1 business day.",
        fallback: "Online submission is currently unavailable. We prepared an email and copied the RFQ summary for you.",
        copied: "RFQ summary copied to clipboard.",
        copyFail: "Copy failed. Please copy the form content manually."
      },
      pt: {
        header: "Cotação — Xianyang Huaxing (hx-ohm.com)",
        subjectPrefix: "Cotação",
        series: "Série",
        name: "Nome",
        email: "E-mail",
        contact: "Telefone / WhatsApp",
        country: "País / Região",
        qty: "Quantidade estimada",
        req: "Especificação técnica",
        missing: "Informe seu nome, e-mail comercial e a especificação técnica.",
        sending: "Enviando sua solicitação…",
        success: "Solicitação recebida. Nossa equipe de engenharia responderá em até 1 dia útil.",
        fallback: "O envio online está indisponível no momento. Preparamos o e-mail e copiamos o resumo da cotação.",
        copied: "Resumo da cotação copiado para a área de transferência.",
        copyFail: "Não foi possível copiar automaticamente. Copie os dados manualmente."
      },
      es: {
        header: "Cotización — Xianyang Huaxing (hx-ohm.com)",
        subjectPrefix: "Cotización",
        series: "Serie",
        name: "Nombre",
        email: "Correo",
        contact: "Teléfono / WhatsApp",
        country: "País / Región",
        qty: "Cantidad estimada",
        req: "Requerimiento técnico",
        missing: "Complete su nombre, correo laboral y el requerimiento técnico.",
        sending: "Enviando solicitud…",
        success: "Solicitud recibida. Nuestro equipo de ingeniería responderá en 1 día hábil.",
        fallback: "El envío en línea no está disponible ahora. Preparamos un correo y copiamos el resumen de su cotización.",
        copied: "Resumen de cotización copiado al portapapeles.",
        copyFail: "No se pudo copiar. Copie los datos del formulario manualmente."
      },
      fr: {
        header: "Demande de devis — Xianyang Huaxing (hx-ohm.com)",
        subjectPrefix: "Devis",
        series: "Série",
        name: "Nom",
        email: "E-mail",
        contact: "Téléphone / WhatsApp",
        country: "Pays / Région",
        qty: "Quantité estimée",
        req: "Besoin technique",
        missing: "Veuillez renseigner votre nom, votre e-mail professionnel et votre besoin technique.",
        sending: "Envoi de votre demande…",
        success: "Demande bien reçue. Notre équipe technique vous répondra sous 1 jour ouvré.",
        fallback: "Le formulaire en ligne est temporairement indisponible. Un e-mail a été préparé et le récapitulatif copié.",
        copied: "Récapitulatif copié dans le presse-papiers.",
        copyFail: "Échec de la copie. Veuillez copier les informations manuellement."
      },
      ar: {
        header: "طلب عرض سعر — Xianyang Huaxing (hx-ohm.com)",
        subjectPrefix: "طلب عرض سعر",
        series: "السلسلة",
        name: "الاسم",
        email: "البريد الإلكتروني",
        contact: "الهاتف / واتساب",
        country: "الدولة / المنطقة",
        qty: "الكمية التقديرية",
        req: "المتطلبات الفنية",
        missing: "يرجى إدخال الاسم والبريد الإلكتروني والمتطلبات الفنية أولاً.",
        sending: "جارٍ إرسال الطلب…",
        success: "تم استلام طلبك بنجاح. سيتواصل معك فريق الهندسة خلال يوم عمل واحد.",
        fallback: "الإرسال المباشر غير متاح حالياً؛ تم تجهيز رسالة بريد إلكتروني ونسخ ملخص الطلب.",
        copied: "تم نسخ ملخص الطلب إلى الحافظة.",
        copyFail: "تعذّر النسخ التلقائي، يرجى نسخ البيانات يدوياً."
      },
      ru: {
        header: "Запрос КП — Xianyang Huaxing (hx-ohm.com)",
        subjectPrefix: "Запрос КП",
        series: "Серия",
        name: "Имя",
        email: "E-mail",
        contact: "Телефон / WhatsApp",
        country: "Страна / регион",
        qty: "Ориентировочный объём",
        req: "Технические требования",
        missing: "Укажите имя, рабочий e-mail и технические требования.",
        sending: "Отправка запроса…",
        success: "Запрос получен. Инженеры ответят в течение 1 рабочего дня.",
        fallback: "Онлайн-отправка временно недоступна. Подготовлено письмо, а текст запроса скопирован в буфер.",
        copied: "Текст запроса скопирован в буфер обмена.",
        copyFail: "Не удалось скопировать автоматически. Скопируйте данные вручную."
      },
      ko: {
        header: "견적 문의 — Xianyang Huaxing (hx-ohm.com)",
        subjectPrefix: "견적 문의",
        series: "제품 시리즈",
        name: "담당자명",
        email: "이메일",
        contact: "전화 / WhatsApp / 위챗",
        country: "국가 / 지역",
        qty: "예상 수량",
        req: "기술 사양 및 요청사항",
        missing: "담당자명, 업무용 이메일, 기술 사양을 먼저 입력해 주세요.",
        sending: "문의 내용을 전송하는 중입니다…",
        success: "견적 문의가 접수되었습니다. 영업일 기준 1일 이내에 엔지니어링 팀이 회신합니다.",
        fallback: "온라인 전송이 일시적으로 불가해 메일 초안을 열고 문의 요약을 복사했습니다.",
        copied: "견적 문의 요약이 클립보드에 복사되었습니다.",
        copyFail: "복사에 실패했습니다. 입력 내용을 직접 복사해 주세요."
      },
      ja: {
        header: "お見積り依頼 — Xianyang Huaxing (hx-ohm.com)",
        subjectPrefix: "お見積り依頼",
        series: "シリーズ",
        name: "お名前",
        email: "メールアドレス",
        contact: "電話番号 / WhatsApp",
        country: "国・地域",
        qty: "想定数量",
        req: "仕様・ご要望",
        missing: "お名前・メールアドレス・仕様をご入力ください。",
        sending: "送信しています…",
        success: "お問い合わせを受け付けました。1営業日以内に技術担当よりご連絡いたします。",
        fallback: "オンライン送信が利用できないため、メール作成画面を開き依頼内容をコピーしました。",
        copied: "お問い合わせ内容をクリップボードにコピーしました。",
        copyFail: "コピーに失敗しました。お手数ですが手動でコピーしてください。"
      }
    };
    return table[lang] || table.en;
  }

  function initStandaloneForm() {
    const form = document.querySelector('form[data-fx-form="standalone"]');
    if (!form) return;

    const str = getFormStrings();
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
        str.header,
        `${str.series}: ${productLabel}`,
        `${str.name}: ${field("name")}${field("company") ? ` (${field("company")})` : ""}`,
        `${str.email}: ${field("email")}`,
        `${str.contact}: ${field("contact") || "-"}`,
        `${str.country}: ${field("country") || "-"}`,
        `${str.qty}: ${field("quantity") || "-"}`,
        "",
        `${str.req}:`,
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
        language: document.documentElement.lang || "en"
      };
    }

    async function fallbackToEmail() {
      const brief = buildBrief();
      const product = form.querySelector("#global-product");
      const subject = `${str.subjectPrefix}: ${product?.selectedOptions?.[0]?.textContent?.trim() || product?.value || "Resistor"}`;
      if (mailLink) {
        mailLink.href = `mailto:sales@hx-ohm.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
      }
      setStatus(str.fallback);
      try {
        await navigator.clipboard.writeText(brief);
      } catch (error) {
        // The mailto link still works if clipboard permission is denied.
      }
      window.location.href = `mailto:sales@hx-ohm.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const missing = !field("name") || !field("email") || !field("message");
      if (missing) {
        setStatus(str.missing);
        return;
      }
      if (submitButton) submitButton.disabled = true;
      setStatus(str.sending);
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
        setStatus(str.success);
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
        setStatus(str.missing);
        return;
      }
      const brief = buildBrief();
      try {
        await navigator.clipboard.writeText(brief);
        setStatus(str.copied);
      } catch (error) {
        setStatus(str.copyFail);
      }
    });
  }

  function initLangSwitcher() {
    const switchers = Array.from(document.querySelectorAll(".fx-lang-switch"));
    if (!switchers.length) return;
    document.addEventListener("click", (event) => {
      switchers.forEach((details) => {
        if (details.open && !details.contains(event.target)) details.open = false;
      });
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        switchers.forEach((details) => { details.open = false; });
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

  function initNavDropdowns() {
    const groups = Array.from(document.querySelectorAll(".fx-nav-group"));
    if (!groups.length) return;

    function closeAll(except) {
      groups.forEach((group) => {
        if (group === except) return;
        group.classList.remove("is-open");
        const btn = group.querySelector(".fx-sub-toggle");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    }

    groups.forEach((group) => {
      const btn = group.querySelector(".fx-sub-toggle");
      if (!btn) return;
      btn.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        const willOpen = !group.classList.contains("is-open");
        closeAll(willOpen ? group : null);
        group.classList.toggle("is-open", willOpen);
        btn.setAttribute("aria-expanded", String(willOpen));
      });
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest(".fx-nav-group")) closeAll(null);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeAll(null);
    });
  }

  function initYear() {
    document.querySelectorAll("[data-year]").forEach((node) => {
      node.textContent = String(new Date().getFullYear());
    });
  }

  function init() {
    initYear();
    initLangSwitcher();
    initNavDropdowns();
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

// v28 Interactive Global Brand Cross-Reference Search & RFQ Prefill
(function () {
  function initXrefSearch() {
    var sec = document.getElementById('cross-reference');
    if (!sec) return;
    var input = sec.querySelector('.fx-xref-search');
    var chips = sec.querySelectorAll('.fx-xref-chip');
    var rows = sec.querySelectorAll('.fx-xref-table tbody tr');
    var empty = sec.querySelector('.fx-xref-empty');
    if (!rows.length) return;

    var activeBrand = 'all';

    function applyFilter() {
      var q = (input ? input.value : '').trim().toLowerCase();
      var shown = 0;
      rows.forEach(function (tr) {
        var text = tr.textContent.toLowerCase();
        var brands = (tr.getAttribute('data-brands') || '').toLowerCase();
        var okBrand = activeBrand === 'all' || brands.indexOf(activeBrand) !== -1;
        var okQuery = !q || text.indexOf(q) !== -1 || brands.indexOf(q) !== -1;
        var show = okBrand && okQuery;
        tr.style.display = show ? '' : 'none';
        if (show) shown++;
      });
      if (empty) empty.style.display = shown === 0 ? 'block' : 'none';
    }

    if (input) input.addEventListener('input', applyFilter);
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        activeBrand = (chip.getAttribute('data-brand') || 'all').toLowerCase();
        chips.forEach(function (c) { c.classList.toggle('is-active', c === chip); });
        applyFilter();
      });
    });

    sec.querySelectorAll('.fx-xref-cta-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var series = btn.getAttribute('data-series') || '';
        var rfq = document.getElementById('rfq');
        if (rfq) rfq.scrollIntoView({ behavior: 'smooth' });
        var msg = document.querySelector('#rfq textarea, #rfq input[name="requirements"], #rfq input[name="message"]');
        if (msg && series) {
          msg.value = 'Cross-Reference Equivalent Sample Request: ' + series + ' — ';
          msg.focus();
        }
      });
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initXrefSearch);
  } else {
    initXrefSearch();
  }
})();

// v30 Orderable Part Number Builder + Print-to-PDF Datasheet (CSP-compliant)
(function () {
  // Batch 0: single embedded source of legal builder options, mirrored from ai/parametric-catalog.json.
  var PN_SPECS = {"CF":{"power":["1/8W","1/4W","1/2W","1W","2W","3W","5W"],"tolerance":["G","J"],"packaging":["T52","T63","FBT","M15","FK","B"],"min_ohm":1,"max_ohm":10000000,"power_ohm_ranges":{"1/8W":[1,1000000],"1/4W":[1,10000000],"1/2W":[1,10000000],"1W":[1,10000000],"2W":[1,10000000],"3W":[1,1000000],"5W":[1,1000000]}},"MF":{"power":["1/8W","1/4W","1/2W","1W","2W","3W"],"tolerance":["D","F"],"packaging":["T52","T63","FBT","M15","FK","B"],"min_ohm":1,"max_ohm":1000000},"MOF":{"power":["1/4W","1/2W","1W","2W","3W","5W"],"tolerance":["G","J"],"packaging":["T52","T63","FBT","M15","FK","B"],"min_ohm":0.1,"max_ohm":560000},"RI40":{"power":["1/4W","1/2W","1W","2W","3W","5W"],"tolerance":["F","G","J"],"packaging":["T52","T63","FBT","M15","FK","B"],"min_ohm":10000,"max_ohm":1000000000,"power_ohm_ranges":{"1/4W":[10000,100000000],"1/2W":[10000,220000000],"1W":[10000,500000000],"2W":[10000,1000000000],"3W":[10000,1000000000],"5W":[10000,1000000000]}},"KNP":{"power":["1/4W","1/2W","1W","2W","3W","5W"],"tolerance":["G","J"],"packaging":["T52","T63","FBT","M15","FK","B"],"min_ohm":0.1,"max_ohm":2200,"power_ohm_ranges":{"1/4W":[0.1,68],"1/2W":[0.1,300],"1W":[0.1,470],"2W":[0.1,820],"3W":[0.1,1200],"5W":[0.1,2200]}},"NKNP":{"power":["1/2W","1W","2W","3W","5W"],"tolerance":["J"],"packaging":["T52","T63","FBT","M15","FK","B"],"min_ohm":0.1,"max_ohm":43,"power_ohm_ranges":{"1/2W":[0.1,6.8],"1W":[0.1,12],"2W":[0.1,22],"3W":[0.1,33],"5W":[0.1,43]}},"RXM":{"power":["0207","0309","0410","0411"],"tolerance":["F","G","J"],"packaging":["REEL"],"min_ohm":1,"max_ohm":100},"CR-L":{"power":["1W","2W","3W","5W","7W","10W","15W","20W","30W","40W"],"tolerance":["J","K"],"packaging":["T52","T63","FBT","M15","FK","B"],"min_ohm":0.1,"max_ohm":330000},"CR-M":{"power":["2W","3W","5W","10W"],"tolerance":["J","K"],"packaging":["T52","T63","FBT","M15","FK","B"],"min_ohm":0.1,"max_ohm":330000}};
  var PN_DEFAULTS = {"CF":["1W","10K","J","T52"],"MF":["1W","10K","F","T52"],"MOF":["1W","10K","J","T52"],"RI40":["1W","10M","J","T52"],"KNP":["1W","10R","J","T52"],"NKNP":["1W","0R22","J","T52"],"RXM":["0309","10R","J","REEL"],"CR-L":["10W","10K","J","T52"],"CR-M":["2W","10R","J","T52"]};

  function parsePNOhm(raw) {
    var v = String(raw || '').toUpperCase().replace(/\s+/g, '');
    var m = v.match(/^(\d+(?:\.\d+)?)([KMR]?)$/);
    if (m) return parseFloat(m[1]) * ({'': 1, K: 1000, M: 1000000, R: 1})[m[2]];
    m = v.match(/^(\d*)R(\d+)$/);
    if (m) return parseFloat((m[1] || '0') + '.' + m[2]);
    return null;
  }

  function initV30Tools() {
    // 1. Print-to-PDF Datasheet / Audit Pack buttons
    document.querySelectorAll('[data-fx-print]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.print();
      });
    });

    // 2. Orderable Part Number Builder
    document.querySelectorAll('.fx-pn-builder').forEach(function (box) {
      var selPower = box.querySelector('[data-pn="power"]');
      var inpVal = box.querySelector('[data-pn="value"]');
      var selTol = box.querySelector('[data-pn="tol"]');
      var selPack = box.querySelector('[data-pn="pack"]');
      var out = box.querySelector('.fx-pn-code');
      var copyBtn = box.querySelector('[data-pn-copy]');
      var rfqBtn = box.querySelector('[data-pn-rfq]');

      function getSpec() {
        var s = box.getAttribute('data-series');
        return s && PN_SPECS[s] ? PN_SPECS[s] : null;
      }
      function getDefault() {
        var s = box.getAttribute('data-series');
        return s && PN_DEFAULTS[s] ? PN_DEFAULTS[s] : null;
      }
      function restrictSelect(sel, list) {
        if (!sel || !list) return;
        Array.prototype.slice.call(sel.options).forEach(function (o) {
          if (list.indexOf(o.value) === -1) o.remove();
        });
      }
      function normalize() {
        var spec = getSpec();
        var def = getDefault();
        if (!spec || !def) return;
        restrictSelect(selPower, spec.power);
        restrictSelect(selTol, spec.tolerance);
        restrictSelect(selPack, spec.packaging);
        if (selPower && spec.power.indexOf(selPower.value) === -1) selPower.value = def[0];
        if (selTol && spec.tolerance.indexOf(selTol.value) === -1) selTol.value = def[2];
        if (selPack && spec.packaging.indexOf(selPack.value) === -1) selPack.value = def[3];
        if (inpVal) {
          var ohms = parsePNOhm(inpVal.value);
          var range = spec.power_ohm_ranges && spec.power_ohm_ranges[selPower ? selPower.value : ''];
          var lo = range ? range[0] : spec.min_ohm;
          var hi = range ? range[1] : spec.max_ohm;
          if (ohms === null || ohms < lo || ohms > hi) inpVal.value = def[1];
        }
      }

      function renderPN() {
        var series = box.getAttribute('data-series') || 'RI40';
        var p = selPower ? selPower.value : '1W';
        var v = (inpVal ? inpVal.value : '10K').trim().toUpperCase().replace(/\s+/g, '') || '10K';
        var t = selTol ? selTol.value : 'J';
        var pk = selPack ? selPack.value : 'T52';
        var pn = series + '-' + p + '-' + v + '-' + t + '-' + pk;
        if (out) out.textContent = pn;
        if (rfqBtn) {
          var base = rfqBtn.getAttribute('data-base-href') || '../../contact.html';
          rfqBtn.setAttribute('href', base + '?part=' + encodeURIComponent(pn));
        }
        return pn;
      }

      function updatePN() {
        normalize();
        return renderPN();
      }

      [selPower, selTol, selPack].forEach(function (el) {
        if (el) el.addEventListener('change', updatePN);
      });
      if (inpVal) {
        // Do not clamp a half-typed value on every keystroke (e.g. "1" on the way to "10M").
        inpVal.addEventListener('input', renderPN);
        inpVal.addEventListener('change', updatePN);
      }

      if (copyBtn) {
        copyBtn.addEventListener('click', function () {
          var pn = updatePN();
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(pn).then(function () {
              var orig = copyBtn.textContent;
              copyBtn.textContent = '✓ Copied';
              setTimeout(function () { copyBtn.textContent = orig; }, 1600);
            });
          }
        });
      }
      updatePN();
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initV30Tools);
  } else {
    initV30Tools();
  }
})();

// v34 News Hub Filter + Reading Progress Bar + Interactive Animated Charts (CSP-compliant)
(function () {
  function initV34Editorial() {
    // 1. News Hub category filter
    var btns = document.querySelectorAll('.hx-news-filter-btn');
    var cards = document.querySelectorAll('.hx-news-grid .hx-post-card');
    if (btns.length && cards.length) {
      btns.forEach(function (b) {
        b.addEventListener('click', function () {
          var f = b.getAttribute('data-filter');
          btns.forEach(function (x) { x.classList.toggle('is-active', x === b); });
          cards.forEach(function (c) {
            c.style.display = (f === 'all' || c.getAttribute('data-cat') === f) ? '' : 'none';
          });
        });
      });
    }

    // 2. Reading progress bar
    if (document.querySelector('.hx-takeaway-box') || document.querySelector('.hx-chart-card')) {
      var bar = document.createElement('div');
      bar.className = 'hx-progress-bar';
      document.body.appendChild(bar);
      window.addEventListener('scroll', function () {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        var pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
        bar.style.width = pct.toFixed(1) + '%';
      }, { passive: true });
    }

    // 3. Interactive animated charts
    var charts = document.querySelectorAll('.hx-chart-card');
    if (!charts.length) return;
    function anim(c) {
      c.querySelectorAll('.hx-bar-fill').forEach(function (el) {
        el.style.width = (el.getAttribute('data-pct') || '0') + '%';
      });
    }
    charts.forEach(function (chart) {
      var tabs = chart.querySelectorAll('.hx-chart-tab');
      var panels = chart.querySelectorAll('.hx-bar-list[data-panel]');
      tabs.forEach(function (t) {
        t.addEventListener('click', function () {
          var key = t.getAttribute('data-tab');
          tabs.forEach(function (x) { x.classList.toggle('is-active', x === t); });
          panels.forEach(function (p) {
            var show = p.getAttribute('data-panel') === key;
            p.style.display = show ? '' : 'none';
            if (show) {
              p.querySelectorAll('.hx-bar-fill').forEach(function (el) {
                el.style.width = '0%';
                requestAnimationFrame(function () {
                  requestAnimationFrame(function () {
                    el.style.width = (el.getAttribute('data-pct') || '0') + '%';
                  });
                });
              });
            }
          });
        });
      });
    });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { anim(e.target); io.unobserve(e.target); } });
      }, { threshold: 0.15 });
      charts.forEach(function (c) { io.observe(c); });
    } else {
      charts.forEach(anim);
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initV34Editorial);
  } else {
    initV34Editorial();
  }
})();

// v36 Interactive Lead-Forming Mold Checker + TCO & Lead-Time Savings Calculator (CSP-compliant)
(function () {
  function initV36Tools() {
    // 1. Lead-Forming Mold Checker
    var moldBox = document.getElementById('hx-mold-checker');
    if (moldBox) {
      var selType = moldBox.querySelector('[data-mc="type"]');
      var selPitch = moldBox.querySelector('[data-mc="pitch"]');
      var selSeries = moldBox.querySelector('[data-mc="series"]');
      var badge = moldBox.querySelector('[data-mc-badge]');
      var specOut = moldBox.querySelector('[data-mc-spec]');
      var rfqLink = moldBox.querySelector('[data-mc-rfq]');

      function updateMold() {
        var t = selType ? selType.value : 'M';
        var p = selPitch ? selPitch.value : '15.0';
        var s = selSeries ? selSeries.value : 'KNP';
        var readyPitches = { M: ['12.5', '15.0', '20.0', '22.5'], F: ['5.0', '7.5'], FK: ['5.0', '7.5'], FBT: ['5.0'], SLEEVE: ['12.5', '15.0', '20.0', '22.5', '5.0', '7.5'] };
        var isReady = (readyPitches[t] || []).indexOf(p) !== -1;
        if (badge) {
          badge.textContent = isReady
            ? '✓ Ready Mold In Stock — USD 0 Tooling Fee · 3–5 Days Sample'
            : '⚡ Custom Pitch — Fast In-House Jig Adjustment (5–7 Days Sample)';
          badge.style.background = isReady ? '#059669' : '#d97706';
        }
        var summary = s + ' · ' + t + '-Form · Pitch ' + p + 'mm (±0.5mm)';
        if (specOut) specOut.textContent = summary;
        if (rfqLink) {
          var base = rfqLink.getAttribute('data-base-href') || '../contact-us.html';
          rfqLink.setAttribute('href', base + '?forming=' + encodeURIComponent(summary));
        }
      }
      [selType, selPitch, selSeries].forEach(function (el) { if (el) el.addEventListener('change', updateMold); });
      updateMold();
    }

    // 2. TCO & Lead-Time Savings Calculator
    var tcoBox = document.getElementById('hx-tco-calc');
    if (tcoBox) {
      var selRef = tcoBox.querySelector('[data-tco="ref"]');
      var inpQty = tcoBox.querySelector('[data-tco="qty"]');
      var inpPrice = tcoBox.querySelector('[data-tco="price"]');
      var outSave = tcoBox.querySelector('[data-tco-save]');
      var outPct = tcoBox.querySelector('[data-tco-pct]');
      var outWeeks = tcoBox.querySelector('[data-tco-weeks]');
      var outEq = tcoBox.querySelector('[data-tco-eq]');

      var PRESETS = {
        vr37: { eq: 'Huaxing RI40 / MG (5000V / 10kV)', disc: 0.42, weeks: '14–22 Wks Faster', defPrice: 0.28 },
        mox: { eq: 'Huaxing RI40 / MG (10kV Surge)', disc: 0.48, weeks: '14–20 Wks Faster', defPrice: 0.85 },
        sqp: { eq: 'Huaxing CR-L / CR-M (1W–40W)', disc: 0.35, weeks: '8–14 Wks Faster', defPrice: 0.32 },
        swm: { eq: 'Huaxing RXM UL 1412 MELF', disc: 0.38, weeks: '8–12 Wks Faster', defPrice: 0.18 },
        knp: { eq: 'Huaxing KNP / RX21 (UL Wirewound)', disc: 0.32, weeks: '8–14 Wks Faster', defPrice: 0.12 },
        ns: { eq: 'Huaxing NKNP (Ayrton-Perry)', disc: 0.45, weeks: '12–18 Wks Faster', defPrice: 0.55 }
      };

      function updateTCO(resetPrice) {
        var key = selRef ? selRef.value : 'vr37';
        var p = PRESETS[key] || PRESETS.vr37;
        if (resetPrice && inpPrice) inpPrice.value = p.defPrice.toFixed(2);
        var qty = Math.max(1000, parseFloat(inpQty ? inpQty.value : '100000') || 100000);
        var unit = Math.max(0.01, parseFloat(inpPrice ? inpPrice.value : p.defPrice) || p.defPrice);
        var annualSave = Math.round(qty * unit * p.disc);
        if (outSave) outSave.textContent = '$' + annualSave.toLocaleString('en-US') + ' / yr';
        if (outPct) outPct.textContent = Math.round(p.disc * 100) + '% Est. Savings';
        if (outWeeks) outWeeks.textContent = p.weeks;
        if (outEq) outEq.textContent = p.eq;
      }

      if (selRef) selRef.addEventListener('change', function () { updateTCO(true); });
      if (inpQty) inpQty.addEventListener('input', function () { updateTCO(false); });
      if (inpPrice) inpPrice.addEventListener('input', function () { updateTCO(false); });
      updateTCO(true);
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initV36Tools);
  } else {
    initV36Tools();
  }
})();

// v41 Zero-Friction URL Parameter Auto-Prefill for Contact / RFQ Forms (?part=...&forming=...)
(function () {
  function prefillRfqFromUrl() {
    var params = new URLSearchParams(window.location.search);
    var ref = (params.get('ref') || '').slice(0, 80);
    var part = (params.get('part') || '').slice(0, 80);
    var forming = (params.get('forming') || '').slice(0, 80);
    if (!ref && !part && !forming) return;
    var msg = document.querySelector('textarea[name="requirements"], textarea[name="message"], textarea');
    if (msg && !msg.value.trim()) {
      var lines = [];
      if (ref) lines.push('Competitor Reference MPN: ' + ref);
      if (part) lines.push('Huaxing Equivalent P/N: ' + part);
      if (forming) lines.push('Lead Forming Specification: ' + forming);
      lines.push('Target Quantity / Application: ');
      msg.value = lines.join('\n');
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', prefillRfqFromUrl);
  } else {
    prefillRfqFromUrl();
  }
})();
