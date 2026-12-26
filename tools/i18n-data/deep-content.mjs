/**
 * Deep engineering content module (v17) — datasheet-grade tables, part-numbering decoders,
 * IEC 60115-1 / GB/T 5729 reliability matrices, EIA color codes, thermal lookup tables,
 * IQC/OQC control plans, RoHS 2.0 substance limits, and engineering FAQs.
 *
 * All product-specific electrical & dimensional ratings are anchored in Huaxing's S00–S07 specs
 * and international IEC 60115-1 / UL 1412 / EIA engineering standards.
 */

export const DEEP_UI = {
  zh: {
    dimEyebrow: "DIMENSION & ELECTRICAL RATINGS",
    dimTitle: "功率分档、外形尺寸与耐压参数",
    dimDesc: "以下为各功率档位的典型机械尺寸与电气额定值；定制引脚成型（M/F/FK）或特殊阻值请于询价时注明。",
    pnEyebrow: "PART NUMBERING SYSTEM",
    pnTitle: "型号命名与订购编码规则",
    pnDesc: "参照下列编码规则可直接生成 BOM 料号，缩短工程确认与打样周期。",
    relEyebrow: "RELIABILITY & ENVIRONMENTAL QUALIFICATION",
    relTitle: "IEC 60115-1 / GB/T 5729 可靠性与环境试验标准",
    relDesc: "依据国际与国标通用规范执行型式与抽检验证，确保长期负载稳定性与焊接可靠性。",
    appEyebrow: "TYPICAL CIRCUIT APPLICATIONS",
    appTitle: "典型应用电路与工程选型要点",
    faqEyebrow: "ENGINEERING FAQ",
    faqTitle: "常见工程技术与采购问答",
    deratingTableEyebrow: "QUANTITATIVE DERATING TABLE",
    deratingTableTitle: "各系列环境温度降额速查表 (% 额定功率)",
    deratingTableDesc: "基于 70°C 基准环境温度的线性降额比例；工程持续满载应用建议额外保留 40%–50% 功率裕量。",
    pulseChartEyebrow: "THERMAL RISE & TRANSIENT PULSE",
    pulseChartTitle: "表面温升特性 (ΔT) 与单脉冲过载能力曲线",
    pulseChartDesc: "左图展示自由空气对流下不同功率电阻的表面温升趋势；右图展示线绕、金属氧化膜与薄膜电阻在不同脉宽下的短时浪涌承受倍率。",
    pcbEyebrow: "PCB THERMAL DESIGN GUIDELINES",
    pcbTitle: "PCB 热设计与安装间距工程规范",
    colorEyebrow: "EIA COLOR CODE & MARKING",
    colorTitle: "四色环 / 五色环阻值标识与容差对照表",
    colorDesc: "碳膜、金属膜与氧化膜轴向电阻默认采用 IEC 60062 色环标识；高功率绕线与水泥电阻采用阻燃丝印直标。",
    decisionEyebrow: "SERIES SELECTION MATRIX",
    decisionTitle: "七大电阻系列工程选型决策对照",
    compareEyebrow: "POWER RESISTOR COMPARISON",
    compareTitle: "KNP 绕线 · NKNP 无感 · CR 水泥工程参数横评",
    surgeEyebrow: "INRUSH & PULSE SIZING",
    surgeTitle: "浪涌能量与脉冲过载选型计算要点",
    qcPlanEyebrow: "IQC · IPQC · FQC · OQC CONTROL PLAN",
    qcPlanTitle: "全流程检验控制计划与抽样标准",
    traceEyebrow: "LOT TRACEABILITY & SORTING",
    traceTitle: "批次追溯、自动分选与制程防错",
    slaEyebrow: "CAPACITY & DELIVERY SLA",
    slaTitle: "打样、量产交期与包装起订参考",
    metroEyebrow: "METROLOGY & MAINTENANCE",
    metroTitle: "计量溯源与设备预防性维护体系",
    labStdEyebrow: "QUALIFICATION TEST MATRIX",
    labStdTitle: "实验室型式试验项目、条件与判定标准",
    d8Eyebrow: "8D QUALITY RESPONSE",
    d8Title: "客诉异常 8D 闭环响应时效",
    rohsEyebrow: "ROHS 2.0 & REACH COMPLIANCE",
    rohsTitle: "RoHS 2.0 十项限用物质合规限值清单",
    auditEyebrow: "B2B AUDIT DOCUMENTATION PACK",
    auditTitle: "面向 B2B 客户审厂与导入的随附文件包"
  },
  en: {
    dimEyebrow: "DIMENSION & ELECTRICAL RATINGS",
    dimTitle: "Power Grades, Mechanical Dimensions & Voltage Ratings",
    dimDesc: "Standard axial/radial dimensions and voltage limits by wattage. Specify M/F/FK lead forming or custom pitch on your RFQ.",
    pnEyebrow: "PART NUMBERING SYSTEM",
    pnTitle: "Ordering Code & Part Number Decoder",
    pnDesc: "Build unambiguous BOM part numbers using the standard five-segment ordering code below to accelerate sampling.",
    relEyebrow: "RELIABILITY & ENVIRONMENTAL QUALIFICATION",
    relTitle: "IEC 60115-1 / GB/T 5729 Reliability Test Matrix",
    relDesc: "Qualification and lot-release verification performed against international resistor standards for long-term stability.",
    appEyebrow: "TYPICAL CIRCUIT APPLICATIONS",
    appTitle: "Typical Circuit Roles & Selection Notes",
    faqEyebrow: "ENGINEERING FAQ",
    faqTitle: "Engineering & Procurement FAQ",
    deratingTableEyebrow: "QUANTITATIVE DERATING TABLE",
    deratingTableTitle: "Ambient Temperature Derating Lookup Table (% PR)",
    deratingTableDesc: "Linear derating percentages referenced to 70°C still-air ambient. For 10,000h+ B2B industrial life, operate at ≤50% PR.",
    pulseChartEyebrow: "THERMAL RISE & TRANSIENT PULSE",
    pulseChartTitle: "Surface Temperature Rise (ΔT) & Single-Pulse Overload Curves",
    pulseChartDesc: "Left: Hot-spot temperature rise vs. applied load in free air. Right: Log-log single-pulse overload multiplier comparing wirewound, metal oxide, and thin-film constructions.",
    pcbEyebrow: "PCB THERMAL DESIGN GUIDELINES",
    pcbTitle: "PCB Thermal Layout & Mounting Clearance Rules",
    colorEyebrow: "EIA COLOR CODE & MARKING",
    colorTitle: "IEC 60062 4-Band & 5-Band Resistor Color Code Reference",
    colorDesc: "Axial film resistors use standard IEC 60062 color bands; high-power wirewound and cement resistors use flameproof alphanumeric marking.",
    decisionEyebrow: "SERIES SELECTION MATRIX",
    decisionTitle: "Resistor Family Engineering Selection Matrix",
    compareEyebrow: "POWER RESISTOR COMPARISON",
    compareTitle: "KNP Wirewound vs. NKNP Non-Inductive vs. CR Cement",
    surgeEyebrow: "INRUSH & PULSE SIZING",
    surgeTitle: "Inrush Energy & Transient Pulse Sizing Guide",
    qcPlanEyebrow: "IQC · IPQC · FQC · OQC CONTROL PLAN",
    qcPlanTitle: "End-to-End Quality Control Plan & AQL Sampling",
    traceEyebrow: "LOT TRACEABILITY & SORTING",
    traceTitle: "Lot Barcode Traceability & Automated Sorting",
    slaEyebrow: "CAPACITY & DELIVERY SLA",
    slaTitle: "Sampling, Mass-Production Lead Time & Packaging SLA",
    metroEyebrow: "METROLOGY & MAINTENANCE",
    metroTitle: "Metrology Calibration & Preventive Maintenance",
    labStdEyebrow: "QUALIFICATION TEST MATRIX",
    labStdTitle: "IEC 60115-1 Laboratory Qualification Standards & ΔR Limits",
    d8Eyebrow: "8D QUALITY RESPONSE",
    d8Title: "8D Corrective Action & Failure Analysis SLA",
    rohsEyebrow: "ROHS 2.0 & REACH COMPLIANCE",
    rohsTitle: "RoHS 2.0 (2011/65/EU & 2015/863) Substance Limit Matrix",
    auditEyebrow: "B2B AUDIT DOCUMENTATION PACK",
    auditTitle: "B2B Qualification & Supplier Audit Documentation Pack"
  },
  pt: {
    dimEyebrow: "DIMENSÕES E TENSÕES", dimTitle: "Faixas de Potência, Dimensões e Tensão Nominal", dimDesc: "Dimensões mecânicas padrão e limites elétricos por potência.",
    pnEyebrow: "CÓDIGO DE PEDIDO", pnTitle: "Estrutura de Código de Pedido (Part Number)", pnDesc: "Monte o código BOM padrão em cinco blocos para agilizar amostras.",
    relEyebrow: "CONFIABILIDADE IEC 60115-1", relTitle: "Ensaios de Confiabilidade e Ambiente", relDesc: "Validação conforme normas IEC 60115-1 e GB/T 5729.",
    appEyebrow: "APLICAÇÕES TÍPICAS", appTitle: "Circuitos Típicos e Critérios de Seleção",
    faqEyebrow: "FAQ DE ENGENHARIA", faqTitle: "Perguntas Frequentes de Engenharia e Compras",
    deratingTableEyebrow: "TABELA DE DERATING", deratingTableTitle: "Tabela de Redução Térmica por Temperatura Ambiente (% PR)", deratingTableDesc: "Percentual de potência admissível em ar livre (referência 70°C).",
    pulseChartEyebrow: "ELEVAÇÃO TÉRMICA E PULSO", pulseChartTitle: "Curvas de Elevação de Temperatura (ΔT) e Sobrecarga de Pulso", pulseChartDesc: "Elevação térmica em regime contínuo e fator de pulso único em escala log-log.",
    pcbEyebrow: "DESIGN TÉRMICO PCB", pcbTitle: "Diretrizes de Layout Térmico e Espaçamento na PCB",
    colorEyebrow: "CÓDIGO DE CORES IEC 60062", colorTitle: "Tabela de Código de Cores (4 e 5 Faixas)", colorDesc: "Padrão internacional de identificação para resistores axiais.",
    decisionEyebrow: "MATRIZ DE SELEÇÃO", decisionTitle: "Matriz Comparativa de Seleção por Família",
    compareEyebrow: "COMPARATIVO DE POTÊNCIA", compareTitle: "KNP Fio vs. NKNP Não Indutivo vs. CR Cimento",
    surgeEyebrow: "ENERGIA DE SURTO", surgeTitle: "Dimensionamento de Inrush e Pulso Transitório",
    qcPlanEyebrow: "PLANO DE CONTROLE", qcPlanTitle: "Plano de Inspeção IQC · IPQC · FQC · OQC",
    traceEyebrow: "RASTREABILIDADE", traceTitle: "Rastreabilidade de Lote e Classificação Automática",
    slaEyebrow: "PRAZOS E CAPACIDADE", slaTitle: "Prazos de Amostras, Produção em Massa e Embalagem",
    metroEyebrow: "METROLOGIA", metroTitle: "Calibração Metrológica e Manutenção Preventiva",
    labStdEyebrow: "NORMAS DE ENSAIO", labStdTitle: "Matriz de Ensaios IEC 60115-1 e Limites de ΔR",
    d8Eyebrow: "RESPOSTA 8D", d8Title: "SLA de Análise de Falha e Relatório 8D",
    rohsEyebrow: "CONFORMIDADE ROHS 2.0", rohsTitle: "Limites de Substâncias Restritas RoHS 2.0 (10 Itens)",
    auditEyebrow: "PACOTE DE AUDITORIA B2B", auditTitle: "Documentação Técnica para Homologação de Fornecedor"
  },
  es: {
    dimEyebrow: "DIMENSIONES Y TENSIÓN", dimTitle: "Potencias, Dimensiones Mecánicas y Tensión Máxima", dimDesc: "Dimensiones estándar y límites eléctricos por rango de potencia.",
    pnEyebrow: "CÓDIGO DE PEDIDO", pnTitle: "Estructura de Código de Pedido (Part Number)", pnDesc: "Construya el código BOM en cinco segmentos para agilizar muestras.",
    relEyebrow: "FIABILIDAD IEC 60115-1", relTitle: "Pruebas de Fiabilidad y Ensayos Ambientales", relDesc: "Verificación de lote y calificación según IEC 60115-1 y GB/T 5729.",
    appEyebrow: "APLICACIONES TÍPICAS", appTitle: "Circuitos Típicos y Guía de Selección",
    faqEyebrow: "FAQ DE INGENIERÍA", faqTitle: "Preguntas Frecuentes de Ingeniería y Compras",
    deratingTableEyebrow: "TABLA DE DERATING", deratingTableTitle: "Tabla de Reducción Térmica por Temperatura Ambiente (% PR)", deratingTableDesc: "Porcentaje de carga admisible referido a 70°C en aire libre.",
    pulseChartEyebrow: "AUMENTO TÉRMICO Y PULSO", pulseChartTitle: "Curvas de Elevación de Temperatura (ΔT) y Sobrecarga de Pulso", pulseChartDesc: "Elevación térmica superficial y factor de sobrecarga por pulso único.",
    pcbEyebrow: "DISEÑO TÉRMICO PCB", pcbTitle: "Guía de Diseño Térmico y Separación en PCB",
    colorEyebrow: "CÓDIGO DE COLORES IEC 60062", colorTitle: "Tabla de Código de Colores (4 y 5 Bandas)", colorDesc: "Identificación estándar para resistencias axiales de película.",
    decisionEyebrow: "MATRIZ DE SELECCIÓN", decisionTitle: "Matriz de Decisión de Ingeniería por Serie",
    compareEyebrow: "COMPARATIVA DE POTENCIA", compareTitle: "KNP Bobinada vs. NKNP No Inductiva vs. CR Cemento",
    surgeEyebrow: "ENERGÍA DE SOBRETENSIÓN", surgeTitle: "Cálculo de Corriente de Arranque (Inrush) y Pulsos",
    qcPlanEyebrow: "PLAN DE CONTROL", qcPlanTitle: "Plan de Inspección IQC · IPQC · FQC · OQC",
    traceEyebrow: "TRAZABILIDAD", traceTitle: "Trazabilidad por Lote y Clasificación Automática",
    slaEyebrow: "PLAZOS Y CAPACIDAD", slaTitle: "Plazos de Muestras, Producción y Embalaje",
    metroEyebrow: "METROLOGÍA", metroTitle: "Calibración Metrológica y Mantenimiento Preventivo",
    labStdEyebrow: "NORMAS DE ENSAYO", labStdTitle: "Matriz de Ensayos IEC 60115-1 y Límites ΔR",
    d8Eyebrow: "RESPUESTA 8D", d8Title: "SLA de Análisis de Fallos y Acción Correctiva 8D",
    rohsEyebrow: "CUMPLIMIENTO ROHS 2.0", rohsTitle: "Límites de Sustancias Restringidas RoHS 2.0",
    auditEyebrow: "DOCUMENTACIÓN B2B", auditTitle: "Paquete Documental para Auditoría de Proveedores"
  },
  fr: {
    dimEyebrow: "DIMENSIONS & TENSIONS", dimTitle: "Gammes de Puissance, Dimensions et Tensions Maximales", dimDesc: "Dimensions mécaniques standard et limites électriques par puissance.",
    pnEyebrow: "CODIFICATION", pnTitle: "Structure de Référence et Code de Commande", pnDesc: "Composez votre référence BOM en cinq segments pour accélérer l'échantillonnage.",
    relEyebrow: "FIABILITÉ IEC 60115-1", relTitle: "Essais de Fiabilité et Qualification Environnementale", relDesc: "Tests de qualification conformes aux normes IEC 60115-1 et GB/T 5729.",
    appEyebrow: "APPLICATIONS TYPES", appTitle: "Circuits Types et Critères de Sélection",
    faqEyebrow: "FAQ INGÉNIERIE", faqTitle: "Questions Fréquentes Ingénierie & Achats",
    deratingTableEyebrow: "TABLE DE DÉCLASSEMENT", deratingTableTitle: "Table de Déclassement Thermique (% PR selon Ta)", deratingTableDesc: "Pourcentage de puissance admissible en convection naturelle (réf. 70°C).",
    pulseChartEyebrow: "ÉCHAUFFEMENT & IMPULSION", pulseChartTitle: "Courbes d'Échauffement (ΔT) et Surcharge Impulsionnelle", pulseChartDesc: "Échauffement de surface et facteur de surcharge impulsionnelle unique.",
    pcbEyebrow: "CONCEPTION THERMIQUE PCB", pcbTitle: "Règles d'Implantation Thermique sur PCB",
    colorEyebrow: "CODE COULEURS IEC 60062", colorTitle: "Table du Code Couleurs (4 et 5 Anneaux)", colorDesc: "Marquage normalisé pour résistances axiales à couche.",
    decisionEyebrow: "MATRICE DE CHOIX", decisionTitle: "Matrice de Sélection Technique par Série",
    compareEyebrow: "COMPARATIF PUISSANCE", compareTitle: "KNP Bobinée vs. NKNP Non-Inductive vs. CR Ciment",
    surgeEyebrow: "ÉNERGIE D'IMPULSION", surgeTitle: "Dimensionnement Courant d'Appel et Surtensions",
    qcPlanEyebrow: "PLAN DE CONTRÔLE", qcPlanTitle: "Plan de Contrôle Qualité IQC · IPQC · FQC · OQC",
    traceEyebrow: "TRAÇABILITÉ", traceTitle: "Traçabilité des Lots et Tri Automatisé",
    slaEyebrow: "DÉLAIS & CAPACITÉ", slaTitle: "Délais Échantillons, Série et Conditionnement",
    metroEyebrow: "MÉTROLOGIE", metroTitle: "Étalonnage Métrologique et Maintenance Préventive",
    labStdEyebrow: "NORMES DE LABORATOIRE", labStdTitle: "Matrice d'Essais IEC 60115-1 et Limites ΔR",
    d8Eyebrow: "RÉPONSE 8D", d8Title: "SLA d'Analyse de Défaillance et Rapport 8D",
    rohsEyebrow: "CONFORMITÉ ROHS 2.0", rohsTitle: "Limites des 10 Substances Réglementées RoHS 2.0",
    auditEyebrow: "DOSSIER D'AUDIT B2B", auditTitle: "Dossier Documentaire pour Audit Fournisseur"
  },
  ar: {
    dimEyebrow: "الأبعاد والجهد الكهربائي", dimTitle: "فئات القدرة والأبعاد الميكانيكية وحدود الجهد", dimDesc: "الأبعاد القياسية والحدود الكهربائية لكل فئة قدرة.",
    pnEyebrow: "نظام الترميز", pnTitle: "قاعدة ترميز رقم القطعة والطلب (Part Number)", pnDesc: "استخدم صيغة الترميز القياسية لتسريع توريد العينات الهندسية.",
    relEyebrow: "اختبارات الاعتمادية IEC 60115-1", relTitle: "مصفوفة اختبارات الاعتمادية والظروف البيئية", relDesc: "اختبارات تأهيل وفق معايير IEC 60115-1 و GB/T 5729.",
    appEyebrow: "التطبيقات النموذجية", appTitle: "الدوائر النموذجية وإرشادات الاختيار الهندسي",
    faqEyebrow: "الأسئلة الهندسية الشائعة", faqTitle: "الأسئلة الشائعة للهندسة والمشتريات",
    deratingTableEyebrow: "جدول خفض القدرة", deratingTableTitle: "جدول خفض القدرة الحراري حسب درجة الحرارة المحيطة (% PR)", deratingTableDesc: "نسب القدرة المسموح بها عند الحمل المستمر (مرجع 70°C).",
    pulseChartEyebrow: "الارتفاع الحراري والنبضات", pulseChartTitle: "منحنيات ارتفاع حرارة السطح (ΔT) وتحمل النبضات العابرة", pulseChartDesc: "ارتفاع درجة الحرارة في الهواء الحر ومعامل تحمل النبضة الواحدة.",
    pcbEyebrow: "التصميم الحراري للوحات PCB", pcbTitle: "إرشادات التباعد والتصميم الحراري على اللوحات المطبوعة",
    colorEyebrow: "شفرة الألوان IEC 60062", colorTitle: "جدول شفرة الألوان للمقاومات (4 و 5 حلقات)", colorDesc: "الترميز القياسي لقيمة المقاومة والتفاوت ومعامل الحرارة.",
    decisionEyebrow: "مصفوفة الاختيار", decisionTitle: "مصفوفة المقارنة الهندسية لاختيار السلسلة المناسبة",
    compareEyebrow: "مقارنة مقاومات القدرة", compareTitle: "مقارنة KNP السلكية و NKNP اللا حثية و CR الإسمنتية",
    surgeEyebrow: "حساب طاقة الاندفاع", surgeTitle: "دليل حساب طاقة التيار الاندفاعي والنبضات",
    qcPlanEyebrow: "خطة ضبط الجودة", qcPlanTitle: "خطة الفحص الشاملة IQC · IPQC · FQC · OQC",
    traceEyebrow: "التتبع والفرز", traceTitle: "تتبع الدفعات بالباركود والفرز الآلي",
    slaEyebrow: "الطاقة ومهل التسليم", slaTitle: "مهل العينات والإنتاج الكمي والتغليف",
    metroEyebrow: "المعايرة والصيانة", metroTitle: "إسناد المعايرة والصيانة الوقائية للمعدات",
    labStdEyebrow: "معايير المختبر", labStdTitle: "مصفوفة اختبارات IEC 60115-1 وحدود تغير المقاومة ΔR",
    d8Eyebrow: "استجابة 8D", d8Title: "اتفاقية مستوى الخدمة لتحليل الأعطال وتقارير 8D",
    rohsEyebrow: "امتثال RoHS 2.0", rohsTitle: "قائمة حدود المواد المقيدة في توجيه RoHS 2.0",
    auditEyebrow: "ملف التدقيق B2B", auditTitle: "حزمة المستندات الهندسية لتدقيق واعتماد الموردين"
  },
  ru: {
    dimEyebrow: "ГАБАРИТЫ И НАПРЯЖЕНИЕ", dimTitle: "Ряды мощности, габариты и рабочие напряжения", dimDesc: "Стандартные размеры и предельные электрические параметры по мощностям.",
    pnEyebrow: "КОДИРОВКА ЗАКАЗА", pnTitle: "Расшифровка артикула и код заказа (Part Number)", pnDesc: "Формируйте точный BOM-артикул из пяти сегментов для ускорения отгрузки образцов.",
    relEyebrow: "НАДЁЖНОСТЬ IEC 60115-1", relTitle: "Испытания надёжности и стойкости к внешним факторам", relDesc: "Квалификационные испытания по стандартам IEC 60115-1 и GB/T 5729.",
    appEyebrow: "ТИПОВЫЕ ПРИМЕНЕНИЯ", appTitle: "Типовые схемные узлы и рекомендации по выбору",
    faqEyebrow: "ТЕХНИЧЕСКИЙ FAQ", faqTitle: "Частые вопросы инженеров и закупщиков",
    deratingTableEyebrow: "ТАБЛИЦА ДЕРЕЙТИНГА", deratingTableTitle: "Таблица теплового дерейтинга по температуре среды (% PR)", deratingTableDesc: "Допустимая доля номинальной мощности от базовой точки 70°C.",
    pulseChartEyebrow: "ПЕРЕГРЕВ И ИМПУЛЬСЫ", pulseChartTitle: "Кривые перегрева корпуса (ΔT) и импульсной перегрузки", pulseChartDesc: "Перегрев при свободной конвекции и кратность одиночной импульсной перегрузки.",
    pcbEyebrow: "ТЕПЛОВОЙ ДИЗАЙН PCB", pcbTitle: "Рекомендации по теплоотводу и монтажным зазорам на плате",
    colorEyebrow: "ЦВЕТОВАЯ МАРКИРОВКА", colorTitle: "Таблица цветовой маркировки резисторов (IEC 60062)", colorDesc: "4- и 5-полосный код для аксиальных плёночных резисторов.",
    decisionEyebrow: "МАТРИЦА ВЫБОРА", decisionTitle: "Инженерная матрица выбора серии резисторов",
    compareEyebrow: "СРАВНЕНИЕ СИЛОВЫХ СЕРИЙ", compareTitle: "Сравнение KNP, безындуктивных NKNP и цементных CR",
    surgeEyebrow: "РАСЧЁТ ИМПУЛЬСНОЙ ЭНЕРГИИ", surgeTitle: "Расчёт пусковых токов (Inrush) и импульсной нагрузки",
    qcPlanEyebrow: "ПЛАН КОНТРОЛЯ КАЧЕСТВА", qcPlanTitle: "Сквозной план инспекции IQC · IPQC · FQC · OQC",
    traceEyebrow: "ПРОСЛЕЖИВАЕМОСТЬ", traceTitle: "Прослеживаемость партий и автоматическая сортировка",
    slaEyebrow: "СРОКИ И МОЩНОСТИ", slaTitle: "Сроки поставки образцов, серийных партий и нормы упаковки",
    metroEyebrow: "МЕТРОЛОГИЯ", metroTitle: "Метрологическая поверка и ППР оборудования",
    labStdEyebrow: "СТАНДАРТЫ ЛАБОРАТОРИИ", labStdTitle: "Матрица испытаний IEC 60115-1 и допуски ΔR",
    d8Eyebrow: "РЕАГИРОВАНИЕ 8D", d8Title: "Регламент анализа отказов и отчётности 8D",
    rohsEyebrow: "СООТВЕТСТВИЕ ROHS 2.0", rohsTitle: "Предельные нормы 10 веществ по директиве RoHS 2.0",
    auditEyebrow: "ПАКЕТ ДОКУМЕНТОВ B2B", auditTitle: "Комплект документации для аудита поставщика"
  },
  ko: {
    dimEyebrow: "치수 및 정격 전압", dimTitle: "정격 전력별 외형 치수 및 최대 전압 사양", dimDesc: "정격 전력별 표준 외형 치수 및 내전압 규격입니다.",
    pnEyebrow: "주문 코드 체계", pnTitle: "모델명 및 주문 코드 (Part Number) 해독 가이드", pnDesc: "5단계 표준 코드로 정확한 BOM 품번을 구성할 수 있습니다.",
    relEyebrow: "신뢰성 시험 IEC 60115-1", relTitle: "IEC 60115-1 / GB/T 5729 신뢰성 및 환경 시험 기준", relDesc: "국제 저항기 표준에 따른 과부하·내습·수명 검증 기준입니다.",
    appEyebrow: "대표 응용 회로", appTitle: "주요 적용 회로 및 엔지니어링 선정 포인트",
    faqEyebrow: "엔지니어링 FAQ", faqTitle: "기술 및 구매 자주 묻는 질문",
    deratingTableEyebrow: "디레이팅 조견표", deratingTableTitle: "주위 온도별 정격 전력 디레이팅 기준표 (% PR)", deratingTableDesc: "70°C 기준 선형 디레이팅 비율 (장수명 산업용은 50% 이하 권장).",
    pulseChartEyebrow: "온도 상승 및 펄스 곡선", pulseChartTitle: "표면 온도 상승(ΔT) 및 단일 펄스 과부하 특성 곡선", pulseChartDesc: "자연 대류 조건의 표면 온도 상승과 펄스 폭별 과부하 배율 비교.",
    pcbEyebrow: "PCB 열설계 가이드", pcbTitle: "PCB 방열 설계 및 실장 간격 가이드라인",
    colorEyebrow: "색띠 코드 IEC 60062", colorTitle: "4색띠 / 5색띠 저항값 및 허용오차 대조표", colorDesc: "축형 피막 저항기 표준 색띠 판독 기준입니다.",
    decisionEyebrow: "시리즈 선정 매트릭스", decisionTitle: "7대 저항 시리즈 엔지니어링 선정 비교표",
    compareEyebrow: "전력 저항 비교", compareTitle: "KNP 권선 · NKNP 무유도 · CR 시멘트 사양 비교",
    surgeEyebrow: "서지 에너지 계산", surgeTitle: "돌입 전류(Inrush) 및 펄스 에너지 설계 가이드",
    qcPlanEyebrow: "품질 관리 계획", qcPlanTitle: "IQC · IPQC · FQC · OQC 전 공정 검사 계획",
    traceEyebrow: "로트 추적성", traceTitle: "바코드 로트 추적 및 자동 선별 시스템",
    slaEyebrow: "납기 및 포장 SLA", slaTitle: "샘플·양산 리드타임 및 표준 포장 기준",
    metroEyebrow: "계측 교정", metroTitle: "계측기 교정 소급성 및 설비 예방 보전",
    labStdEyebrow: "시험소 규격", labStdTitle: "IEC 60115-1 신뢰성 시험 항목 및 ΔR 판정 기준",
    d8Eyebrow: "8D 품질 대응", d8Title: "불량 분석 및 8D 시정 조치 대응 SLA",
    rohsEyebrow: "RoHS 2.0 준수", rohsTitle: "RoHS 2.0 10대 유해물질 제한 기준표",
    auditEyebrow: "B2B 감사 문서", auditTitle: "B2B 공급사 감사 및 승인 제출 문서 패키지"
  },
  ja: {
    dimEyebrow: "外形寸法・定格電圧", dimTitle: "定格電力別 外形寸法・最高使用電圧一覧", dimDesc: "各定格電力における標準外形寸法と絶縁耐圧仕様です。",
    pnEyebrow: "形名構成・発注コード", pnTitle: "形名構成とBOM発注コード解読ガイド", pnDesc: "5セグメントの標準コードにより見積・試作手配を迅速化できます。",
    relEyebrow: "信頼性試験 IEC 60115-1", relTitle: "IEC 60115-1 / GB/T 5729 信頼性・環境試験規格", relDesc: "国際規格に基づく過負荷・耐湿・負荷寿命の判定基準です。",
    appEyebrow: "代表回路・用途", appTitle: "代表的な適用回路と設計選定ポイント",
    faqEyebrow: "技術・調達 FAQ", faqTitle: "エンジニアリング・調達に関するよくある質問",
    deratingTableEyebrow: "ディレーティング早見表", deratingTableTitle: "周囲温度別 電力ディレーティング早見表 (% PR)", deratingTableDesc: "周囲温度70°C基準の直線ディレーティング比率（連続使用は50%以下推奨）。",
    pulseChartEyebrow: "温度上昇・パルス特性", pulseChartTitle: "表面温度上昇(ΔT)および単一パルス過負荷特性曲線", pulseChartDesc: "自然空冷時の表面温度上昇とパルス幅別サージ耐量倍率の比較。",
    pcbEyebrow: "PCB熱設計ガイドライン", pcbTitle: "基板熱設計および実装クリアランス指針",
    colorEyebrow: "カラーコード IEC 60062", colorTitle: "4バンド / 5バンド抵抗カラーコード対照表", colorDesc: "アキシャル皮膜抵抗器の国際標準カラーコード表です。",
    decisionEyebrow: "シリーズ選定マトリクス", decisionTitle: "7シリーズ技術選定・比較マトリクス",
    compareEyebrow: "電力抵抗比較", compareTitle: "KNP巻線・NKNP無誘導・CRセメント比較表",
    surgeEyebrow: "サージ・突入電流設計", surgeTitle: "突入エネルギーおよびパルス耐量設計ガイド",
    qcPlanEyebrow: "品質管理計画", qcPlanTitle: "IQC・IPQC・FQC・OQC 工程別検査コントロールプラン",
    traceEyebrow: "ロットトレーサビリティ", traceTitle: "バーコードロット追跡と自動選別管理",
    slaEyebrow: "納期・包装SLA", slaTitle: "試作・量産リードタイムおよび標準包装仕様",
    metroEyebrow: "校正・保全管理", metroTitle: "計測器トレーサビリティおよび設備予防保全",
    labStdEyebrow: "試験所規格マトリクス", labStdTitle: "IEC 60115-1 認定試験条件およびΔR判定基準",
    d8Eyebrow: "8D品質対応", d8Title: "不具合解析および8D是正対応SLA",
    rohsEyebrow: "RoHS 2.0 適合基準", rohsTitle: "RoHS 2.0 制限10物質の閾値一覧",
    auditEyebrow: "B2B監査提出資料", auditTitle: "B2Bサプライヤー監査・認定用ドキュメントパック"
  }
};

/**
 * Per-product deep engineering specifications (ZH + EN; other 7 languages share EN technical tables
 * with native localized section headers from DEEP_UI for maximum engineering accuracy).
 */
export const PRODUCT_DEEP = {
  cf: {
    dimHeads: {
      zh: ["功率等级 (70°C)", "本体长 L (mm)", "本体径 ΦD (mm)", "引线径 Φd (mm)", "最高工作电压", "最高过负荷电压", "阻值范围"],
      en: ["Power (70°C)", "Body L (mm)", "Dia ΦD (mm)", "Lead Φd (mm)", "Max Working V", "Max Overload V", "Resistance Range"]
    },
    dimRows: [
      ["1/8W (0.125W)", "3.3 ± 0.5", "1.8 ± 0.3", "0.42 ± 0.05", "200V", "400V", "1Ω – 1MΩ"],
      ["1/6W (0.16W)", "3.5 ± 0.5", "1.9 ± 0.3", "0.45 ± 0.05", "200V", "400V", "1Ω – 2.2MΩ"],
      ["1/4W (0.25W)", "6.3 ± 0.5", "2.3 ± 0.3", "0.52 ± 0.05", "250V", "500V", "1Ω – 10MΩ"],
      ["1/2W (0.50W)", "9.0 ± 0.5", "3.2 ± 0.5", "0.60 ± 0.05", "350V", "700V", "1Ω – 10MΩ"],
      ["1W", "11.5 ± 1.0", "4.5 ± 0.5", "0.70 ± 0.05", "500V", "1000V", "1Ω – 10MΩ"],
      ["2W", "15.5 ± 1.0", "5.2 ± 0.5", "0.75 ± 0.05", "500V", "1000V", "1Ω – 10MΩ"],
      ["3W", "17.5 ± 1.0", "6.0 ± 0.5", "0.80 ± 0.05", "500V", "1000V", "1Ω – 1MΩ"],
      ["5W", "24.5 ± 1.5", "8.0 ± 0.5", "0.80 ± 0.05", "750V", "1000V", "1Ω – 1MΩ"]
    ],
    pnSegments: {
      zh: [
        ["CF", "系列代码", "碳膜固定电阻"],
        ["1/4W", "额定功率", "1/8W ~ 5W"],
        ["J", "阻值精度", "J (±5%) / G (±2%)"],
        ["10K", "标称阻值", "E24 标准序列"],
        ["T52", "包装/成型", "T52 编带 / B 散装 / M·F·FK"]
      ],
      en: [
        ["CF", "Series", "Carbon Film Fixed"],
        ["1/4W", "Power Rating", "1/8W to 5W"],
        ["J", "Tolerance", "J (±5%) / G (±2%)"],
        ["10K", "Resistance", "E24 Standard Value"],
        ["T52", "Packaging", "T52 Ammo / Bulk / M·F·FK"]
      ]
    },
    apps: {
      zh: [
        ["01 · 家电主控板", "上拉/下拉与偏置分压", "在空调、洗衣机、厨电 MCU 逻辑接口与 LED 指示限流回路中提供高性价比通用阻值覆盖。"],
        ["02 · 适配器辅助电源", "启动偏置与泄放电阻", "1/2W–2W 档位耐压达 350V–500V，广泛用于开关电源启动电路与安规电容泄放支路。"],
        ["03 · 消费类音视频", "信号衰减与阻抗匹配", "宽阻值（1Ω–10MΩ）满足模拟音频分压、遥控接收与消费电子大批量插件生产。"]
      ],
      en: [
        ["01 · Home Appliances", "Logic Bias & LED Limiting", "Cost-effective pull-up/pull-down and indicator limiting across white-goods MCU boards."],
        ["02 · Auxiliary SMPS", "Startup & Bleeder Paths", "350V–500V working ratings on 1/2W–2W sizes suit offline startup and X-cap discharge paths."],
        ["03 · Consumer Audio/AV", "Attenuation & Matching", "Wide 1Ω–10MΩ coverage for high-volume axial auto-insertion consumer electronics."]
      ]
    },
    faqs: {
      zh: [
        ["CF 碳膜与 MF 金属膜在实际选型中如何取舍？", "若电路允许 ±5% 容差且对温漂无严苛要求（如 LED 限流、普通偏置、泄放），选 CF 碳膜最具成本优势；若用于采样反馈、基准分压或音频低噪路径，建议选 MF 金属膜（±1%、±100 ppm/°C）。"],
        ["CF 系列的色环识别规则是什么？", "CF 碳膜默认采用 IEC 60062 四色环标识（前两位有效数字 + 倍率环 + 金色 ±5% 容差环），米黄色涂漆底色高对比度，便于产线 AOI 光学识别。"],
        ["长期工作温度超过 70°C 时如何降额？", "CF/RT 额定基准温度为 70°C，在 70°C 至 125°C 区间须按线性公式降额至 0%。例如在 95°C 机箱内部，允许最大持续功率约为额定值的 54%，建议按 2× 功率余量选型。"],
        ["支持按客户 PCB 孔距做卧式 M 型或立式 F 型成型吗？", "支持。华星配备 24 台专用成型与套管机，可按图纸定制 M10–M22.5 卧式跨距、F/FK 立式防倾倒脚型以及 T52 轴向编带。"]
      ],
      en: [
        ["When should I choose CF Carbon Film vs. MF Metal Film?", "Choose CF for general-purpose ±5% bias, pull-up, and bleeder paths where BOM cost is primary. Choose MF (±1%, ±100 ppm/°C) for feedback dividers, sensing, and low-noise analog stages."],
        ["How are CF resistors marked?", "Standard IEC 60062 4-band color coding on a warm tan insulating lacquer body for high AOI optical contrast."],
        ["How do I derate CF above 70°C ambient?", "Derate linearly from 100% at 70°C to 0% at 125°C. At 95°C internal ambient, maximum allowable power is ~54% PR; we recommend designing at ≤50% PR for long service life."],
        ["Can CF be supplied pre-formed to custom PCB pitch?", "Yes. Our 24 forming units support custom M horizontal spans (10–22.5mm), F/FK vertical standoffs, and T52 axial ammo tape."]
      ]
    }
  },
  mf: {
    dimHeads: {
      zh: ["功率等级 (70°C)", "本体长 L (mm)", "本体径 ΦD (mm)", "引线径 Φd (mm)", "最高工作电压", "最高过负荷电压", "编带/立式 FBT"],
      en: ["Power (70°C)", "Body L (mm)", "Dia ΦD (mm)", "Lead Φd (mm)", "Max Working V", "Max Overload V", "Tape / FBT"]
    },
    dimRows: [
      ["1/8W (0.125W)", "3.3 ± 0.5", "1.8 ± 0.3", "0.42 ± 0.05", "200V", "400V", "T52 / Bulk"],
      ["1/4W (0.25W)", "6.3 ± 0.5", "2.3 ± 0.3", "0.55 ± 0.05", "250V", "500V", "T52 / Bulk"],
      ["1/2W (0.50W)", "9.0 ± 0.5", "3.2 ± 0.5", "0.60 ± 0.05", "350V", "700V", "T52 / FBT / Bulk"],
      ["1W", "11.5 ± 1.0", "4.5 ± 0.5", "0.70 ± 0.05", "500V", "1000V", "T52 / FBT / Bulk"],
      ["2W", "15.5 ± 1.0", "5.2 ± 0.5", "0.75 ± 0.05", "500V", "1000V", "T52 / FBT / Bulk"],
      ["3W", "17.5 ± 1.0", "6.0 ± 0.5", "0.80 ± 0.05", "500V", "1000V", "T63 / FBT / Bulk"]
    ],
    pnSegments: {
      zh: [
        ["MF", "系列代码", "精密金属膜电阻"],
        ["1/2W", "额定功率", "1/8W ~ 3W"],
        ["F", "阻值精度", "F (±1%) / D (±0.5%)"],
        ["4K99", "标称阻值", "E24 / E96 精密序列"],
        ["FBT", "包装/成型", "T52 轴向 / FBT 立式编带"]
      ],
      en: [
        ["MF", "Series", "Precision Metal Film"],
        ["1/2W", "Power Rating", "1/8W to 3W"],
        ["F", "Tolerance", "F (±1%) / D (±0.5%)"],
        ["4K99", "Resistance", "E24 / E96 Precision"],
        ["FBT", "Packaging", "T52 Axial / FBT Radial"]
      ]
    },
    apps: {
      zh: [
        ["01 · 开关电源反馈环路", "TL431 / 运放精密分压", "±1% 精度与 ±100 ppm/°C 低温度系数保证电源输出电压在全温区长期不漂移。"],
        ["02 · 工业仪表与传感", "低噪声信号调理", "真空溅射镍铬合金膜层电流噪声极低，适合模拟前端、电桥测量与医疗/工控采集板。"],
        ["03 · 高密度自动立插", "FBT 立式编带产线", "1/2W–3W 支持 FBT 立式径向编带（5.0mm 脚距），大幅节省电源主板占板面积。"]
      ],
      en: [
        ["01 · SMPS Feedback Loops", "Precision Voltage Dividers", "±1% tolerance and ±100 ppm/°C TCR keep output regulation tight across ambient swings."],
        ["02 · Industrial Metering", "Low-Noise Signal Conditioning", "Vacuum-deposited NiCr film delivers minimal current noise for analog front-ends and bridges."],
        ["03 · High-Density Radial AI", "FBT Vertical Ammo Tape", "1/2W–3W available on 5.0mm-pitch FBT radial tape to save PCB footprint on power boards."]
      ]
    },
    faqs: {
      zh: [
        ["MF 金属膜采用几色环标识？", "标准 ±1%（F 级）采用 IEC 60062 五色环标识（三位有效数字 + 倍率环 + 棕色 ±1% 容差环），钴蓝色本体涂层清晰易读。"],
        ["FBT 立式编带支持哪些功率规格？", "根据现行规格书，MF/RJ 的 1/2W、1W、2W、3W 均可配套 FBT 立式编带（含内弯/青蛙腿防浮高脚型），直接适配立式自动插件机。"],
        ["MF 金属膜能否替代绕线电阻承受大浪涌？", "不建议。金属膜为超薄真空镀膜结构，虽精度高、噪声低，但热容远小于绕线电阻；若电路存在雷击或电容充电浪涌，请选用 KNP 或 MOF。"],
        ["可否提供 E96 全系列非标精密阻值？", "支持。常规 E24 与常用 E96 阻值常备半成品白棒，激光/螺旋刻槽可在 3–5 天内快速完成定制阻值打样。"]
      ],
      en: [
        ["How many color bands are used on MF Metal Film?", "Standard ±1% (F) parts use IEC 60062 5-band coding (3 significant digits + multiplier + brown ±1% tolerance) on a cobalt-blue body."],
        ["Which MF wattages support FBT radial taping?", "1/2W, 1W, 2W, and 3W support FBT vertical radial ammo tape (including inner-kink / frog-leg standoffs) for radial auto-insertion."],
        ["Can MF replace wirewound resistors in surge paths?", "No. Thin-film elements have low thermal mass and can open under high-energy pulses; use KNP wirewound or MOF metal oxide for surge handling."],
        ["Are E96 precision resistance values supported?", "Yes. Semi-finished blanks are stocked for rapid helical trimming to E24 or E96 values within 3–5 days for samples."]
      ]
    }
  },
  mof: {
    dimHeads: {
      zh: ["标准/小型化功率", "本体长 L (mm)", "本体径 ΦD (mm)", "引线径 Φd (mm)", "最高工作电压", "最高过负荷电压", "绝缘耐压"],
      en: ["Std / Mini Power", "Body L (mm)", "Dia ΦD (mm)", "Lead Φd (mm)", "Max Working V", "Max Overload V", "Dielectric V"]
    },
    dimRows: [
      ["1/4W (1/2WS)", "6.3 ± 0.5", "2.3 ± 0.3", "0.55 ± 0.05", "250V", "400V", "300V"],
      ["1/2W (1WS)", "9.0 ± 0.5", "3.2 ± 0.5", "0.65 ± 0.05", "350V", "600V", "500V"],
      ["1W (2WS)", "11.5 ± 1.0", "4.5 ± 0.5", "0.75 ± 0.05", "350V", "600V", "500V"],
      ["2W (3WS)", "15.5 ± 1.0", "5.2 ± 0.5", "0.78 ± 0.05", "350V", "600V", "500V"],
      ["3W (5WS)", "17.5 ± 1.0", "6.0 ± 0.5", "0.80 ± 0.05", "500V", "800V", "700V"],
      ["5W (7WS)", "24.5 ± 1.5", "8.0 ± 0.5", "0.80 ± 0.05", "750V", "1000V", "700V"]
    ],
    pnSegments: {
      zh: [
        ["MOF", "系列代码", "金属氧化膜阻燃电阻"],
        ["2WS", "功率代码", "标准功率 / WS 小型化"],
        ["J", "阻值精度", "J (±5%) / G (±2%)"],
        ["47K", "标称阻值", "0.1Ω ~ 560kΩ"],
        ["T52", "包装/成型", "T 编带 / B 散装 / M·F·FK"]
      ],
      en: [
        ["MOF", "Series", "Flameproof Metal Oxide"],
        ["2WS", "Power Grade", "Standard / WS Mini"],
        ["J", "Tolerance", "J (±5%) / G (±2%)"],
        ["47K", "Resistance", "0.1Ω to 560kΩ"],
        ["T52", "Packaging", "T Tape / Bulk / M·F·FK"]
      ]
    },
    apps: {
      zh: [
        ["01 · 反激电源 RCD 吸收", "高温高频缓冲阻尼", "耐热氧化锡膜层配合阻燃硅树脂漆，耐受高频脉冲与持续温升，是 RCD 吸收回路主力方案。"],
        ["02 · LED 驱动与镇流器", "高压母线泄放与限流", "高阻值（可达 560kΩ）且耐压高达 500V–750V，适合高压直流母线均压与无焰过载保护。"],
        ["03 · 变频家电电源板", "小型化 WS 高功率密度", "WS 小型化封装在同体积下提升一档额定功率，适合空间受限的紧凑型工业与家电电源。"]
      ],
      en: [
        ["01 · Flyback RCD Snubbers", "High-Temp Pulse Damping", "Tin-oxide film with flameproof silicone coating endures continuous heat and switching spikes."],
        ["02 · LED Drivers & Ballasts", "HV Bus Bleeder & Limiting", "High resistance up to 560kΩ with 500V–750V working voltage for HV bus balancing."],
        ["03 · Compact Power Modules", "WS Miniaturized Footprint", "WS ratings deliver higher wattage per body size for space-constrained appliance & industrial SMPS."]
      ]
    },
    faqs: {
      zh: [
        ["MOF 的“阻燃涂漆”在实际异常过载时表现如何？", "MOF 表面采用无机硅酮阻燃灰漆（UL94 V-0 等级理念），在 10× 额定功率异常过载下不产生明火或燃烧滴落，保护周边 PCB 基板。"],
        ["MOF（金属氧化膜）与 KNP（线绕）如何分工？", "低于 100Ω 且需要强浪涌/抗雷击能力时优选 KNP 线绕；100Ω 至 560kΩ 高阻值、高频开关吸收且需耐高温场景优选 MOF 金属氧化膜。"],
        ["WS 小型化与标准尺寸在温升上有何区别？", "WS 小型化电阻体积更小，满载时表面温升高于标准尺寸；若 PCB 散热受限或靠近电解电容，建议适当降额（≤50% PR）或加高立式 FK 脚型。"],
        ["MOF 的典型温度系数是多少？", "全系列典型 TCR 为 ±350 ppm/°C，精度可选 G 级（±2%）或 J 级（±5%）。"]
      ],
      en: [
        ["How does the flameproof coating behave under fault overload?", "The inorganic grey silicone lacquer resists flaming and burning drips under severe overload, protecting adjacent PCB laminates."],
        ["When to choose MOF vs. KNP Wirewound?", "Use KNP for low-ohm (<100Ω) high-energy surge/inrush paths; use MOF for 100Ω–560kΩ high-voltage snubbers and high-frequency damping."],
        ["What is the thermal trade-off of WS miniaturized sizes?", "WS bodies run hotter at full load due to smaller surface area; keep continuous load ≤50% PR or use FK vertical standoffs away from electrolytic caps."],
        ["What are the standard tolerance and TCR for MOF?", "Standard tolerance is ±5% (J) or ±2% (G) with a typical TCR of ±350 ppm/°C."]
      ]
    }
  },
  ri40: {
    dimHeads: {
      zh: ["额定功率", "本体长 L (mm)", "本体径 ΦD (mm)", "引线径 Φd (mm)", "最高工作电压", "最高抗浪涌电压", "阻值范围"],
      en: ["Rated Power", "Body L (mm)", "Dia ΦD (mm)", "Lead Φd (mm)", "Max Working V", "Max Surge V", "Resistance Range"]
    },
    dimRows: [
      ["1/4W", "6.5 ± 0.5", "2.4 ± 0.3", "0.55 ± 0.05", "1600V", "4 kV", "10kΩ–100MΩ"],
      ["1/2W", "9.5 ± 0.5", "3.5 ± 0.5", "0.65 ± 0.05", "2500V", "6 kV", "10kΩ–220MΩ"],
      ["1W", "11.5 ± 1.0", "4.5 ± 0.5", "0.75 ± 0.05", "3500V", "8 kV", "10kΩ–500MΩ"],
      ["2W", "15.5 ± 1.0", "5.2 ± 0.5", "0.78 ± 0.05", "4000V", "10 kV", "10kΩ–1000MΩ"],
      ["3W", "17.5 ± 1.0", "6.0 ± 0.5", "0.80 ± 0.05", "5000V", "10 kV", "10kΩ–1000MΩ"],
      ["5W", "24.5 ± 1.5", "8.0 ± 0.5", "0.80 ± 0.05", "5000V", "10 kV", "10kΩ–1000MΩ"]
    ],
    pnSegments: {
      zh: [
        ["RI40", "系列代码", "高压玻璃釉固定电阻"],
        ["1W", "功率代码", "1/4W ~ 5W"],
        ["J", "阻值精度", "F (±1%) / G (±2%) / J (±5%)"],
        ["10M", "标称阻值", "10kΩ ~ 1000MΩ"],
        ["T52", "包装/成型", "T52/T63 编带 / B 散装 / 成型"]
      ],
      en: [
        ["RI40", "Series", "High-Voltage Metal Glaze"],
        ["1W", "Power Grade", "1/4W to 5W"],
        ["J", "Tolerance", "F (±1%) / G (±2%) / J (±5%)"],
        ["10M", "Resistance", "10kΩ to 1000MΩ"],
        ["T52", "Packaging", "T52/T63 Tape / Bulk / Forming"]
      ]
    },
    apps: {
      zh: [
        ["01 · 高压泄放与防雷保护", "最高 5000V / 10 kV 浪涌", "适用于电源输入防雷、X/Y 电容高压泄放及光伏逆变器直流母线分压。"],
        ["02 · 医疗与高压测试设备", "低电压系数高阻稳定", "替代 Vishay VR25/VR37/VR68 与 Ohmite MOX，满足医疗高压电源与静电发生器长期稳定需求。"],
        ["03 · 智能电表与工业计量", "耐湿热抗脉冲漂移小", "通过厂内 10 kV 雷击浪涌发生器验证，保障户外计量与高压检测回路可靠运行。"]
      ],
      en: [
        ["01 · HV Bleeder & Surge", "Up to 5000V / 10 kV Pulse", "Ideal for AC surge arrestors, X-cap bleeders, and solar inverter DC-bus voltage dividers."],
        ["02 · Medical & HV Test Gear", "Low Voltage Coefficient", "Direct alternative to Vishay VR25/VR37/VR68 and Ohmite MOX with short factory lead times."],
        ["03 · Smart Metering & Grid", "10 kV Lab Verified", "Verified on our in-house 10 kV lightning surge generator for harsh utility and industrial grids."]
      ]
    },
    faqs: {
      zh: [
        ["RI40 可以直接替代 Vishay VR25 / VR37 / VR68 吗？", "可以。RI40 覆盖 1/4W 至 5W、最高 5000V 工作电压与 10 kV 抗雷击浪涌，常规封装尺寸与阻值段（10kΩ–1000MΩ）可直接对标替代 Vishay VR 系列与 TE HVR 系列。"],
        ["10 kV 雷击浪涌是如何验证的？", "我司佛山顺德实验室配备专用 10 kV 雷击浪涌发生器，可按 IEC 60115-1 / 客户浪涌波形要求出具批次测试数据与承认书。"],
        ["支持定制超高阻值或非标成型吗？", "支持。除常规 10kΩ–1000MΩ 外可定制更宽阻值范围，并支持 M/F/FK 成型及 ≥1.5kV 绝缘套管。"]
      ],
      en: [
        ["Can RI40 replace Vishay VR25 / VR37 / VR68 or Ohmite MOX?", "Yes. RI40 covers 1/4W–5W up to 5000V working voltage and 10 kV surge across 10kΩ–1000MΩ, matching standard axial footprints with much shorter factory lead times."],
        ["How is the 10 kV surge rating verified?", "Our Foshan Shunde reliability lab operates an in-house 10 kV lightning surge generator and provides lot-specific test reports and bilingual approval sheets."],
        ["Are custom lead forming and sleeving available?", "Yes—T52/T63 axial ammo, B/P bulk, M/F/FK forming, and ≥1.5kV flame-retardant insulating sleeves are supported."]
      ]
    }
  },
  knp: {
    dimHeads: {
      zh: ["功率等级", "本体长 L (mm)", "本体径 ΦD (mm)", "引线径 Φd (mm)", "阻值范围", "绝缘耐压", "温度系数 (TCR)"],
      en: ["Power Rating", "Body L (mm)", "Dia ΦD (mm)", "Lead Φd (mm)", "Resistance", "Insulation V", "TCR (ppm/°C)"]
    },
    dimRows: [
      ["1/4W (1/2WS)", "6.3 ± 0.5", "2.5 ± 0.3", "0.55 ± 0.05", "0.1Ω – 68Ω", "350V", "R≥10Ω: ±300"],
      ["1/2W (1WS)", "9.0 ± 0.5", "3.5 ± 0.5", "0.65 ± 0.05", "0.1Ω – 180Ω", "350V", "5<R<10Ω: ±500"],
      ["1W (2WS)", "11.5 ± 1.0", "4.5 ± 0.5", "0.75 ± 0.05", "0.1Ω – 470Ω", "500V", "R≥10Ω: ±300"],
      ["2W (3WS)", "15.5 ± 1.0", "5.5 ± 0.5", "0.80 ± 0.05", "0.1Ω – 1kΩ", "500V", "R≥10Ω: ±300"],
      ["3W (5WS)", "17.5 ± 1.0", "6.5 ± 0.5", "0.80 ± 0.05", "0.1Ω – 1.5kΩ", "500V", "R≥10Ω: ±300"],
      ["5W (7WS)", "24.5 ± 1.5", "8.5 ± 0.5", "0.80 ± 0.05", "0.1Ω – 2.2kΩ", "500V", "R≥10Ω: ±300"]
    ],
    pnSegments: {
      zh: [
        ["KNP", "系列代码", "RX21 阻燃涂漆绕线"],
        ["2W", "功率等级", "1/4W ~ 5W (含 WS)"],
        ["J", "阻值精度", "J (±5%) / G (±2%)"],
        ["10R", "标称阻值", "0.1Ω ~ 2.2kΩ"],
        ["FK-SL", "成型/套管", "T 编带 / FK 脚 / 阻燃套管"]
      ],
      en: [
        ["KNP", "Series", "RX21 Flameproof Wirewound"],
        ["2W", "Power Rating", "1/4W to 5W (incl. WS)"],
        ["J", "Tolerance", "J (±5%) / G (±2%)"],
        ["10R", "Resistance", "0.1Ω to 2.2kΩ"],
        ["FK-SL", "Forming/Sleeve", "Tape / FK Standoff / Sleeve"]
      ]
    },
    apps: {
      zh: [
        ["01 · AC 输入抗雷击限流", "浪涌吸收与开机防冲击", "高热容合金电阻丝直接承受 1.2/50μs 雷击浪涌与大电容上电冲击，广泛用于 LED 驱动与电源输入端。"],
        ["02 · 充电桩与工业控制", "母线预充与电流检测", "低至 0.1Ω 的稳定阻值与阻燃漆层，满足充电模块、逆变器及电机驱动板的严苛工况。"],
        ["03 · 高压绝缘套管组件", "T52 / F 型阻燃套管", "可配套玻璃纤维或 PVC 绝缘套管（8 台专机加工），提升一次侧安规爬电距离与抗机械碰撞能力。"]
      ],
      en: [
        ["01 · AC Input Surge Limiting", "Inrush & Lightning Protection", "High-thermal-mass alloy wire absorbs 1.2/50μs surge and bulk capacitor inrush on power inputs."],
        ["02 · EV Chargers & Industrial", "Pre-Charge & Current Sensing", "Stable low-ohm ratings down to 0.1Ω with flameproof silicone coating for inverters and drives."],
        ["03 · Sleeved Safety Assemblies", "T52 / F-Type Insulated Sleeve", "Optional fiberglass/PVC sleeving (8 dedicated machines) boosts primary-side creepage clearance."]
      ]
    },
    faqs: {
      zh: [
        ["KNP 绕线电阻为何比薄膜电阻抗浪涌能力强得多？", "KNP 采用高导热瓷棒紧密绕制较粗的电阻合金丝，导热截面与热容比微米级薄膜大数十倍，短时脉冲（10μs–10ms）能量可均匀吸收而不烧断。"],
        ["KNP 是否支持定制熔断型（Fusing）特性？", "支持。华星实验室配备恒流源熔断时间测试仪与雷击浪涌发生器，可按客户安规要求定制指定过载倍数下的安全熔断曲线。"],
        ["KNP 绝缘耐压是多少？能否加套管提升耐压？", "本体绝缘耐压为 350V（1/4W–1/2W）与 500V（1W–5W）；加装阻燃绝缘套管后可进一步提升耐压及安规隔离等级。"],
        ["为什么低阻值（<5Ω）的 TCR 会有不同分级？", "低阻值档位引线电阻占比提高，按规格书标准划分：R≥10Ω 为 ±300 ppm/°C，5Ω<R<10Ω 为 ±500 ppm/°C，R<5Ω 不做硬性规定。"]
      ],
      en: [
        ["Why does KNP handle far higher surge energy than film resistors?", "Its heavy-gauge alloy resistance wire has orders of magnitude higher thermal mass than micron-thick films, absorbing 10μs–10ms spikes cleanly."],
        ["Can KNP be tailored for fusible / flameproof safety?", "Yes. Using our constant-current fusing tester and lightning surge generator, we can verify controlled open-circuit behavior per customer safety specs."],
        ["What is the dielectric voltage, and can sleeving increase it?", "Standard body insulation is 350V (1/4W–1/2W) and 500V (1W–5W); adding an insulated sleeve increases primary-side isolation clearance."],
        ["Why does TCR vary below 10Ω?", "Lead resistance becomes a larger fraction at very low ohmic values: R≥10Ω is ±300 ppm/°C, 5Ω<R<10Ω is ±500 ppm/°C."]
      ]
    }
  },
  nknp: {
    dimHeads: {
      zh: ["功率等级", "本体长 L (mm)", "本体径 ΦD (mm)", "引线径 Φd (mm)", "无感阻值范围", "绝缘耐压", "绕制工艺"],
      en: ["Power Rating", "Body L (mm)", "Dia ΦD (mm)", "Lead Φd (mm)", "Resistance", "Insulation V", "Winding Type"]
    },
    dimRows: {
      zh: [
        ["1/2W", "9.0 ± 0.5", "3.5 ± 0.5", "0.65 ± 0.05", "0.1Ω – 6.8Ω", "350V", "Ayrton-Perry 无感"],
        ["1W", "11.5 ± 1.0", "4.5 ± 0.5", "0.75 ± 0.05", "0.1Ω – 12Ω", "500V", "Ayrton-Perry 无感"],
        ["2W", "15.5 ± 1.0", "5.5 ± 0.5", "0.80 ± 0.05", "0.1Ω – 22Ω", "500V", "Ayrton-Perry 无感"],
        ["3W", "17.5 ± 1.0", "6.5 ± 0.5", "0.80 ± 0.05", "0.1Ω – 33Ω", "500V", "Ayrton-Perry 无感"],
        ["5WS", "17.5 ± 1.0", "6.5 ± 0.5", "0.80 ± 0.05", "0.1Ω – 33Ω", "500V", "Ayrton-Perry 无感"],
        ["5W", "24.5 ± 1.5", "8.5 ± 0.5", "0.80 ± 0.05", "0.1Ω – 43Ω", "500V", "Ayrton-Perry 无感"]
      ],
      en: [
        ["1/2W", "9.0 ± 0.5", "3.5 ± 0.5", "0.65 ± 0.05", "0.1Ω – 6.8Ω", "350V", "Ayrton-Perry Bifilar"],
        ["1W", "11.5 ± 1.0", "4.5 ± 0.5", "0.75 ± 0.05", "0.1Ω – 12Ω", "500V", "Ayrton-Perry Bifilar"],
        ["2W", "15.5 ± 1.0", "5.5 ± 0.5", "0.80 ± 0.05", "0.1Ω – 22Ω", "500V", "Ayrton-Perry Bifilar"],
        ["3W", "17.5 ± 1.0", "6.5 ± 0.5", "0.80 ± 0.05", "0.1Ω – 33Ω", "500V", "Ayrton-Perry Bifilar"],
        ["5WS", "17.5 ± 1.0", "6.5 ± 0.5", "0.80 ± 0.05", "0.1Ω – 33Ω", "500V", "Ayrton-Perry Bifilar"],
        ["5W", "24.5 ± 1.5", "8.5 ± 0.5", "0.80 ± 0.05", "0.1Ω – 43Ω", "500V", "Ayrton-Perry Bifilar"]
      ]
    },
    pnSegments: {
      zh: [
        ["NKNP", "系列代码", "无感阻燃绕线电阻"],
        ["3W", "功率等级", "1/2W ~ 5W (含 5WS)"],
        ["J", "阻值精度", "J (±5%)"],
        ["0R47", "标称阻值", "0.1Ω ~ 43Ω 低阻段"],
        ["T", "包装形态", "T 编带 / B 散装 / 成型"]
      ],
      en: [
        ["NKNP", "Series", "Non-Inductive Wirewound"],
        ["3W", "Power Rating", "1/2W to 5W (incl. 5WS)"],
        ["J", "Tolerance", "J (±5%)"],
        ["0R47", "Resistance", "0.1Ω to 43Ω Low-Ohm"],
        ["T", "Packaging", "Tape / Bulk / Formed"]
      ]
    },
    apps: {
      zh: [
        ["01 · 高频开关电源采样", "MOSFET 源极电流检测", "消除传统螺旋绕线带来的寄生电感与振铃尖峰，避免电流检测比较器误触发。"],
        ["02 · 功放与音频分频器", "大功率无感负载与阻尼", "在 20Hz–20kHz 全频段保持近乎纯阻特性，杜绝高频相移与失真。"],
        ["03 · 逆变器与脉冲电源", "高频缓冲与吸收支路", "兼具线绕电阻的高脉冲热容与极低残余电感，适合 IGBT/SiC 高速开关保护。"]
      ],
      en: [
        ["01 · High-Frequency SMPS Sensing", "MOSFET Source Current Sense", "Eliminates inductive ringing spikes on fast switching edges, preventing false OCP tripping."],
        ["02 · Hi-Fi Audio Crossovers", "Purely Resistive Damping", "Maintains flat impedance across 20Hz–20kHz without phase shift or HF roll-off."],
        ["03 · Inverters & Pulse Drives", "Fast Snubber & Clamping", "Combines wirewound pulse energy capacity with minimal residual inductance for IGBT/SiC stages."]
      ]
    },
    faqs: {
      zh: [
        ["NKNP 无感绕线是如何实现低寄生电感的？", "采用双线反向并绕（Ayrton-Perry 交叉绕法），两股电流产生的磁场方向相反、互相抵消，使残余电感大幅降至传统绕线电阻的极小比例。"],
        ["为什么 NKNP 的最大阻值比同功率 KNP 低？", "双向并绕结构等效为两根等长电阻丝并联，因此在相同瓷棒长度和线径下，NKNP 的最高可绕阻值约为 KNP 的四分之一（最高至 43Ω）。"],
        ["高频电流采样中，NKNP 比贴片合金电阻有何优势？", "在 1W–5W 较大脉冲功率、需单面波峰焊插件工艺或高散热隔离要求的电源板上，NKNP 轴向无感绕线具备更佳的脉冲耐受度与成本平衡。"],
        ["华星无感绕线产线交付周期如何？", "华星自有 110 台绕线机（含专用无感绕线工位），常规阻值打样 3–5 天，批量交付 7–12 天。"]
      ],
      en: [
        ["How does NKNP achieve ultra-low inductance?", "Using Ayrton-Perry opposing bifilar windings whose magnetic fields cancel each other out, minimizing parasitic inductance."],
        ["Why is NKNP's maximum resistance lower than KNP?", "Because two opposing windings are connected in parallel on the same ceramic core, the maximum achievable resistance is ~1/4 of standard KNP (up to 43Ω)."],
        ["When is NKNP preferred over SMD shunt resistors?", "On wave-soldered 1W–5W power boards needing high surge energy absorption and physical clearance off the PCB."],
        ["What is the lead time for NKNP?", "With 110 in-house winding machines, standard samples ship in 3–5 days and batch orders in 7–12 days."]
      ]
    }
  },
  rxm: {
    dimHeads: {
      zh: ["封装型号", "额定功率", "总长 L (mm)", "最大径 D (mm)", "端帽宽 C (mm)", "阻值范围", "卷盘包装 (PCS/Reel)"],
      en: ["Package", "Power", "Length L (mm)", "Dia D Max (mm)", "Cap C (mm)", "Resistance", "Embossed Reel"]
    },
    dimRows: [
      ["RXM 0207", "0.5W / 1WS", "5.90 ± 0.20", "2.25 max", "0.90 min", "1Ω – 100Ω", "2,000 pcs/reel"],
      ["RXM 0309", "1W / 2WS", "8.50 ± 0.30", "3.15 max", "1.10 min", "1Ω – 100Ω", "1,500 pcs/reel"],
      ["RXM 0410", "2W / 3WS", "10.0 ± 0.30", "4.05 max", "1.20 min", "1Ω – 100Ω", "1,000 pcs/reel"],
      ["RXM 0411", "3W", "11.5 ± 0.40", "4.40 max", "1.30 min", "1Ω – 100Ω", "1,000 pcs/reel"]
    ],
    pnSegments: {
      zh: [
        ["RXM", "系列代码", "双帽无引线贴片绕线"],
        ["0309", "封装尺寸", "0207 / 0309 / 0410 / 0411"],
        ["J", "阻值精度", "J (±5%) / G (±2%) / F (±1%)"],
        ["22R", "标称阻值", "1Ω ~ 100Ω"],
        ["TR", "包装形态", "压纹载带卷盘 (SMT)"]
      ],
      en: [
        ["RXM", "Series", "MELF Dual-Cap Wirewound"],
        ["0309", "Package", "0207 / 0309 / 0410 / 0411"],
        ["J", "Tolerance", "J (±5%) / G (±2%) / F (±1%)"],
        ["22R", "Resistance", "1Ω to 100Ω"],
        ["TR", "Packaging", "Embossed SMT Carrier Reel"]
      ]
    },
    apps: {
      zh: [
        ["01 · 全自动 SMT 贴装电源", "替代插件绕线降人工", "无引线圆柱 MELF 双帽结构直接上高速贴片机回流焊，彻底省去手工插件与剪脚工序。"],
        ["02 · 快充与氮化镓适配器", "高密度抗浪涌输入", "−55°C 至 +275°C 超宽温区配合 UL 1412 不燃认证，满足高密度快充板的安规与热冲击要求。"],
        ["03 · 智能电表与工业控制", "雷击脉冲保护", "圆柱均匀散热配合高热容绕线芯体，抗雷击浪涌能力远超同尺寸厚膜片式电阻。"]
      ],
      en: [
        ["01 · Automated SMT Power Boards", "Eliminate Manual Insertion", "Leadless cylindrical MELF dual-cap package runs on standard SMT pick-and-place and reflow lines."],
        ["02 · GaN & Fast Chargers", "Compact UL 1412 Surge Input", "−55°C to +275°C rating with UL 1412 flameproof compliance for high-density adapter inputs."],
        ["03 · Smart Meters & Industrial", "Lightning Impulse Protection", "Cylindrical wirewound thermal mass vastly outperforms flat thick-film chips under surge."]
      ]
    },
    faqs: {
      zh: [
        ["RXM 晶圆贴片电阻在回流焊时需要注意什么？", "建议使用标准无铅回流曲线（峰值 260°C ≤ 10s），并在焊盘设计中增加防滚动凹槽或合理钢网开孔，避免贴装移位。"],
        ["RXM 与普通 2512 厚膜贴片电阻相比优势在哪？", "2512 厚膜电阻受限于平面微米浆料，抗脉冲能力极弱；RXM 内部为实体绕线+耐高温阻燃漆，可承受数倍至数十倍的瞬态浪涌且通过 UL 1412 不燃试验。"],
        ["RXM 的温度降额范围是多少？", "RXM 在 −55°C 至 +70°C 保持 100% 额定功率，+70°C 以上线性降额至 +275°C 为 0%，耐温上限远高于普通贴片电阻（155°C）。"],
        ["能否提供 RXM 压纹载带尺寸图以便贴片机编程？", "可以。询盘时备注封装（0207/0309/0410/0411），我们将随样品一并发送完整压纹载带尺寸与推荐焊盘（Land Pattern）图纸。"]
      ],
      en: [
        ["What reflow profile is recommended for RXM MELF?", "Standard Pb-free reflow (peak 260°C ≤ 10s) with properly sized land patterns to prevent cylindrical rolling during reflow."],
        ["How does RXM compare to 2512 thick-film SMD chips?", "RXM houses a true wirewound element with flameproof coating, surviving orders-of-magnitude higher surge energy and UL 1412 flameproof tests."],
        ["What is the RXM derating range?", "100% rated power from −55°C to +70°C, derating linearly to 0% at +275°C—far exceeding standard 155°C SMD limits."],
        ["Do you supply carrier tape and land pattern drawings?", "Yes. Specify 0207/0309/0410/0411 on your RFQ and we include full embossed carrier tape and PCB footprint specs."]
      ]
    }
  },
  cr: {
    dimHeads: {
      zh: ["型号 / 功率", "外形长 L (mm)", "宽 W (mm)", "高 H (mm)", "引线 Φd (mm)", "线绕芯阻值", "皮膜芯阻值"],
      en: ["Type / Power", "Length L (mm)", "Width W (mm)", "Height H (mm)", "Lead Φd (mm)", "Wirewound Ω", "Film Core Ω"]
    },
    dimRows: {
      zh: [
        ["CR-L 1W", "14.0 ± 1.0", "6.0 ± 1.0", "6.0 ± 1.0", "0.65 ± 0.05", "0.1Ω – 47Ω", "51Ω – 10kΩ"],
        ["CR-L 2W", "18.0 ± 1.0", "7.0 ± 1.0", "7.0 ± 1.0", "0.75 ± 0.05", "0.1Ω – 100Ω", "110Ω – 56kΩ"],
        ["CR-L 3W", "22.0 ± 1.0", "8.0 ± 1.0", "8.0 ± 1.0", "0.80 ± 0.05", "0.1Ω – 220Ω", "240Ω – 100kΩ"],
        ["CR-L 5W", "22.0 ± 1.0", "9.5 ± 1.0", "9.5 ± 1.0", "0.80 ± 0.05", "0.1Ω – 390Ω", "430Ω – 150kΩ"],
        ["CR-L 7W", "35.0 ± 1.5", "9.5 ± 1.0", "9.5 ± 1.0", "0.80 ± 0.05", "0.1Ω – 560Ω", "620Ω – 220kΩ"],
        ["CR-L 10W", "48.0 ± 1.5", "9.5 ± 1.0", "9.5 ± 1.0", "0.80 ± 0.05", "0.1Ω – 1kΩ", "1.1kΩ – 330kΩ"],
        ["CR-L 15W", "48.0 ± 1.5", "12.5 ± 1.5", "12.5 ± 1.5", "0.80 ± 0.05", "0.5Ω – 1.5kΩ", "1.6kΩ – 330kΩ"],
        ["CR-L 20W", "63.0 ± 1.5", "12.5 ± 1.5", "12.5 ± 1.5", "0.80 ± 0.05", "0.5Ω – 2kΩ", "2.2kΩ – 330kΩ"],
        ["CR-L 30W / 40W", "75.0 / 90.0", "19.0 ± 1.5", "19.0 ± 1.5", "1.00 ± 0.05", "1Ω – 3.3kΩ", "按需定制"],
        ["CR-M 2W–10W", "立式侧脚 (M型)", "9.0 – 13.0", "20.0 – 48.0", "0.80 ± 0.05", "0.1Ω – 1kΩ", "高阻皮膜芯"]
      ],
      en: [
        ["CR-L 1W", "14.0 ± 1.0", "6.0 ± 1.0", "6.0 ± 1.0", "0.65 ± 0.05", "0.1Ω – 47Ω", "51Ω – 10kΩ"],
        ["CR-L 2W", "18.0 ± 1.0", "7.0 ± 1.0", "7.0 ± 1.0", "0.75 ± 0.05", "0.1Ω – 100Ω", "110Ω – 56kΩ"],
        ["CR-L 3W", "22.0 ± 1.0", "8.0 ± 1.0", "8.0 ± 1.0", "0.80 ± 0.05", "0.1Ω – 220Ω", "240Ω – 100kΩ"],
        ["CR-L 5W", "22.0 ± 1.0", "9.5 ± 1.0", "9.5 ± 1.0", "0.80 ± 0.05", "0.1Ω – 390Ω", "430Ω – 150kΩ"],
        ["CR-L 7W", "35.0 ± 1.5", "9.5 ± 1.0", "9.5 ± 1.0", "0.80 ± 0.05", "0.1Ω – 560Ω", "620Ω – 220kΩ"],
        ["CR-L 10W", "48.0 ± 1.5", "9.5 ± 1.0", "9.5 ± 1.0", "0.80 ± 0.05", "0.1Ω – 1kΩ", "1.1kΩ – 330kΩ"],
        ["CR-L 15W", "48.0 ± 1.5", "12.5 ± 1.5", "12.5 ± 1.5", "0.80 ± 0.05", "0.5Ω – 1.5kΩ", "1.6kΩ – 330kΩ"],
        ["CR-L 20W", "63.0 ± 1.5", "12.5 ± 1.5", "12.5 ± 1.5", "0.80 ± 0.05", "0.5Ω – 2kΩ", "2.2kΩ – 330kΩ"],
        ["CR-L 30W / 40W", "75.0 / 90.0", "19.0 ± 1.5", "19.0 ± 1.5", "1.00 ± 0.05", "1Ω – 3.3kΩ", "Custom on Request"],
        ["CR-M 2W–10W", "Vertical Radial (CR-M)", "9.0 – 13.0", "20.0 – 48.0", "0.80 ± 0.05", "0.1Ω – 1kΩ", "High-Ω Film Core"]
      ]
    },
    pnSegments: {
      zh: [
        ["CR-L", "结构代码", "CR-L 卧式 / CR-M 立式"],
        ["10W", "额定功率", "CR-L 1–40W / CR-M 2–10W"],
        ["J", "阻值精度", "J (±5%) / K (±10%)"],
        ["10R", "标称阻值", "低阻线绕 / 高阻皮膜"],
        ["B", "包装形态", "防震内盒散装"]
      ],
      en: [
        ["CR-L", "Structure", "CR-L Axial / CR-M Vertical"],
        ["10W", "Power Rating", "CR-L 1–40W / CR-M 2–10W"],
        ["J", "Tolerance", "J (±5%) / K (±10%)"],
        ["10R", "Resistance", "Wirewound / Film Core"],
        ["B", "Packaging", "Protective Partition Box"]
      ]
    },
    apps: {
      zh: [
        ["01 · 变频器与伺服制动", "大功率能量泄放", "瓷壳密封灌封耐高温、抗震动，10W–40W 档位适合电机刹车制动与直流母线泄放。"],
        ["02 · 新能源与充电电源", "预充限流与假负载", "线绕芯体承受高能量开机浪涌，有效保护接触器与母线电解电容免受冲击。"],
        ["03 · 功放与家电控制板", "立式 CR-M 省空间散热", "CR-M 侧脚立式结构减少 PCB 占板面积，并天然形成竖向烟囱对流散热。"]
      ],
      en: [
        ["01 · Drives & Servo Braking", "High-Power Energy Dumping", "Ceramic-encased 10W–40W resistors withstand vibration and heat in braking and DC-bus dump circuits."],
        ["02 · EV & Charger Power", "Pre-Charge & Dummy Load", "Wirewound cores absorb heavy capacitor pre-charge energy, protecting relays and bus capacitors."],
        ["03 · Audio & Appliance PCBs", "Vertical CR-M Space Saving", "CR-M vertical ceramic form reduces board footprint while enhancing natural chimney convection."]
      ]
    },
    faqs: {
      zh: [
        ["水泥电阻的“线绕芯”和“皮膜芯”有什么区别？", "低阻值段采用合金线绕芯（TCR ±300 ppm/°C，抗浪涌极强）；高阻值段受线径限制采用金属氧化皮膜芯（TCR ±700 ppm/°C），两者外观瓷壳一致。"],
        ["CR 水泥电阻满载时表面温度很高，PCB 布局要注意什么？", "10W–20W 水泥电阻满载时瓷壳温升可达 150°C–180°C。建议持续功耗控制在 ≤50% 额定功率，并与 PCB 留出 ≥3–5mm 散热间隙，远离电解电容和塑胶件。"],
        ["CR-L 和 CR-M 该怎么选？", "CR-L 为轴向卧式（1W–40W），抗机械振动更好、重心低；CR-M 为立式侧脚（2W–10W），适合占板面积紧凑但上方空间充裕的电源板。"],
        ["是否提供 RoHS 环保测试报告？", "是，CR 系列全线符合 RoHS 2.0 环保指令，可随批提供 SGS 环保检测报告与出货检验报告（CoA）。"]
      ],
      en: [
        ["What is the difference between Wirewound Core and Film Core CR?", "Lower resistances use an alloy wirewound core (±300 ppm/°C, superior surge); higher resistances use an oxide film core (±700 ppm/°C) inside the same ceramic housing."],
        ["What PCB precautions are needed for high-wattage CR?", "Surface ΔT can reach 150–180°C at 100% load. Keep continuous load ≤50% PR, elevate 3–5mm above the PCB, and maintain clearance from electrolytic capacitors."],
        ["How do I choose between CR-L and CR-M?", "CR-L (1–40W axial) offers lower center of gravity and higher vibration resistance; CR-M (2–10W vertical) saves PCB footprint when vertical clearance is available."],
        ["Is CR RoHS 2.0 compliant?", "Yes. Full RoHS 2.0 compliance with SGS reports and batch Certificates of Analysis (CoA) available on request."]
      ]
    }
  },
  forming: {
    dimHeads: {
      zh: ["加工/包装类型", "适用功率范围", "关键尺寸/跨距", "典型公差", "产线装备", "适配产线工艺"],
      en: ["Forming / Pack", "Power Range", "Key Pitch / Spec", "Typical Tol.", "In-House Units", "Assembly Line"]
    },
    dimRows: {
      zh: [
        ["M 卧式成型", "1/4W – 5W", "跨距 P = 10.0 – 25.0 mm", "±0.5 mm", "5 台卧式成型机", "手工插件 / 波峰焊"],
        ["F 立式成型", "1/4W – 5W", "脚距 F = 5.0 / 7.5 mm", "±0.5 mm", "5 台立式散装机", "紧凑型立插电源板"],
        ["FK 内折防倾倒", "1/2W – 5W", "支架高 H1 = 3.0 – 6.0 mm", "±0.5 mm", "立式专用模具", "防倾倒 / 防贴板散热"],
        ["FBT 立式编带", "MF 1/2W – 3W", "孔距 12.7mm · 脚距 5.0mm", "±0.3 mm", "3 台立式编带机", "立式自动插件机 (AI)"],
        ["T52 / T63 轴向编带", "1/8W – 5W", "带距 52.4 / 63.5 mm", "±1.5 mm", "全自动编带线", "卧式自动插件机 (AI)"],
        ["绝缘套管加工", "1/2W – 5W", "散装 / T52 / F 型阻燃套管", "耐压 ≥ 1.5kV", "8 台套管成型专机", "高压安规隔离防护"]
      ],
      en: [
        ["M Horizontal Bend", "1/4W – 5W", "Pitch P = 10.0 – 25.0 mm", "±0.5 mm", "5 Horizontal Formers", "Manual / Wave Soldering"],
        ["F Vertical Bend", "1/4W – 5W", "Lead Pitch F = 5.0 / 7.5 mm", "±0.5 mm", "5 Vertical Formers", "Compact Power PCBs"],
        ["FK Inner-Kink Standoff", "1/2W – 5W", "Standoff H1 = 3.0 – 6.0 mm", "±0.5 mm", "Dedicated Kink Tooling", "Anti-Tilt / Anti-Scorch"],
        ["FBT Radial Ammo Tape", "MF 1/2W – 3W", "Feed 12.7mm · Pitch 5.0mm", "±0.3 mm", "3 Radial Taping Units", "Radial Auto-Insertion (AI)"],
        ["T52 / T63 Axial Tape", "1/8W – 5W", "Span 52.4 / 63.5 mm", "±1.5 mm", "Automated Taping Lines", "Axial Auto-Insertion (AI)"],
        ["Insulated Sleeving", "1/2W – 5W", "Bulk / T52 / F-Type Sleeve", "Dielectric ≥ 1.5kV", "8 Sleeving Machines", "HV Primary Isolation"]
      ]
    },
    pnSegments: {
      zh: [
        ["BASE", "基础型号", "CF / MF / MOF / KNP / NKNP"],
        ["FORM", "脚型代码", "M 卧式 / F 立式 / FK 内折"],
        ["P12.5", "成型跨距", "按 PCB 孔距定制 (mm)"],
        ["H4.0", "切脚/架高", "引线留长或支架高度"],
        ["SL-BK", "附加防护", "可选阻燃黑/白套管"]
      ],
      en: [
        ["BASE", "Base Series", "CF / MF / MOF / KNP / NKNP"],
        ["FORM", "Bend Profile", "M Horiz / F Vert / FK Kink"],
        ["P12.5", "Lead Pitch", "Custom PCB Pitch (mm)"],
        ["H4.0", "Cut / Standoff", "Trim Length or Standoff H"],
        ["SL-BK", "Sleeving", "Optional Flameproof Sleeve"]
      ]
    },
    apps: {
      zh: [
        ["01 · 波峰焊防浮高防倾倒", "FK / 青蛙腿支架脚型", "成型内折台阶精准卡住 PCB 焊盘孔，防止过波峰焊时电阻歪斜、浮高或紧贴基板烤焦焊盘。"],
        ["02 · 高压安规隔离", "F 型与 T52 绝缘套管", "为一次侧绕线或氧化膜电阻加装阻燃套管，直接通过安规爬电距离测试，减少产线手工套管成本。"],
        ["03 · 自动插件机无缝上料", "T52 轴向与 FBT 立式弹药盒", "严格控制编带累积孔距误差与引线平直度，降低 AI 自动插件机抛料率至行业低位。"]
      ],
      en: [
        ["01 · Wave-Solder Anti-Tilt", "FK & Frog-Leg Standoffs", "Precision kinks seat firmly in PCB holes, preventing tilt, float, or board scorching during wave soldering."],
        ["02 · Primary-Side Isolation", "F-Type & T52 Sleeving", "Factory-installed flameproof sleeves ensure creepage compliance while eliminating manual factory sleeving."],
        ["03 · Zero-Jam Auto-Insertion", "T52 Axial & FBT Radial Ammo", "Tight cumulative pitch tolerances keep AI pick-and-insert rejection rates minimal."]
      ]
    },
    faqs: {
      zh: [
        ["定制成型需要开模费吗？打样需要多久？", "常规 M 卧式、F/FK 立式及常见跨距（10/12.5/15/20mm）均有现成模具，免开模费，3–5 天出样；特殊异形脚按图纸评估。"],
        ["切脚长度的公差可以控制到多少？", "标准切脚长度公差为 ±0.5 mm，如有自动化夹具或超薄外壳要求，可在询价时说明加严控制。"],
        ["绝缘套管采用什么材质？耐温多少？", "常规提供 UL 认证阻燃 PVC（105°C）及耐高温硅胶玻璃纤维套管（200°C+），按电阻实际工作温升匹配。"],
        ["如何提供成型需求给华星工程团队？", "只需在询盘中写明：基础型号、PCB 孔距（Pitch）、本体距板高度（H）与切脚长度（L），或直接邮件发送 CAD/PDF 简图至 sales@hx-ohm.com。"]
      ],
      en: [
        ["Are tooling fees required for custom forming?", "Standard M, F, FK profiles and common pitches (10/12.5/15/20mm) use existing tooling with zero NRE and 3–5 day sample turnaround."],
        ["What is the standard lead cut length tolerance?", "Standard trim tolerance is ±0.5 mm; tighter tolerances for automated fixtures can be arranged on request."],
        ["What sleeving materials and temp ratings are available?", "UL-rated flameproof PVC (105°C) and high-temp silicone fiberglass sleeving (200°C+), matched to resistor operating temperature."],
        ["What info do you need to quote custom forming?", "Share the base resistor series, PCB hole pitch, body standoff height, and cut lead length—or email a quick sketch to sales@hx-ohm.com."]
      ]
    }
  }
};

/**
 * Shared IEC 60115-1 / GB/T 5729 Reliability Qualification Matrix (used across Product Pages & Testing Lab).
 */
export const RELIABILITY_MATRIX = {
  heads: {
    zh: ["试验项目 (IEC 60115-1)", "标准测试条件", "判定标准 (ΔR 限值)", "适用范围"],
    en: ["Test Item (IEC 60115-1)", "Standard Test Condition", "Acceptance Criterion (ΔR)", "Scope"]
  },
  rows: {
    zh: [
      ["短时过负荷 (Cl. 4.13)", "2.5 × 额定电压（≤2×最高工作电压），持续 5 秒", "ΔR ≤ ±(1% ~ 2% R₀ + 0.05Ω)，无机械损伤", "全系列"],
      ["绝缘耐压 (Cl. 4.7)", "V 型金属块法，施加 350V–700V AC（50Hz）持续 1 分钟", "无击穿、无闪络、无电弧痕迹", "全系列"],
      ["绝缘电阻 (Cl. 4.6)", "500V DC（或 100V DC 小功率）测量引线与本体间", "≥ 1,000 MΩ（涂漆完好）", "全系列"],
      ["引线可焊性 (Cl. 4.17)", "245°C ± 5°C 无铅锡槽浸锡 3 ± 0.5 秒", "引线润湿覆盖面积 ≥ 95%，无针孔", "全系列"],
      ["耐焊接热 (Cl. 4.18)", "260°C ± 5°C 浸锡 10 ± 1 秒（距本体 2mm）", "ΔR ≤ ±(1% R₀ + 0.05Ω)，涂漆无龟裂", "全系列"],
      ["温度快速变化 (Cl. 4.19)", "−55°C (30min) ↔ +125°C/+155°C (30min)，循环 5 次", "ΔR ≤ ±(1% R₀ + 0.05Ω)，无涂层剥落", "全系列"],
      ["稳态湿热 (Cl. 4.24)", "40°C ± 2°C，相对湿度 90%–95% RH，240–500 小时", "ΔR ≤ ±(3% ~ 5% R₀ + 0.05Ω)", "全系列"],
      ["额定负载寿命 (Cl. 4.25)", "70°C 施加额定电压（通 1.5h / 断 0.5h），连续 1,000 小时", "ΔR ≤ ±(2% ~ 5% R₀ + 0.05Ω)，标识清晰", "全系列"],
      ["不燃性试验 (UL 1412)", "施加 5× / 10× 额定功率直至熔断或达规定时间", "无明火、无灼热滴落引燃下方医用纱布", "MOF / KNP / RXM"],
      ["抗雷击浪涌 (Cl. 4.27)", "1.2/50μs 标准雷击脉冲波（按客户安规等级设定电压）", "ΔR ≤ ±5%，不断路、不爆漆", "KNP / NKNP / CR"]
    ],
    en: [
      ["Short-Time Overload (Cl. 4.13)", "2.5 × RCWV (≤2× Max Working V) for 5 seconds", "ΔR ≤ ±(1–2% R₀ + 0.05Ω), no visual damage", "All Series"],
      ["Dielectric Withstanding (Cl. 4.7)", "V-block method, 350V–700V AC (50Hz) for 60s", "No breakdown, flashover, or arcing", "All Series"],
      ["Insulation Resistance (Cl. 4.6)", "500V DC (100V DC for 1/8W) body-to-lead", "≥ 1,000 MΩ with intact coating", "All Series"],
      ["Solderability (Cl. 4.17)", "245°C ± 5°C Pb-free solder bath for 3 ± 0.5s", "≥ 95% smooth wettable coverage", "All Series"],
      ["Resistance to Soldering Heat (Cl. 4.18)", "260°C ± 5°C solder bath for 10 ± 1s (2mm from body)", "ΔR ≤ ±(1% R₀ + 0.05Ω), no blistering", "All Series"],
      ["Rapid Temp. Change (Cl. 4.19)", "−55°C (30m) ↔ +125°C/+155°C (30m), 5 cycles", "ΔR ≤ ±(1% R₀ + 0.05Ω), no cracking", "All Series"],
      ["Damp Heat Steady State (Cl. 4.24)", "40°C ± 2°C, 90–95% RH for 240–500 hours", "ΔR ≤ ±(3–5% R₀ + 0.05Ω)", "All Series"],
      ["Load Life Endurance (Cl. 4.25)", "70°C at RCWV (1.5h ON / 0.5h OFF) for 1,000 hours", "ΔR ≤ ±(2–5% R₀ + 0.05Ω), legible marking", "All Series"],
      ["Flameproof Test (UL 1412)", "5× / 10× rated power fault overload to open/limit", "No flame or glowing drips igniting cheesecloth", "MOF / KNP / RXM"],
      ["Surge / Lightning (Cl. 4.27)", "1.2/50μs impulse waveform per safety spec", "ΔR ≤ ±5%, no open-circuit or coating burst", "KNP / NKNP / CR"]
    ]
  }
};

/**
 * Technical & Quality sub-page deep modules.
 */
export const SUBPAGE_DEEP = {
  deratingTable: {
    heads: {
      zh: ["环境温度 Ta", "CF / RT & MF / RJ (上限 125°C)", "MOF / RY 氧化膜 (上限 235°C)", "CR-L / CR-M 水泥 (上限 250°C)", "RXM / KNP / NKNP (上限 275°C)"],
      en: ["Ambient Ta", "CF/RT & MF/RJ (Max 125°C)", "MOF/RY Oxide (Max 235°C)", "CR-L/M Cement (Max 250°C)", "RXM / KNP / NKNP (Max 275°C)"]
    },
    rows: {
      zh: [
        ["−55°C ~ +70°C", "100% PR", "100% PR", "100% PR", "100% PR"],
        ["+85°C", "72.7% PR", "90.9% PR", "91.7% PR", "92.7% PR"],
        ["+100°C", "45.5% PR", "81.8% PR", "83.3% PR", "85.4% PR"],
        ["+125°C", "0% (终止点)", "66.7% PR", "69.4% PR", "73.2% PR"],
        ["+155°C", "—", "48.5% PR", "52.8% PR", "58.5% PR"],
        ["+200°C", "—", "21.2% PR", "27.8% PR", "36.6% PR"],
        ["+235°C", "—", "0% (终止点)", "8.3% PR", "19.5% PR"],
        ["+250°C", "—", "—", "0% (终止点)", "12.2% PR"],
        ["+275°C", "—", "—", "—", "0% (终止点)"]
      ],
      en: [
        ["−55°C ~ +70°C", "100% PR", "100% PR", "100% PR", "100% PR"],
        ["+85°C", "72.7% PR", "90.9% PR", "91.7% PR", "92.7% PR"],
        ["+100°C", "45.5% PR", "81.8% PR", "83.3% PR", "85.4% PR"],
        ["+125°C", "0% (Cutoff)", "66.7% PR", "69.4% PR", "73.2% PR"],
        ["+155°C", "—", "48.5% PR", "52.8% PR", "58.5% PR"],
        ["+200°C", "—", "21.2% PR", "27.8% PR", "36.6% PR"],
        ["+235°C", "—", "0% (Cutoff)", "8.3% PR", "19.5% PR"],
        ["+250°C", "—", "—", "0% (Cutoff)", "12.2% PR"],
        ["+275°C", "—", "—", "—", "0% (Cutoff)"]
      ]
    }
  },
  pcbGuidelines: {
    zh: [
      ["01 · 50% 功率裕量法则", "工业级长寿命降额", "虽然曲线允许在 70°C 下施加 100% PR，但 B2B 电源与工控设计强烈建议持续功耗 ≤ 50%–60% PR，将表面温升 ΔT 压低至 60°C 以内。"],
      ["02 · 立式架高防烤板", "FK 脚型与 3–5mm 间隙", "对于 2W 以上氧化膜、绕线与水泥电阻，建议采用 FK 带支架立式成型或卧式留高 3–5mm，避免 FR-4 基板长期受热发黄碳化。"],
      ["03 · 邻近热耦合间距", "远离电解电容与热敏件", "多颗功率电阻并排布局时，本体间距应 ≥ 1.5 倍本体直径，并与铝电解电容保持 ≥ 10mm 距离，防止相互烘烤缩短电容寿命。"],
      ["04 · 引线散热与焊盘", "粗引线导热效应", "轴向电阻 30%–45% 的热量通过引线传导至 PCB 铜箔。适当加大焊盘面积并保持引线长度 ≤ 10mm 可显著降低电阻热点温度。"]
    ],
    en: [
      ["01 · 50% Continuous Margin", "Industrial 10,000h+ Life", "While curves permit 100% PR up to 70°C, keep continuous B2B dissipation ≤50–60% PR to hold surface ΔT under 60°C."],
      ["02 · Standoff Clearance", "FK Kinks & 3–5mm Elevation", "Elevate ≥2W MOF, KNP, and CR bodies 3–5mm above the PCB via FK standoffs to prevent FR-4 laminate browning."],
      ["03 · Mutual Heating Spacing", "Keep Away from Electrolytics", "Space adjacent power resistors ≥1.5× body diameter apart and ≥10mm from aluminum electrolytic capacitors."],
      ["04 · Lead Thermal Sinking", "Copper Pad Conduction", "30–45% of axial resistor heat exits via the leads. Generous copper pads and short lead spans measurably cut hot-spot ΔT."]
    ]
  },
  deratingFaqs: {
    zh: [
      ["为什么 70°C 以下不是恒温而是恒功率？", "在 −55°C 至 +70°C 区间，电阻本体在 100% 额定功率下的热点温度仍低于涂层与基体允许上限；超过 70°C 后必须按线性削减功率，确保环境温度 + 自身温升不超过最高允许热点温度。"],
      ["密闭无风电源盒内的环境温度 Ta 该按哪一点算？", "不可按室温 25°C 计算！必须以热电偶实测电阻周围 15mm 处的机箱内部局部空气温度（常见 65°C–90°C）作为 Ta 代入降额曲线。"],
      ["短时脉冲过载时，是否必须满足连续功率降额？", "短时单脉冲（如 1ms–100ms 电容预充）主要受限于电阻丝绝热温升，可查阅上方右图的单脉冲过载曲线；但若是周期性重复脉冲，仍须计算平均功率并满足连续降额。"],
      ["如何快速估算电阻表面温升 ΔT？", "可按经验公式 ΔT ≈ P_applied × R_th 估算。例如 2W 电阻在 50% 负载（1W）下，表面温升通常在 45°C–55°C，远低于满载时的 95°C–115°C。"]
    ],
    en: [
      ["Why is the curve flat below 70°C?", "Below 70°C ambient, 100% rated power keeps the internal hot-spot below the coating limit. Above 70°C, power must decrease linearly so Ta + ΔT never exceeds Tmax."],
      ["Where should ambient temperature Ta be measured in an enclosure?", "Never use 25°C room air! Measure local air temperature ~15mm from the resistor body inside the sealed enclosure (typically 65–90°C)."],
      ["Do single surge pulses follow the steady-state derating curve?", "Isolated pulses (10μs–100ms) are governed by adiabatic thermal mass (see right-hand pulse curve). Repetitive pulses must also satisfy average steady-state derating."],
      ["How can I estimate surface temperature rise ΔT?", "Use ΔT ≈ P_applied × R_th. Operating a 2W resistor at 50% load (1W) typically keeps ΔT around 45–55°C versus 95–115°C at full load."]
    ]
  },
  colorCode: {
    heads: {
      zh: ["色环颜色", "有效数字", "倍率 (Multiplier)", "精度 (Tolerance)", "典型 TCR"],
      en: ["Band Color", "Digit", "Multiplier", "Tolerance", "Typical TCR"]
    },
    rows: [
      ["#111827", "黑 / Black", "0", "× 1 Ω", "—", "±250 ppm/°C"],
      ["#78350f", "棕 / Brown", "1", "× 10 Ω", "±1% (F)", "±100 ppm/°C"],
      ["#dc2626", "红 / Red", "2", "× 100 Ω", "±2% (G)", "±50 ppm/°C"],
      ["#ea580c", "橙 / Orange", "3", "× 1 kΩ", "—", "±15 ppm/°C"],
      ["#eab308", "黄 / Yellow", "4", "× 10 kΩ", "—", "±25 ppm/°C"],
      ["#16a34a", "绿 / Green", "5", "× 100 kΩ", "±0.5% (D)", "±20 ppm/°C"],
      ["#2563eb", "蓝 / Blue", "6", "× 1 MΩ", "±0.25% (C)", "±10 ppm/°C"],
      ["#7c3aed", "紫 / Violet", "7", "× 10 MΩ", "±0.1% (B)", "±5 ppm/°C"],
      ["#64748b", "灰 / Grey", "8", "—", "±0.05%", "—"],
      ["#f8fafc", "白 / White", "9", "—", "—", "—"],
      ["#d4a017", "金 / Gold", "—", "× 0.1 Ω", "±5% (J)", "—"],
      ["#94a3b8", "银 / Silver", "—", "× 0.01 Ω", "±10% (K)", "—"]
    ]
  },
  decisionMatrix: {
    heads: {
      zh: ["工程选型目标", "首选推荐系列", "备选系列", "核心选型理由"],
      en: ["Design Priority", "Primary Choice", "Alternative", "Engineering Rationale"]
    },
    rows: {
      zh: [
        ["通用消费类最低 BOM 成本", "CF / RT 碳膜", "MOF / RY", "1/8W–5W 全覆，1Ω–10MΩ 宽阻值，适合普通偏置与限流"],
        ["精密分压 / 低噪 / 低温漂", "MF / RJ 金属膜", "—", "±1% 精度、±100 ppm/°C，支持 FBT 立式自动编带"],
        ["高压高频吸收 / 阻燃耐高温", "MOF / RY 氧化膜", "KNP / RX21", "0.1Ω–560kΩ 高阻高压，阻燃漆层，235°C 上限"],
        ["强抗雷击 / 开机防浪涌限流", "KNP / RX21 绕线", "CR 水泥", "实体合金丝热容高，支持 1.2/50μs 浪涌与阻燃套管"],
        ["高频电流采样 / 音频无感负载", "NKNP 无感绕线", "—", "双线反向并绕抵消电感，0.1Ω–43Ω 纯阻频响"],
        ["全自动 SMT 贴装抗浪涌", "RXM 双帽 MELF", "—", "UL 1412 不燃认证，−55~+275°C，压纹载带直接贴片"],
        ["10W–40W 大功率制动 / 假负载", "CR-L / CR-M 水泥", "KNP 5W", "陶瓷矩形密封封装，高耐震与高能量泄放能力"]
      ],
      en: [
        ["Lowest BOM Cost (General Use)", "CF / RT Carbon Film", "MOF / RY", "1/8W–5W, 1Ω–10MΩ for bias, pull-up, and LED limiting"],
        ["Precision Divider / Low Noise", "MF / RJ Metal Film", "—", "±1% tolerance, ±100 ppm/°C, FBT radial tape available"],
        ["HV Snubber / Flameproof Heat", "MOF / RY Metal Oxide", "KNP / RX21", "High resistance to 560kΩ, flameproof lacquer, 235°C max"],
        ["AC Inrush & Lightning Surge", "KNP / RX21 Wirewound", "CR Cement", "High thermal mass alloy wire, 1.2/50μs surge, optional sleeve"],
        ["HF Current Sense / Audio Load", "NKNP Non-Inductive", "—", "Ayrton-Perry zero-inductance winding, 0.1Ω–43Ω"],
        ["Automated SMT Surge Protection", "RXM Dual-Cap MELF", "—", "UL 1412 flameproof, −55 to +275°C, embossed SMT reel"],
        ["10W–40W Braking / Dummy Load", "CR-L / CR-M Cement", "KNP 5W", "Ceramic-encased high energy dissipation and vibration endurance"]
      ]
    }
  },
  powerCompare: {
    heads: {
      zh: ["工程维度", "KNP / RX21 阻燃绕线", "NKNP 无感绕线", "CR-L / CR-M 水泥电阻"],
      en: ["Engineering Dimension", "KNP / RX21 Wirewound", "NKNP Non-Inductive", "CR-L / CR-M Cement"]
    },
    rows: {
      zh: [
        ["功率覆盖范围", "1/4W – 5W (含 WS 小型化)", "1/2W – 5W (含 5WS)", "CR-L 1W–40W / CR-M 2W–10W"],
        ["阻值范围", "0.1Ω – 2.2kΩ", "0.1Ω – 43Ω", "0.1Ω – 330kΩ (低阻绕线/高阻皮膜)"],
        ["寄生电感特性", "标准螺旋绕线（中低频适用）", "双线反绕无感（高频/音频适用）", "低阻为螺旋绕线 / 高阻为低感皮膜"],
        ["外包封结构", "阻燃硅树脂灰漆（可加绝缘套管）", "阻燃硅树脂灰漆", "矩形耐高温氧化铝瓷壳 + 无机水泥"],
        ["抗浪涌与能量吸收", "极强（短时可达 20–100× 额定功率）", "强（受限于双线并绕空间）", "超强（大热容陶瓷整体散热）"],
        ["自动化插件适配", "T 编带 / B 散装 / M·F·FK 成型", "T 编带 / B 散装 / M·F·FK 成型", "散装防震盒（手工插件/波峰焊）"]
      ],
      en: [
        ["Power Coverage", "1/4W – 5W (incl. WS)", "1/2W – 5W (incl. 5WS)", "CR-L 1–40W / CR-M 2–10W"],
        ["Resistance Range", "0.1Ω – 2.2kΩ", "0.1Ω – 43Ω", "0.1Ω – 330kΩ (WW / Film)"],
        ["Parasitic Inductance", "Standard helical (LF/DC)", "Ayrton-Perry non-inductive (HF)", "Helical (low Ω) / Film (high Ω)"],
        ["Encapsulation", "Flameproof silicone lacquer", "Flameproof silicone lacquer", "Rectangular ceramic + inorganic cement"],
        ["Surge Energy Mass", "Very High (20–100× short pulse)", "High (bifilar core)", "Extreme (high ceramic thermal mass)"],
        ["Auto-Insertion", "T Tape / Bulk / M·F·FK", "T Tape / Bulk / M·F·FK", "Partition Box (manual / wave)"]
      ]
    }
  },
  surgeCards: {
    zh: [
      ["01 · 电容预充能量公式", "E = ½ × C × V²", "电源上电瞬间，母线大电容充电能量约一半消耗在限流电阻上。例如 470μF 充电至 380V DC，单次脉冲能量 E ≈ 33.9 J，必须选用 3W–10W 绕线或水泥电阻。"],
      ["02 · 峰值电压校核", "V_peak ≤ √(P_pulse × R)", "即使单次能量未超标，过高瞬态尖峰电压仍会导致漆层击穿或螺旋匝间拉弧。1.2/50μs 浪涌回路建议选 1W 以上粗瓷棒 KNP 或加装绝缘套管。"],
      ["03 · UL 1412 安全熔断", "无明火开路保护", "在电源异常短路故障中，阻燃绕线与 RXM 晶圆电阻可在不产生明火、不引燃周边部件的前提下安全开路，助力整机通过 UL/IEC 安规认证。"]
    ],
    en: [
      ["01 · Capacitor Pre-Charge Energy", "E = ½ × C × V²", "During bulk cap charging, roughly half the stored energy dissipates in the limiting resistor. A 470μF cap at 380V DC delivers ~33.9 J—requiring 3W–10W KNP or CR."],
      ["02 · Peak Voltage Verification", "V_peak ≤ √(P_pulse × R)", "Excessive peak voltage can arc between adjacent winding turns even when energy is low. Use ≥1W larger bodies or sleeved builds for 1.2/50μs surge paths."],
      ["03 · UL 1412 Flameproof Safety", "Safe Fault Open-Circuit", "Under severe short-circuit faults, flameproof KNP and RXM open cleanly without flaming or dripping, supporting UL/IEC end-product certification."]
    ]
  },
  qcPlan: {
    heads: {
      zh: ["检验阶段", "核心管控项目", "抽样标准 / 频次", "主要检测仪器", "放行判定标准"],
      en: ["QC Stage", "Key Control Points", "Sampling / Freq.", "Instruments", "Acceptance Criteria"]
    },
    rows: {
      zh: [
        ["IQC 来料检验", "瓷棒同心度、合金丝阻值/线径、端帽镀层、阻燃漆粘度", "MIL-STD-105E Level II AQL 0.65", "千分尺、电阻桥、盐雾/镀层仪", "全项合格方可贴绿标入库"],
        ["IPQC 制程巡检", "压帽拉力、刻槽/绕线阻值分布、涂漆厚度、成型跨距", "首件全检 + 每 2 小时巡检", "2546/9330 数字桥、拉力计、投影仪", "首件签样确认，CPK 达标放行"],
        ["FQC 成品全检", "100% 自动分选阻值、色环/丝印外观、引线可焊性", "阻值 100% 机选 + 外观 AQL 0.4", "全自动分选编带机、显微镜", "剔除超差品与外观不良品"],
        ["OQC 出货抽检", "阻值复测、编带孔距/拉力、RoHS 批次核对、包装防潮标签", "AQL 0.4 (Major) / 1.0 (Minor)", "数字电桥、卡尺、温湿度记录", "随货附 CoA 检验报告放行"]
      ],
      en: [
        ["IQC Incoming", "Ceramic concentricity, alloy wire Ω/dia, cap plating, lacquer viscosity", "MIL-STD-105E L-II AQL 0.65", "Micrometer, LCR bridge, plating gauge", "100% pass required before warehouse release"],
        ["IPQC In-Process", "Cap pull force, trim/winding distribution, coat thickness, bend pitch", "First-article + every 2 hours", "2546/9330 bridges, pull tester, projector", "Signed first-article & SPC monitoring"],
        ["FQC Final Sort", "100% automated resistance sorting, color-band/marking, solderability", "100% Ω sort + AQL 0.4 visual", "Auto-sorting taping lines, microscope", "Zero out-of-tolerance units packed"],
        ["OQC Outgoing", "Resistance audit, tape pitch/peel force, RoHS lot match, moisture seal", "AQL 0.4 (Major) / 1.0 (Minor)", "Precision bridge, caliper, barcode check", "Released with batch CoA report"]
      ]
    }
  },
  traceCards: {
    zh: [
      ["01 · 一批一码全追溯", "从合金丝到出货箱", "每批订单关联原材料批号、绕线/刻槽机台号与检验员编号，客户扫码即可在 2 小时内定位全链路生产记录。"],
      ["02 · 100% 机选阻值分档", "杜绝混料与超差", "全自动编带线集成高精度四线制电桥，对每颗电阻进行实时阻值判定，超差品自动吹气剔除，防止混料流向客户。"],
      ["03 · 目标良率管控", "批次不良率 < 0.5%", "依托公司质量方针与月度质量目标（交期达成率 ≥ 98%、成品批次不良率 < 0.5%），持续优化设备工艺窗口。"]
    ],
    en: [
      ["01 · Lot Barcode Traceability", "Raw Wire to Shipping Carton", "Every shipment links raw material lot, winding/trimming machine ID, and QC inspector—full traceability retrieved within 2 hours."],
      ["02 · 100% Automated Ω Sorting", "Zero Mix-Up Prevention", "Inline 4-wire digital bridges verify every single resistor before taping, air-ejecting any out-of-spec part automatically."],
      ["03 · Target Quality KPIs", "Batch Defect Rate < 0.5%", "Driven by monthly quality targets (≥98% on-time delivery, <0.5% lot defect rate) with continuous SPC improvement."]
    ]
  },
  slaTable: {
    heads: {
      zh: ["订单类型", "标准交期", "参考起订量 (MOQ)", "标准包装形态", "工程支持"],
      en: ["Order Tier", "Standard Lead Time", "Reference MOQ", "Packaging", "Engineering Support"]
    },
    rows: {
      zh: [
        ["免费工程样品 (常规阻值)", "3 – 5 个工作日", "20 – 100 PCS / 规格", "防潮自封袋 + 标签", "提供规格书与替代料评估"],
        ["定制成型 / 套管打样", "5 – 7 个工作日", "100 – 500 PCS / 规格", "独立盒装 / 编带段", "按 PCB 图纸免费确认模具"],
        ["常规批量订单 (CF/MF/MOF/KNP)", "7 – 12 个工作日", "5,000 – 10,000 PCS", "T52 弹药盒 / FBT / 散装", "随货附 CoA 与 RoHS 报告"],
        ["大功率水泥 / RXM 卷盘批量", "10 – 15 个工作日", "1,000 – 2,000 PCS (按卷/箱)", "压纹载带卷盘 / 防震箱", "提供回流焊与热设计建议"]
      ],
      en: [
        ["Engineering Samples (Std)", "3 – 5 business days", "20 – 100 pcs / value", "Moisture-barrier bag", "Datasheet & cross-reference"],
        ["Custom Forming / Sleeving", "5 – 7 business days", "100 – 500 pcs / value", "Tray / sample ammo strip", "Free PCB pitch verification"],
        ["Standard Batch (CF/MF/MOF/KNP)", "7 – 12 business days", "5,000 – 10,000 pcs", "T52 Ammo / FBT / Bulk", "Batch CoA & RoHS report"],
        ["Power CR / RXM SMT Reels", "10 – 15 business days", "1,000 – 2,000 pcs", "Embossed Reel / Partition Box", "Reflow & thermal layout notes"]
      ]
    }
  },
  metroCards: {
    zh: [
      ["01 · 第三方周期计量", "CNAS 溯源校准", "全厂 2546 / 9330 数字电桥、恒流源熔断仪及温控箱每年送审第三方 CNAS 认证计量院校准，确保基准阻值零漂移。"],
      ["02 · 班前标准电阻点检", "日检防偏移机制", "每条刻槽、绕线及分选线开班前必须使用标准样件（0.1Ω / 100Ω / 10kΩ）校验测试仪表，异常立即锁机复校。"],
      ["03 · 设备 TPM 预防保养", "220+ 台专机稳定运行", "对 110 台绕线机、40 台刻槽机、37 台碰焊机与 24 台成型机执行周检/月保计划，保障旺季交期达成率 ≥ 98%。"]
    ],
    en: [
      ["01 · Annual CNAS Calibration", "Traceable Metrology", "All 2546/9330 digital bridges, fusing testers, and thermal chambers undergo annual third-party CNAS-traceable calibration."],
      ["02 · Daily Golden-Sample Check", "Pre-Shift Verification", "Every trimming, winding, and sorting line verifies bridge accuracy with golden reference resistors before each shift."],
      ["03 · Preventive TPM Maintenance", "220+ Machines Ready", "Scheduled weekly/monthly maintenance across 110 winders, 40 trimmers, 37 welders, and 24 formers sustains ≥98% OTD."]
    ]
  },
  d8Cards: {
    zh: [
      ["24 小时内 · D1–D3", "应急围堵与库存排查", "接到异常反馈 24 小时内建立跨部门小组，隔离同批在制品与库存，同步提供替代良品保障客户产线不停机。"],
      ["72 小时内 · D4–D5", "实验室失效分析与根因", "利用显微镜、恒流源、LCR 与温控箱复现失效模式，出具图文版根因分析报告与永久纠正措施方案。"],
      ["7 个工作日 · D6–D8", "验证闭环与防错固化", "连续 3 批跟踪验证改善效果，更新控制计划与作业指导书，输出完整 8D 报告归档关闭。"]
    ],
    en: [
      ["Within 24h · D1–D3", "Containment & Lot Quarantine", "Cross-functional team isolates suspect WIP/stock within 24h and expedites verified replacement lots to protect your line."],
      ["Within 72h · D4–D5", "Lab Failure Analysis & Root Cause", "Microscopy, LCR, and surge testing reproduce the failure mode and deliver a documented root-cause and corrective plan."],
      ["Within 7 Days · D6–D8", "Verification & Standardization", "Three consecutive lots verified; control plans and SOPs updated and closed with a formal 8D report."]
    ]
  },
  rohsTable: {
    heads: {
      zh: ["受限物质 (RoHS 2.0)", "化学符号 / 简称", "欧盟指令限值", "华星合规状态"],
      en: ["Restricted Substance (RoHS 2.0)", "Symbol / Acronym", "EU Directive Limit", "Huaxing Status"]
    },
    rows: {
      zh: [
        ["铅 / Lead", "Pb", "< 1,000 ppm (0.1%)", "PASS · SGS Annual"],
        ["汞 / Mercury", "Hg", "< 1,000 ppm (0.1%)", "PASS · SGS Annual"],
        ["镉 / Cadmium", "Cd", "< 100 ppm (0.01%)", "PASS · SGS Annual"],
        ["六价铬 / Hexavalent Chromium", "Cr⁶⁺", "< 1,000 ppm (0.1%)", "PASS · SGS Annual"],
        ["多溴联苯 / Polybrominated Biphenyls", "PBB", "< 1,000 ppm (0.1%)", "PASS · SGS Annual"],
        ["多溴二苯醚 / Polybrominated Diphenyl Ethers", "PBDE", "< 1,000 ppm (0.1%)", "PASS · SGS Annual"],
        ["邻苯二甲酸酯 (DEHP / BBP / DBP / DIBP)", "4 Phthalates (2015/863)", "< 1,000 ppm each", "PASS · SGS Annual"],
        ["REACH 高度关注物质", "SVHC 211+ Substances", "< 0.1% (w/w)", "PASS · Annual Audit"]
      ],
      en: [
        ["Lead", "Pb", "< 1,000 ppm (0.1%)", "PASS · SGS Annual"],
        ["Mercury", "Hg", "< 1,000 ppm (0.1%)", "PASS · SGS Annual"],
        ["Cadmium", "Cd", "< 100 ppm (0.01%)", "PASS · SGS Annual"],
        ["Hexavalent Chromium", "Cr⁶⁺", "< 1,000 ppm (0.1%)", "PASS · SGS Annual"],
        ["Polybrominated Biphenyls", "PBB", "< 1,000 ppm (0.1%)", "PASS · SGS Annual"],
        ["Polybrominated Diphenyl Ethers", "PBDE", "< 1,000 ppm (0.1%)", "PASS · SGS Annual"],
        ["Phthalates (DEHP / BBP / DBP / DIBP)", "4 Phthalates (2015/863)", "< 1,000 ppm each", "PASS · SGS Annual"],
        ["REACH Substances of Very High Concern", "SVHC 211+ Substances", "< 0.1% (w/w)", "PASS · Annual Audit"]
      ]
    }
  },
  auditCards: {
    zh: [
      ["01 · 出货检验报告 (CoA)", "随批提供实测数据", "包含批次号、阻值分布范围、外观/可焊性抽检记录与出货判定签章，直接对接客户 IQC 免检或快检流程。"],
      ["02 · SGS 环保与材料声明", "RoHS 2.0 & REACH SVHC", "提供年度第三方 SGS 检测报告及均质材料成分表，助力出口欧美、日韩市场整机环保审核。"],
      ["03 · 工程承认书与图纸", "完整规格与脚型图纸", "提供中英文版产品承认书（含降额曲线、尺寸公差、编带包装图与试验条件），支持客户二方审厂与资料归档。"]
    ],
    en: [
      ["01 · Certificate of Analysis (CoA)", "Lot-Specific Test Data", "Includes lot ID, resistance distribution, visual/solderability AQL results, and QA sign-off for streamlined IQC."],
      ["02 · SGS RoHS & REACH Reports", "Global Export Compliance", "Annual third-party SGS reports and homogeneous material declarations supporting EU, US, Japan, and Korea exports."],
      ["03 · Approval Sheets & Drawings", "Bilingual Specs & CAD", "Bilingual approval datasheets with derating curves, forming tolerances, and carrier tape drawings for supplier qualification."]
    ]
  }
};
