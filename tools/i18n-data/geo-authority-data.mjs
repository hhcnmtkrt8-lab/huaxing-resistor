/**
 * GEO & SEO Authority Content Module (v25):
 *  1. 4 Engineering A-vs-B Comparison Guides (technical/comparisons.html)
 *  2. 20-Term Resistor Engineering Glossary + DefinedTermSet Schema (technical/glossary.html)
 *  3. Complete IEC 60063 E24 & E96 Standard Resistance Values + Wattage Size Chart (technical/e24-e96-chart.html)
 *  4. 4 Anonymized B2B Case Studies + Overseas Buyer's Audit Guide (solutions/case-studies.html)
 */

export const V25_NAV = {
  zh: {
    comparisons: ["tech-comparisons", "电阻横向对比指南", "KNP vs MOF · RXM vs 2512 · 无感与水泥横评"],
    glossary: ["tech-glossary", "工程术语百科", "RCWV、TCR、STOL、UL1412 等 20 项核心词条"],
    e24e96: ["tech-e24-e96", "E24/E96 阻值与尺寸表", "IEC 60063 标准阻值全表与 1/8W–40W 尺寸速查"],
    cases: ["sol-cases", "工程实战案例与采购指南", "4 大脱敏量产案例与海外 B2B 审厂采购清单"]
  },
  en: {
    comparisons: ["tech-comparisons", "Resistor Comparisons", "KNP vs MOF · RXM vs 2512 · NKNP · CR Cement"],
    glossary: ["tech-glossary", "Engineering Glossary", "20 core terms: RCWV, TCR, STOL, UL 1412, FBT"],
    e24e96: ["tech-e24-e96", "E24 / E96 & Size Chart", "IEC 60063 value tables & 1/8W–40W size guide"],
    cases: ["sol-cases", "Case Studies & Buyer's Guide", "4 B2B engineering cases & factory audit guide"]
  },
  pt: {
    comparisons: ["tech-comparisons", "Comparativos Técnicos", "KNP vs MOF · RXM vs 2512 · NKNP · CR"],
    glossary: ["tech-glossary", "Glossário Técnico", "20 termos: RCWV, TCR, STOL, UL 1412, FBT"],
    e24e96: ["tech-e24-e96", "Tabela E24 / E96 e Dimensões", "Valores IEC 60063 e dimensões 1/8W–40W"],
    cases: ["sol-cases", "Casos de Engenharia e Guia B2B", "4 casos reais e checklist de auditoria"]
  },
  es: {
    comparisons: ["tech-comparisons", "Comparativas Técnicas", "KNP vs MOF · RXM vs 2512 · NKNP · CR"],
    glossary: ["tech-glossary", "Glosario de Ingeniería", "20 términos: RCWV, TCR, STOL, UL 1412"],
    e24e96: ["tech-e24-e96", "Tabla E24 / E96 y Tamaños", "Valores IEC 60063 y medidas 1/8W–40W"],
    cases: ["sol-cases", "Casos de Éxito y Guía B2B", "4 casos de ingeniería y auditoría de fábrica"]
  },
  fr: {
    comparisons: ["tech-comparisons", "Comparatifs Techniques", "KNP vs MOF · RXM vs 2512 · NKNP · CR"],
    glossary: ["tech-glossary", "Glossaire d'Ingénierie", "20 termes : RCWV, TCR, STOL, UL 1412"],
    e24e96: ["tech-e24-e96", "Table E24 / E96 & Dimensions", "Valeurs IEC 60063 et tailles 1/8W–40W"],
    cases: ["sol-cases", "Études de Cas & Guide Achat", "4 cas industriels et audit fournisseur B2B"]
  },
  ar: {
    comparisons: ["tech-comparisons", "مقارنات هندسية", "KNP مقابل MOF و RXM مقابل 2512"],
    glossary: ["tech-glossary", "الموسوعة والمصطلحات", "20 مصطلحًا: RCWV و TCR و STOL و UL 1412"],
    e24e96: ["tech-e24-e96", "جدول قيم E24 / E96 والأحجام", "القيم القياسية IEC 60063 وأبعاد 1/8W–40W"],
    cases: ["sol-cases", "دراسات الحالة ودليل المشتريات", "4 حالات تطبيقية ودليل تدقيق المصنع B2B"]
  },
  ru: {
    comparisons: ["tech-comparisons", "Сравнение технологий", "KNP vs MOF · RXM vs 2512 · NKNP · CR"],
    glossary: ["tech-glossary", "Инженерный глоссарий", "20 терминов: RCWV, TCR, STOL, UL 1412"],
    e24e96: ["tech-e24-e96", "Ряды E24 / E96 и габариты", "Таблица IEC 60063 и размеры 1/8W–40W"],
    cases: ["sol-cases", "Кейсы и гид по закупкам", "4 промышленных кейса и аудит завода B2B"]
  },
  ko: {
    comparisons: ["tech-comparisons", "저항 기술 비교 가이드", "KNP vs MOF · RXM vs 2512 · NKNP · CR"],
    glossary: ["tech-glossary", "엔지니어링 용어 사전", "RCWV, TCR, STOL, UL 1412 등 20대 용어"],
    e24e96: ["tech-e24-e96", "E24 / E96 저항값 및 치수표", "IEC 60063 표준값 및 1/8W–40W 치수"],
    cases: ["sol-cases", "엔지니어링 사례 및 구매 가이드", "4대 양산 사례 및 B2B 공장 심사 체크리스트"]
  },
  ja: {
    comparisons: ["tech-comparisons", "抵抗器 技術比較ガイド", "KNP vs MOF・RXM vs 2512・NKNP・CR比較"],
    glossary: ["tech-glossary", "エンジニアリング用語集", "RCWV・TCR・STOL・UL1412など20用語"],
    e24e96: ["tech-e24-e96", "E24 / E96 抵抗値・寸法早見表", "IEC 60063 標準数列と1/8W–40W外形比較"],
    cases: ["sol-cases", "導入事例・B2B調達ガイド", "4つの量産事例と工場監査チェックリスト"]
  }
};

export const COMPARISONS = [
  {
    id: "cmp-knp-mof-cf",
    code: "VS-01 · FILM VS. WIREWOUND",
    title: {
      zh: "KNP 绕线电阻 vs. MOF 金属氧化膜 vs. CF 碳膜电阻怎么选？",
      en: "KNP Wirewound vs. MOF Metal Oxide vs. CF Carbon Film Resistors"
    },
    tldr: {
      zh: "选型结论（TL;DR）：AC 输入防雷与开机浪涌（0.1Ω–47Ω）必选 KNP 阻燃绕线；高压反激 RCD 吸收与高温阻燃（10kΩ–560kΩ）首选 MOF 氧化膜；普通消费电子偏置与降本限流选 CF 碳膜。",
      en: "Bottom Line (TL;DR): Choose KNP wirewound for low-ohm (0.1–47Ω) AC surge & inrush; choose MOF metal oxide for high-voltage (10k–560kΩ) flameproof RCD snubbers; choose CF carbon film for lowest-cost general bias paths."
    },
    heads: {
      zh: ["工程维度", "KNP / RX21 绕线", "MOF / RY 金属氧化膜", "CF / RT 碳膜"],
      en: ["Engineering Metric", "KNP / RX21 Wirewound", "MOF / RY Metal Oxide", "CF / RT Carbon Film"]
    },
    rows: [
      ["Power Range", "1/4W – 5W (incl. WS)", "1/4W – 5W (incl. WS)", "1/8W – 5W"],
      ["Resistance Range", "0.1Ω – 2.2kΩ", "0.1Ω – 560kΩ", "1Ω – 10MΩ"],
      ["Upper Temp Limit", "+275°C", "+235°C", "+125°C"],
      ["1.2/50μs Surge Endurance", "Excellent (20×–100×)", "Good (6×–35×)", "Low (not for surge)"],
      ["Flameproof Coating", "Yes (Inorganic Silicone)", "Yes (Inorganic Silicone)", "Standard Lacquer"],
      ["Best Circuit Role", "AC Inrush / Lightning", "HV Snubber / Bleeder", "Cost-Driven General Bias"]
    ],
    links: ["knp", "mof", "cf"]
  },
  {
    id: "cmp-rxm-2512",
    code: "VS-02 · SMT SURGE PROTECTION",
    title: {
      zh: "RXM 双帽 MELF 贴片电阻 vs. 2512 厚膜片式电阻对比",
      en: "RXM Dual-Cap MELF SMD vs. 2512 Thick-Film Chip Resistors"
    },
    tldr: {
      zh: "选型结论（TL;DR）：2512 厚膜片阻受限于微米级平面浆料，面对雷击浪涌极易炸裂；RXM 圆柱 MELF 内部为实体绕线+阻燃漆，兼具全自动 SMT 贴片效率、+275°C 耐温上限与 UL 1412 不燃认证。",
      en: "Bottom Line (TL;DR): Standard 2512 thick-film chips fail rapidly under surge pulses due to thin planar paste. RXM cylindrical MELF combines automated SMT reflow with true wirewound surge mass, +275°C rating, and UL 1412 flameproof safety."
    },
    heads: {
      zh: ["工程维度", "华星 RXM MELF (0207–0411)", "普通 2512 厚膜片阻"],
      en: ["Engineering Metric", "Huaxing RXM MELF (0207–0411)", "Standard 2512 Thick-Film SMD"]
    },
    rows: [
      ["Internal Element", "Solid Alloy Wirewound Core", "10–15μm Planar RuO₂ Paste"],
      ["Max Operating Temp", "−55°C to +275°C", "−55°C to +155°C"],
      ["UL 1412 Flameproof", "Verified (No Flame / No Drips)", "Not Rated (Epoxy/Glass Cracking)"],
      ["Lightning Surge (1.2/50μs)", "1kV–2kV+ Capable", "High Drift / Open-Circuit Risk"],
      ["SMT Assembly", "EIA-481-D Embossed Carrier Reel", "Standard Tape & Reel"]
    ],
    links: ["rxm", "knp"]
  },
  {
    id: "cmp-nknp-knp",
    code: "VS-03 · HIGH-FREQUENCY INDUCTANCE",
    title: {
      zh: "NKNP 无感绕线电阻 vs. 标准 KNP 螺旋绕线电阻",
      en: "NKNP Non-Inductive Wirewound vs. Standard Helical KNP Wirewound"
    },
    tldr: {
      zh: "选型结论（TL;DR）：当开关频率 ≥ 50kHz（如 MOSFET 电流采样）或应用于 Hi-Fi 音频分频器时，必须选用 NKNP 双向反绕无感结构以消除 L·di/dt 尖峰与相移；直流或工频 50/60Hz 浪涌限流则选阻值更宽的 KNP。",
      en: "Bottom Line (TL;DR): Above 50kHz (MOSFET current sensing) or in Hi-Fi crossovers, choose NKNP Ayrton-Perry bifilar winding to eliminate L·di/dt spikes and phase shift. For DC/50–60Hz inrush requiring higher resistance (up to 2.2kΩ), choose KNP."
    },
    heads: {
      zh: ["工程维度", "NKNP 无感绕线", "KNP / RX21 标准绕线"],
      en: ["Engineering Metric", "NKNP Non-Inductive", "KNP / RX21 Standard"]
    },
    rows: [
      ["Winding Geometry", "Ayrton-Perry Opposing Bifilar", "Single Helical Winding"],
      ["Parasitic Inductance", "Near-Zero (Magnetic Cancellation)", "Moderate (μH Range)"],
      ["Resistance Coverage", "0.1Ω – 43Ω (1/2W – 5W)", "0.1Ω – 2.2kΩ (1/4W – 5W)"],
      ["High-Frequency Ringing", "Eliminated (Clean OCP Sense)", "Can Trigger False OCP at >50kHz"],
      ["Primary Application", "SMPS Sense / Hi-Fi Audio / IGBT", "AC Input Surge / Power Pre-Charge"]
    ],
    links: ["nknp", "knp"]
  },
  {
    id: "cmp-cr-aluminum",
    code: "VS-04 · HIGH-POWER DISSIPATION",
    title: {
      zh: "CR 陶瓷水泥电阻（1–40W）vs. 铝壳功率电阻怎么选？",
      en: "CR Ceramic Cement (1W–40W) vs. Aluminum-Housed Power Resistors"
    },
    tldr: {
      zh: "选型结论（TL;DR）：在 5W–40W 区间，若需要直接插装 PCB 波峰焊、免去螺丝锁附与导热硅脂人工成本，CR-L / CR-M 陶瓷水泥电阻综合 BOM 成本仅为铝壳电阻的 1/4–1/3；超过 50W 连续散热则需配散热器的铝壳电阻。",
      en: "Bottom Line (TL;DR): For 5W–40W PCB-mounted pre-charge and braking loads, CR-L/CR-M ceramic cement eliminates heatsink mounting screws and thermal paste at 1/3–1/4 the cost of aluminum-housed resistors."
    },
    heads: {
      zh: ["工程维度", "CR-L / CR-M 陶瓷水泥", "铝壳功率电阻 (RX24)"],
      en: ["Engineering Metric", "CR-L / CR-M Ceramic Cement", "Aluminum-Housed (RX24)"]
    },
    rows: [
      ["Optimal Power Range", "1W – 40W (PCB Direct Mount)", "25W – 500W (Chassis Heatsink)"],
      ["Mounting Labor", "Direct PCB Through-Hole / Wave", "Screws + Thermal Paste + Wiring"],
      ["Insulation Enclosure", "High-Alumina Ceramic + Cement", "Anodized Aluminum Shell"],
      ["Unit & Assembly Cost", "Lowest Total Installed Cost", "3× – 5× Higher Installed Cost"],
      ["Best Application", "EV Pre-Charge, Drives, Audio", "High-Wattage Chassis Braking"]
    ],
    links: ["cr", "knp"]
  }
];

export const GLOSSARY_TERMS = [
  ["RCWV", "额定连续工作电压 (Rated Continuous Working Voltage)", "Defined as √(PR × R), capped at the series Max Working Voltage. Never exceed RCWV during steady-state operation.", "定义为 √(PR × R) 且不超过系列最高工作电压，是稳态工作下的安全电压上限。", "tech-matrix"],
  ["STOL", "短时过负荷 (Short-Time Overload · IEC 60115-1 Cl. 4.13)", "Standard 5-second overload test at 2.5× RCWV (not exceeding 2× Max Working Voltage) verifying ΔR ≤ ±(1–2% + 0.05Ω).", "IEC 60115-1 条款 4.13 规定的 5 秒 2.5× 额定电压过载试验，验证电阻无损伤且阻值漂移合格。", "qual-lab"],
  ["TCR (ppm/°C)", "电阻温度系数 (Temperature Coefficient of Resistance)", "Relative resistance change per °C in parts per million: MF precision film is ±100 ppm/°C, KNP wirewound is ±300 ppm/°C (R≥10Ω).", "温度每变化 1°C 引起的阻值相对变化率（百万分之一）：MF 金属膜为 ±100 ppm/°C，KNP 绕线为 ±300 ppm/°C。", "product-mf"],
  ["Power Derating", "功率降额曲线 (Power Derating Curve)", "Linear reduction of allowable dissipation above 70°C ambient down to 0% at Tmax (125°C CF/MF, 235°C MOF, 250°C CR, 275°C KNP/RXM).", "环境温度超过 70°C 后按线性公式削减允许功耗直至上限温度归零的工程安全包络曲线。", "tech-derating"],
  ["Hot-Spot ΔT", "表面热点温升 (Surface Temperature Rise)", "Temperature increase of the resistor body above local ambient air (ΔT = P × Rth). Operating ≤50% PR keeps ΔT under 60°C.", "施加功率后电阻本体高于周围空气的温升值（ΔT = P × Rth）；持续负载 ≤50% PR 可将温升控制在 60°C 以内。", "tech-derating"],
  ["Ayrton-Perry Winding", "双向反绕无感工艺 (Non-Inductive Bifilar Winding)", "Two equal alloy resistance wires wound in opposing helical directions on one core so magnetic fields cancel out (used in NKNP).", "将两根等长合金丝沿相反方向并绕在同一瓷棒上使磁场互消，是 NKNP 实现极低寄生电感的核心工艺。", "product-nknp"],
  ["MELF Package", "无引线圆柱贴片封装 (Metal Electrode Leadless Face)", "Cylindrical dual-cap SMT resistor (0207, 0309, 0410, 0411) combining automated reflow with high wirewound surge endurance (RXM).", "无长引脚双金属端帽圆柱贴片结构（0207–0411），兼具全自动回流焊效率与绕线抗浪涌能力。", "product-rxm"],
  ["UL 1412", "UL 1412 熔断/阻燃电阻安规标准", "Safety standard for fusing resistors and temperature-limited resistors ensuring fault open-circuit without flame or glowing drips.", "针对熔断与限温电阻的安全标准，要求异常过载时安全开路且无明火、不引燃下方纱布。", "qual-certs"],
  ["1.2/50μs Surge", "标准雷击浪涌脉冲波 (Lightning Impulse Wave)", "Standard IEC 61000-4-5 / IEC 60115-1 Cl. 4.27 open-circuit voltage wave (1.2μs rise, 50μs half-value) used to qualify surge resistors.", "1.2μs 上升沿、50μs 半峰值宽度的标准雷击浪涌试验波，用于考核 KNP / RXM 输入限流能力。", "sol-smps"],
  ["Inrush Energy (½CV²)", "母线电容预充能量 (Capacitor Pre-Charge Energy)", "Single-pulse thermal energy absorbed by a limiting resistor when charging bulk capacitance C to DC bus voltage V: E = 0.5 × C × V².", "电源上电瞬间母线电容 C 充电至电压 V 时限流电阻吸收的单脉冲能量，决定 KNP / CR 功率选型。", "tech-tools"],
  ["WS Miniaturized", "WS 小型化高功率封装 (Small-Size Power Rating)", "Higher power rating achieved in a one-step-smaller body size (e.g., 2WS in a 1W body) using high-temp flameproof coating.", "借助耐高温阻燃涂层在缩小一档的瓷棒体积内实现更高额定功率（如 1W 体积做 2WS），节省占板面积。", "product-mof"],
  ["T52 / T63 Ammo", "轴向编带弹药盒包装 (EIA-296-E Axial Tape)", "Standard axial paper taping with 52.4mm (T52, 1/8W–2W) or 63.5mm (T63, 3W–5W) inner span for horizontal auto-insertion machines.", "符合 EIA-296-E 的卧式自动插件编带，T52 内距 52.4mm（1/8W–2W），T63 内距 63.5mm（3W–5W）。", "qual-packaging"],
  ["FBT Radial Tape", "FBT 5.0mm 立式径向编带 (IEC 60286-2)", "Vertical radial paper ammo tape with 12.7mm sprocket pitch and 5.0mm lead pitch (MF/RJ 1/2W–3W), cutting PCB footprint by ~60%.", "符合 IEC 60286-2 的立式自动插件编带，孔距 12.7mm、脚距 5.0mm，节省约 60% 横向占板面积。", "qual-packaging"],
  ["FK Standoff Kink", "FK 立式内折防倾倒成型脚", "Precision stamped lead kink that seats on PCB hole rims at 3–6mm elevation, preventing wave-solder tilt and FR-4 board scorching.", "垂直引线下端冲压内折定位台阶，精准架高本体 3–6mm，杜绝波峰焊歪斜与基板烤焦。", "product-forming"],
  ["E24 / E96 Series", "IEC 60063 标准阻值优选数列", "Logarithmic preferred resistance values per decade: E24 (24 values, ±5% CF/KNP/MOF) and E96 (96 values, ±1% MF metal film).", "国际电工标准规定的每十倍频程标准阻值数列：E24（24 个值，±5%）与 E96（96 个值，±1% 精密金属膜）。", "tech-e24-e96"],
  ["Dielectric Voltage", "绝缘耐压 (Dielectric Withstanding Voltage)", "V-block 60-second AC test (350V–700V AC) verifying that the outer insulating lacquer prevents breakdown or flashover.", "采用 V 型金属块施加 350V–700V 交流电 1 分钟，考核外层绝缘漆无击穿、无闪络。", "qual-lab"],
  ["Solderability ≥95%", "引线可焊性 (IEC 60115-1 Cl. 4.17)", "Pb-free 245°C solder bath immersion for 3s requiring ≥95% smooth wettable tin coverage on leads or MELF caps.", "245°C 无铅锡槽浸锡 3 秒，要求引线或端帽光滑润湿覆盖面积 ≥ 95%，保证波峰焊/回流焊良率。", "qual-lab"],
  ["Flameproof Sleeving", "阻燃绝缘套管 (PVC / Silicone Fiberglass)", "Factory-installed UL-rated PVC (105°C) or silicone fiberglass (200°C+) sleeving increasing primary-side creepage clearance.", "8 台专机预装的 UL 阻燃 PVC（105°C）或硅胶玻纤套管（200°C+），提升一次侧安规爬电距离。", "product-forming"],
  ["IQC / IPQC / OQC", "全流程质量检验控制计划 (AQL Sampling)", "Multi-stage MIL-STD-105E sampling (AQL 0.4–0.65) combined with 100% automated inline 4-wire resistance sorting before taping.", "结合 MIL-STD-105E 抽样标准与 100% 在线四线制自动阻值分选，实现批次不良率 < 0.5% 的质量目标。", "qual-process"],
  ["RoHS 2.0 & SVHC", "欧盟环保合规 (2011/65/EU · 2015/863 · REACH)", "Strict limits on 10 restricted substances (Pb, Cd, Hg, Cr⁶⁺, PBB, PBDE, 4 phthalates) and 211+ REACH SVHC verified annually by SGS.", "满足欧盟 RoHS 2.0 十项限用物质阈值及 REACH SVHC 211+ 项要求，年度通过 SGS 第三方检测。", "qual-certs"]
];

export const E24_VALUES = [
  "1.0", "1.1", "1.2", "1.3", "1.5", "1.6", "1.8", "2.0",
  "2.2", "2.4", "2.7", "3.0", "3.3", "3.6", "3.9", "4.3",
  "4.7", "5.1", "5.6", "6.2", "6.8", "7.5", "8.2", "9.1"
];

export const E96_VALUES = [
  "1.00", "1.02", "1.05", "1.07", "1.10", "1.13", "1.15", "1.18", "1.21", "1.24", "1.27", "1.30",
  "1.33", "1.37", "1.40", "1.43", "1.47", "1.50", "1.54", "1.58", "1.62", "1.65", "1.69", "1.74",
  "1.78", "1.82", "1.87", "1.91", "1.96", "2.00", "2.05", "2.10", "2.15", "2.21", "2.26", "2.32",
  "2.37", "2.43", "2.49", "2.55", "2.61", "2.67", "2.74", "2.80", "2.87", "2.94", "3.01", "3.09",
  "3.16", "3.24", "3.32", "3.40", "3.48", "3.57", "3.65", "3.74", "3.83", "3.92", "4.02", "4.12",
  "4.22", "4.32", "4.42", "4.53", "4.64", "4.75", "4.87", "4.99", "5.11", "5.23", "5.36", "5.49",
  "5.62", "5.76", "5.90", "6.04", "6.19", "6.34", "6.49", "6.65", "6.81", "6.98", "7.15", "7.32",
  "7.50", "7.68", "7.87", "8.06", "8.25", "8.45", "8.66", "8.87", "9.09", "9.31", "9.53", "9.76"
];

export const WATTAGE_SIZE_ROWS = [
  ["1/8W (0.125W)", "CF / MF", "3.3 × 1.8 mm", "Ø 0.42 mm", "200V", "T52 Axial / Bulk"],
  ["1/4W (0.25W)", "CF / MF / MOF / KNP", "6.3 × 2.3 mm", "Ø 0.52–0.55 mm", "250V", "T52 Axial / M·F"],
  ["1/2W (0.50W)", "CF / MF / MOF / KNP / NKNP", "9.0 × 3.2 mm", "Ø 0.60–0.65 mm", "350V", "T52 / FBT Radial"],
  ["1W", "CF / MF / MOF / KNP / NKNP", "11.5 × 4.5 mm", "Ø 0.70–0.75 mm", "350V–500V", "T52 / FBT / FK"],
  ["2W", "CF / MF / MOF / KNP / NKNP", "15.5 × 5.2 mm", "Ø 0.75–0.80 mm", "500V", "T52 / FBT / FK"],
  ["3W", "CF / MF / MOF / KNP / NKNP", "17.5 × 6.0 mm", "Ø 0.80 mm", "500V", "T63 / FBT / FK"],
  ["5W", "CF / MOF / KNP / NKNP", "24.5 × 8.0–8.5 mm", "Ø 0.80 mm", "500V–750V", "T63 / Bulk / Sleeve"],
  ["0207 – 0411 (SMT)", "RXM MELF (UL 1412)", "5.9×2.25 ~ 11.5×4.4 mm", "Dual Metal Caps", "UL 1412", "Embossed SMT Reel"],
  ["5W – 10W (Cement)", "CR-L / CR-M", "22×9.5 ~ 48×9.5 mm", "Ø 0.80 mm", "Ceramic", "Partition Carton"],
  ["15W – 40W (Cement)", "CR-L High-Power", "48×12.5 ~ 90×19 mm", "Ø 0.80–1.00 mm", "Ceramic", "Partition Carton"]
];

export const CASE_STUDIES = [
  {
    code: "CASE 01 · 65W GAN FAST CHARGER",
    img: "studio-led-melf.webp",
    productSlug: "rxm",
    title: {
      zh: "65W 氮化镓快充：以 RXM 0309 (UL 1412) 替代插件绕线，取消波峰焊人工并一次通过 2kV 雷击",
      en: "65W GaN Fast Charger: Replacing Axial Wirewound with RXM 0309 MELF for Full SMT Automation"
    },
    problem: {
      zh: "原方案采用 1W 插件绕线电阻作为 AC 输入限流，迫使全贴片快充板额外增加手工插件与局部波峰焊工序，单板人工成本高且外壳空间吃紧。",
      en: "A legacy 1W axial wirewound input resistor forced an otherwise all-SMT GaN charger board to add manual insertion and selective wave soldering."
    },
    solution: {
      zh: "华星工程团队推荐改用 RXM 0309（1W/2WS，10Ω ±5%，压纹载带卷盘），配合推荐防滚动沉金焊盘与 260°C 回流曲线直接上高速贴片机。",
      en: "Huaxing engineers qualified RXM 0309 (1W/2WS, 10Ω ±5% on embossed SMT reel) with anti-roll ENIG land patterns for standard 260°C Pb-free reflow."
    },
    metrics: {
      zh: [["−3 人/线", "省去手工插件工序"], ["2kV PASS", "1.2/50μs 浪涌一次通过"], ["UL 1412", "异常短路无明火开路"]],
      en: [["−3 Operators", "Manual insertion eliminated"], ["2kV PASS", "1.2/50μs surge verified"], ["UL 1412", "Flameproof fault open"]]
    }
  },
  {
    code: "CASE 02 · 30KW EV DC CHARGER",
    img: "studio-ev-power.webp",
    productSlug: "cr",
    title: {
      zh: "30kW 充电桩电源模块：CR-L 20W 线绕芯水泥电阻根治 470μF 母线预充开裂痛点",
      en: "30kW EV Charger Module: CR-L 20W Wirewound Cement Eliminating Pre-Charge Cracking"
    },
    problem: {
      zh: "客户原用 10W 皮膜芯电阻在 380V DC / 470μF 反复上电预充（单次能量 33.9 J）下，运行 3 个月即出现涂层鼓包与阻值暴涨开路。",
      en: "A 10W film-core resistor suffered coating blistering and open-circuit failures after 3 months of repeated 380V DC / 470μF (33.9 J) pre-charge cycles."
    },
    solution: {
      zh: "切换为华星 CR-L 20W 合金线绕芯水泥电阻（22Ω ±5%，瓷壳架高 4mm 安装），充分发挥线绕芯高热容与 250°C 陶瓷散热优势。",
      en: "Upgraded to Huaxing CR-L 20W alloy wirewound-core ceramic cement (22Ω ±5%, 4mm PCB standoff), leveraging true wirewound adiabatic surge mass."
    },
    metrics: {
      zh: [["10,000+ 次", "预充循环零失效"], ["ΔR < 0.8%", "老化后阻值极稳"], ["−62% 成本", "较铝壳电阻大幅降本"]],
      en: [["10,000+ Cycles", "Zero pre-charge failures"], ["ΔR < 0.8%", "Post-endurance drift"], ["−62% Cost", "vs. aluminum-housed"]]
    }
  },
  {
    code: "CASE 03 · CLASS-AB HI-FI AMPLIFIER",
    img: "studio-audio-amp.webp",
    productSlug: "nknp",
    title: {
      zh: "高端 Class-AB 功放：NKNP 3W 0.22Ω 无感绕线消除 250kHz 寄生振铃与高频相移",
      en: "Class-AB Hi-Fi Amplifier: NKNP 3W 0.22Ω Eliminating HF Parasitic Ringing & Phase Shift"
    },
    problem: {
      zh: "传统螺旋绕线发射极电阻的微亨级寄生电感在大动态方波测试中引起高频振铃与 THD 指标恶化。",
      en: "Standard helical wirewound emitter resistors introduced microhenry inductance that caused high-frequency square-wave ringing and elevated THD."
    },
    solution: {
      zh: "采用华星 NKNP 3W 0.22Ω（Ayrton-Perry 双向反绕无感工艺）搭配前级 MF 1/2W ±1% 精密金属膜，全频段呈现近乎纯阻阻抗特性。",
      en: "Replaced with Huaxing NKNP 3W 0.22Ω (Ayrton-Perry bifilar non-inductive) paired with MF 1/2W ±1% metal film in the low-noise input stage."
    },
    metrics: {
      zh: [["近零感抗", "双向磁场完全抵消"], ["20Hz–20kHz", "全频段平直相位"], ["±100 ppm", "前级 MF 低温漂匹配"]],
      en: [["Near-Zero L", "Bifilar flux cancellation"], ["20Hz–20kHz", "Flat phase response"], ["±100 ppm", "Low-noise MF matching"]]
    }
  },
  {
    code: "CASE 04 · INVERTER APPLIANCE PCB",
    img: "studio-packaging-export.webp",
    productSlug: "mf",
    title: {
      zh: "变频空调主控板：MF 1W FBT 5.0mm 立式编带使占板面积缩减 55% 且插件零抛料",
      en: "Inverter AC Control Board: MF 1W FBT 5.0mm Radial Ammo Cutting Footprint by 55%"
    },
    problem: {
      zh: "卧式 1W 电阻在紧凑型变频控制板上占板过长，手工折弯立插又导致波峰焊浮高歪斜，直通率偏低。",
      en: "Horizontal 1W resistors consumed excessive PCB area, while manual vertical bending caused wave-solder floating and low first-pass yield."
    },
    solution: {
      zh: "改用华星 MF/RJ 1W ±1% FBT 5.0mm 立式径向编带（内弯防浮高脚型）与 100% 机选阻值分档，直接上立式自动插件机高速生产。",
      en: "Migrated to Huaxing MF/RJ 1W ±1% on FBT 5.0mm radial ammo tape with inner-kink standoffs and 100% inline 4-wire Ω sorting."
    },
    metrics: {
      zh: [["−55% 面积", "大幅缩减 PCB 占板"], ["99.94%", "立插机直通良率"], ["7–10 天", "稳定批量滚动交付"]],
      en: [["−55% Area", "PCB footprint saved"], ["99.94%", "Radial AI first-pass yield"], ["7–10 Days", "Rolling batch lead time"]]
    }
  }
];

export const BUYER_GUIDE_CARDS = {
  zh: [
    ["01 · 原厂产能与设备核验", "查专机台数与制程闭环", "优先选择具备自有绕线、刻槽、涂装、成型全制程的原厂（如华星 110 台绕线机 + 40 台刻槽机 + 24 台成型机），避免贸易商转包导致的交期失控与混料风险。"],
    ["02 · 计量溯源与 AQL 抽检", "确认第三方 CNAS 认可实验室测试报告与 100% 机选", "审厂重点核对能否提供第三方 CNAS 认可实验室测试报告、编带线是否具备 100% 四线制自动阻值分选，以及出货是否随附批次 CoA 实测报告。"],
    ["03 · 综合降本而不牺牲安全", "用标准编带与现成模具免 NRE", "在选型阶段优先采用 T52/FBT 标准编带及 M10–M22.5 / FK 现成成型模具（免开模费），同时针对 Yageo/Vishay 通用料号做平替评估，可降本 20%–40%。"],
    ["04 · 出口合规与防潮物流", "RoHS 2.0 / SVHC 与贸易条款", "出口欧美日韩市场务必索取年度 SGS RoHS 2.0（十项）与 REACH SVHC 报告，明确 EXW / FOB 深圳 / CIF / DDP 条款及 12 个月防潮可焊性包装标准。"]
  ],
  en: [
    ["01 · Verify True Factory Equipment", "In-House Winding & Forming", "Audit core machine counts (Huaxing operates 110 winders, 40 trimmers, 37 welders, and 24 formers in-house) to eliminate broker markups and lot mix-ups."],
    ["02 · Metrology & 100% Inline Sorting", "Third-Party CNAS-Accredited Lab Reports & AQL 0.4", "Confirm that third-party CNAS-accredited lab test reports are available, plus 100% inline 4-wire Ω sorting before taping and batch Certificates of Analysis (CoA) with every shipment."],
    ["03 · Smart BOM Cost Reduction", "Standard Tooling & Cross-Ref", "Use existing M/F/FK forming dies (zero NRE), standard T52/FBT ammo tape, and Yageo/Vishay cross-reference equivalents to cut total installed cost by 20–40%."],
    ["04 · Global Export & Compliance Pack", "RoHS 2.0, REACH & Incoterms", "Verify annual third-party SGS RoHS 2.0 (10 substances) and REACH SVHC 211+ reports, moisture-barrier packing (12-month solderability), and EXW/FOB Shenzhen/CIF/DDP terms."]
  ]
};
