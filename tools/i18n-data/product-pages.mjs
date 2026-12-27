/**
 * Dedicated 8-product page definitions (shared verified specs + 9-language editorial highlights).
 * Slugs: cf, mf, mof, knp, nknp, rxm, cr, forming
 */
export const PRODUCT_SLUGS = ["cf", "mf", "mof", "ri40", "knp", "nknp", "rxm", "cr", "forming"];

export const PRODUCT_META = {
  cf: {
    code: "CF / RT",
    cat: "film",
    img: "studio-packaging-export.webp",
    render: false,
    w: 1280,
    h: 720,
    prodQuery: "carbon",
    diagram: "derating",
    badges: ["1/8W–5W", "1Ω–10MΩ", "±5% (J)", "GB/T 5729-2003"],
    related: ["mf", "mof", "forming"]
  },
  mf: {
    code: "MF / RJ",
    cat: "film",
    img: "pillar-film-melf.webp",
    render: false,
    w: 1152,
    h: 864,
    prodQuery: "metal",
    diagram: "derating",
    badges: ["1/8W–3W", "±1%", "±100 ppm/°C", "FBT Radial"],
    related: ["cf", "mof", "forming"]
  },
  mof: {
    code: "MOF / RY",
    cat: "film",
    img: "studio-smps-board.webp",
    render: false,
    w: 1280,
    h: 720,
    prodQuery: "oxide",
    diagram: null,
    badges: ["1/4W–5W (WS)", "0.1Ω–560kΩ", "±2% / ±5%", "±350 ppm/°C"],
    related: ["ri40", "knp", "mf"]
  },
  ri40: {
    code: "RI40 / MG",
    cat: "film",
    img: "studio-smps-board.webp",
    render: false,
    w: 1280,
    h: 720,
    prodQuery: "oxide",
    diagram: null,
    badges: ["Max 5000V", "10 kV Surge", "10kΩ–1000MΩ", "Vishay VR37 Eq."],
    related: ["mof", "knp", "cr"]
  },
  knp: {
    code: "KNP / RX21",
    cat: "wirewound",
    img: "studio-power-load.webp",
    render: false,
    w: 1280,
    h: 720,
    prodQuery: "wirewound",
    diagram: "knp-table",
    badges: ["1/4W–5W (WS)", "0.1Ω–2.2kΩ", "350V / 500V", "UL · RoHS"],
    related: ["nknp", "mof", "cr"]
  },
  nknp: {
    code: "NKNP",
    cat: "wirewound",
    img: "studio-audio-amp.webp",
    render: false,
    w: 1280,
    h: 720,
    prodQuery: "nonInductive",
    diagram: null,
    badges: ["1/2W–5W (5WS)", "0.1Ω–43Ω", "±5% (J)", "Low Inductance"],
    related: ["knp", "rxm", "cr"]
  },
  rxm: {
    code: "RXM",
    cat: "power",
    img: "studio-led-melf.webp",
    render: false,
    w: 1280,
    h: 720,
    prodQuery: "rxm",
    diagram: "rxm-table",
    badges: ["0207–0411", "1Ω–100Ω", "−55~+275°C", "UL1412"],
    related: ["nknp", "mof", "forming"]
  },
  cr: {
    code: "CR-L / CR-M",
    cat: "power",
    img: "studio-ev-power.webp",
    render: false,
    w: 1280,
    h: 720,
    prodQuery: "highPower",
    diagram: "cr-rules",
    badges: ["CR-L 1–40W", "CR-M 2–10W", "±5% / ±10%", "RoHS"],
    related: ["knp", "mof", "forming"]
  },
  forming: {
    code: "OEM · M / F / FK",
    cat: "processing",
    img: "studio-forming.webp",
    render: false,
    w: 1280,
    h: 720,
    prodQuery: "forming",
    diagram: "forming",
    badges: ["24 Forming Units", "M / F / FK", "T52 / F Sleeve", "T / FBT Tape"],
    related: ["mf", "knp", "rxm"]
  }
};

/**
 * Editorial highlights & page titles for each of the 8 product pages across all 9 languages.
 */
export const PRODUCT_COPY = {
  zh: {
    cf: {
      title: "CF / RT 碳膜电阻器",
      lead: "覆盖 1/8W 至 5W 的成熟通用型轴向碳膜电阻器，参考 GB/T 5729-2003 规范，工作温度 −55°C 至 +125°C（70°C 基准降额），兼顾批量成本与长期一致性。",
      highlights: [
        ["01 · 通用成本优势", "宽阻值全功率覆盖", "提供 1/8W–5W 多档功率与 1Ω–10MΩ 宽阻值范围，满足消费电子与家电大批量降本需求。"],
        ["02 · 标准公差规范", "参考 GB/T 5729-2003", "典型轴向封装公差 ΦD ±0.5 / L ±1.5 / I ±2 / Φd ±0.05 mm，适配标准自动化插件产线。"],
        ["03 · 灵活交付形态", "编带、散装与成型定制", "标配 T 型轴向编带与 B/P 散装盒装，可按 PCB 孔距配套 M/F/FK 引脚成型与套管。"]
      ]
    },
    mf: {
      title: "MF / RJ 金属膜电阻器",
      lead: "钴蓝精密金属膜电阻器，由 40 台刻槽机精密修调，实现 ±1% 阻值精度、±100 ppm/°C 低温度系数与低电流噪声，支持 1/8W–3W 与 FBT 立式编带。",
      highlights: [
        ["01 · 精密温漂控制", "±1% 精度与 ±100 ppm/°C", "真空镀膜与精密螺旋刻槽结合，为仪表采样、电压分压与通讯调理电路提供稳定基准。"],
        ["02 · 低噪声特性", "信号链与传感优选", "相较碳膜显著降低电流噪声与长期漂移，适用高精度模拟电路及工业控制板卡。"],
        ["03 · 立式自动插装", "支持 FBT 立式编带", "部分规格（1/2W(1WS)–3W(5WS)）可直接提供 FBT 立式青蛙腿编带，提升板面密度。"]
      ]
    },
    mof: {
      title: "MOF / RY 金属氧化膜电阻器",
      lead: "灰白无机阻燃涂装金属氧化膜电阻器，覆盖 1/4W 至 5W（含小型化 WS 系列），阻值 0.1Ω–560kΩ，具备优异的耐高温、抗脉冲与过载耐受能力。",
      highlights: [
        ["01 · 高温与抗脉冲", "耐受反复热冲击", "金属氧化膜层与阻燃无机漆结合，在开关电源缓冲、家电热区及照明驱动中表现稳健。"],
        ["02 · 紧凑 WS 规格", "同功率更小占板体积", "提供标准尺寸与 WS 紧凑型结构，帮助高密度电源板节省空间同时保留散热余量。"],
        ["03 · 双精度档位", "±2% (G) / ±5% (J)", "全系列标称温漂 ±350 ppm/°C，支持 T 型轴向编带、B/P 散装及各类成型套管加工。"]
      ]
    },
    ri40: {
      title: "RI40 / MG 高压玻璃釉电阻器",
      lead: "粉漆/灰漆高压金属玻璃釉结构，最高使用电压达 5000V，抗雷击浪涌最高 10 kV，阻值覆盖 10kΩ–1000MΩ（可定制 100Ω–10GΩ），直接对标替代 Vishay VR25/VR37/VR68、TE HVR 与 Ohmite MOX。",
      highlights: [
        ["01 · 5000V 高压与 10 kV 浪涌", "厂内 10 kV 浪涌实验室实测", "专用金属玻璃釉导电膜层，专为高压泄放、防雷击保护、医疗/测试高压分压及光伏逆变器设计。"],
        ["02 · 超宽阻值覆盖", "10kΩ–1000MΩ 标准供货", "覆盖 1/4W 至 5W 常用功率段，具备极佳的电压系数稳定性与长期耐湿热可靠性。"],
        ["03 · 国际大牌短交期替代", "点对点替代 Vishay VR37 / Ohmite MOX", "佛山顺德自有工厂直发，大幅缩短欧美高压插件电阻 16–26 周长交期，支持 T52/T63 编带与成型。"]
      ]
    },
    knp: {
      title: "KNP / RX21 阻燃涂装绕线电阻器",
      lead: "优质电阻合金丝精密绕制并覆以阻燃绝缘漆，按功率分档覆盖 1/4W–5W（含 WS）与 0.1Ω–2.2kΩ，绝缘耐压 350V（1/4W–2W）至 500V（3W–5W）。",
      highlights: [
        ["01 · 绝缘耐压清晰", "350V / 500V 分档验证", "1/4W–2W 绝缘耐压 350V，3W–5W 达 500V；绕线电阻已通过 UL 安规认证与 2.5× 过载测试。"],
        ["02 · 三段式 TCR 管理", "按阻值区间明确温漂", "R≥10Ω 为 ±300 ppm/°C，5Ω<R<10Ω 为 ±500 ppm/°C，R<5Ω 按承认书核定，选型透明。"],
        ["03 · 110 台绕线产能", "含无引线单头专机", "自有 110 台绕线机与 8 条分功率涂装线保障大批量一致交付，适配电源限流与浪涌吸收。"]
      ]
    },
    nknp: {
      title: "NKNP 无感绕线电阻器",
      lead: "采用反向无感绕制工艺显著压低寄生电感，覆盖 1/2W 至 5W（含 5WS）共 6 档经核实规格，阻值 0.1Ω–43Ω，专为高频脉冲与开关电源吸收电路打造。",
      highlights: [
        ["01 · 低寄生电感结构", "高频与脉冲响应稳定", "无感绕线有效抑制高频感抗与振铃，适合开关电源、通讯脉冲与高频测试负载。"],
        ["02 · 紧凑 5WS 机身", "3W 与 5WS 共用 Φ6.5×18 mm", "在受限安装空间内实现更高瞬态功率承载，全部 6 档标称精度 ±5% (J)。"],
        ["03 · 阻燃防护与编带", "支持 2.5× 短时过载", "阻燃漆层防护并经内部 LCR 与过载仪器核验，支持 T 型编带、B/P 散装及按图成型。"]
      ]
    },
    rxm: {
      title: "RXM 线绕型晶圆 MELF 电阻器",
      lead: "黑漆双金属端帽圆柱贴片（MELF）绕线结构，覆盖 0207 / 0309 / 0410 / 0411 四种封装，阻值 1Ω–100Ω，工作温度 −55°C 至 +275°C，通过 UL1412 不燃性测试。",
      highlights: [
        ["01 · UL1412 安规不燃", "充电器与驱动电源优选", "在异常过载工况下具备可靠不燃保护特性，广泛用于快充适配器、电源板与 LED 驱动。"],
        ["02 · 宽温工作区间", "−55°C 至 +275°C", "70°C 以下满额输出、线性降额至 +275°C，远高于普通厚膜贴片电阻的耐热上限。"],
        ["03 · SMT 压纹载带", "0207–0411 卷盘上料", "支持 F ±1% / G ±2% / J ±5% 多档精度，压纹载带卷盘包装直接适配高速 SMT 贴片线。"]
      ]
    },
    cr: {
      title: "CR 水泥大功率 / 无感水泥电阻器",
      lead: "符合 RoHS 的矩形陶瓷水泥外壳电阻器，提供 CR-L 轴向（1W–40W）与 CR-M 立式（2W–10W）两种形态，可选绕线芯（±300 ppm/°C）或膜芯（±700 ppm/°C）。",
      highlights: [
        ["01 · 1W–40W 宽功率覆盖", "CR-L 卧式与 CR-M 立式", "CR-L 覆盖 1/2/3/5/7/10/15/20/30/40W 共 10 档，CR-M 覆盖 2–10W（10W 可选窄/宽壳）。"],
        ["02 · 明确环温评估边界", "70°C 与 25°C 分界规则", "1W–10W 按 70°C 环温标定，15W 及以上按 25°C 环温标定，便于工程师准确核算散热余量。"],
        ["03 · 双芯体与无感选项", "0.1Ω–330kΩ 灵活选配", "低阻段用合金绕线芯，中高阻段用金属氧化膜芯，并可按需定制无感水泥结构。"]
      ]
    },
    forming: {
      title: "OEM 引脚成型、绝缘套管与自动编带加工",
      lead: "佛山顺德智富园工厂配置 24 台专业成型加工机（卧式 5、立式散装 5、立式编带 3、手摇 3、套管成型 8），按图纸与产线节拍提供一站式二次加工与包装交付。",
      highlights: [
        ["01 · M / F / FK 引脚成型", "直配 PCB 孔距与限高", "覆盖 M 卧式（参考跨距 M12.5/15/20/22.5）、F 立式、FK 带内折防倾倒立式及青蛙腿成型。"],
        ["02 · 8 台套管专机", "散装 / T52 / F 型套管", "在电阻本体与引线外加装绝缘套管，提升高压爬电距离与机械抗震防护。"],
        ["03 · 全形态自动上料", "B/P 散装 · T 轴向 · FBT 立式", "按客户插装设备提供 B/P 盒装、T 型轴向编带、FBT 立式编带及 RXM 压纹载带卷盘。"]
      ]
    }
  },
  en: {
    cf: {
      title: "CF / RT Carbon Film Resistor",
      lead: "Proven general-purpose axial carbon film series from 1/8W to 5W referencing GB/T 5729-2003, rated −55°C to +125°C (derating above 70°C) for dependable volume production.",
      highlights: [
        ["01 · COST EFFICIENCY", "Broad 1Ω–10MΩ Coverage", "Spans 1/8W–5W power ratings and wide resistance values for high-volume appliances and general circuits."],
        ["02 · STANDARD TOLERANCES", "GB/T 5729-2003 Reference", "Typical axial tolerances ΦD ±0.5 / L ±1.5 / I ±2 / Φd ±0.05 mm ensure smooth auto-insertion."],
        ["03 · LINE-READY DELIVERY", "Bulk, Taped & Custom Bends", "Supplied in T axial tape-and-ammo or B/P bulk boxes, with optional M/F/FK forming and sleeving."]
      ]
    },
    mf: {
      title: "MF / RJ Precision Metal Film Resistor",
      lead: "Cobalt-blue precision metal film resistors trimmed on 40 grooving machines for ±1% tolerance, ±100 ppm/°C TCR and low current noise across 1/8W–3W with FBT radial taping.",
      highlights: [
        ["01 · PRECISION STABILITY", "±1% & ±100 ppm/°C TCR", "Vacuum-deposited metal film and helical grooving deliver tight stability for metering and sensing."],
        ["02 · LOW CURRENT NOISE", "Clean Signal Conditioning", "Significantly lower excess noise and long-term drift than carbon film for analog and telecom stages."],
        ["03 · VERTICAL AUTO-INSERT", "FBT Radial Taping Option", "Selected sizes (1/2W(1WS)–3W(5WS)) ship in FBT vertical radial tape to maximize PCB density."]
      ]
    },
    mof: {
      title: "MOF / RY Metal Oxide Film Resistor",
      lead: "Flame-retardant inorganic coated metal oxide film resistors covering 1/4W to 5W (including miniature WS sizes) and 0.1Ω–560kΩ for high-heat and pulse-load circuits.",
      highlights: [
        ["01 · THERMAL & PULSE", "Built for Thermal Shock", "Metal oxide film with flame-retardant coating handles snubber, SMPS and lighting thermal stress."],
        ["02 · MINIATURE WS SIZES", "Compact Board Footprint", "Available in both standard and miniature WS bodies to save PCB area without sacrificing dissipation."],
        ["03 · DUAL TOLERANCE", "±2% (G) / ±5% (J) · ±350 ppm", "Consistent ±350 ppm/°C TCR with T axial tape, B/P bulk and drawing-based lead forming."]
      ]
    },
    ri40: {
      title: "RI40 / MG High-Voltage Metal Glaze Resistor",
      lead: "High-voltage metal glaze resistors rated up to 5000V working voltage and 10 kV lightning surge across 10kΩ–1000MΩ (custom up to 10GΩ)—direct drop-in alternative to Vishay VR25/VR37/VR68, TE HVR, and Ohmite MOX.",
      highlights: [
        ["01 · 5000V & 10 kV SURGE", "In-House 10 kV Lab Verified", "Thick metal-glaze resistive film withstands repetitive high-voltage pulses in bleeders, surge arrestors, and medical/HV dividers."],
        ["02 · ULTRA-WIDE OHMIC RANGE", "10kΩ–1000MΩ Standard", "Covers 1/4W to 5W ratings with stable voltage coefficient and flameproof pink/grey lacquer protection."],
        ["03 · SHORT-LEAD ALTERNATIVE", "Replaces Vishay VR37 & Ohmite MOX", "Direct Foshan Shunde factory supply eliminates 16–26 week European HV resistor lead times, with T52/T63 ammo and custom forming."]
      ]
    },
    knp: {
      title: "KNP / RX21 Flame-Retardant Wirewound Resistor",
      lead: "Alloy resistance wire wound on ceramic cores with flame-retardant lacquer across 1/4W–5W (incl. WS) and 0.1Ω–2.2kΩ, rated 350V (1/4W–2W) to 500V (3W–5W) insulation.",
      highlights: [
        ["01 · CLEAR DIELECTRIC TIERS", "350V / 500V Insulation", "Rated 350V (1/4W–2W) and 500V (3W–5W), backed by UL wirewound safety approval and 2.5× overload testing."],
        ["02 · 3-BAND TCR SPEC", "Transparent Drift Boundaries", "±300 ppm/°C at R≥10Ω, ±500 ppm/°C at 5Ω<R<10Ω, and per acknowledgement below 5Ω."],
        ["03 · 110 WINDING UNITS", "Dedicated Factory Scale", "Backed by 110 winding machines (incl. 8 leadless single-head) and 8 power-graded coating lines."]
      ]
    },
    nknp: {
      title: "NKNP Non-Inductive Wirewound Resistor",
      lead: "Low-inductance non-inductive alloy winding across 6 verified power tiers from 1/2W to 5W (incl. 5WS) and 0.1Ω–43Ω for high-frequency, pulse and SMPS snubber stages.",
      highlights: [
        ["01 · LOW INDUCTANCE", "High-Frequency Pulse Ready", "Non-inductive winding minimizes parasitic inductance and ringing in fast-switching circuits."],
        ["02 · COMPACT 5WS BODY", "3W & 5WS Share Φ6.5×18 mm", "Higher transient dissipation in compact space; all 6 verified sizes rated ±5% (J) nominal."],
        ["03 · LAB VERIFIED", "LCR & 2.5× Overload Tested", "Flame-retardant lacquer verified via in-house LCR bridge and overload rigs; T tape or B/P bulk."]
      ]
    },
    rxm: {
      title: "RXM Wirewound MELF Resistor (UL1412)",
      lead: "Black-lacquer dual metal-cap cylindrical wirewound MELF resistors in 0207, 0309, 0410 and 0411 packages across 1Ω–100Ω, rated −55°C to +275°C with UL1412 non-flammability testing.",
      highlights: [
        ["01 · UL1412 SAFETY", "Non-Flammable Protection", "Tested to UL1412 for safe open/non-flammable behavior in compact chargers, SMPS and LED drivers."],
        ["02 · WIDE THERMAL RANGE", "−55°C to +275°C Operation", "Full rated load up to 70°C with linear derating to +275°C—far above standard thick-film chips."],
        ["03 · SMT REEL PACKAGING", "Embossed Carrier Tape", "Available in F ±1%, G ±2% and J ±5% tolerances on embossed carrier reels for pick-and-place lines."]
      ]
    },
    cr: {
      title: "CR Cement Power & Non-Inductive Resistor",
      lead: "RoHS-compliant rectangular ceramic cement resistors in CR-L axial (1W–40W) and CR-M vertical (2W–10W) formats, with wirewound (±300 ppm/°C) or film (±700 ppm/°C) cores.",
      highlights: [
        ["01 · 1W TO 40W COVERAGE", "CR-L Axial & CR-M Vertical", "CR-L spans 10 ratings (1–40W); CR-M spans 2–10W with narrow or wide 10W body options."],
        ["02 · EXPLICIT AMBIENT RULE", "70°C vs. 25°C Split", "1W–10W rated at 70°C ambient while 15W+ is rated at 25°C ambient for accurate thermal margining."],
        ["03 · DUAL CORE OPTIONS", "0.1Ω–330kΩ + Non-Inductive", "Wirewound core for low ohms, metal oxide film core for higher ohms, plus non-inductive builds."]
      ]
    },
    forming: {
      title: "OEM Lead Forming, Sleeving & Auto-Insertion Taping",
      lead: "Our Foshan Shunde plant operates 24 dedicated forming machines (5 horizontal, 5 vertical bulk, 3 vertical taped, 3 manual, 8 sleeving) for drawing-based secondary processing.",
      highlights: [
        ["01 · M / F / FK BENDING", "Exact PCB Pitch & Height", "M horizontal (M12.5/15/20/22.5 ref), F vertical, FK inner-kink anti-tilt, and frog-leg forming."],
        ["02 · 8 SLEEVING UNITS", "Bulk, T52 & F-Type Sleeves", "Added insulating sleeving increases creepage distance and mechanical protection in compact builds."],
        ["03 · LINE-READY PACKING", "B/P Bulk · T Axial · FBT Radial", "Delivered in B/P boxes, T axial ammo tape, FBT vertical radial tape, or RXM embossed carrier reels."]
      ]
    }
  }
};
