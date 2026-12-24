/**
 * Knowledge Hub v19:
 *  - 6 Deep Engineering Application Notes (technical/app-notes.html)
 *  - Branded Print-PDF Datasheet Center (technical/datasheets.html)
 *  - Packaging & Export Logistics Spec Page (quality/packaging.html)
 *  - 9-Language nav labels, print-PDF button labels, and BOM Batch RFQ UI labels
 */

export const V19_NAV = {
  zh: {
    appNotes: ["tech-app-notes", "工程应用笔记", "浪涌、焊盘、波峰焊与热设计 6 篇深度指南"],
    datasheets: ["tech-datasheets", "PDF 规格书中心", "7 大系列标准品牌版承认书一键导出 PDF"],
    packaging: ["qual-packaging", "包装与外贸物流", "T52/FBT/卷盘图纸、箱规防潮与出口条款"],
    printPdfBtn: "导出 / 打印 PDF 规格书",
    bomToggle: "展开多型号 BOM 批量询价栏（一次提交 2–20 个规格）",
    bomAdd: "+ 添加一行规格",
    bomApply: "一键写入询价内容 ↓"
  },
  en: {
    appNotes: ["tech-app-notes", "Application Notes", "6 deep guides: surge, MELF pads, wave & thermal"],
    datasheets: ["tech-datasheets", "PDF Datasheets", "One-click A4 print/PDF specs for all 8 series"],
    packaging: ["qual-packaging", "Packaging & Logistics", "T52/FBT/Reel drawings, cartons & Incoterms"],
    printPdfBtn: "Export / Print PDF Datasheet",
    bomToggle: "Open Multi-Line BOM Batch RFQ Builder (Add 2–20 items)",
    bomAdd: "+ Add BOM Row",
    bomApply: "Insert BOM into Message ↓"
  },
  pt: {
    appNotes: ["tech-app-notes", "Notas de Aplicação", "6 guias técnicos: surto, pads MELF e térmico"],
    datasheets: ["tech-datasheets", "Datasheets PDF", "Exportação A4 em PDF para todas as séries"],
    packaging: ["qual-packaging", "Embalagem e Logística", "Desenhos T52/FBT/Carretel e Incoterms"],
    printPdfBtn: "Exportar / Imprimir Datasheet PDF",
    bomToggle: "Abrir Construtor de BOM em Lote (Adicionar vários itens)",
    bomAdd: "+ Adicionar Linha",
    bomApply: "Inserir BOM na Mensagem ↓"
  },
  es: {
    appNotes: ["tech-app-notes", "Notas de Aplicación", "6 guías: sobretensión, pads MELF y térmica"],
    datasheets: ["tech-datasheets", "Hojas de Datos PDF", "Exportación A4 PDF de todas las series"],
    packaging: ["qual-packaging", "Embalaje y Logística", "Planos T52/FBT/Carrete e Incoterms"],
    printPdfBtn: "Exportar / Imprimir Datasheet PDF",
    bomToggle: "Abrir Constructor de BOM por Lotes (Múltiples referencias)",
    bomAdd: "+ Añadir Fila",
    bomApply: "Insertar BOM en el Mensaje ↓"
  },
  fr: {
    appNotes: ["tech-app-notes", "Notes d'Application", "6 guides : surtension, plages MELF & thermique"],
    datasheets: ["tech-datasheets", "Fiches Techniques PDF", "Export A4 PDF pour toutes les séries"],
    packaging: ["qual-packaging", "Emballage & Logistique", "Plans T52/FBT/Bobine et Incoterms"],
    printPdfBtn: "Exporter / Imprimer Fiche PDF",
    bomToggle: "Ouvrir le Constructeur BOM Multi-Lignes",
    bomAdd: "+ Ajouter une ligne",
    bomApply: "Insérer le BOM dans le message ↓"
  },
  ar: {
    appNotes: ["tech-app-notes", "مذكرات تطبيق هندسية", "6 أدلة متعمقة: الاندفاع واللحام والتصميم الحراري"],
    datasheets: ["tech-datasheets", "مركز أوراق البيانات PDF", "تصدير فوري لملفات PDF لجميع السلاسل"],
    packaging: ["qual-packaging", "التغليف واللوجستيات", "رسومات T52/FBT/البكرة وشروط التصدير"],
    printPdfBtn: "تصدير / طباعة ورقة البيانات PDF",
    bomToggle: "فتح أداة إدخال قائمة BOM متعددة الأصناف",
    bomAdd: "+ إضافة صف",
    bomApply: "إدراج قائمة BOM في الرسالة ↓"
  },
  ru: {
    appNotes: ["tech-app-notes", "Инженерные статьи", "6 руководств: импульсы, пайка MELF и теплоотвод"],
    datasheets: ["tech-datasheets", "Центр PDF-даташитов", "Экспорт спецификаций A4 в PDF по всем сериям"],
    packaging: ["qual-packaging", "Упаковка и логистика", "Чертежи лент T52/FBT/катушек и Incoterms"],
    printPdfBtn: "Экспорт / Печать PDF-даташита",
    bomToggle: "Открыть конструктор пакетного BOM-запроса",
    bomAdd: "+ Добавить строку",
    bomApply: "Вставить BOM в сообщение ↓"
  },
  ko: {
    appNotes: ["tech-app-notes", "애플리케이션 노트", "서지·MELF 랜드패턴·웨이브·열설계 6대 가이드"],
    datasheets: ["tech-datasheets", "PDF 데이터시트 센터", "전 시리즈 A4 브랜드 PDF 원클릭 출력"],
    packaging: ["qual-packaging", "포장 및 수출 물류", "T52/FBT/릴 도면, 박스 규격 및 Incoterms"],
    printPdfBtn: "PDF 데이터시트 인쇄 / 저장",
    bomToggle: "다품목 BOM 일괄 견적 빌더 열기",
    bomAdd: "+ 행 추가",
    bomApply: "문의 내용에 BOM 삽입 ↓"
  },
  ja: {
    appNotes: ["tech-app-notes", "アプリケーションノート", "サージ・MELFパッド・熱設計の6大技術解説"],
    datasheets: ["tech-datasheets", "PDFデータシート集", "全シリーズA4仕様書ワンクリックPDF出力"],
    packaging: ["qual-packaging", "包装仕様・輸出物流", "T52/FBT/リール寸法図・梱包・貿易条件"],
    printPdfBtn: "PDF仕様書を印刷 / 保存",
    bomToggle: "複数型番 BOM 一括見積ビルダーを開く",
    bomAdd: "+ 行を追加",
    bomApply: "見積内容へBOMを挿入 ↓"
  }
};

export const APP_NOTES = [
  {
    id: "an-01",
    slug: "lightning-surge-knp-vs-mof",
    code: "AN-01 · SURGE PROTECTION",
    productSlug: "knp",
    media: { img: "studio-smps-board.webp", photo: true, w: 1280, h: 720 },
    title: {
      zh: "1.2/50μs 雷击浪涌选型实战：KNP 绕线、MOF 氧化膜与厚膜片阻对比",
      en: "1.2/50μs Lightning Surge Selection: KNP Wirewound vs. MOF Oxide vs. Thick-Film SMD"
    },
    summary: {
      zh: "在开关电源与户外照明输入端，雷击浪涌与母线大电容开机冲击是导致电阻早期失效的首要原因。本文从物理热容与脉冲能量密度出发，给出可落地的工程选型准则。",
      en: "Input lightning surges and bulk-capacitor inrush are the #1 cause of resistor field failures in SMPS and outdoor lighting. This note compares physical thermal mass and pulse endurance across technologies."
    },
    body: {
      zh: [
        "普通 2512 厚膜贴片电阻的电阻浆料厚度仅约 10–15μm，受限于微小的有效截面积，在面对 1.2/50μs（1kV–4kV）标准雷击组合波时，极易在毫秒级时间内发生局部热点汽化，导致阻值永久性漂移（>±10%）甚至爆裂开路。",
        "相比之下，KNP / RX21 绕线电阻采用实心高导热瓷棒与较粗的镍铬/康铜合金丝，有效导电截面积与金属热容比薄膜电阻高出 1–2 个数量级。瞬态浪涌热量能沿整根合金丝均匀分布并快速导入瓷棒，因此在 10μs–10ms 区间可承受 20× 至 100× 额定功率的单脉冲过载。",
        "工程选型法则：① AC 输入端低阻（0.1Ω–47Ω）防雷限流首选 KNP 绕线或 RXM 贴片 MELF；② 高压反激 RCD 吸收（10kΩ–220kΩ）因绕线阻值受限，首选阻燃 MOF 金属氧化膜；③ 严禁将 CF 碳膜或 MF 金属膜直接放置在无防护的 AC 输入浪涌路径上。"
      ],
      en: [
        "Standard 2512 thick-film SMD chips rely on a 10–15μm resistive paste layer with minimal thermal mass. Under a 1.2/50μs (1kV–4kV) lightning surge, localized hot spots vaporize the trimmed path, causing >10% drift or catastrophic open-circuit failure.",
        "By contrast, KNP / RX21 wirewound resistors wind heavy-gauge NiCr/CuNi alloy wire onto a high-conductivity alumina core, offering 10–100× higher active thermal mass. Transient energy distributes uniformly along the wire, sustaining 20×–100× rated power over 10μs–10ms pulses.",
        "Design rule: (1) Choose KNP wirewound or RXM MELF for low-ohm (0.1–47Ω) AC input surge paths; (2) Choose flameproof MOF oxide for high-ohm (10–220kΩ) flyback RCD snubbers; (3) Never place CF/MF thin-film resistors directly on unprotected AC surge inputs."
      ]
    },
    tableHeads: {
      zh: ["对比维度", "KNP / RX21 绕线", "MOF / RY 氧化膜", "普通 2512 厚膜片阻"],
      en: ["Metric", "KNP / RX21 Wirewound", "MOF / RY Oxide", "Std 2512 Thick-Film"]
    },
    tableRows: [
      ["1ms Pulse Factor", "100× – 160× PR", "25× – 35× PR", "5× – 10× PR"],
      ["1.2/50μs 2kV Surge", "PASS (ΔR ≤ ±2%)", "PASS (≥2W, ΔR ≤ ±5%)", "High Risk of Open"],
      ["Flameproof (UL 1412)", "Yes (Silicone Coat)", "Yes (Inorganic Coat)", "No (Epoxy/Glass)"],
      ["Recommended Role", "AC Inrush / Lightning", "HV RCD Snubber", "Low-Energy Signal"]
    ]
  },
  {
    id: "an-02",
    slug: "rxm-melf-land-pattern-reflow",
    code: "AN-02 · SMT REFLOW & LAND PATTERN",
    productSlug: "rxm",
    media: { img: "studio-led-melf.webp", photo: true, w: 1280, h: 720 },
    title: {
      zh: "RXM 双帽 MELF 贴片电阻 PCB 推荐焊盘（Land Pattern）与防滚动指南",
      en: "RXM Dual-Cap MELF SMT PCB Land Pattern & Anti-Roll Reflow Guidelines"
    },
    summary: {
      zh: "RXM 晶圆贴片电阻兼具绕线抗浪涌与全自动 SMT 效率，但圆柱外形要求合理的焊盘开窗与回流曲线，避免贴装滚动、立碑或虚焊。",
      en: "RXM MELF resistors combine wirewound surge endurance with automated SMT pick-and-place, requiring proper land pattern geometry and reflow control to prevent rolling or tombstoning."
    },
    body: {
      zh: [
        "由于 RXM 为圆柱体结构，在高速贴片机贴装及回流焊锡膏熔融瞬间，若焊盘过宽或丝印油墨不平整，元件可能出现轻微横向滚动。推荐在两个焊盘内侧采用标准圆弧/矩形焊盘对称设计，并确保两焊盘下方走线铜箔对称以均衡热容。",
        "无铅回流焊工艺窗口：预热区 150°C–180°C（60–120 秒），液相线以上（>217°C）维持 40–60 秒，峰值温度控制在 255°C–260°C（≤10 秒）。钢网厚度推荐 0.12mm–0.15mm，确保端帽两侧形成饱满的 1/3 爬锡高度。"
      ],
      en: [
        "Because RXM is cylindrical, oversized pads or uneven solder mask under the body can cause lateral rolling during reflow. Use symmetric rectangular/notched pads with balanced thermal relief on connected copper planes.",
        "Pb-free reflow profile: soak at 150–180°C for 60–120s, time above liquidus (>217°C) 40–60s, peak temperature 255–260°C for ≤10s. Use 0.12–0.15mm stencil thickness for clean fillets reaching ≥1/3 of cap height."
      ]
    },
    tableHeads: {
      zh: ["RXM 封装", "焊盘间距 A (mm)", "单焊盘长 B (mm)", "焊盘宽 C (mm)", "钢网推荐厚度"],
      en: ["RXM Size", "Pad Gap A (mm)", "Pad Length B (mm)", "Pad Width C (mm)", "Stencil Thick."]
    },
    tableRows: [
      ["RXM 0207", "3.0 – 3.4", "1.8 – 2.2", "2.4 – 2.8", "0.12 – 0.15 mm"],
      ["RXM 0309", "5.4 – 5.8", "2.2 – 2.6", "3.2 – 3.6", "0.15 mm"],
      ["RXM 0410", "6.6 – 7.0", "2.4 – 2.8", "4.0 – 4.4", "0.15 mm"],
      ["RXM 0411", "7.8 – 8.2", "2.6 – 3.0", "4.4 – 4.8", "0.15 – 0.18 mm"]
    ]
  },
  {
    id: "an-03",
    slug: "wave-solder-forming-m-f-fk",
    code: "AN-03 · WAVE SOLDERING & FORMING",
    productSlug: "forming",
    media: { img: "forming-guide.svg", photo: false, w: 960, h: 260 },
    title: {
      zh: "波峰焊插件电阻浮高与歪斜怎么治？M / F / FK / 青蛙腿成型脚型全图解",
      en: "Eliminating Wave-Solder Tilt & Board Scorching: M / F / FK Lead Forming Guide"
    },
    summary: {
      zh: "手工弯脚不仅效率低且一致性差，还常因电阻本体紧贴 FR-4 基板导致长期烤黄碳化。选对预成型脚型可一步解决机械定位与散热间隙问题。",
      en: "Manual lead bending causes inconsistent pitch, wave-solder floating, and FR-4 board scorching. Specifying factory pre-formed profiles solves mechanical seating and thermal clearance in one step."
    },
    body: {
      zh: [
        "1. 卧式 M 型成型：引线折弯处距离电阻本体端帽应保留 ≥ 2.0mm 直线过渡段，严禁紧贴端帽根部硬折，否则会拉裂涂漆甚至造成端帽松动、阻值漂移。",
        "2. 立式 FK 内折防倾倒脚：在垂直引线下端冲压出精准内折台阶（Standoff Kink），插装后自动卡在 PCB 焊盘孔上方 3.0–5.0mm 处。既防止过波峰焊时电阻歪斜碰触邻近高压器件，又形成底部空气对流通道，防止 2W–5W 功率电阻烤焦电路板。",
        "3. FBT 立式径向编带（青蛙腿）：适配立式自动插件机（AI），5.0mm 标准脚距比卧式节省约 60% 的 PCB 占板面积，广泛用于紧凑型家电与电源板。"
      ],
      en: [
        "1. Horizontal M-Type: Maintain ≥2.0mm straight lead clearance from the end cap before the bend radius; bending flush against the cap risks cracking the coating or loosening the weld.",
        "2. Vertical FK Standoff Kink: A precision stamped kink seats cleanly on the PCB hole rim, locking body elevation at 3.0–5.0mm. It eliminates wave-solder tilting while creating an air gap that prevents 2W–5W bodies from browning FR-4 laminates.",
        "3. FBT Radial Ammo (Frog-Leg): Runs directly on radial auto-insertion machines with 5.0mm pitch, cutting PCB footprint by ~60% versus horizontal mounting."
      ]
    },
    tableHeads: {
      zh: ["成型脚型", "推荐场景", "距板间隙", "防波峰焊浮高"],
      en: ["Forming Profile", "Best Application", "PCB Clearance", "Anti-Float"]
    },
    tableRows: [
      ["M Horizontal", "Low-profile enclosure, vibration", "1.0 – 3.0 mm", "Standard"],
      ["F Vertical", "Compact board footprint", "2.0 – 3.0 mm", "Standard"],
      ["FK Inner-Kink", "2W–5W hot resistors on wave line", "3.0 – 6.0 mm", "Excellent"],
      ["FBT Radial Tape", "High-volume radial AI machines", "3.0 – 5.0 mm", "Excellent"]
    ]
  },
  {
    id: "an-04",
    slug: "sealed-enclosure-thermal-derating",
    code: "AN-04 · THERMAL MANAGEMENT",
    productSlug: "cr",
    media: { img: "thermal-pulse-curves.svg", photo: false, w: 1080, h: 440 },
    title: {
      zh: "密闭电源盒内电阻温升 ΔT 避坑指南：从 70°C 曲线到 50% 工业裕量",
      en: "Sealed Enclosure Thermal Rise (ΔT): Why 70°C Curves Require a 50% Industrial Margin"
    },
    summary: {
      zh: "许多工程师按 25°C 实验室室温选型，量产装入密闭塑胶电源壳后却出现焊点脱锡或周边电解电容鼓包。掌握实际局部环境温度 Ta 与降额裕量是关键。",
      en: "Sizing resistors at 25°C bench air often leads to solder fatigue and dried electrolytic capacitors inside sealed enclosures. Designing to true local Ta and 50% margin prevents thermal field failures."
    },
    body: {
      zh: [
        "案例核算：假设一颗 2W MOF 电阻在电路中持续消耗 1.2W 功耗，密闭充电器外壳内部实测局部空气温度 Ta = 90°C。按 70°C→235°C 线性降额公式计算，90°C 时允许最大负载率为 (235−90)/(235−70) = 87.9%，即理论最大功率 1.76W。",
        "虽然 1.2W < 1.76W 看似“未超标”，但实际利用高达 68%，此时电阻表面温升 ΔT 约 85°C，表面绝对温度高达 90 + 85 = 175°C——足以烤干 10mm 内的 105°C 铝电解电容！",
        "正确做法：直接升级至 3W（或 3WS）档位，使实际负载率降至 40%，表面温升 ΔT 骤降至 ~50°C，整机 MTBF 寿命提升 3 倍以上。"
      ],
      en: [
        "Worked Example: A 2W MOF resistor dissipates 1.2W continuously inside a sealed adapter where local internal air reaches Ta = 90°C. Derating linearly from 70°C to 235°C yields (235−90)/(235−70) = 87.9% allowable load (1.76W max).",
        "Although 1.2W < 1.76W appears safe on paper, 68% utilization pushes surface ΔT to ~85°C—an absolute surface temperature of 175°C, hot enough to dry out nearby 105°C electrolytic capacitors.",
        "Best Practice: Step up to a 3W rating (40% utilization), cutting surface ΔT to ~50°C and extending system MTBF by >3×."
      ]
    }
  },
  {
    id: "an-05",
    slug: "nknp-non-inductive-current-sense",
    code: "AN-05 · NON-INDUCTIVE PHYSICS",
    productSlug: "nknp",
    media: { img: "studio-audio-amp.webp", photo: true, w: 1280, h: 720 },
    title: {
      zh: "高频 MOSFET 电流采样为何必须用无感绕线？NKNP 双向并绕原理解析",
      en: "Why High-Frequency MOSFET Current Sensing Requires Non-Inductive NKNP Winding"
    },
    summary: {
      zh: "在 65kHz–300kHz 高频开关电源与功放电路中，传统螺旋绕线电阻的微亨级寄生电感会产生剧烈 di/dt 电压尖峰。解析 NKNP 如何从物理结构消除电感。",
      en: "At 65–300kHz switching frequencies, microhenry parasitic inductance in standard helical wirewound resistors creates severe L·di/dt spikes. Learn how NKNP's bifilar winding cancels magnetic flux."
    },
    body: {
      zh: [
        "当开关管以 10A/50ns（di/dt = 200 A/μs）的斜率关断时，即使采样电阻仅有 0.5μH 的寄生电感，也会在采样脚叠加 V = L × di/dt = 100V 的虚假尖峰电压（经 RC 滤波前极易触发 PWM 芯片误过流保护 OCP，导致电源打嗝或输出功率上不去）。",
        "NKNP 无感绕线电阻采用 Ayrton-Perry 交叉双向并绕工艺：将两根等长合金丝沿相反螺旋方向紧密绕在同一根瓷棒上并并联焊于两端帽。工作时两股等大电流产生的轴向磁场方向相反、相互抵消，使残余电感骤降至极低水平，兼具线绕电阻的高浪涌能力与纯阻高频响应。"
      ],
      en: [
        "During a fast 10A/50ns switching transition (di/dt = 200 A/μs), just 0.5μH of parasitic inductance generates a massive L·di/dt voltage spike across the sense pin—triggering false PWM over-current protection (OCP) or ringing.",
        "NKNP utilizes Ayrton-Perry opposing bifilar windings: two equal alloy wires are wound in opposite helical directions on the same ceramic core and terminated in parallel. Their opposing magnetic fields cancel out, preserving wirewound pulse ruggedness with near-pure resistive HF response."
      ]
    }
  },
  {
    id: "an-06",
    slug: "ul1412-flameproof-fusing-safety",
    code: "AN-06 · UL 1412 SAFETY COMPLIANCE",
    productSlug: "mof",
    media: { img: "resistor-cutaway.svg", photo: false, w: 1080, h: 380 },
    title: {
      zh: "UL 1412 不燃安全熔断机制：阻燃电阻如何保护开关电源通过安规认证",
      en: "UL 1412 Flameproof Safety Mechanism: Passing End-Product Safety Audits"
    },
    summary: {
      zh: "整机安规测试（IEC 62368-1 / UL 60950）中必做异常短路故障试验。了解无机阻燃硅树脂涂漆与可控熔断如何消除火灾隐患。",
      en: "End-product safety audits (IEC 62368-1 / UL 60950) mandate single-fault short-circuit testing. Understand how inorganic flameproof coatings and controlled open-circuit fusing eliminate fire hazards."
    },
    body: {
      zh: [
        "当电源后端整流桥或主开关管击穿短路时，输入限流电阻会瞬间承受 5× 至 50× 额定功率的严重过载。普通有机环氧漆电阻在此工况下会剧烈冒烟、爆燃并产生灼热滴落物，引燃下方 PCB 基板或安规试验用医用纱布，直接导致安规认证失败。",
        "华星 MOF 金属氧化膜、KNP 阻燃绕线与 RXM 双帽 MELF 均采用多道高温烧结的无机阻燃硅酮涂漆：在异常大过载下，内部金属膜或合金丝在漆层保护下迅速熔断形成干净开路，外部涂漆不起明火、不喷溅灼热颗粒，顺利通过 UL 1412 不燃性试验。"
      ],
      en: [
        "When a bridge rectifier or primary MOSFET fails short, the input resistor experiences 5×–50× fault overload. Conventional organic-epoxy resistors flame, smoke heavily, and drop glowing embers that fail IEC 62368-1 / UL cheesecloth ignition tests.",
        "Huaxing MOF, KNP, and RXM MELF utilize multi-layer high-temp inorganic silicone flameproof coatings: under fault overload, the internal resistive element fuses cleanly to an open circuit inside the intact flameproof shell—zero flame, zero glowing drips, compliant with UL 1412."
      ]
    }
  }
];

export const PACKAGING_DATA = {
  cartonHeads: {
    zh: ["系列与功率", "包装形态", "单盒 / 单卷数量", "外箱装箱数", "防潮与标识"],
    en: ["Series & Power", "Packaging Type", "Qty / Box or Reel", "Qty / Master Carton", "Moisture & Labeling"]
  },
  cartonRows: [
    ["CF / MF / MOF (1/8W–1/4W)", "T52 Axial Ammo Box", "5,000 pcs / box", "50,000 pcs / carton", "Lot Barcode + RoHS Green"],
    ["CF / MF / MOF (1/2W–1W)", "T52 Axial Ammo Box", "2,000 – 3,000 pcs", "20,000 – 30,000 pcs", "Lot Barcode + RoHS Green"],
    ["MOF / KNP / NKNP (2W–3W)", "T52 / T63 Ammo or Bulk", "1,000 pcs / box", "10,000 pcs / carton", "Inner PE Bag + Desiccant"],
    ["KNP / NKNP / MOF (5W)", "T63 Ammo or Bulk Box", "500 pcs / box", "5,000 pcs / carton", "Reinforced Partition Box"],
    ["MF / RJ (1/2W–3W FBT)", "FBT 5.0mm Radial Ammo", "1,000 – 2,000 pcs", "10,000 – 20,000 pcs", "IEC 60286-2 Radial Box"],
    ["RXM MELF (0207–0411)", "Embossed SMT Carrier Reel", "1,000 – 2,500 pcs", "10,000 – 20,000 pcs", "Anti-Static Vacuum + HIC"],
    ["CR-L / CR-M Cement (1W–40W)", "Shockproof Partition Box", "100 – 1,000 pcs", "1,000 – 6,000 pcs", "EPE Foam / Double-Wall Carton"]
  ],
  storageCards: {
    zh: [
      ["01 · 标准温湿度仓储", "15°C–35°C · ≤ 70% RH", "未拆封原厂防潮包装下，镀锡引线与 RXM 端帽可焊性保质期为 12 个月（遵循 IEC 60115-1 润湿 ≥95% 规范）。"],
      ["02 · 防潮真空与防静电", "海运/空运出口级防护", "出口订单标配防潮内袋 + 干燥剂 + 加厚五层瓦楞出口外箱；RXM 晶圆贴片卷盘标配防静电袋封装。"],
      ["03 · 灵活外贸交付条款", "EXW / FOB 深圳 / CIF / DDP", "样品支持 DHL / FedEx / UPS 3–5 天全球直达；批量订单随箱附英文装箱单、商业发票、CoA 出货报告与 SGS RoHS 声明。"]
    ],
    en: [
      ["01 · Recommended Storage", "15°C–35°C · ≤ 70% RH", "12-month solderability shelf-life (≥95% wetting per IEC 60115-1) in unopened factory moisture-barrier packaging."],
      ["02 · Export-Grade Protection", "Sea & Air Freight Ready", "Export shipments include sealed PE liners, desiccants, and 5-ply double-wall cartons; RXM reels ship in anti-static bags."],
      ["03 · Flexible Global Incoterms", "EXW / FOB Shenzhen / CIF / DDP", "Samples ship via DHL/FedEx/UPS in 3–5 days; mass batches include Commercial Invoice, Packing List, CoA, and RoHS pack."]
    ]
  }
};
