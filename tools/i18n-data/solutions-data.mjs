/**
 * Industry Application Solutions (5 dedicated pages x 9 languages = 45 pages)
 * + Interactive Engineering Tools & Global Cross-Reference data (9 pages).
 */

export const SOLUTION_SLUGS = ["smps", "ev-drives", "led-lighting", "audio-hifi", "appliances"];

export const SOLUTIONS_NAV = {
  zh: {
    label: "应用方案",
    toolsMenu: ["tech-tools", "在线选型工具", "降额计算器、色环解码与品牌替代"],
    items: [
      ["sol-smps", "开关电源与快充适配器", "输入抗浪涌 KNP/RXM · RCD 吸收 MOF"],
      ["sol-ev-drives", "充电桩与工业变频驱动", "母线预充制动 CR 水泥 · 高压绕线"],
      ["sol-led-lighting", "LED 驱动与工业照明", "UL1412 贴片 RXM · 阻燃氧化膜 MOF"],
      ["sol-audio-hifi", "功放与专业音响分频", "NKNP 无感绕线 · MF 低噪精密金属膜"],
      ["sol-appliances", "智能家电与计量电表", "FBT 立式编带 · FK 防倾倒自动化插件"]
    ]
  },
  en: {
    label: "Solutions",
    toolsMenu: ["tech-tools", "Engineering Tools", "Derating calc, color decoder & cross-ref"],
    items: [
      ["sol-smps", "SMPS & Fast Chargers", "AC surge KNP/RXM · Flyback RCD MOF"],
      ["sol-ev-drives", "EV Chargers & Motor Drives", "Pre-charge & braking CR Cement · KNP"],
      ["sol-led-lighting", "LED Drivers & Lighting", "UL1412 SMT RXM · Flameproof MOF WS"],
      ["sol-audio-hifi", "Audio & Power Amplifiers", "Zero-inductance NKNP · Low-noise MF"],
      ["sol-appliances", "Smart Appliances & Meters", "FBT radial tape · FK anti-tilt forming"]
    ]
  },
  pt: {
    label: "Soluções",
    toolsMenu: ["tech-tools", "Ferramentas Online", "Derating, código de cores e equivalência"],
    items: [
      ["sol-smps", "Fontes SMPS e Carregadores", "Surto AC KNP/RXM · Snubber RCD MOF"],
      ["sol-ev-drives", "Carregadores EV e Inversores", "Pré-carga e frenagem CR Cimento · KNP"],
      ["sol-led-lighting", "Drivers LED e Iluminação", "SMT UL1412 RXM · MOF antichama"],
      ["sol-audio-hifi", "Áudio Hi-Fi e Amplificadores", "NKNP não indutivo · MF baixo ruído"],
      ["sol-appliances", "Eletrodomésticos e Medidores", "Fita radial FBT · Conformação FK"]
    ]
  },
  es: {
    label: "Soluciones",
    toolsMenu: ["tech-tools", "Herramientas Online", "Derating, código de colores y equivalencias"],
    items: [
      ["sol-smps", "Fuentes SMPS y Cargadores", "Sobretensión KNP/RXM · Snubber MOF"],
      ["sol-ev-drives", "Cargadores EV e Inversores", "Precarga y frenado CR Cemento · KNP"],
      ["sol-led-lighting", "Drivers LED e Iluminación", "SMT UL1412 RXM · MOF ignífugo"],
      ["sol-audio-hifi", "Audio Hi-Fi y Amplificadores", "NKNP no inductivo · MF bajo ruido"],
      ["sol-appliances", "Electrodomésticos y Medidores", "Cinta radial FBT · Doblado FK"]
    ]
  },
  fr: {
    label: "Solutions",
    toolsMenu: ["tech-tools", "Outils d'Ingénierie", "Déclassement, code couleurs & équivalences"],
    items: [
      ["sol-smps", "Alimentations SMPS & Chargeurs", "Surtension KNP/RXM · Snubber RCD MOF"],
      ["sol-ev-drives", "Bornes EV & Variateurs", "Précharge et freinage CR Ciment · KNP"],
      ["sol-led-lighting", "Drivers LED & Éclairage", "CMS UL1412 RXM · MOF ignifuge"],
      ["sol-audio-hifi", "Audio Hi-Fi & Amplificateurs", "NKNP non inductif · MF faible bruit"],
      ["sol-appliances", "Électroménager & Compteurs", "Bande radiale FBT · Cambrage FK"]
    ]
  },
  ar: {
    label: "الحلول",
    toolsMenu: ["tech-tools", "أدوات الهندسة التفاعلية", "حاسبة خفض القدرة وشفرة الألوان والبدائل"],
    items: [
      ["sol-smps", "مصادر الطاقة SMPS والشواحن", "حماية اندفاع KNP/RXM ومخمد MOF"],
      ["sol-ev-drives", "شواحن السيارات EV ومحركات التردد", "شحن مسبق وكبح CR الإسمنتية و KNP"],
      ["sol-led-lighting", "مشغلات LED والإضاءة الصناعية", "مقاومات RXM UL1412 و MOF المقاومة للهب"],
      ["sol-audio-hifi", "أنظمة الصوت ومضخمات القدرة", "مقاومات NKNP اللا حثية و MF دقيقة"],
      ["sol-appliances", "الأجهزة المنزلية والعدادات الذكية", "شريط FBT الآلي وتشكيل أرجل FK"]
    ]
  },
  ru: {
    label: "Решения",
    toolsMenu: ["tech-tools", "Инженерные калькуляторы", "Дерейтинг, цветокод и таблица аналогов"],
    items: [
      ["sol-smps", "Импульсные БП и зарядные", "Защита от импульсов KNP/RXM · RCD MOF"],
      ["sol-ev-drives", "Зарядные станции EV и приводы", "Предзаряд и торможение CR · KNP"],
      ["sol-led-lighting", "LED-драйверы и освещение", "SMT UL1412 RXM · огнестойкие MOF"],
      ["sol-audio-hifi", "Hi-Fi аудио и усилители", "Безындуктивные NKNP · малошумные MF"],
      ["sol-appliances", "Бытовая техника и счётчики", "Радиальная лента FBT · формовка FK"]
    ]
  },
  ko: {
    label: "솔루션",
    toolsMenu: ["tech-tools", "온라인 엔지니어링 툴", "디레이팅 계산기·색띠 해독·교차 대체"],
    items: [
      ["sol-smps", "SMPS 및 고속 충전기", "입력 서지 KNP/RXM · RCD 스너버 MOF"],
      ["sol-ev-drives", "EV 충전기 및 인버터 구동", "프리차지·제동 CR 시멘트 · KNP"],
      ["sol-led-lighting", "LED 드라이버 및 조명", "UL1412 SMT RXM · 난연 MOF WS"],
      ["sol-audio-hifi", "오디오 및 앰프 크로스오버", "무유도 NKNP · 저잡음 정밀 MF"],
      ["sol-appliances", "스마트 가전 및 전력량계", "FBT 라디얼 테이핑 · FK 기립 성형"]
    ]
  },
  ja: {
    label: "ソリューション",
    toolsMenu: ["tech-tools", "オンライン設計ツール", "ディレーティング計算・色帯解読・代替検索"],
    items: [
      ["sol-smps", "スイッチング電源・急速充電器", "入力サージ KNP/RXM・RCD吸収 MOF"],
      ["sol-ev-drives", "EV充電器・インバータ駆動", "プリチャージ・制動 CRセメント・KNP"],
      ["sol-led-lighting", "LEDドライバ・産業照明", "UL1412 SMT RXM・不燃 MOF WS"],
      ["sol-audio-hifi", "オーディオ・パワーアンプ", "無誘導 NKNP・低雑音精密 MF"],
      ["sol-appliances", "スマート家電・電力量計", "FBTラジアルテーピング・FKフォーミング"]
    ]
  }
};

export const SOLUTIONS_CONTENT = {
  smps: {
    banner: "studio-smps-board.webp",
    title: { zh: "开关电源与快充适配器解决方案", en: "SMPS & Fast Charger Resistor Solutions" },
    lead: {
      zh: "覆盖 AC 输入抗雷击浪涌、反激 RCD 缓冲吸收、高压母线泄放与精密电压反馈四大关键回路，助力适配器、PC/服务器电源与氮化镓快充一次通过安规与可靠性测试。",
      en: "Complete resistor BOM architecture covering AC input surge limiting, flyback RCD snubbing, HV bus bleeding, and ±1% feedback regulation for adapters, GaN chargers, and industrial SMPS."
    },
    roles: {
      zh: [
        ["01 · AC 输入限流与抗雷击", "KNP 绕线 / RXM 贴片 MELF", "吸收 1.2/50μs 雷击冲击与上电大电容浪涌，异常短路时按 UL 1412 安全无明火开路。"],
        ["02 · 反激 RCD 吸收回路", "MOF / RY 阻燃金属氧化膜", "承受高频开关尖峰与持续高温，灰漆阻燃涂覆与 500V–750V 耐压保护 MOSFET 漏极。"],
        ["03 · 次级精密反馈分压", "MF / RJ ±1% 精密金属膜", "±100 ppm/°C 低温漂保障 TL431 与光耦采样环路在全温区输出电压高度稳定。"]
      ],
      en: [
        ["01 · AC Input Surge & Fusing", "KNP Wirewound / RXM MELF", "Absorbs 1.2/50μs lightning surge and bulk-cap inrush while opening flameproof per UL 1412."],
        ["02 · Flyback RCD Snubber", "MOF / RY Flameproof Oxide", "Withstands continuous HF switching spikes and 500V–750V working voltage across primary MOSFETs."],
        ["03 · Precision Feedback Divider", "MF / RJ ±1% Metal Film", "±100 ppm/°C TCR keeps secondary voltage regulation tight across ambient temperature swings."]
      ]
    },
    bomHeads: {
      zh: ["电路位置", "推荐华星系列", "常用功率与阻值", "核心工程价值"],
      en: ["Circuit Position", "Recommended Series", "Typical Rating", "Engineering Value"]
    },
    bomRows: [
      ["AC Input Inrush / Surge", "knp", "KNP / RX21", "1W–3W · 1Ω–22Ω", "高热容合金丝抗雷击，可选阻燃绝缘套管", "High thermal mass surge wire + optional flameproof sleeve"],
      ["SMT Compact Surge Input", "rxm", "RXM MELF (UL1412)", "0309 / 0410 · 1Ω–47Ω", "全自动贴片回流焊，−55~+275°C 不燃认证", "Automated SMT reflow, −55 to +275°C UL 1412 flameproof"],
      ["Flyback RCD Snubber", "mof", "MOF / RY (WS)", "1WS–3WS · 10kΩ–220kΩ", "高频低感、耐高温阻燃，WS 封装省空间", "Flameproof oxide for HF snubbing; WS saves PCB area"],
      ["X-Cap Bleeder & Startup", "cf", "CF / RT Carbon", "1/2W–1W · 100kΩ–2.2MΩ", "高耐压 350V–500V，批量成本最优", "350V–500V working voltage at lowest BOM cost"],
      ["Feedback Voltage Divider", "mf", "MF / RJ Metal Film", "1/4W–1/2W · ±1% E96", "±100 ppm/°C 低噪声，支持 FBT 立式编带", "±100 ppm/°C low noise; FBT radial ammo available"]
    ]
  },
  "ev-drives": {
    banner: "studio-ev-power.webp",
    title: { zh: "新能源充电桩、储能与工业变频驱动方案", en: "EV Chargers, Storage & Motor Drive Solutions" },
    lead: {
      zh: "针对高能量母线预充、伺服电机刹车制动泄放及高压电流采样场景，提供 1W 至 40W 陶瓷水泥电阻与高耐压阻燃绕线方案。",
      en: "High-energy ceramic cement (1W–40W) and flameproof wirewound resistors engineered for DC-bus pre-charge, motor braking energy dump, and rugged industrial power conversion."
    },
    roles: {
      zh: [
        ["01 · 母线大电容预充限流", "CR-L / CR-M 水泥电阻 (5–40W)", "高热容氧化铝瓷壳配合合金线绕芯，轻松承受 30–100J 单次预充冲击，保护主继电器触点。"],
        ["02 · 变频器刹车能量泄放", "CR-L 15W–40W 大功率卧式", "抗工业震动与 250°C 高温，适合伺服与变频器制动回路连续脉冲能量耗散。"],
        ["03 · 高频驱动电流采样", "NKNP 无感绕线 (1–5W)", "消除寄生电感尖峰，保护 IGBT / SiC 驱动芯片过流检测不误动作。"]
      ],
      en: [
        ["01 · DC-Bus Pre-Charge Limiting", "CR-L / CR-M Cement (5–40W)", "High thermal mass ceramic housing absorbs 30–100J pre-charge pulses to protect main contactors."],
        ["02 · Inverter Braking Dump", "CR-L 15W–40W Axial", "Vibration-resistant ceramic encapsulation rated to 250°C for continuous braking energy dissipation."],
        ["03 · HF Current Sensing", "NKNP Non-Inductive (1–5W)", "Ayrton-Perry zero-inductance winding prevents false OCP trips on fast IGBT/SiC switching edges."]
      ]
    },
    bomHeads: {
      zh: ["电路位置", "推荐华星系列", "常用功率与阻值", "核心工程价值"],
      en: ["Circuit Position", "Recommended Series", "Typical Rating", "Engineering Value"]
    },
    bomRows: [
      ["DC-Bus Pre-Charge", "cr", "CR-L / CR-M Cement", "5W–20W · 10Ω–100Ω", "大热容瓷壳密封，抗多次上电冲击不断路", "High-mass ceramic enclosure survives repeated inrush"],
      ["Servo Braking / Dummy Load", "cr", "CR-L High-Power", "15W–40W · 5Ω–220Ω", "卧式低重心抗震，持续散热稳定", "Low-profile axial vibration resistance up to 40W"],
      ["Aux Power Surge Limiting", "knp", "KNP / RX21", "2W–5W · 1Ω–47Ω", "500V 绝缘耐压，可加装耐高温硅胶玻纤套管", "500V insulation + optional 200°C fiberglass sleeving"],
      ["IGBT/MOSFET Current Sense", "nknp", "NKNP Non-Inductive", "1W–5W · 0.1Ω–2.2Ω", "双向反绕极低残余电感，高频无振铃", "Bifilar non-inductive core eliminates switching ringing"],
      ["HV Bus Voltage Balancing", "mof", "MOF / RY Oxide", "2W–5W · 47kΩ–470kΩ", "高阻高压耐热，均压泄放安全不燃", "High-ohm HV bleeder with flameproof coating"]
    ]
  },
  "led-lighting": {
    banner: "studio-led-melf.webp",
    title: { zh: "LED 驱动电源与工业照明解决方案", en: "LED Driver & Industrial Lighting Solutions" },
    lead: {
      zh: "针对户外路灯、工矿灯与商业球泡驱动板的高温密闭、雷击浪涌与超窄长条 PCB 空间挑战，提供全自动贴片 RXM 与阻燃 MOF/KNP 组合方案。",
      en: "Engineered for sealed high-ambient lighting enclosures, lightning surge endurance, and slim driver PCBs using UL 1412 SMT RXM MELF and miniaturized flameproof MOF/KNP resistors."
    },
    roles: {
      zh: [
        ["01 · 全自动 SMT 防雷输入", "RXM 0207 / 0309 / 0410", "免人工插件，在紧凑灯板内实现 275°C 耐温上限与 UL 1412 阻燃安全熔断。"],
        ["02 · 高温密闭腔体泄放", "MOF WS 小型化氧化膜", "在 85°C–105°C 密闭铝壳驱动器内保持高功率裕量，不燃漆层杜绝过载起火风险。"],
        ["03 · 窄板立式成型插件", "FK 防倾倒 / FBT 立式编带", "通过立式支架抬高电阻本体远离驱动板，改善散热并缩减横向占板尺寸。"]
      ],
      en: [
        ["01 · Automated SMT Surge Input", "RXM 0207 / 0309 / 0410", "Eliminates manual insertion while delivering +275°C max rating and UL 1412 flameproof fusing."],
        ["02 · Sealed High-Temp Bleeder", "MOF WS Mini Oxide", "Maintains strong derating headroom inside 85–105°C sealed LED driver housings."],
        ["03 · Slim-PCB Vertical Forming", "FK Standoff / FBT Radial", "Elevates hot resistor bodies off slim driver boards while minimizing horizontal footprint."]
      ]
    },
    bomHeads: {
      zh: ["电路位置", "推荐华星系列", "常用功率与阻值", "核心工程价值"],
      en: ["Circuit Position", "Recommended Series", "Typical Rating", "Engineering Value"]
    },
    bomRows: [
      ["SMT Fusible Input Protection", "rxm", "RXM MELF (UL1412)", "0207–0411 · 4.7Ω–47Ω", "压纹载带自动贴装，通过 UL 1412 不燃试验", "SMT carrier reel; verified UL 1412 flameproof"],
      ["Outdoor Streetlight Surge", "knp", "KNP / RX21", "1W–3W · 2.2Ω–22Ω", "优异 1.2/50μs 抗雷击浪涌性能", "Superior 1.2/50μs lightning surge resilience"],
      ["Primary Snubber & Bleeder", "mof", "MOF / RY (WS)", "1WS–2WS · 10kΩ–330kΩ", "235°C 上限温度，密闭灯壳长寿命", "235°C upper temp for sealed enclosures"],
      ["Constant-Current Reference", "mf", "MF / RJ Metal Film", "1/4W–1/2W · ±1%", "精准设定恒流输出基准，光效一致", "Tight ±1% current-regulation reference"],
      ["Custom Standoff Forming", "forming", "FK / FBT Forming", "Pitch 5.0–15.0mm", "防贴板烤焦 PCB，适配自动立插机", "Anti-scorch elevation + radial auto-insertion"]
    ]
  },
  "audio-hifi": {
    banner: "studio-audio-amp.webp",
    title: { zh: "专业功放与高保真音响分频解决方案", en: "Hi-Fi Audio & Power Amplifier Solutions" },
    lead: {
      zh: "音频功率放大器与无源音箱分频器对寄生电感、电流噪声与热稳定性极为敏感。华星 NKNP 无感绕线与 MF 低噪声金属膜助力还原纯净声场。",
      en: "Power amplifiers and passive loudspeaker crossovers demand near-zero inductance, ultra-low current noise, and thermal stability—delivered by NKNP non-inductive wirewound and MF metal film."
    },
    roles: {
      zh: [
        ["01 · 分频器与功放发射极", "NKNP 无感绕线 (0.1–43Ω)", "Ayrton-Perry 双向反绕消除感抗，确保 20Hz–20kHz 全频段阻抗平直、零高频相移。"],
        ["02 · 前级低噪声信号通路", "MF / RJ ±1% 精密金属膜", "真空溅射合金膜电流噪声极低，显著降低功放本底底噪并保证左右声道对称增益。"],
        ["03 · 大功率分频衰减网络", "CR-L 5W–20W 水泥电阻", "高功率承载与耐大动态音箱振动，适合专业舞台音箱与低音分频器衰减支路。"]
      ],
      en: [
        ["01 · Crossovers & Emitter Degeneration", "NKNP Non-Inductive (0.1–43Ω)", "Ayrton-Perry bifilar winding eliminates inductance for flat 20Hz–20kHz phase response."],
        ["02 · Low-Noise Pre-Amp Signal Path", "MF / RJ ±1% Metal Film", "Vacuum-sputtered NiCr film minimizes noise floor and maintains L/R channel gain matching."],
        ["03 · High-Power Speaker Attenuation", "CR-L 5W–20W Cement", "Handles dynamic acoustic power peaks and cabinet vibration in pro-audio speaker networks."]
      ]
    },
    bomHeads: {
      zh: ["电路位置", "推荐华星系列", "常用功率与阻值", "核心工程价值"],
      en: ["Circuit Position", "Recommended Series", "Typical Rating", "Engineering Value"]
    },
    bomRows: [
      ["Class-AB Emitter Ballast", "nknp", "NKNP Non-Inductive", "2W–5W · 0.1Ω–0.47Ω", "无感纯阻特性，杜绝功放高频自激振荡", "Pure resistive load prevents HF amplifier oscillation"],
      ["Zobel & Crossover Damping", "nknp", "NKNP Non-Inductive", "3W–5W · 4.7Ω–22Ω", "高频相移极低，还原清澈高音细节", "Minimal HF phase shift for crisp treble fidelity"],
      ["Pre-Amp Gain & Feedback", "mf", "MF / RJ Metal Film", "1/4W–1/2W · ±1%", "±100 ppm/°C 低噪声，左右声道高一致", "Ultra-low current noise and channel matching"],
      ["Pro-Audio Speaker L-Pad", "cr", "CR-L Ceramic Cement", "5W–20W · 2.2Ω–47Ω", "瓷壳防震大热容，应对舞台大动态功率", "Vibration-proof ceramic housing for high SPL peaks"]
    ]
  },
  appliances: {
    banner: "studio-packaging-export.webp",
    title: { zh: "白色家电、智能电表与大批量自动插件方案", en: "Smart Appliances & Metering Auto-Insertion Solutions" },
    lead: {
      zh: "围绕空调、洗衣机、厨电主控板与智能电表的高良率自动化制造需求，将高一致性电阻本体与 T52/FBT 编带、M/F/FK 成型和阻燃套管深度整合。",
      en: "High-volume, zero-jam auto-insertion resistor supply for white goods and smart meters—integrating consistent resistor bodies with T52/FBT ammo taping, M/F/FK forming, and safety sleeving."
    },
    roles: {
      zh: [
        ["01 · 卧式与立式自动插件", "T52 轴向 + FBT 5.0mm 编带", "100% 在线电桥自动分选阻值，严控编带累积孔距，大幅降低高速插件机抛料停机率。"],
        ["02 · 波峰焊防倾倒与隔热", "FK 内折脚与青蛙腿支架", "24 台专机成型，精准卡位 PCB 孔距，过波峰焊不歪斜、不浮高、不烤黄主板。"],
        ["03 · 智能电表防雷浪涌", "KNP 绕线 + 绝缘套管", "配合 1.2/50μs 浪涌试验验证与阻燃套管隔离，保障电表 10 年以上免维护运行。"]
      ],
      en: [
        ["01 · High-Speed Auto-Insertion", "T52 Axial + FBT 5.0mm Tape", "100% inline Ω sorting and tight cumulative pitch tolerance minimize AI pick-and-insert jams."],
        ["02 · Anti-Tilt Wave Soldering", "FK Kink & Frog-Leg Profiles", "24 dedicated forming units seat parts firmly in PCB holes without tilt, float, or scorching."],
        ["03 · Smart Meter Surge Endurance", "KNP Wirewound + Sleeve", "1.2/50μs surge-verified wirewound builds with safety sleeving for 10+ year meter life."]
      ]
    },
    bomHeads: {
      zh: ["电路位置", "推荐华星系列", "常用功率与阻值", "核心工程价值"],
      en: ["Circuit Position", "Recommended Series", "Typical Rating", "Engineering Value"]
    },
    bomRows: [
      ["MCU Logic & LED Limiting", "cf", "CF / RT Carbon", "1/8W–1/2W · 100Ω–100kΩ", "T52 弹药盒自动插件，大批量降本首选", "T52 ammo tape for lowest high-volume BOM cost"],
      ["Sensor & Power Feedback", "mf", "MF / RJ Metal Film", "1/2W–2W · ±1% FBT", "FBT 立式编带直接上立插机，省占板面积", "FBT radial ammo saves board area on control PCBs"],
      ["Meter / Relay Surge Input", "knp", "KNP / RX21", "1W–3W · 10Ω–100Ω", "抗雷击浪涌 + 可选 F 型阻燃绝缘套管", "Surge-tested + optional F-type flameproof sleeve"],
      ["Custom PCB Lead Forming", "forming", "M / F / FK / Sleeve", "24 In-House Units", "免常规模具费，3–5 天快速出样验证", "Zero NRE on standard pitches; 3–5 day samples"]
    ]
  }
};

export const CROSS_REFERENCE_ROWS = [
  ["Yageo (国巨)", "Yageo", "CFR-25 / CFR-50 / CFR100", "Carbon Film (1/4W–2W)", "cf", "CF / RT", "全系列尺寸兼容，支持 T52 与 M/F/FK 成型", "Drop-in axial compatibility with T52 & M/F/FK forming"],
  ["Yageo (国巨)", "Yageo", "MFR-25 / MFR-50 / MFR100", "Metal Film (±1%, 100ppm)", "mf", "MF / RJ", "±1% / ±100 ppm/°C，支持 FBT 立式编带", "±1% / ±100 ppm/°C precision with FBT radial ammo tape"],
  ["Yageo (国巨)", "Yageo", "RSF / MOF Series", "Metal Oxide Flameproof", "mof", "MOF / RY", "0.1Ω–560kΩ 阻燃涂漆，含 WS 小型化", "0.1Ω–560kΩ flameproof oxide coating including WS mini"],
  ["Yageo (国巨)", "Yageo", "KNP / FKN Series", "Flameproof Wirewound", "knp", "KNP / RX21", "110 台自有绕线机，可选阻燃绝缘套管", "110 in-house winders; optional flameproof safety sleeving"],
  ["Yageo (国巨)", "Yageo", "SQP / SQM Series", "Ceramic Cement (1–40W)", "cr", "CR-L / CR-M", "CR-L 卧式 1–40W / CR-M 立式 2–10W", "CR-L axial 1–40W and CR-M vertical 2–10W ceramic"],
  ["Vishay (威世)", "Vishay", "PR01 / PR02 / PR03", "Power Metal Film (1–3W)", "mof", "MOF / RY (WS)", "高耐压阻燃，交期更快、综合成本优", "High-voltage flameproof oxide with faster lead times"],
  ["Vishay (威世)", "Vishay", "AC01 / AC03 / AC05", "Cemented Wirewound", "knp", "KNP / RX21", "高热容抗浪涌绕线，350V/500V 绝缘验证", "High-surge wirewound verified at 350V/500V dielectric"],
  ["Vishay (威世)", "Vishay", "MRS25 / MBA0204", "Precision Metal Film", "mf", "MF / RJ", "±1% 精密阻值，支持 E24/E96 快速刻槽", "±1% precision E24/E96 values with 3–5 day sampling"],
  ["Vishay (威世)", "Vishay", "MMB / MMA MELF", "Cylindrical MELF SMD", "rxm", "RXM MELF", "双帽绕线 UL 1412 不燃，−55~+275°C", "Dual-cap UL 1412 flameproof wirewound, −55 to +275°C"],
  ["KOA Speer", "KOA Speer", "CF1/4 / CF1/2", "Carbon Film Axial", "cf", "CF / RT", "GB/T 5729 规范，支持 T52/散装/成型", "GB/T 5729 & IEC 60115-1 compliant; T52/bulk/formed"],
  ["KOA Speer", "KOA Speer", "MOS1 / MOS2 / MOS3", "Metal Oxide Film", "mof", "MOF / RY", "灰漆不燃涂覆，覆盖 1/4W–5W (WS)", "Inorganic flameproof grey coat from 1/4W to 5W (WS)"],
  ["KOA Speer", "KOA Speer", "BGR / BWR Series", "Ceramic Wirewound", "cr", "CR-L / CR-M", "低阻线绕/高阻皮膜双芯结构，RoHS 合规", "Wirewound/film dual-core cement, full RoHS 2.0"],
  ["RoyalOhm (厚声)", "RoyalOhm", "KNPA / KNPW", "Wirewound / Non-Inductive", "nknp", "KNP / NKNP", "常规与无感绕线全覆盖，支持定制成型", "Standard & non-inductive wirewound + custom forming"],
  ["Stackpole", "Stackpole", "NSP / NS Series", "Non-Inductive Wirewound", "nknp", "NKNP", "Ayrton-Perry 双向反绕，0.1Ω–43Ω 低感", "Ayrton-Perry bifilar non-inductive winding, 0.1Ω–43Ω"]
];
