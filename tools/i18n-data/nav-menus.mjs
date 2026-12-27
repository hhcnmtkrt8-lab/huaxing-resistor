/**
 * Multi-level navigation dropdown definitions & Product Detail UI chrome across all 9 languages.
 */
export const NAV_MENUS = {
  zh: {
    expandAria: "展开子菜单",
    filmGroup: "膜式电阻系列",
    powerGroup: "绕线与大功率",
    oemFootTitle: "OEM 二次加工与包装",
    oemFootSub: "M/F/FK 引脚成型、绝缘套管与自动编带",
    productsItems: {
      cf: ["CF / RT 碳膜电阻器", "1/8W–5W · 1Ω–10MΩ 通用批产"],
      mf: ["MF / RJ 金属膜电阻器", "1/8W–3W · ±1% 低噪声精密"],
      mof: ["MOF / RY 金属氧化膜", "1/4W–5W · 耐热抗脉冲阻燃"],
      ri40: ["RI40 / MG 高压玻璃釉电阻", "最高 5000V · 10 kV 浪涌"],
      knp: ["KNP / RX21 阻燃绕线", "1/4W–5W · 350V/500V 绝缘"],
      nknp: ["NKNP 无感绕线电阻", "1/2W–5W · 高频低寄生电感"],
      rxm: ["RXM 晶圆 MELF 电阻", "0207–0411 · UL1412 贴片"],
      cr: ["CR 水泥大功率电阻", "CR-L 1–40W · CR-M 2–10W"]
    },
    techItems: [
      ["tech-matrix", "八大系列选型总表", "全系列阻值、功率、精度与包装对照"],
      ["tech-knp-cr", "KNP 绝缘与 CR 环温规则", "绕线分档表与水泥大功率降额边界"],
      ["tech-derating", "功率降额曲线与公差", "CF/MF 与 RXM 实测温度降额曲线"],
      ["product-forming", "成型与包装工艺规范", "24 台成型专机与料带编带参数"]
    ],
    qualityItems: [
      ["qual-process", "八步制造与品控流程", "IQC 来料至 OQC 批次全追溯"],
      ["qual-equipment", "核心产线与设备台账", "8 条全自动线 · 110 台绕线机"],
      ["qual-lab", "10 类内部检测实验室", "2.5× 过载、TCR、耐压与雷击浪涌"],
      ["qual-certs", "质量与安规认证", "ISO 9001 · UL · CQC · RoHS/SVHC"]
    ],
    ui: {
      viewDetail: "查看详情",
      quoteBtn: "立即询价此系列",
      requestSheet: "索取承认书 / 样品",
      backCatalog: "返回产品中心",
      specsEyebrow: "ELECTRICAL & MECHANICAL SPECS",
      specsTitle: "核心规格参数",
      highlightsEyebrow: "ENGINEERING HIGHLIGHTS",
      highlightsTitle: "工程结构与应用优势",
      relatedEyebrow: "RELATED SERIES",
      relatedTitle: "关联电阻系列推荐",
      kpiLabels: ["功率 / 规格", "阻值范围", "精度 / 温漂", "包装形态"],
      oemEyebrow: "OEM SECONDARY PROCESSING",
      oemTitle: "引脚成型、绝缘套管与自动插件编带加工",
      oemDesc: "配备 24 台专业成型机（卧式 5、立式散装 5、立式编带 3、手摇 3、套管成型 8），按 PCB 孔距与产线工艺定制 M/F/FK 成型、青蛙腿、T52/F 型绝缘套管与 T/FBT 编带。",
      oemCta: "进入 OEM 加工专页",
      filterAll: "全部系列 (8)"
    }
  },
  en: {
    expandAria: "Toggle submenu",
    filmGroup: "Film Resistor Series",
    powerGroup: "Wirewound & Power",
    oemFootTitle: "OEM Lead Forming & Taping",
    oemFootSub: "M/F/FK bends, insulated sleeving & auto-insert reels",
    productsItems: {
      cf: ["CF / RT Carbon Film", "1/8W–5W · 1Ω–10MΩ general purpose"],
      mf: ["MF / RJ Metal Film", "1/8W–3W · ±1% low-noise precision"],
      mof: ["MOF / RY Metal Oxide", "1/4W–5W · heat & pulse resistant"],
      ri40: ["RI40 / MG High-Voltage Glaze", "Max 5000V · 10 kV Surge"],
      knp: ["KNP / RX21 Wirewound", "1/4W–5W · 350V/500V insulation"],
      nknp: ["NKNP Non-Inductive", "1/2W–5W · low-inductance pulse"],
      rxm: ["RXM Wirewound MELF", "0207–0411 · UL1412 dual-cap"],
      cr: ["CR Cement Power", "CR-L 1–40W · CR-M 2–10W"]
    },
    techItems: [
      ["tech-matrix", "8-Series Spec Matrix", "Side-by-side ratings, TCR & packaging"],
      ["tech-knp-cr", "KNP Insulation & CR Rules", "Wirewound tiers & 70°C/25°C ambient split"],
      ["tech-derating", "Power Derating Curves", "Verified CF/MF and RXM thermal curves"],
      ["product-forming", "Forming & Packaging Guide", "24 forming units, sleeving & tape specs"]
    ],
    qualityItems: [
      ["qual-process", "8-Stage Process Control", "IQC incoming check through OQC release"],
      ["qual-equipment", "Equipment & Capacity", "8 automated lines · 110 winding units"],
      ["qual-lab", "10 In-House Test Systems", "2.5× overload, TCR, surge & solderability"],
      ["qual-certs", "Certifications & RoHS", "ISO 9001 · UL · CQC · RoHS/SVHC"]
    ],
    ui: {
      viewDetail: "View Details",
      quoteBtn: "Request Quote for Series",
      requestSheet: "Request Datasheet / Samples",
      backCatalog: "Back to All Products",
      specsEyebrow: "ELECTRICAL & MECHANICAL SPECS",
      specsTitle: "Key Technical Specifications",
      highlightsEyebrow: "ENGINEERING HIGHLIGHTS",
      highlightsTitle: "Construction & Application Fit",
      relatedEyebrow: "RELATED SERIES",
      relatedTitle: "Explore Adjacent Resistor Families",
      kpiLabels: ["Power / Package", "Resistance Range", "Tolerance / TCR", "Packaging"],
      oemEyebrow: "OEM SECONDARY PROCESSING",
      oemTitle: "Lead Forming, Insulated Sleeving & Auto-Insertion Taping",
      oemDesc: "Backed by 24 dedicated forming machines (5 horizontal, 5 vertical bulk, 3 vertical taped, 3 manual, 8 sleeving) for M/F/FK bends, frog-leg radial profiles, T52/F sleeving and T/FBT taping.",
      oemCta: "Explore OEM Forming Page",
      filterAll: "All Series (8)"
    }
  },
  pt: {
    expandAria: "Abrir submenu",
    filmGroup: "Séries de Filme",
    powerGroup: "Fio Enrolado e Potência",
    oemFootTitle: "Conformação OEM e Fita",
    oemFootSub: "Dobras M/F/FK, tubos isolantes e embalagem automática",
    productsItems: {
      cf: ["CF / RT Filme de Carbono", "1/8W–5W · 1Ω–10MΩ uso geral"],
      mf: ["MF / RJ Filme Metálico", "1/8W–3W · ±1% baixo ruído"],
      mof: ["MOF / RY Óxido Metálico", "1/4W–5W · antichama e surto"],
      ri40: ["RI40 / MG High-Voltage Glaze", "Max 5000V · 10 kV Surge"],
      knp: ["KNP / RX21 Fio Enrolado", "1/4W–5W · isolação 350V/500V"],
      nknp: ["NKNP Não Indutivo", "1/2W–5W · baixa indutância"],
      rxm: ["RXM MELF de Fio", "0207–0411 · UL1412 dupla tampa"],
      cr: ["CR Cimento de Potência", "CR-L 1–40W · CR-M 2–10W"]
    },
    techItems: [
      ["tech-matrix", "Tabela das 8 Séries", "Potência, resistência, TCR e embalagem"],
      ["tech-knp-cr", "Isolação KNP e Regras CR", "Faixas KNP e regime térmico CR"],
      ["tech-derating", "Curvas de Derating", "Curvas verificadas CF/MF e RXM"],
      ["product-forming", "Guia de Conformação", "24 máquinas de dobra, tubo e fita"]
    ],
    qualityItems: [
      ["qual-process", "Processo em 8 Etapas", "Do IQC ao OQC com rastreabilidade"],
      ["qual-equipment", "Parque Fabril", "8 linhas automáticas · 110 enroladeiras"],
      ["qual-lab", "10 Instrumentos de Lab", "Sobrecarga 2,5×, TCR, surto e solda"],
      ["qual-certs", "Certificações e RoHS", "ISO 9001 · UL · CQC · RoHS/SVHC"]
    ],
    ui: {
      viewDetail: "Ver Detalhes",
      quoteBtn: "Cotar Esta Série",
      requestSheet: "Solicitar Datasheet / Amostra",
      backCatalog: "Voltar ao Catálogo",
      specsEyebrow: "ESPECIFICAÇÕES TÉCNICAS",
      specsTitle: "Parâmetros Principais",
      highlightsEyebrow: "DESTAQUES DE ENGENHARIA",
      highlightsTitle: "Construção e Aplicações",
      relatedEyebrow: "SÉRIES RELACIONADAS",
      relatedTitle: "Outras Famílias Recomendadas",
      kpiLabels: ["Potência / Invólucro", "Faixa Ôhmica", "Tolerância / TCR", "Embalagem"],
      oemEyebrow: "PROCESSAMENTO SECUNDÁRIO OEM",
      oemTitle: "Conformação de Terminais, Tubo Isolante e Embalagem em Fita",
      oemDesc: "24 máquinas dedicadas (5 horizontais, 5 verticais a granel, 3 verticais em fita, 3 manuais e 8 de tubo) para dobras M/F/FK, perna de rã, isolação T52/F e fita axial/radial.",
      oemCta: "Ver Página de Conformação OEM",
      filterAll: "Todas (8)"
    }
  },
  es: {
    expandAria: "Desplegar submenú",
    filmGroup: "Series de Película",
    powerGroup: "Bobinadas y Potencia",
    oemFootTitle: "Conformado OEM y Encintado",
    oemFootSub: "Doblado M/F/FK, fundas aislantes y alimentación automática",
    productsItems: {
      cf: ["CF / RT Película de Carbón", "1/8W–5W · 1Ω–10MΩ uso general"],
      mf: ["MF / RJ Película Metálica", "1/8W–3W · ±1% bajo ruido"],
      mof: ["MOF / RY Óxido Metálico", "1/4W–5W · ignífuga y pulsos"],
      ri40: ["RI40 / MG High-Voltage Glaze", "Max 5000V · 10 kV Surge"],
      knp: ["KNP / RX21 Bobinada", "1/4W–5W · aislamiento 350V/500V"],
      nknp: ["NKNP No Inductiva", "1/2W–5W · baja inductancia"],
      rxm: ["RXM MELF Bobinada", "0207–0411 · UL1412 doble casquillo"],
      cr: ["CR Cementada Potencia", "CR-L 1–40W · CR-M 2–10W"]
    },
    techItems: [
      ["tech-matrix", "Tabla de 8 Series", "Potencia, rango óhmico, TCR y empaque"],
      ["tech-knp-cr", "Aislamiento KNP y Reglas CR", "Niveles KNP y temperatura ambiente CR"],
      ["tech-derating", "Curvas de Derating", "Curvas verificadas CF/MF y RXM"],
      ["product-forming", "Guía de Conformado", "24 conformadoras, fundas y encintado"]
    ],
    qualityItems: [
      ["qual-process", "Proceso en 8 Etapas", "Trazabilidad completa de IQC a OQC"],
      ["qual-equipment", "Parque de Maquinaria", "8 líneas automáticas · 110 bobinadoras"],
      ["qual-lab", "10 Equipos de Laboratorio", "Sobrecarga 2,5×, TCR, impulso y soldadura"],
      ["qual-certs", "Certificaciones y RoHS", "ISO 9001 · UL · CQC · RoHS/SVHC"]
    ],
    ui: {
      viewDetail: "Ver Detalles",
      quoteBtn: "Cotizar Esta Serie",
      requestSheet: "Solicitar Ficha / Muestras",
      backCatalog: "Volver al Catálogo",
      specsEyebrow: "ESPECIFICACIONES TÉCNICAS",
      specsTitle: "Parámetros Clave",
      highlightsEyebrow: "VENTAJAS DE INGENIERÍA",
      highlightsTitle: "Construcción y Aplicaciones",
      relatedEyebrow: "SERIES RELACIONADAS",
      relatedTitle: "Explorar Otras Familias",
      kpiLabels: ["Potencia / Formato", "Rango Óhmico", "Tolerancia / TCR", "Empaque"],
      oemEyebrow: "PROCESADO SECUNDARIO OEM",
      oemTitle: "Conformado de Terminales, Fundas Aislantes y Encintado",
      oemDesc: "24 conformadoras dedicadas (5 horizontales, 5 verticales a granel, 3 verticales en cinta, 3 manuales y 8 de funda) para doblado M/F/FK, fundas T52/F y cinta T/FBT.",
      oemCta: "Ver Página de Conformado OEM",
      filterAll: "Todas (8)"
    }
  },
  fr: {
    expandAria: "Ouvrir le sous-menu",
    filmGroup: "Séries à Couche",
    powerGroup: "Bobinées et Puissance",
    oemFootTitle: "Cambrage OEM et Mise en Bande",
    oemFootSub: "Pliage M/F/FK, gainage isolant et bobines automatiques",
    productsItems: {
      cf: ["CF / RT Couche Carbone", "1/8W–5W · 1Ω–10MΩ usage général"],
      mf: ["MF / RJ Couche Métal", "1/8W–3W · ±1% faible bruit"],
      mof: ["MOF / RY Oxyde Métallique", "1/4W–5W · ininflammable"],
      ri40: ["RI40 / MG High-Voltage Glaze", "Max 5000V · 10 kV Surge"],
      knp: ["KNP / RX21 Bobinée", "1/4W–5W · isolement 350V/500V"],
      nknp: ["NKNP Anti-Inductive", "1/2W–5W · faible inductance"],
      rxm: ["RXM MELF Bobinée", "0207–0411 · UL1412 double capot"],
      cr: ["CR Ciment Puissance", "CR-L 1–40W · CR-M 2–10W"]
    },
    techItems: [
      ["tech-matrix", "Tableau des 8 Séries", "Puissance, valeur, TCR et conditionnement"],
      ["tech-knp-cr", "Isolement KNP & Règles CR", "Paliers KNP et déclassement CR"],
      ["tech-derating", "Courbes de Déclassement", "Courbes vérifiées CF/MF et RXM"],
      ["product-forming", "Guide Cambrage & Bande", "24 machines de cambrage et gainage"]
    ],
    qualityItems: [
      ["qual-process", "Processus en 8 Étapes", "Traçabilité complète de l'IQC à l'OQC"],
      ["qual-equipment", "Parc Industriel", "8 lignes auto · 110 bobineuses"],
      ["qual-lab", "10 Instruments de Labo", "Surcharge 2,5×, TCR, choc et soudure"],
      ["qual-certs", "Certifications & RoHS", "ISO 9001 · UL · CQC · RoHS/SVHC"]
    ],
    ui: {
      viewDetail: "Voir la Fiche",
      quoteBtn: "Devis pour Cette Série",
      requestSheet: "Demander Fiche / Échantillons",
      backCatalog: "Retour au Catalogue",
      specsEyebrow: "SPÉCIFICATIONS TECHNIQUES",
      specsTitle: "Paramètres Principaux",
      highlightsEyebrow: "POINTS CLÉS INGÉNIERIE",
      highlightsTitle: "Construction et Applications",
      relatedEyebrow: "SÉRIES ASSOCIÉES",
      relatedTitle: "Autres Familles de Résistances",
      kpiLabels: ["Puissance / Format", "Plage Ohmique", "Tolérance / TCR", "Conditionnement"],
      oemEyebrow: "FAÇONNAGE SECONDAIRE OEM",
      oemTitle: "Cambrage des Sorties, Gainage Isolant et Mise en Bande",
      oemDesc: "24 machines dédiées (5 horizontales, 5 verticales vrac, 3 verticales bande, 3 manuelles, 8 gainage) pour pliages M/F/FK, gaines T52/F et bandes T/FBT.",
      oemCta: "Voir la Page Cambrage OEM",
      filterAll: "Toutes (8)"
    }
  },
  ar: {
    expandAria: "فتح القائمة الفرعية",
    filmGroup: "سلاسل مقاومات الفيلم",
    powerGroup: "السلكية والقدرة العالية",
    oemFootTitle: "تشكيل الأطراف والتغليف OEM",
    oemFootSub: "ثني M/F/FK، أنابيب عازلة وتغليف بالشريط الآلي",
    productsItems: {
      cf: ["CF / RT فيلم كربوني", "1/8W–5W · 1Ω–10MΩ استخدام عام"],
      mf: ["MF / RJ فيلم معدني", "1/8W–3W · دقة ±1% ضوضاء منخفضة"],
      mof: ["MOF / RY أكسيد معدني", "1/4W–5W · مقاوم للحرارة والنبضات"],
      ri40: ["RI40 / MG High-Voltage Glaze", "Max 5000V · 10 kV Surge"],
      knp: ["KNP / RX21 سلكية مقاومة للاشتعال", "1/4W–5W · عزل 350V/500V"],
      nknp: ["NKNP سلكية غير حثية", "1/2W–5W · حث طفيلي منخفض"],
      rxm: ["RXM سلكية MELF", "0207–0411 · UL1412 ثنائية الغطاء"],
      cr: ["CR مقاومة إسمنتية", "CR-L 1–40W · CR-M 2–10W"]
    },
    techItems: [
      ["tech-matrix", "جدول السلاسل الثماني", "مقارنة القدرة والمقاومة والتفاوت"],
      ["tech-knp-cr", "عزل KNP وقواعد CR", "شرائح القدرة وحرارة المحيط"],
      ["tech-derating", "منحنيات خفض القدرة", "منحنيات CF/MF وRXM الموثقة"],
      ["product-forming", "دليل التشكيل والتغليف", "24 ماكينة تشكيل وأنابيب وأشرطة"]
    ],
    qualityItems: [
      ["qual-process", "التصنيع في 8 مراحل", "تتبع كامل من IQC حتى OQC"],
      ["qual-equipment", "تجهيزات المصنع", "8 خطوط آلية · 110 ماكينات لفّ"],
      ["qual-lab", "10 أجهزة فحص مخبرية", "زيادة حمل 2.5× وTCR والصدمات"],
      ["qual-certs", "الشهادات والامتثال", "ISO 9001 · UL · CQC · RoHS/SVHC"]
    ],
    ui: {
      viewDetail: "عرض التفاصيل",
      quoteBtn: "طلب سعر لهذه السلسلة",
      requestSheet: "طلب ورقة بيانات / عينات",
      backCatalog: "العودة إلى المنتجات",
      specsEyebrow: "المواصفات الكهربائية والميكانيكية",
      specsTitle: "المعايير الفنية الرئيسية",
      highlightsEyebrow: "مزايا التصميم الهندسي",
      highlightsTitle: "البنية ومجالات الاستخدام",
      relatedEyebrow: "سلاسل ذات صلة",
      relatedTitle: "استكشف سلاسل مقاومات أخرى",
      kpiLabels: ["القدرة / المقاس", "مدى المقاومة", "التفاوت / TCR", "التغليف"],
      oemEyebrow: "خدمات التشكيل والتخصيص OEM",
      oemTitle: "ثني الأطراف، الأنابيب العازلة والتغليف لخطوط الإدخال الآلي",
      oemDesc: "24 ماكينة تشكيل متخصصة (5 أفقية، 5 عمودية سائبة، 3 شريط عمودي، 3 يدوية، 8 أنابيب عازلة) لثني M/F/FK وتغليف T52/F وأشرطة T/FBT.",
      oemCta: "صفحة التشكيل والتغليف OEM",
      filterAll: "الكل (8)"
    }
  },
  ru: {
    expandAria: "Открыть подменю",
    filmGroup: "Плёночные серии",
    powerGroup: "Проволочные и силовые",
    oemFootTitle: "OEM-формовка и лентирование",
    oemFootSub: "Гибка M/F/FK, изоляционные трубки и подача в ленте",
    productsItems: {
      cf: ["CF / RT Углеродистые", "1/8–5 Вт · 1 Ом–10 МОм общего назначения"],
      mf: ["MF / RJ Металлоплёночные", "1/8–3 Вт · ±1% прецизионные"],
      mof: ["MOF / RY Металлооксидные", "1/4–5 Вт · термо- и импульсостойкие"],
      ri40: ["RI40 / MG High-Voltage Glaze", "Max 5000V · 10 kV Surge"],
      knp: ["KNP / RX21 Проволочные", "1/4–5 Вт · изоляция 350В/500В"],
      nknp: ["NKNP Безиндуктивные", "1/2–5 Вт · для ВЧ и импульсов"],
      rxm: ["RXM Проволочные MELF", "0207–0411 · UL1412 цилиндрические"],
      cr: ["CR Цементные мощные", "CR-L 1–40 Вт · CR-M 2–10 Вт"]
    },
    techItems: [
      ["tech-matrix", "Сводная таблица 8 серий", "Мощность, номиналы, допуск и упаковка"],
      ["tech-knp-cr", "Изоляция KNP и нормы CR", "Ступени KNP и правила 70°C / 25°C"],
      ["tech-derating", "Кривые снижения мощности", "Подтверждённые кривые CF/MF и RXM"],
      ["product-forming", "Формовка и упаковка", "24 станка формовки, трубки и ленты"]
    ],
    qualityItems: [
      ["qual-process", "8 этапов производства", "Прослеживаемость от IQC до OQC"],
      ["qual-equipment", "Парк оборудования", "8 автолиний · 110 намоточных станков"],
      ["qual-lab", "10 систем контроля", "Перегрузка 2,5×, ТКС, импульс и пайка"],
      ["qual-certs", "Сертификаты и RoHS", "ISO 9001 · UL · CQC · RoHS/SVHC"]
    ],
    ui: {
      viewDetail: "Подробнее",
      quoteBtn: "Запросить КП на серию",
      requestSheet: "Запросить спецификацию / образцы",
      backCatalog: "Ко всем продуктам",
      specsEyebrow: "ТЕХНИЧЕСКИЕ ХАРАКТЕРИСТИКИ",
      specsTitle: "Основные параметры",
      highlightsEyebrow: "ИНЖЕНЕРНЫЕ ПРЕИМУЩЕСТВА",
      highlightsTitle: "Конструкция и применение",
      relatedEyebrow: "СМЕЖНЫЕ СЕРИИ",
      relatedTitle: "Другие серии резисторов",
      kpiLabels: ["Мощность / Корпус", "Номиналы", "Допуск / ТКС", "Упаковка"],
      oemEyebrow: "OEM-ФОРМОВКА И УПАКОВКА",
      oemTitle: "Формовка выводов, изоляционные трубки и лентирование",
      oemDesc: "24 станка формовки (5 горизонтальных, 5 вертикальных россыпью, 3 в ленту, 3 ручных, 8 для трубок): гибка M/F/FK, трубки T52/F и ленты T/FBT.",
      oemCta: "Страница OEM-формовки",
      filterAll: "Все серии (8)"
    }
  },
  ko: {
    expandAria: "하위 메뉴 열기",
    filmGroup: "피막 저항기 시리즈",
    powerGroup: "권선 및 대용량",
    oemFootTitle: "OEM 리드 포밍 · 테이핑",
    oemFootSub: "M/F/FK 포밍, 절연 슬리브 및 자동삽입 테이핑",
    productsItems: {
      cf: ["CF / RT 탄소피막 저항기", "1/8W–5W · 1Ω–10MΩ 범용 양산"],
      mf: ["MF / RJ 금속피막 저항기", "1/8W–3W · ±1% 저잡음 정밀"],
      mof: ["MOF / RY 금속산화피막", "1/4W–5W · 내열·내펄스 난연"],
      ri40: ["RI40 / MG High-Voltage Glaze", "Max 5000V · 10 kV Surge"],
      knp: ["KNP / RX21 난연 권선", "1/4W–5W · 350V/500V 절연"],
      nknp: ["NKNP 무유도 권선", "1/2W–5W · 고주파 저인덕턴스"],
      rxm: ["RXM 권선 MELF", "0207–0411 · UL1412 이중 캡"],
      cr: ["CR 시멘트 대용량", "CR-L 1–40W · CR-M 2–10W"]
    },
    techItems: [
      ["tech-matrix", "8대 시리즈 사양표", "전력, 저항 범위, 허용오차 및 포장"],
      ["tech-knp-cr", "KNP 절연 · CR 온도 기준", "권선 절연 등급 및 시멘트 주위온도"],
      ["tech-derating", "전력 디레이팅 곡선", "검증된 CF/MF 및 RXM 열 디레이팅"],
      ["product-forming", "포밍 및 포장 가이드", "포밍기 24대, 슬리브 및 테이핑 규격"]
    ],
    qualityItems: [
      ["qual-process", "8단계 제조·품질 공정", "IQC 입고부터 OQC 출하 로트 추적"],
      ["qual-equipment", "핵심 생산 설비 현황", "자동라인 8개 · 권선기 110대"],
      ["qual-lab", "사내 10종 시험 계측실", "2.5배 과부하, TCR, 서지 및 납땜성"],
      ["qual-certs", "품질 및 안전 인증", "ISO 9001 · UL · CQC · RoHS/SVHC"]
    ],
    ui: {
      viewDetail: "상세 보기",
      quoteBtn: "이 시리즈 견적 요청",
      requestSheet: "승인원 / 샘플 요청",
      backCatalog: "제품 목록으로",
      specsEyebrow: "ELECTRICAL & MECHANICAL SPECS",
      specsTitle: "핵심 기술 사양",
      highlightsEyebrow: "ENGINEERING HIGHLIGHTS",
      highlightsTitle: "구조적 특징 및 적용 분야",
      relatedEyebrow: "RELATED SERIES",
      relatedTitle: "관련 저항기 시리즈",
      kpiLabels: ["정격전력 / 규격", "저항 범위", "허용오차 / TCR", "포장 형태"],
      oemEyebrow: "OEM SECONDARY PROCESSING",
      oemTitle: "리드 포밍, 절연 슬리브 및 자동삽입 테이핑 가공",
      oemDesc: "포밍 전용기 24대(수평 5, 수직 벌크 5, 수직 테이핑 3, 수동 3, 슬리브 8)로 M/F/FK 벤딩, 개구리다리, T52/F 절연 슬리브 및 T/FBT 테이핑을 맞춤 공급합니다.",
      oemCta: "OEM 포밍 가공 전용 페이지",
      filterAll: "전체 (8)"
    }
  },
  ja: {
    expandAria: "サブメニューを開く",
    filmGroup: "皮膜抵抗器シリーズ",
    powerGroup: "巻線・大電力シリーズ",
    oemFootTitle: "OEM リード加工・荷姿",
    oemFootSub: "M/F/FK フォーミング、絶縁チューブ・テーピング対応",
    productsItems: {
      cf: ["CF / RT 炭素皮膜抵抗器", "1/8W–5W · 1Ω–10MΩ 汎用標準"],
      mf: ["MF / RJ 金属皮膜抵抗器", "1/8W–3W · ±1% 低雑音高精度"],
      mof: ["MOF / RY 酸化金属皮膜", "1/4W–5W · 耐熱・耐パルス難燃"],
      ri40: ["RI40 / MG High-Voltage Glaze", "Max 5000V · 10 kV Surge"],
      knp: ["KNP / RX21 難燃巻線", "1/4W–5W · 絶縁耐圧 350V/500V"],
      nknp: ["NKNP 無誘導巻線抵抗器", "1/2W–5W · 高周波・低インダクタンス"],
      rxm: ["RXM 巻線 MELF 抵抗器", "0207–0411 · UL1412 両端キャップ"],
      cr: ["CR セメント大電力抵抗器", "CR-L 1–40W · CR-M 2–10W"]
    },
    techItems: [
      ["tech-matrix", "8シリーズ一覧仕様表", "電力・抵抗範囲・精度・荷姿の比較"],
      ["tech-knp-cr", "KNP 耐圧・CR 周囲温度規定", "巻線区分とセメント抵抗の温度条件"],
      ["tech-derating", "負荷軽減曲線・寸法公差", "CF/MF・RXM 検証済みディレーティング"],
      ["product-forming", "フォーミング・荷姿ガイド", "加工機24台・チューブ・テーピング仕様"]
    ],
    qualityItems: [
      ["qual-process", "8工程の製造・品質管理", "IQC受入からOQC出荷までのトレーサビリティ"],
      ["qual-equipment", "主要生産設備・能力", "自動ライン8本・巻線機110台"],
      ["qual-lab", "社内10種試験計測設備", "2.5倍過負荷・TCR・雷サージ・はんだ性"],
      ["qual-certs", "品質・安全・環境認証", "ISO 9001 · UL · CQC · RoHS/SVHC"]
    ],
    ui: {
      viewDetail: "詳細を見る",
      quoteBtn: "このシリーズを見積依頼",
      requestSheet: "承認図・サンプル請求",
      backCatalog: "製品一覧へ戻る",
      specsEyebrow: "ELECTRICAL & MECHANICAL SPECS",
      specsTitle: "主な電気的・構造仕様",
      highlightsEyebrow: "ENGINEERING HIGHLIGHTS",
      highlightsTitle: "構造特長と推奨用途",
      relatedEyebrow: "RELATED SERIES",
      relatedTitle: "関連抵抗器シリーズ",
      kpiLabels: ["定格電力 / 形状", "抵抗値範囲", "許容差 / TCR", "荷姿・包装"],
      oemEyebrow: "OEM SECONDARY PROCESSING",
      oemTitle: "リードフォーミング・絶縁チューブ・自動挿入テーピング",
      oemDesc: "フォーミング専用機24台（横型5・縦型バルク5・縦型テーピング3・手動3・チューブ8）により、M/F/FK曲げ、FBTラジアル、T52/F絶縁チューブまで一貫対応します。",
      oemCta: "OEM 加工専用ページを見る",
      filterAll: "すべて (8)"
    }
  }
};
