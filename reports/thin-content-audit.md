# hx-ohm.com（v45）全站内容单薄诊断报告

> **阶段一 · 只读体检完成**。本报告生成前后未修改任何正式 HTML、sitemap、JS 或 CSS；仅新增 `reports/` 诊断产物。
>
> 仓库：`/Users/a1-6/Downloads/华星机电_企业综合宣传册/huaxing-resistor`（477 HTML / 476 sitemap URL）
> 生成日期：2026-12-27（Asia/Shanghai）
> 基线检查：`node tools/check-site.mjs` → **8209 checks，0 failures**（Static 477 页、1440px 477 页、390px 477 页）

## 0. 结论速览

1. **规模对得上**：477 个 HTML = 476 个 sitemap URL + `404.html`；`https://hx-ohm.com/` 对应 `zh.html`、`/ar/` 等目录首页对应各自的 `index.html`，无孤立页、无缺页、sitemap 无重复。**本阶段没有新增任何 URL、路由或页面**。
2. **正文厚度**：477 页有效正文合计 **304,814 EWU**（词当量；见 §1），去空白字符 **1,325,824**，单页中位数 **496 EWU**。有 243 页（50.9%）低于 500 EWU；只有 101 页（21.2%）有 FAQ，且这 101 页都输出 FAQPage 结构化数据。
3. **分级结果**：**P0 = 139 页（29.1%）**，**P1 = 319 页（66.9%）**，**P2 = 19 页（4.0%）**。
   - P0 = 8 大核心系列的 72 个本地化页 + 9 组替代页的 60 个本地化页 + 7 个阿拉伯语严重缩水页。
   - P1 = 安规/成型/行业指南/News/质量与 SQE/技术笔记/技术资料/About/产品总览等剩余内容页。
   - P2 = 辅助页（8 个首页、8 个非阿语联系页、2 个 Terms、404），仅做实体信息清理，不需要扩写正文。
4. **最高优先级不是“凑字数”**，而是补足决策型模块：替代页 60 页全部缺 TL;DR 工程结论、3 步 SQE 切换验证清单、FAQ；安规与成型 12 页是 H2=1、参数表=0、FAQ=0 的模板化薄页；8 大产品页均缺少系统性的失效模式/避坑与 PCB 级热设计内容。
5. **必须在阶段二动笔前解决的内部真源冲突**：RXM 同页两张规格表互相矛盾（9 个语言页全部存在）、147 个交互式料号生成器未按系列裁剪且 67 页默认输出的是越界/不存在的料号、`ai/summary.json` 与 `llms*.txt` 仍保留旧宝安厂址/旧电话/旧页数。**这些属于第 2、3 条红线，不能靠文案“润色”掩盖。**
6. **旧实体残留**：阶段一初报的 28 页/59 处、131 页/180 处是漏算；阶段二全量回扫（含阿拉伯/俄/韩转写、法语大小写与中文“七大”）得到 **42 个 HTML / 95 处旧宝安地址，372 个 HTML / 585 处 7-Series 家族字样**。其中 2 个日语页仍有燕罗/洪湖路旧厂址全文；9 个联系页仍保留 0755 旧电话。未发现伪造的 UL File No. 或 ISO 证书编号，但也没有可用的 UL File No.；不得补造。批次 0 已按回扫后的全集清零。

### 阶段二准入阻断项（建议先确认/修复，再开始内容批次）

| # | 阻断项 | 证据位置 | 不处理的后果 |
|---|---|---|---|
| B1 | **RXM 同页两张规格表数值冲突** | 9 个 `*/products/rxm.html`，§3.4.2 | 无法判断齿距、功率、外形；会违反内部参数锁定红线 |
| B2 | **交互式料号生成器超规格** | 147 个 `fx-pn-builder`；67 页有越界默认输出；`assets/js/flagship.js` 仅拼接字段、无校验；§3.4.3 | 用户可生成 `KNP-1W-10K`、`RXM-1W-10K`、`CR-M-1W`、`NKNP-1W-10K` 等不存在的料号并一键询价 |
| B3 | **真源文件自相矛盾/过期** | `ai/summary.json`、`ai/service.json`、`llms.txt`、`llms-full.txt`；§3.4.1 | 阶段二“以真源为准”时无法唯一取值 |
| B4 | **旧宝安厂址、0755 旧电话、7-Series、JSON-LD 地址混用** | §3.4.4 | 直接触犯品牌实体消歧红线 |
| B5 | **缺少可引用的实证编号** | 无 UL File No.；`Dec 2008`、`UL safety (2013)`、`CNAS`、`AQL 0.4/0.65`、`716 SKUs` 等未在四份真源中闭合；§3.4.5 | 继续扩写会放大不可核验的实证表述；只能加 `<!-- TODO: 待厂方补充真实编号 -->` 并汇总 |

> 本阶段**没有**写入任何 TODO 注释，也没有改任何网页。是否先修 B1–B5、按什么顺序修，请确认后再进入阶段二。

---

## 1. 测量口径与边界

- **扫描范围**：仓库内全部 477 个 HTML（含 `404.html`、`zh.html` 及顶层中文/英文重复入口）。`sitemap.xml` 476 个 `<loc>` 单独核对，未改 URL。
- **正文提取**：仅取 `<main id="main-content">`；剔除 nav、header、footer、script、style、noscript、form、button、input、select、textarea、svg，以及 `related`、`breadcrumb`、`cookie`、`modal`、`popup` 区块。**替代页对比表和产品规格表保留**。
- **有效词数（EWU, word-equivalent units）**：拉丁/西里尔/阿拉伯文按词计；CJK 按字计（每个汉字/假名/谚文字计 1）。同时记录去空白字符数。**因此 zh/ja/ko 的 EWU 会因文字密度高于英文，不能直接与英语页比“缩水率”；这类语种改用结构对等检查（H2、参数表、FAQ）判断。**
- **H2/H3**：剔除导航/页脚/related 后 `<main>` 内的 H2/H3 数量。
- **结构化参数表**：`<main>` 内 ≥3 行的 `<table>` 计数（含 thead 行）；xref 表、对比表、规格表、可靠性测试矩阵均计入。
- **FAQ/实证覆盖**：`<details class="fx-faq-item">` 与 JSON-LD `FAQPage/Question` 数量取较大值；结构化数据另统计。证据字段包括标准号、认证提及、数值/单位 token 数。
- **缩水率**：同 route 的 locale EWU ÷ EN EWU。对 ar/es/fr/pt/ru 直接可比；对 zh/ja/ko 只作参考。**额外执行 H2 / 参数表 / FAQ 的结构对等差值扫描**。
- **分级口径**：
  - **P0**：8 大核心产品页全部本地化实例（72）+ 9 组替代页全部本地化实例（60）+ 阿拉伯语相对英文 EWU ≤65% 的 7 个严重缩水页。核心产品页即便 EWU 不低，只要缺少必需工程模块也进 P0。
  - **P1**：未被 P0 吸收的 safety / forming / guide / news / quality / note / technical / about / product_hub / forming_detail 页面。
  - **P2**：未被 P0 吸收的 home / contact / legal / 404 辅助页。
- **输出文件**：
  - `reports/thin-content-metrics.json`：477 页全部字段与每页 H2 文本，可复算；
  - `reports/thin-content-metrics.csv`：477 行逐页清单（含 priority、EWU、H2、表、FAQ、相对英文缩放比、模块 flag）；
  - `reports/audit_scan.py`：只读扫描脚本；
  - `reports/baseline-check-site.log`：基线检查日志。
- **局限**：这是结构与数值诊断，不代表本轮已经联网核验外部参数；外部核验是阶段二动作。自动 flag 只用于初筛，最终缺模块结论按 §3 的人工核读口径列出。

---

## 2. 全站内容厚度分布

### 2.1 按页面类型

| 页面类型 | n | EWU min / med / max | H2 中位 | 参数表中位 | 有 FAQ 页 | 有参数表页 | 分级分布 |
|---|---:|---:|---:|---:|---:|---:|---|
| 核心产品页 product | 72 | 624 / 898 / 1771 | 7 | 2 | 72 | 72 | P0 72 |
| 成型产品详页 forming_detail | 9 | 680 / 988 / 1916 | 7 | 2 | 9 | 9 | P1 9 |
| 产品总览 product_hub | 9 | 190 / 535 / 1130 | 4 | 0 | 0 | 0 | P0 1 / P1 8 |
| 大牌替代 alternative | 60 | 274 / 300 / 693 | 1 | 1 | 0 | 57 | P0 60 |
| 安规浪涌 safety | 6 | 458 / 577 / 698 | 1 | 0 | 0 | 0 | P1 6 |
| 成型编带 forming | 6 | 454 / 574 / 697 | 1 | 0 | 0 | 0 | P1 6 |
| 行业指南 guide | 72 | 244 / 447 / 1220 | 5 | 1 | 0 | 63 | P1 72 |
| 技术笔记 note | 54 | 216 / 278 / 706 | 2 | 0.5 | 0 | 27 | P1 54 |
| 技术资料 technical | 94 | 277 / 583 / 2331 | 4 | 1 | 18 | 72 | P0 1 / P1 93 |
| 质量与合规 quality | 63 | 234 / 415 / 2162 | 3 | 1 | 0 | 63 | P0 2 / P1 61 |
| News & Insights 列表 news | 2 | 384 / 431 / 478 | 10 | 0 | 0 | 0 | P1 2 |
| About | 9 | 89 / 551 / 1283 | 7 | 0 | 0 | 0 | P0 1 / P1 8 |
| Contact | 9 | 61 / 244 / 512 | 3 | 0 | 0 | 0 | P0 1 / P2 8 |
| Terms | 2 | 416 / 535 / 655 | 6 | 0 | 0 | 0 | P2 2 |
| Home | 9 | 1447 / 2258 / 4474 | 11 | 2 | 2 | 9 | P0 1 / P2 8 |
| 404 | 1 | 49 / 49 / 49 | 0 | 0 | 0 | 0 | P2 1 |
| **合计** | **477** | **49 / 496 / 4474** | **4** | **1** | **101** | **372** | **P0 139 / P1 319 / P2 19** |

补充分布：EWU <300 = 92 页；300–499 = 151 页；500–799 = 110 页；800–1199 = 81 页；≥1200 = 43 页。105 页（22.0%）没有结构化参数表。有 FAQ 的 101 页全部带 FAQPage JSON-LD；其余 376 页无 FAQ。

**读法**：这是“内容厚度/信息模块”体检，不是可读性评分。Home 页平均 EWU 很高，不代表其产品页就充分；反过来，产品页有 7 个 H2 也不代表已包含欧美工程师需要的失效、降额、验证边界。

### 2.2 9 语种覆盖：477 页实际只有 50 条 route 做到 9 语种

| 语言 | HTML 页数 | 说明 |
|---|---:|---|
| zh | 64 | 顶层中文版 + `zh.html` |
| en | 63 | `/en/*` 56 + 顶层英文入口/About/Contact/Products/Technical/Terms 等 |
| ar / es / fr / ja / ko / pt / ru | 各 50 | 每个语言目录 50 页 |

- **50 条 route ×9 语种 = 450 页**；
- **13 条 route 只有 zh+en = 26 页**；
- `404.html` = 1 页；
- 合计 477。

**只有 zh/en、缺 7 个语种（ar/es/fr/ja/ko/pt/ru）的 13 条 route：**

| 分组 | 缺失语种的 route |
|---|---|
| 安规浪涌（3） | `solutions/ul-1412-fusible-resistors.html`、`solutions/iec-61000-4-5-surge-resistors.html`、`solutions/iec-62368-1-bleeder-resistors.html` |
| 成型编带（3） | `solutions/preformed-axial-resistors.html`、`solutions/fbt-5mm-vertical-taped-resistors.html`、`solutions/insulated-sleeve-resistors.html` |
| 大牌替代（3） | `solutions/koa-mos-alternative.html`、`solutions/ohmite-mox-alternative.html`、`solutions/ohmite-tww-alternative.html` |
| 其他（4） | `news.html`、`technical/lead-forming-mold-checker.html`、`technical/tco-savings-calculator.html`、`terms.html` |

> 注：`terms.html` 只有 zh/en 属于法务页例外，不计入核心语种缺口；其余 12 条是会把高价值工程页暴露给 7 个语种时直接缺失的真实缺口。全站首页的 FAQ（FAQPage 4 问）只在 en 与 zh 有，7 个小语种首页均为 FAQ 0（结构对等扫描发现）。

---

## 3. P0：核心转化与决策页（139 页）

### 3.1 8 大核心产品页（72 页）

**共同现状（先肯定已具备的）**：8 个系列、9 语种齐全；每页 7 个 H2、8–9 个 H3、2–3 个参数表、3–4 条 FAQ；已有 IEC 60115-1 / GB/T 5729 的 8 行可靠性测试矩阵、料号解码、应用用途与 CTA。英文 EWU 800–1002，中文 1537–1771，并非“没字”；缺的是**工程师会拿来否决/放行的边界信息**。

**A 清单口径**：A1 = 降额/热设计指引；A2 = 典型失效模式与避坑；A3 = 工艺结构/材料/检验与包装数量；A4 = 工程采购 FAQ（MOQ/LCSC 样片/成型周期）。下表“缺”表示未见独立、系统化内容，不等于页面完全没有相关词。

| 系列（EN 路径 `en/products/…`） | EN EWU | 已有/可保留 | 缺失重点 | 语种 |
|---|---:|---|---|---:|
| `cf.html` | 893 | A1 已有（70°C→125°C 降额）；4 FAQ；IEC 测试矩阵 | A2 系统性失效/避坑；A3 材质-涂装-引脚-包装数量；A4 MOQ/LCSC/成型；PCB 铜箔/间距/温升建议 | 9 |
| `mf.html` | 874 | A1 已有；4 FAQ；精度/噪声选型 | A2；A3；A4；builder 的 5W/容差选项越界（见 §3.4.3） | 9 |
| `mof.html` | 816 | 4 FAQ；WS 热折衷问答 | **A1 缺**；A2；A3；A4；PCB 热设计 | 9 |
| `ri40.html` | 866 | 3 FAQ；5000V/10 kV 规格明确 | **A1 缺**；**A2 高压爬电距离/电弧/防潮失效**；A3；A4；仅有 3 条 FAQ | 9 |
| `knp.html` | 890 | 4 FAQ；绕线脉冲与 fusing/爬电问答 | **A1 缺**；A2 仅 FAQ 片段（受控开路/爬电，需系统化）；A3；A4 | 9 |
| `nknp.html` | 800 | 4 FAQ；43Ω 上限解释 | **A1 缺**；**A2 感抗回落/脉冲能量边界**；A3；A4 | 9 |
| `rxm.html` | 896 | A1 已有（70→275°C）；4 FAQ；回流焊问答 | A2 立碑/回流/焊盘边界（需系统化）；A3 材料/包装数量（且现有两张表冲突）；A4；builder 包装选项冲突 | 9 |
| `cr.html` | 1002 | 4 FAQ；70°C/25°C 环境温度分界；CR-L/CR-M 选型 | A2 水泥体开裂/浪涌/热冲击；A3 工艺与包装数量；A4；PCB 散热间距；**builder 系列代码/包装选项不一致** | 9 |

**8 系列通用缺口（可直接作为 A2/A3 写作范围）**：
- 没有“先测什么再量产”的 3 项验证边界（成型孔距/焊盘、浪涌实测、温升/热成像）；
- 没有 PCB 安装距离、铜箔散热面积、邻近发热器件、机壳内环温的**通用工程准则**（只能写通用准则+标注本系列额定上限；不得伪造实测）；
- 没有磁棒/瓷体、涂装、引脚镀层的材料级说明；未见“UL94 V-0”证据，不得凭空写；
- 包装数量目前只有 RXM 页面有 pcs 数；其余系列缺 T52/T63/F/B/P 的件数/箱规；
- FAQ 解决了部分参数问题，但**没有**回答“MOQ、LCSC #12344 现货/样片、M/F 成型跨距 ±0.5 mm 与 3–5 天样期”这些采购痛点。真源里有 `forming-molds.json` 的 0 开模费、跨距与样期，可引用，但本阶段不改。

**拟联网核验的外部来源（A 类）**：
- 标准/测试：`IEC 60115-1`（Cl. 4.13 短时过载等条款原文）、`GB/T 5729`、`IEC 60063`（E 系列）、`IEC 60286-2`（编带）、`IEC 62368-1`（爬电/绝缘，安全页也会用）；
- 工艺/焊装：`JEDEC J-STD-020`（回流等级）、`IPC-7351` / `IPC-A-610`（焊盘、通孔焊接验收）、`UL 94`（若厂方能提供 V-0 证据才可写）；
- 原厂/分销：Vishay、Yageo、Ohmite、KOA、Firstohm 官方 datasheet；DigiKey / Mouser / LCSC 的在售/包装/交期页（仅用于竞品对照，内部参数仍以仓库真源为准）。

### 3.2 9 组大牌替代页（60 页）— P0 主战场

**所有 60 页缺**：① 顶部 ≤60 字 TL;DR 工程替代结论；② 3 步 SQE 切换验证清单；③ FAQ（全部 FAQ=0）。**其中 6 条 route 的 8 个非英文版本还缺“透明差异对比表”这一整个 H2/表**；3 条只有 zh/en 的新版页面缺对比表且缺 7 语种。所有替代页 H2 中位数=1，EWU 中位数=300。

| 替代 route（`en/solutions/…`） | 竞品目标族 | EN EWU | 语种 | EN 对比表 | 主要缺口 |
|---|---|---:|---:|---|---|
| `vishay-vr-alternative.html` | Vishay VR25 / VR37 / VR68 | 405 | 9 | 有 | TL;DR；3 步 SQE；FAQ；PA 边界透明化 |
| `vishay-pr02-alternative.html` | Vishay PR01–PR03 / Yageo RSF / KOA MOS | 401 | 9 | 有 | TL;DR；3 步 SQE；FAQ |
| `vishay-ns-alternative.html` | Vishay Dale NS-2B / NS-5 / Yageo NKN | 385 | 9 | 有 | TL;DR；3 步 SQE；FAQ；50Ω 必须保留“Custom >43Ω”限定 |
| `firstohm-swm-alternative.html` | Firstohm SWM / SWM-F / TE SMW | 413 | 9 | 有 | TL;DR；3 步 SQE；FAQ；RXM 焊盘/包装差异 |
| `yageo-knp-alternative.html` | Yageo KNP / FKN / Vishay AC01–AC05 | 420 | 9 | 有 | TL;DR；3 步 SQE；FAQ |
| `yageo-sqp-alternative.html` | Yageo SQP / SQM / SQZ / TE SQP | 398 | 9 | 有 | TL;DR；3 步 SQE；FAQ；CR-M 2–10W 与 CR-L 1–40W 分列 |
| `koa-mos-alternative.html` | KOA MOS / MOSX | 562 | 2 | **无**（仅 xref） | **缺并排参数对比表**；TL;DR；3 步 SQE；FAQ；7 语种 |
| `ohmite-mox-alternative.html` | Ohmite MOX / Mini-Mox | 560 | 2 | **无**（仅 xref） | 同上 |
| `ohmite-tww-alternative.html` | Ohmite TWW / TUW | 541 | 2 | **无**（仅 xref） | 同上；CR-M 1W 默认料号越界（§3.4.3） |

**已做过的数值初筛**：9 个英文 xref 表共 **49 条完整竞品 MPN 行**；逐条比对 series 功率/阻值包络，除 1 条明确标注 `Custom Engineering (Consult Factory)` 的 NKNP 5W 50Ω 外，没有发现超出内部包络的 xref 行。**这不等于 MPN 已在分销商验证**——阶段二必须逐条做 DigiKey/Mouser/LCSC/OEM 查活，并核对包装后缀与位数。

**透明对比表应覆盖的字段**（据用户要求，后续逐项联网复核）：功率覆盖、阻值范围、体长/直径、TCR、耐脉冲/安规、典型交期、成型开模费。内部侧只能引用 `ai/parametric-catalog.json`、`ai/forming-molds.json`、`ai/quality-sla.json`、`llms-full.txt`；与竞品的差异必须来自原厂 datasheet。

**拟联网核验的外部来源（B 类）**：
- Vishay 官方 datasheet / 产品页：VR25、VR37、VR68、PR01、PR02、PR03、Dale NS-2B、NS-5、AC01、AC03、AC05；
- Yageo 官方：SQP、SQM、SQZ、NKN、KNP、FKN、RSF、MFR、CFR；
- Ohmite 官方：MOX、Mini-Mox、TWW、TUW；KOA Speer 官方：MOS、MOSX；Firstohm 官方：SWM、SWM-F；
- TE Connectivity 官方：HVR、ROX、SMW、EP、FRN 等（按具体 route 的竞品族取用）；
- DigiKey / Mouser / LCSC / element14 / RS Components：真实 MPN、包装尾缀、库存/交期、停产/替代趋势的交叉核验入口；
- LCSC 官方品牌页：<https://www.lcsc.com/brand-detail/12344.html>（Brand ID #12344，Huaxing Mechanical-Elec.）。
- 注意：不使用“竞品一定 16–30 周”这类无来源统一口径；交期只能写“查到的某 MPN/某时点的分销商数据”，并注明日期/条件。

### 3.3 阿拉伯语严重缩水页（7 页，已计入 P0）

以同 route 英文 EWU 为分母，`ar` 的 EWU ≤65% 的页面：

| 页面 | 现 EWU（ar） | 同 route EN EWU | 缩水率 | 主要缺口 |
|---|---:|---:|---:|---|
| `ar/about.html` | 89 | 537 | 17% | 公司实体/制造基地/质量证据几乎丢失；仍含旧宝安表述（§3.4.4） |
| `ar/contact.html` | 61 | 236 | 26% | 联系方式/询价路径/工厂信息缩水；仍有 0755 旧电话 |
| `ar/products.html` | 190 | 643 | 30% | 8 系列总览、选型信息缩水 |
| `ar/quality.html` | 308 | 1017 | 30% | 质量流程/认证/检查矩阵缩水 |
| `ar/technical-data.html` | 395 | 1253 | 32% | 技术总表/设备/包装数据缩水 |
| `ar/quality/process.html` | 258 | 400 | 64% | IQC/IPQC/FQC/OQC 说明缩水 |
| `ar/index.html` | 1447 | 2286 | 63% | 首页 FAQ/部分应用块缩水（7 小语种首页均缺 en 的 FAQPage 4 问） |

**全语种缩水概览**（50 条可比 route 各自与 EN 比；zh 有 63 条可比，含顶层差异，仅供参考）：

| 语种 | 可比 route 数 | EWU 比中位 | 最低 | <80% 的 route 数 | 结构对等缺口页数 |
|---|---:|---:|---:|---:|---:|
| ar | 50 | 78% | 17% | 28 | 7 |
| es | 50 | 101% | 71% | 7 | 7 |
| fr | 50 | 100% | 71% | 7 | 7 |
| pt | 50 | 102% | 71% | 6 | 7 |
| ru | 50 | 99% | 70% | 7 | 7 |
| zh | 63 | 181% | 71% | 6 | 9 |
| ja | 50 | 142% | 78% | 2 | 7 |
| ko | 50 | 132% | 76% | 5 | 7 |

- **结构性缩水 58 页**：51 个替代页本地化版本少了 H2/对比表（6 条 9 语种 route 的 8 个非英文版本 = 48 页，加 3 条新版 route 仅有的 zh 版 = 3 页）；再加 7 个非英文小语种首页 FAQ 缺失。
- 6 条 9 语种替代页里，**所有非英文版本都只有 1 个参数表（EN 有 2 个）**；这是“小语种严重缩水”的最集中证据，不是单纯用词少。
- ar 中位 78%、28/50 条 route <80% 是系统性风险，不是某 1 页的问题。
- zh/ja/ko 的 EWU 比 >100% 是逐字计数造成的度量效应，不代表内容更全；其结构缺口已单独列出。

### 3.4 阻断性一致性问题（必须工厂确认/修代码，不能用文案改）

#### 3.4.1 真源文件相互矛盾/过期

| 项目 | 现状（证据） | 问题 |
|---|---|---|
| 页数 | `ai/summary.json` `totalPages: 363`；`llms.txt`、`llms-full.txt` 写“327 static pages”；实际 477 HTML / 476 sitemap | AI/真源数字过期 |
| 厂址 | `ai/summary.json` 仍为 `168 Honghu Road, Yanluo Subdistrict, Bao'an…`；`llms.txt` / `llms-full.txt` 写 “founded … in Bao'an”；`about-us.md`、`contact-us.md`、`index.md`、`mcp.php` 同 | 与“佛山顺德智富园自有工厂”及禁止宝安旧厂址红线冲突 |
| 电话 | `ai/summary.json`、`ai/service.json` → `+86-755-81785561`；`quality-sla.json` 与页面主流为 `+86-757-27783601` | 真源之间电话不一致 |
| 系列表 | `llms-full.txt` 的核心表仍是 7 行，缺 RI40/MG；同一文件后面又写“8 Core Resistor Series” | 与 8 系列、477 页页面/`spec-matrix`（已含 RI40）不一致 |
| 容差口径 | `parametric-catalog.json`：CF ±2/±5、MF ±0.5/±1、KNP ±2/±5；`llms-full.txt` 只列 ±5、±1、±5；页面规格摘要同样只列 ±5/±1/±5，但料号解码器还标有 G/D | 需确认“完整可售公差选项”哪一套对外可承诺 |
| CR 阻值/温度 | catalog 写 `0.1ohm-56kohm+`；`llms-full.txt` 写 0.1Ω–330kΩ；页面尺寸表最高列到 330kΩ；llms-full 写 −55…+250°C，而 catalog 无 CR 温度字段 | “+”是否允许以 330kΩ 宣称？需厂方书面确认 |
| LCSC | `llms-full.txt` 写 “716 in-stock SKUs”；四份真源其余文件没有该数字；站内仅在 3 页出现，官方 brand-detail 链接只在 `index.html` / `zh.html` | SKU 数字未闭合，需查 LCSC 实时品牌页后才可保留/更新 |

**建议**：阶段二开始前，先把四份真源统一到 477/476、顺德厂址、0757 电话、8 系列/RI40、必要参数口径，并把不实旧数字清掉；否则“严格对齐真源”无法执行。**本阶段未修复这些文件**。

#### 3.4.2 RXM 同页两张规格表互相矛盾（9 页）

`products/rxm.html` 与 8 个语种版本同页存在两张都标为尺寸/功率的表，数值全面不一致：

| 封装 | 表 A（Hero/Dimension，节选） | 表 B（第二个尺寸表） |
|---|---|---|
| 0207 | 1/4W, 1/2WS, 1WSS；L 6.1±0.3；D max 2.5；包装 2,000 / 6,500 pcs | 0.5W / 1WS；L 5.90±0.20；D max 2.25；2,000 pcs/reel |
| 0309 | 1/2W, 1WS, 2WSS；L 8.9±0.3；D 3.4；2,500 pcs | 1W / 2WS；L 8.50±0.30；D 3.15；1,500 pcs/reel |
| 0410 | 1W, 2WS, 3WSS；L 10±0.5；D 3.8；2,000 pcs | 2W / 3WS；L 10.0±0.30；D 4.05；1,000 pcs/reel |
| 0411 | 1W, 2WS, 3WSS；L 11±0.5；D 4.6；1,500 pcs | 3W；L 11.5±0.40；D 4.40；1,000 pcs/reel |

这 4 个封装的功率/长度/直径/包装数不是小差异，且 9 个语言页全部同现。**在厂方给出唯一正式规格书前，禁止在阶段二新增任何 RXM 尺寸、功率或包装数字。** 建议在对应位置加 `<!-- TODO: 待厂方确认 RXM 尺寸/功率表（两张表冲突） -->`，并在报告中列为工厂确认项。

#### 3.4.3 交互式料号生成器：147 个 series builder，未按系列裁剪

- `assets/js/flagship.js` 的 `updatePN()` 只是 `series + '-' + power + '-' + value + '-' + tol + '-' + pack` 字符串拼接，**没有范围校验**；用户可以选到任何选项并生成询价链接。
- 全部 147 个带 `data-series` 的 `fx-pn-builder`（`product` 72 + `alternative` 60 + `forming_detail` 9 + `forming` 6）共享通用选项表。下列是**静态默认输出**越界/不可能在现有真源存在的 67 页（去重后）：

| 默认料号 | 页数 | 违规点 |
|---|---:|---|
| `KNP-1W-10K-J-T52` | 18 | 1W 段最大仅 470Ω；10kΩ 越界 |
| `NKNP-1W-10K-J-T52` | 9 | NKNP 全程 0.1–43Ω，10kΩ 越界 |
| `RXM-1W-10K-J-T52` | 9 | RXM 仅 1–100Ω；10kΩ 越界；且 T52 轴向编带不是 MELF 的卷盘包装 |
| `RXM-1W-10R-J-T52` | 9 | 阻值合法但用了 T52 轴向编带；页面自己写 Embossed carrier reel / REEL |
| `CR-M-1W-10R-J-T52` | 2 | CR-M 最低 2W；1W 越界 |
| `MF-1W-10K-J-T52` | 11 | MF 公差是 ±0.5%/±1%，J=±5% 不在真源允许集合 |
| `CR-1W-10K-J-T52` | 9 | 静态回退值：系列代码写成 `CR`（真源是 CR-L/CR-M），且 HTML 下拉选中 10W、静态输出 1W；JS 启动后会按 10W 重算，但系列代码仍不是 CR-L/CR-M |

- 另有大量“选项集合”越界：8 个产品页系列的 tolerance 下拉普遍含 F/G/J/K 全部四档（例如 CF 仅 G/J、NKNP 仅 J）；MF 的功率下拉含 5W（真源上限 3W）；NKNP 含 1/4W（真源下限 1/2W）；RXM 产品页含 T52/T63/FBT/M15/FK/B 六种成型包装（该页正文明确说卷盘）；Firstohm SWM、Vishay VR、Yageo SQP 三个替代页的 builder 还分别出现 RXM/RI40/CR-L 的 20W 等超界选项。
- 建议处理顺序：先做成一个“系列允许矩阵”校正静态选项，再同步 JS 校验/拒绝非法组合，最后把静态默认值改成合法示例。**本阶段未改任何 JS/HTML。**

#### 3.4.4 红线残留扫描（旧厂址 / 旧电话 / 7-Series / 结构化地址）

| 项 | 命中 | 具体 |
|---|---:|---|
| 宝安表述（含拉丁、中文、阿/俄/韩转写） | **42 HTML，95 处** | 阶段二回扫修正：语种 zh 10、ja 5、ar 5、ko 5、es 4、fr 4、pt 4、ru 4、en 1。页面：`about.html`、`about-us.html`、`contact.html`、`index.html`、`products.html`、`quality.html`、`quality-en.html`、`terms*.html`、`products/forming.html`、`en/products/forming.html`、es/fr/ja/pt 的 about/index/quality/technical-data，以及 ar/ru/ko 的对应页等 |
| 完整燕罗/洪湖路旧厂址 | **2 HTML** | `ja/index.html:893` 与 `ja/contact.html:294` 仍含“深圳市宝安区燕羅街道燕川社区紅湖路168号 1棟4階”（完整旧地址） |
| 非 HTML 旧宝安 | **7 文件** | `ai/summary.json`、`llms.txt`、`llms-full.txt`、`about-us.md`、`contact-us.md`、`index.md`、`mcp.php` |
| 0755 旧电话/传真 | **9 HTML + 4 非 HTML** | HTML：`contact.html`、`contact-us.html`、ar/es/fr/ja/ko/pt/ru 的 `contact.html`；非 HTML：`ai/service.json`、`ai/summary.json`、`contact-us.md`、`mcp.php`。值：`0755-81785562/63`、`0755-81785565`、`+86-755-81785561` |
| “7-Series/7系列/7シリーズ”（含法语、俄语、阿拉伯语、韩语、中文“七大”等） | **372 HTML，585 处** | 阶段二回扫修正：zh 50、ar 41、es 41、fr 41、ja 41、ko 41、pt 41、ru 41、en 35 页；其中大量是通用 spec-matrix 导航文案。RI40 已成为第 8 系列，`spec-matrix` 也已含 RI40；标签未统一。批次 0 已按回扫后的 372 页全集清零 |
| JSON-LD 地址混用 | **365 HTML** | 365 页的同一 `PostalAddress` 中 `addressLocality: Shenzhen`，但 `streetAddress` 是 `… Shunde Zhifu Park … Foshan`；另有 4 页 `addressLocality: 深圳市`。应拆开注册地/工厂地或统一为佛山顺德，不能把“深圳”当顺德工厂的 locality |
| 认证编号 | 未发现 | 全站无 `UL File No.`、无 ISO 证书编号；仅有 CQC 3 个号码（`CQC23001411224/226/228`，出现在 36 页）。无 `TODO` 注释 |
| LCSC 官方链接 | 2 页 | 只有 `index.html`、`zh.html` 用 `https://www.lcsc.com/brand-detail/12344.html`；367 页的组织 `sameAs` 用 `https://list.szlcsc.com/brand/12344.html`（国内列表页）。需统一/补官方海外品牌页，且核实“716 SKUs”时效 |

**其他过时口径**：`ai/summary.json` `totalPages: 363`、`llms-full.txt` 的 7 行系列表、`llms*.txt` 的 “327 static pages” 都是 pre-RI40/pre-477 版本残留；阶段二引用真源前必须更新。

#### 3.4.5 证据性数字缺出处（不伪造；只能待厂方补证）

以下实证性表述出现在页面里，但**不在四份指定真源中形成可核验链条**（或仅有部分支撑）：

| 表述 | 出现范围 | 真源情况 | 阶段二处理建议 |
|---|---|---|---|
| `Certified since Dec 2008` | 9 页（`quality/audit-pack` 等） | `quality-sla.json` 仅 `ISO 9001 (since 2008)`，无月份 | 改为已有“since 2008”或等厂方证书；不得扩写月份 |
| `UL safety (2013)` | 9 页 | 真源仅 `UL` / `UL 1412`，无年份/File No. | 不写年份/编号；如需保留，必须厂方提供 UL File No. 或原始证书截图 |
| `CNAS`（校准/实验室） | 31 页 | 四份真源未提 CNAS | 需校准实验室认可证书；否则删除/改为“内部校准记录”并注明 |
| `Annual SGS audit` | 9 页 | `llms-full.txt` 有 annual SGS RoHS，但无报告号 | 可保留“annual SGS RoHS/REACH”（真源有）；不得编报告号；审计/证书编号待厂方补 |
| `716 SKUs` | 3 页 + `llms.txt` | 无实时证明；`llms-full` 仅文字 | 阶段二联网查 LCSC brand-detail 当时的在售数；数字变动需日期/证据 |
| `AQL 0.4 / 0.65`、`MIL-STD-105E` | 28 / 10 / 20 页 | 未在四份真源；`quality/process` 自述 | 让 SQE 确认抽样方案是否正式受控；否则不能当合同验收标准扩写 |

**未发现“编造 UL File No./ISO 证书编号/实验数据编号”的现有实例**；但也**没有可用的 UL File No.**。阶段二任何新增“已验证/已认证”数字都必须先落到真源或原厂证明；没有编号的地方按用户要求用 `<!-- TODO: 待厂方补充真实编号 -->`，不要生成编号。

---

## 4. P1：安规、成型、指南、技术与 SQE 页（319 页）

### 4.1 安规浪涌 3 组（6 页）+ 成型编带 3 组（6 页）

| 组 | route | 页数 | EN EWU | 现状 | 缺失的核心模块 |
|---|---|---:|---:|---|---|
| 安规 | `solutions/ul-1412-fusible-resistors.html` | 2 | 458 | H2=1，H3=3，参数表 0，FAQ 0，仅 zh/en | UL 1412 过载开路/火焰判定逻辑的条款拆解；保险丝式 vs 限流式失效边界；选型/否决条件；决策矩阵；3 步 SQE 验证；7 语种 |
| 安规 | `solutions/iec-61000-4-5-surge-resistors.html` | 2 | 471 | 同上 | 1.2/50μs 电压波与 8/20μs 电流波的组合波关系、源阻抗/ko 系数/测试等级；对 RI40/RXM/KNP/MOF 的能量边界；选型矩阵；FAQ；7 语种 |
| 安规 | `solutions/iec-62368-1-bleeder-resistors.html` | 2 | 462 | 同上 | 泄放电阻位置、断电后残余电压/时间常数、绝缘/爬电/耐压考虑；与 IEC 61000-4-5 的分工边界；选型矩阵；7 语种 |
| 成型 | `solutions/preformed-axial-resistors.html` | 2 | 462 | H2=1，H3=3，参数表 0，FAQ 0，仅 zh/en | AI/波峰焊插件公差链、跨距/肩高/弯脚半径；应力释放与 0 开模费模具适配；M12.5/15/20/22.5、F 5/7.5、FK 3–6 mm、±0.5、3–5 天样期（来自 `forming-molds.json`）；决策矩阵；7 语种 |
| 成型 | `solutions/fbt-5mm-vertical-taped-resistors.html` | 2 | 454 | 同上 | IEC 60286-2 径向编带 5.0 mm 成型/剥离/带距要求；厚度/本体贴装干涉；选型矩阵；7 语种 |
| 成型 | `solutions/insulated-sleeve-resistors.html` | 2 | 457 | 同上 | 套管耐压 ≥1.5 kV（真源）；PVC/硅胶玻纤温度等级（需厂方确认）；爬电距离增量与弯脚/套管的互斥；选型矩阵；7 语种 |

**说明**：这三组安规/成型页看起来有“Key Selection Rules”段落，但结构上 H2=1、没有表格、没有 FAQ，且只覆盖 2 个语种。**必须补的不是泛泛标准介绍，而是“工况→型号→验证”的决策矩阵和条款测试条件。** 
**拟核验来源**：`UL 1412`（Shop UL Standards / UL 官方范围）、`IEC 61000-4-5`（IEC Webstore 正式版本/摘要：1.2/50 & 8/20、源阻抗等级）、`IEC 62368-1`（IEC Webstore 条款/附录）、`IEC 60115-1`、`IEC 60286-2`、`IEC 60684`（若有套管标准引用）、`IPC-A-610`、`J-STD-002`、`JEDEC J-STD-020`。原厂（Vishay/Yageo/Ohmite）的 surge/脉冲应用笔记只能作为工程师背景，不替代 IEC 原文。

### 4.2 行业指南 / News（74 页）

| 组 | route（各 9 语种，除 news） | 页数 | EN EWU | 缺失 |
|---|---|---:|---:|---|
| 指南 | `solutions/appliances.html` | 9 | 318 | 具体拓扑位置（PFC 预充、母线泄放、采样/保护）、失效模式、FAE 问答；仅有 BOM 表 |
| 指南 | `solutions/audio-hifi.html` | 9 | 282 | 同上；相位/感抗边界需具体测量条件 |
| 指南 | `solutions/case-studies.html` | 9 | 541 | 4 个案例有结构，但缺可验证的测试边界/失败判据/选型取舍；不可补造“实测数据”，只能补方法 |
| 指南 | `solutions/cross-reference.html` | 9 | 472 | 目前是交互式 8-Series 总表；缺各替代页的“差异透明提示+验证步骤”入口化内容 |
| 指南 | `solutions/ev-drives.html` | 9 | 310 | 30kW 充电模块/PFC 预充/母线泄放/逆变缓冲的具体位置与工况→型号矩阵 |
| 指南 | `solutions/led-lighting.html` | 9 | 308 | LED 驱动启动/泄放/浪涌位置与 RXM/MOF/FK 的工艺决策；缺 FAQ |
| 指南 | `solutions/smps.html` | 9 | 338 | 启动/泄放/预充/缓冲的拓扑位置；已有 BOM 表但缺工况/风险/否决条件 |
| 指南 | `solutions/wholesale-distributors.html` | 9 | 449 | 常备库存/交期 SLA、MOQ、包装矩阵与 LCSC 在售 SKU 证据链；缺 FAQ |
| News 列表 | `news.html` + `en/news.html` | 2 | 384–478 | 仅列表/摘要卡片；无筛选后的深度导购摘要、更新说明与 FAQ；缺 7 语种 |

**拟核验来源**：具体应用的标准/原厂应用笔记（EV：IEC 61851-1 / IEC 62368-1 适用边界；工业电源：IEC 61000-4-5；照明：IEC 62368-1 / IEC 61347 如适用；电表：IEC 62052/62053 如适用）+ 原厂应用笔记。**只写查到的条款/测试条件，不把标准范围写成“已认证”。**

### 4.3 技术笔记 54 页 + 技术资料 93 页

- `technical/notes/*` 6 条 route ×9 = 54 页：`lightning-surge-knp-vs-mof`、`nknp-non-inductive-current-sense`、`rxm-melf-land-pattern-reflow`、`sealed-enclosure-thermal-derating`、`ul1412-flameproof-fusing-safety`、`wave-solder-forming-m-f-fk`。EN EWU 216–344，平均只有 2 个 H2；无 FAQ；27 页有表（其余无表）。缺“可复算的算例、边界条件、表格、失效阈值”，例如：surge 能量、MELF 焊盘、波峰焊 M/F/FK、密封机壳热降额、UL 1412 熔断/火焰、NKNP 电流采样。
- `technical/*` 其余 93 个 P1 页（含 54 个 note + 39 个非 note 的 technical/technical-data）：最薄的是 `datasheets.html` 326、`tco-savings-calculator.html` 421、`lead-forming-mold-checker.html` 431、`e24-e96-chart.html` 439、`tools.html` 492、`knp-cr-rules.html` 500、`spec-matrix.html` 513、`derating-curves.html` 514、`comparisons.html` 585、`glossary.html` 653。缺“怎么用→读结果→判谁被淘汰”的工程答案与 FAQ；`tco`/`lead-forming-mold-checker` 仅 zh/en。
- 已有较好的 `app-notes` 1116、`technical-data` 1253 等页，**不要重写**；只在缺失模块处补链接/扩展。

### 4.4 质量、SQE、About、产品总览

| 页组 | 页数 | EWU 区间 | 现状/缺口 |
|---|---:|---:|---|
| `quality*.html` + `quality/*` | 63 | 234–2162 | 7 条 route；audit-pack 250、packaging 329、certifications 398、process 400、equipment 464、testing-lab 517（EN）。`quality/process` 已有 IQC·IPQC·FQC·OQC 表；packaging 已有 T52/FBT/RXM 包装图纸与箱规/卷盘/外箱矩阵（不要重写）；audit-pack 未把 IQC/IPQC/OQC 与 8D/SLA 串起来；certifications 需补 CQC 证书来源/影像与“待厂方补 UL File No.”的 TODO 边界。整组缺 FAQ。 |
| About | 9（ar 已在 P0；其余 8） | 89–1283 | 实体叙述完整度不一；要统一“深圳市咸阳华星机电有限公司（2006）/佛山顺德智富园自有工厂/LCSC #12344”，并清旧宝安/0755；不得混入陕西华星。 |
| 产品总览 | 9（ar 已在 P0；其余 8） | 190–1130 | 缺结构化选型矩阵（目前 0 参数表）与 FAQ；ar 页仅 190 EWU。 |
| Forming 产品详页 | 9 | 680–1916 | 是成型能力的核心详页；EWU 尚可，但有 KNP 默认料号越界、旧宝安表述（`products/forming.html`）、通用 builder 缺模数。 |

**SQE 合规包 / 批发页的 D 类补强点**：
- **LCSC #12344 在售 SKU 真实背书**：把 `https://www.lcsc.com/brand-detail/12344.html` 放进该群页的 CTA/sameAs；当前 367 页仍只引用 `list.szlcsc.com/brand/12344.html`，未使用官方海外品牌页。`716 SKUs` 只能作为待核验数。
- **顺德工厂制程检验环节**：`quality/process` 已有 IQC/IPQC/FQC/OQC、`MIL-STD-105E`、AQL 0.4/0.65 的页面文案；但 AQL/标准/CNAS 数据不在四份真源。阶段二先让工厂确认，再把摘要回链到 audit-pack/packaging，不要重复造表。
- **批发商常备库存/交期 SLA**：`quality-sla.json` 有 OTD >98%、8D 24h/72h/7d、12 个月可焊性、质量目标 <0.5%、Incoterms；wholesale 页当前是 449 EWU、1 张表、缺 FAQ；可补这些“真源内”指标与包装矩阵，但库存量/具体交期 SLA 若未在真源只能标待补。
- 不写未验证“已获 UL 编号/ISO 证书号/SGS 报告号”；如必须放占位，只能 `<!-- TODO: 待厂方补充真实编号 -->`。

---

## 5. P2：无需扩写正文的页面（19 页）

| 组 | 数量 | 处理 |
|---|---:|---|
| Home（除 ar 外 8 个） | 8 | 内容厚（EWU 1447–4474），不做机械扩写；统一旧地址/电话/7-Series/FAQ 结构（7 小语种首页 FAQ 缺） |
| Contact（除 ar 外 8 个） | 8 | 联系页信息型；清 0755 旧电话、补新电话/邮箱/工厂地址；不外扩“科普” |
| Terms | 2 | 法务；只做链接/实体信息修正 |
| 404 | 1 | 不扩写；noindex/导航检查即可 |

---

## 6. 拟联网核验的外部数据源清单（供阶段二填台账）

> 原则：每个新增/改动的竞品参数都保留“原厂 datasheet（优先） + 1 个分销商/OEM 页面”双来源；给出台账日期。只引用能实际打开的页面，不写“我听说”。

| 核验主题 | 原厂/标准来源（优先） | 分销交叉来源 | 对应批次 |
|---|---|---|---|
| 电阻通用测试条款 | IEC 60115-1、GB/T 5729、IEC 60063 | 不适用（标准） | 产品 / 技术 |
| 高压脉冲 / 安规 | IEC 61000-4-5（1.2/50、8/20、源阻抗）、UL 1412、IEC 62368-1 的 IEC Webstore / UL Standards 正式页 | 原厂 surge 应用笔记作为工程背景 | 安规、RI40、RXM |
| 焊装/编带/回流 | JEDEC J-STD-020、IPC-7351、IPC-A-610、IEC 60286-2、J-STD-002、IEC 60684（如套管适用） | 设备/插件厂公开工艺说明仅作背景 | RXM、成型 |
| Vishay 竞品 | VR25/VR37/VR68、PR01/PR02/PR03、Dale NS-2B/NS-5、AC01/AC03/AC05（vishay.com 官方 datasheet） | DigiKey / Mouser / LCSC | 替代页 1–3 |
| Yageo 竞品 | SQP/SQM/SQZ、NKN、KNP、FKN、RSF、MFR、CFR（yageo.com） | DigiKey / Mouser / LCSC | 替代页 4–6 |
| Ohmite / KOA / Firstohm / TE | MOX、Mini-Mox、TWW、TUW；MOS/MOSX；SWM/SWM-F；HVR、ROX、SMW、EP、FRN | DigiKey / Mouser / LCSC / element14 / RS | 替代页 7–9 |
| 真实 MPN/库存/交期/停产趋势 | 原厂生命周期/PCN | DigiKey / Mouser / LCSC / element14 / RS 的当前页与日期 | 所有替代页；逐条 xref |
| LCSC 官方品牌与 SKU | <https://www.lcsc.com/brand-detail/12344.html>（Brand ID #12344；Huaxing Mechanical-Elec.） | LCSC 搜索结果/品牌页实时数 | SQE / 批发 / 首页 |
| 认证编号实证 | UL Product iQ（若查得到 UL 档案）、CQC 官方证书查询、厂方原始证书 | 分销商资料不替代证书 | 质量 / About |
| 行业应用 | IEC 61851-1、IEC 62368-1、IEC 61000-4-5 等适用边界；原厂应用笔记 | 不适用 | 行业指南 |

**MPN 规则（阶段二硬约束）**：新增竞品 MPN 必须是分销商页面真实存在、位数/封装/包装后缀合法；不得用脚本拼装。改动已有 49 条 xref 也要逐条重新查活；`NKNP 5W 50Ω` 只能以 `Custom Engineering (Consult Factory)` 存在，不得写成标准 Pin-to-Pin。`CR-M` 上限 10W、`NKNP` 5W 上限 43Ω、`RXM` 1–100Ω 必须持续约束。

---

## 7. 建议的阶段二批次（等待确认，尚未执行）

| 批次 | 范围 | 必须先解决的依赖 |
|---|---|---|
| 0（建议前置） | 统一四份真源 + 让工厂确认 RXM 双表/容差/CR 口径；修 `ai/summary.json`/`service.json`/`llms*.txt` 的旧地址、电话、页数 | 工厂书面确认；否则无法满足“严格对齐真源” |
| 1 | 8 大核心产品页（先 EN+ZH 标杆；其余 7 语种在批次 5 同步）+ 产品 builder 越界修正 + RXM 双表 TODO/单一真源 | 批次 0；B1/B2/B3 |
| 2 | 9 组大牌替代页（先 EN+ZH；补 TL;DR ≤60 字、透明对比表、3 步 SQE、FAQ；逐条 MPN 查活） | 批次 0 的竞品参数核验；B2 builder |
| 3 | 3 个安规 + 3 个成型页（条款拆解、测试条件、决策矩阵、FAQ） | 批次 0；标准原文核验 |
| 4 | 行业指南 / News / SQE audit-pack / wholesale / About / 质量 / 技术笔记 | 批次 0；D 类 LCSC/IQC/IPQC/OQC/SLA 证据 |
| 5 | 13 条 route 的 7 语种补齐 + 51 个替代页本地化对比表/结构对等 + 首页 7 语种 FAQ + 全站术语/阿语 RTL 数字隔离质检 | 各批次 EN/ZH 定稿；每批跑 `node tools/check-site.mjs` |

**每批验收门槛**：`node tools/check-site.mjs` 477 页 0 报错（static + 1440 + 390）；正文/信息增益抽查；SERP 意图无内耗；无超规格；hreflang/canonical/`rel="nofollow"` 的 `?ref=&part=` 链接不破坏；新参数表 ≤390px 可读；阿拉伯语数字使用 `dir="ltr"` / `.fx-mono` 的 `unicode-bidi:isolate` 及 `tabular-nums`（现有 CSS 已有 `[dir="rtl"] td.fx-mono` 规则，但新增内容必须实际套用相应 class，不能裸露数字）。

---

## 8. 本阶段验收与交接

- ✅ 477 HTML 只读扫描；已剔除导航、页脚、脚本、弹窗/related 等。
- ✅ `reports/thin-content-audit.md`（本文件）。
- ✅ `reports/thin-content-metrics.json` / `.csv`（逐页口径与 priority，含 477 行）。
- ✅ 顺手红线扫描：旧宝安厂址、0755 旧电话、过时 7-Series、超规格映射（builder/xref 初筛）、JSON-LD 地址、缺证据编号。
- ✅ 基线 `node tools/check-site.mjs`：`8209 checks, 0 failures`。
- ⛔ **未修改任何正式网页 HTML、sitemap、JS、CSS、AI 数据文件**（git 仅新增 `reports/` 未跟踪文件）。
- ⏸ **等待用户确认批次计划与上述 B1–B5 的处理方式后再进入阶段二。**

**下一步需要你确认的三个问题**：
1. 是否先做“批次 0 真源统一/工厂确认”，再开始批次 1？
2. RXM 两张冲突表由哪一份作为唯一正式值？在确认前是否只允许标 TODO，不写新尺寸/功率数？
3. 批次 1 是否按“EN + ZH 先做标杆，其后 7 语种在批次 5 全量同步”的顺序，还是按原示例一次覆盖 8 个产品页的全部 9 语种？
