/**
 * Interactive B2B Engineering Tools (v18) — zero dependencies, works offline & across all 9 languages.
 * 1. Power Derating & Inrush Surge Energy Calculator
 * 2. IEC 60062 4-Band / 5-Band Color Code Decoder with live SVG resistor preview
 * 3. Instant Global Brand Cross-Reference Filter
 */
(function () {
  "use strict";

  const lang = (document.documentElement.lang || "en").toLowerCase();
  const isZh = lang.startsWith("zh");

  /* -------------------- 1. DERATING & SURGE CALCULATOR -------------------- */
  const seriesSpecs = {
    cf_mf: { tmax: 125, name: isZh ? "CF/RT 碳膜 · MF/RJ 金属膜" : "CF/RT Carbon · MF/RJ Metal Film", prod: "metal", urlKey: "mf" },
    mof:   { tmax: 235, name: isZh ? "MOF/RY 金属氧化膜" : "MOF/RY Flameproof Oxide", prod: "oxide", urlKey: "mof" },
    cr:    { tmax: 250, name: isZh ? "CR-L / CR-M 水泥电阻" : "CR-L / CR-M Ceramic Cement", prod: "highPower", urlKey: "cr" },
    knp:   { tmax: 275, name: isZh ? "KNP/RX21 绕线 · RXM 晶圆" : "KNP/RX21 Wirewound · RXM MELF", prod: "wirewound", urlKey: "knp" }
  };

  const standardWatts = [0.125, 0.25, 0.5, 1, 2, 3, 5, 7, 10, 15, 20, 30, 40];

  function fmtWatt(w) {
    if (w === 0.125) return "1/8W";
    if (w === 0.25) return "1/4W";
    if (w === 0.5) return "1/2W";
    return `${w}W`;
  }

  function initDeratingCalc() {
    const root = document.getElementById("hx-derating-calc");
    if (!root) return;

    const elSeries = root.querySelector("#dc-series");
    const elTemp = root.querySelector("#dc-temp");
    const elTempVal = root.querySelector("#dc-temp-val");
    const elPower = root.querySelector("#dc-power");
    const elCap = root.querySelector("#dc-cap");
    const elVolt = root.querySelector("#dc-volt");

    const outRatio = root.querySelector("#dc-out-ratio");
    const outRec = root.querySelector("#dc-out-rec");
    const outEnergy = root.querySelector("#dc-out-energy");
    const outAdvice = root.querySelector("#dc-out-advice");
    const outCta = root.querySelector("#dc-out-cta");
    const contactBase = root.getAttribute("data-contact-url") || "/contact.html";

    function update() {
      const key = elSeries.value;
      const spec = seriesSpecs[key] || seriesSpecs.knp;
      const ta = Number(elTemp.value);
      elTempVal.textContent = `${ta}°C`;
      const pApp = Math.max(0.01, Number(elPower.value) || 0.5);
      const capUf = Math.max(0, Number(elCap.value) || 0);
      const volt = Math.max(0, Number(elVolt.value) || 0);

      let ratio = 100;
      if (ta > 70) {
        ratio = Math.max(0, ((spec.tmax - ta) / (spec.tmax - 70)) * 100);
      }
      const energyJ = 0.5 * (capUf * 1e-6) * volt * volt;

      outRatio.textContent = `${ratio.toFixed(1)}% PR`;
      outEnergy.textContent = energyJ > 0 ? `${energyJ.toFixed(2)} J` : "0.00 J";

      if (ratio <= 5) {
        outRec.textContent = isZh ? "超出上限温度" : "Exceeds Tmax";
        outAdvice.textContent = isZh
          ? `环境温度 ${ta}°C 已接近或超过 ${spec.name} 的极限温度（${spec.tmax}°C），请切换至更高耐温系列（如 KNP/RXM 275°C 或 CR 250°C）。`
          : `Ambient ${ta}°C meets or exceeds ${spec.name} limit (${spec.tmax}°C). Switch to a higher-temperature series (KNP/RXM 275°C or CR 250°C).`;
      } else {
        // Apply derating + recommended 50% industrial continuous margin (i.e. 2x)
        const reqSteady = (pApp / (ratio / 100)) * 1.67; // 60% target utilization of derated rating
        // Rough energy floor for wirewound/cement
        const reqSurge = energyJ > 25 ? 10 : energyJ > 10 ? 5 : energyJ > 3 ? 3 : energyJ > 1 ? 2 : 0;
        const reqW = Math.max(reqSteady, reqSurge);
        const recW = standardWatts.find((w) => w >= reqW) || 40;
        outRec.textContent = `${fmtWatt(recW)} (${key === "cr" ? "CR-L" : key === "knp" ? "KNP" : key === "mof" ? "MOF" : "CF/MF"})`;
        outAdvice.textContent = isZh
          ? `在 ${ta}°C 环境温度下允许负载率为 ${ratio.toFixed(1)}%。计入工业长寿命降额裕量${energyJ > 1 ? `与 ${energyJ.toFixed(1)} J 浪涌冲击` : ""}后，建议选用 ≥ ${fmtWatt(recW)} 档位。`
          : `Allowable load at ${ta}°C is ${ratio.toFixed(1)}%. With industrial continuous margin${energyJ > 1 ? ` and ${energyJ.toFixed(1)} J surge energy` : ""}, select ≥ ${fmtWatt(recW)}.`;
      }

      if (outCta) {
        outCta.href = `${contactBase}?product=${encodeURIComponent(spec.prod)}#inquiry`;
      }
    }

    [elSeries, elTemp, elPower, elCap, elVolt].forEach((el) => el && el.addEventListener("input", update));
    update();
  }

  /* -------------------- 2. IEC 60062 COLOR CODE DECODER -------------------- */
  const COLORS = [
    { id: "black",  hex: "#18181b", label: isZh ? "黑" : "Black",  d: 0, m: 1,       tol: null,    tcr: "±250" },
    { id: "brown",  hex: "#78350f", label: isZh ? "棕" : "Brown",  d: 1, m: 10,      tol: "±1%",   tcr: "±100" },
    { id: "red",    hex: "#dc2626", label: isZh ? "红" : "Red",    d: 2, m: 100,     tol: "±2%",   tcr: "±50"  },
    { id: "orange", hex: "#ea580c", label: isZh ? "橙" : "Orange", d: 3, m: 1e3,     tol: null,    tcr: "±15"  },
    { id: "yellow", hex: "#eab308", label: isZh ? "黄" : "Yellow", d: 4, m: 1e4,     tol: null,    tcr: "±25"  },
    { id: "green",  hex: "#16a34a", label: isZh ? "绿" : "Green",  d: 5, m: 1e5,     tol: "±0.5%", tcr: "±20"  },
    { id: "blue",   hex: "#2563eb", label: isZh ? "蓝" : "Blue",   d: 6, m: 1e6,     tol: "±0.25%",tcr: "±10"  },
    { id: "violet", hex: "#7c3aed", label: isZh ? "紫" : "Violet", d: 7, m: 1e7,     tol: "±0.1%", tcr: "±5"   },
    { id: "grey",   hex: "#64748b", label: isZh ? "灰" : "Grey",   d: 8, m: null,    tol: "±0.05%",tcr: null   },
    { id: "white",  hex: "#f8fafc", label: isZh ? "白" : "White",  d: 9, m: null,    tol: null,    tcr: null   },
    { id: "gold",   hex: "#d4a017", label: isZh ? "金" : "Gold",   d: null, m: 0.1,   tol: "±5%",   tcr: null   },
    { id: "silver", hex: "#94a3b8", label: isZh ? "银" : "Silver", d: null, m: 0.01,  tol: "±10%",  tcr: null   }
  ];

  function fmtOhms(val) {
    if (val >= 1e6) return `${+(val / 1e6).toFixed(3)} MΩ`;
    if (val >= 1e3) return `${+(val / 1e3).toFixed(3)} kΩ`;
    return `${+val.toFixed(3)} Ω`;
  }

  function initColorDecoder() {
    const root = document.getElementById("hx-color-calc");
    if (!root) return;

    const btn4 = root.querySelector("#cc-mode-4");
    const btn5 = root.querySelector("#cc-mode-5");
    const sel1 = root.querySelector("#cc-b1");
    const sel2 = root.querySelector("#cc-b2");
    const sel3 = root.querySelector("#cc-b3");
    const wrap3 = root.querySelector("#cc-b3-wrap");
    const selMul = root.querySelector("#cc-mul");
    const selTol = root.querySelector("#cc-tol");

    const svgBody = root.querySelector("#cc-svg-body");
    const svgB1 = root.querySelector("#cc-svg-b1");
    const svgB2 = root.querySelector("#cc-svg-b2");
    const svgB3 = root.querySelector("#cc-svg-b3");
    const svgMul = root.querySelector("#cc-svg-mul");
    const svgTol = root.querySelector("#cc-svg-tol");

    const outVal = root.querySelector("#cc-out-val");
    const outTol = root.querySelector("#cc-out-tol");
    const outRec = root.querySelector("#cc-out-rec");

    let mode = 4;

    function fillSelect(sel, filterFn, defaultId) {
      sel.innerHTML = "";
      COLORS.filter(filterFn).forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c.id;
        opt.textContent = c.label + (c.d !== null && filterFn === isDigit ? ` (${c.d})` : "");
        if (c.id === defaultId) opt.selected = true;
        sel.appendChild(opt);
      });
    }
    const isDigit = (c) => c.d !== null;
    const isFirstDigit = (c) => c.d !== null && c.d > 0;
    const isMul = (c) => c.m !== null;
    const isTol = (c) => c.tol !== null;

    fillSelect(sel1, isFirstDigit, "brown");
    fillSelect(sel2, isDigit, "black");
    fillSelect(sel3, isDigit, "black");
    fillSelect(selMul, isMul, "red");
    fillSelect(selTol, isTol, "gold");

    function byId(id) { return COLORS.find((c) => c.id === id) || COLORS[0]; }

    function render() {
      const c1 = byId(sel1.value);
      const c2 = byId(sel2.value);
      const c3 = byId(sel3.value);
      const cm = byId(selMul.value);
      const ct = byId(selTol.value);

      wrap3.style.display = mode === 5 ? "" : "none";
      svgB3.style.display = mode === 5 ? "" : "none";
      svgBody.setAttribute("fill", mode === 5 ? "#93c5fd" : "#e7d3b1");

      svgB1.setAttribute("fill", c1.hex);
      svgB2.setAttribute("fill", c2.hex);
      svgB3.setAttribute("fill", c3.hex);
      svgMul.setAttribute("fill", cm.hex);
      svgTol.setAttribute("fill", ct.hex);

      const sig = mode === 5 ? (c1.d * 100 + c2.d * 10 + c3.d) : (c1.d * 10 + c2.d);
      const ohms = sig * cm.m;
      outVal.textContent = fmtOhms(ohms);
      outTol.textContent = ct.tol || "±5%";
      outRec.textContent = mode === 5 || ct.tol === "±1%" || ct.tol === "±0.5%"
        ? (isZh ? "推荐：MF / RJ 精密金属膜" : "Recommended: MF / RJ Metal Film")
        : (isZh ? "推荐：CF / RT 碳膜 或 MOF 氧化膜" : "Recommended: CF / RT or MOF Oxide");
    }

    btn4.addEventListener("click", () => {
      mode = 4;
      btn4.classList.add("is-active");
      btn5.classList.remove("is-active");
      selTol.value = "gold";
      render();
    });
    btn5.addEventListener("click", () => {
      mode = 5;
      btn5.classList.add("is-active");
      btn4.classList.remove("is-active");
      selTol.value = "brown";
      render();
    });
    [sel1, sel2, sel3, selMul, selTol].forEach((s) => s.addEventListener("change", render));
    render();
  }

  /* -------------------- 3. CROSS-REFERENCE SEARCH -------------------- */
  function initCrossRef() {
    const input = document.getElementById("hx-xref-search");
    const tbody = document.getElementById("hx-xref-body");
    if (!input || !tbody) return;
    const rows = Array.from(tbody.querySelectorAll("tr"));
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      rows.forEach((tr) => {
        tr.style.display = !q || tr.textContent.toLowerCase().includes(q) ? "" : "none";
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initDeratingCalc();
    initColorDecoder();
    initCrossRef();
  });
})();
