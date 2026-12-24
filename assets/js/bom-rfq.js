/**
 * Multi-Line BOM Batch RFQ Builder (v19) — zero dependencies, works on all 9 language Contact & Home forms.
 * Allows B2B buyers to compose a multi-row resistor BOM and sync it directly into the inquiry textarea.
 */
(function () {
  "use strict";

  const lang = (document.documentElement.lang || "en").toLowerCase();
  const isZh = lang.startsWith("zh");

  function initBomBuilder() {
    const builders = document.querySelectorAll("[data-bom-builder]");
    builders.forEach((box) => {
      const form = box.closest("form");
      if (!form) return;
      const textarea = form.querySelector('textarea[name="message"]');
      const list = box.querySelector("[data-bom-rows]");
      const addBtn = box.querySelector("[data-bom-add]");
      const applyBtn = box.querySelector("[data-bom-apply]");
      const status = box.querySelector("[data-bom-status]");

      function makeRow(defaults = {}) {
        const tr = document.createElement("div");
        tr.className = "fx-bom-row";
        tr.innerHTML = `
          <select class="fx-bom-series" aria-label="${isZh ? "系列" : "Series"}">
            <option value="KNP/RX21"${defaults.s === "KNP/RX21" ? " selected" : ""}>KNP / RX21</option>
            <option value="NKNP"${defaults.s === "NKNP" ? " selected" : ""}>NKNP</option>
            <option value="RXM MELF"${defaults.s === "RXM MELF" ? " selected" : ""}>RXM MELF</option>
            <option value="MOF/RY"${defaults.s === "MOF/RY" ? " selected" : ""}>MOF / RY</option>
            <option value="MF/RJ"${defaults.s === "MF/RJ" ? " selected" : ""}>MF / RJ</option>
            <option value="CF/RT"${defaults.s === "CF/RT" ? " selected" : ""}>CF / RT</option>
            <option value="CR-L/CR-M"${defaults.s === "CR-L/CR-M" ? " selected" : ""}>CR-L / CR-M</option>
            <option value="OEM Forming"${defaults.s === "OEM Forming" ? " selected" : ""}>OEM Forming</option>
          </select>
          <input type="text" class="fx-bom-ohms" placeholder="${isZh ? "阻值 (如 10R / 4.7k)" : "Ohms (e.g. 10R)"}" value="${defaults.r || ""}">
          <input type="text" class="fx-bom-power" placeholder="${isZh ? "功率 (如 2WS)" : "Power (e.g. 2WS)"}" value="${defaults.p || ""}">
          <input type="text" class="fx-bom-qty" placeholder="${isZh ? "数量 (如 50k)" : "Qty (e.g. 50k)"}" value="${defaults.q || ""}">
          <input type="text" class="fx-bom-pack" placeholder="${isZh ? "编带/成型 (如 T52/FK)" : "Pack (T52 / FK)"}" value="${defaults.k || ""}">
          <button type="button" class="fx-bom-del" aria-label="${isZh ? "删除行" : "Remove row"}">×</button>
        `;
        tr.querySelector(".fx-bom-del").addEventListener("click", () => {
          if (list.children.length > 1) tr.remove();
        });
        list.appendChild(tr);
      }

      // Seed 2 starter rows
      makeRow({ s: "KNP/RX21", r: "10R ±5%", p: "2W", q: "10,000 pcs", k: "T52" });
      makeRow({ s: "MF/RJ", r: "4.7k ±1%", p: "1/2W", q: "20,000 pcs", k: "FBT 5mm" });

      if (addBtn) {
        addBtn.addEventListener("click", () => makeRow());
      }

      if (applyBtn && textarea) {
        applyBtn.addEventListener("click", () => {
          const lines = [];
          list.querySelectorAll(".fx-bom-row").forEach((row, idx) => {
            const s = row.querySelector(".fx-bom-series").value;
            const r = row.querySelector(".fx-bom-ohms").value.trim() || "-";
            const p = row.querySelector(".fx-bom-power").value.trim() || "-";
            const q = row.querySelector(".fx-bom-qty").value.trim() || "-";
            const k = row.querySelector(".fx-bom-pack").value.trim() || "-";
            lines.push(`${idx + 1}. ${s} | ${p} | ${r} | Qty: ${q} | ${k}`);
          });
          if (!lines.length) return;
          const header = isZh ? "【批量 BOM 询价清单】" : "[Batch BOM RFQ List]";
          const block = `${header}\n${lines.join("\n")}`;
          const existing = textarea.value.trim();
          textarea.value = existing && !existing.includes(header) ? `${existing}\n\n${block}` : block;
          textarea.focus();
          if (status) {
            status.textContent = isZh
              ? `已将 ${lines.length} 项 BOM 规格写入下方询价内容，请补充联系方式后提交。`
              : `${lines.length} BOM line(s) inserted into your RFQ message below.`;
          }
        });
      }
    });
  }

  document.addEventListener("DOMContentLoaded", initBomBuilder);
})();
