# 咸阳华星官网

深圳市咸阳华星机电有限公司的静态品牌官网，使用原生 HTML、CSS 与 JavaScript 构建，可直接部署到 Hostinger。2026 视觉刷新采用「日光精密」体系：浅纸色与薄荷绿为底，深松绿为文字和结构色，橙色仅作强调；工厂影像、产品结构与技术参数仍是主要信息语言。默认入口为中文站。

## 语言结构

- `/`：中文完整多页官网入口（默认首页，由 `DirectoryIndex zh.html index.html` 提供）
- `/index.html`：英文首页，面向海外采购与工程客户
- `/zh.html`：中文品牌首页源文件（默认首页 `/` 的提供文件）
- `/index.html?lang=es-mx`：英文首页的西班牙语（墨西哥）版本
- `/index.html?lang=vi`：越南语
- `/index.html?lang=pt-br`：葡萄牙语（巴西）
- `/index.html?lang=es-ar`：西班牙语（阿根廷）
- `/index.html?lang=fr`：法语

英文首页内置产品筛选、工艺能力、认证、应用场景和 RFQ 询价表单，除中文外的其他语言通过前端语言包即时切换；选择中文会进入根路径的完整中文站。

## 页面

- `index.html`：英文外贸品牌首页、产品、制造、品质、应用与 RFQ
- `zh.html`：中文品牌首页源文件（默认首页 `/` 的提供文件）
- `products.html`：可搜索、按类别筛选的产品目录与详情弹窗
- `quality.html`：制造流程、认证信息与 RXM 系列关键参数
- `about.html`：公司介绍、发展历程、理念与生产现场
- `contact.html`：联系人、地址、地图入口与静态询价表单

## 设计与内容依据

- 页面信息架构参考立创商城清晰的分类导航、产品筛选与采购信息呈现方式。
- 公司简介、产品分类、联系方式、发展历程及认证概览来自咸阳华星原官网公开资料。
- 产品图片来自咸阳华星原官网公开资料。
- RXM 系列参数参考公开产品规格书。

## 本地预览

在项目根目录运行任意静态文件服务器，例如：

```bash
python3 -m http.server 4173
```

浏览器打开 `http://localhost:4173/`。

## 部署

GitHub 仅托管代码；网站由 **Hostinger 自动拉取 GitHub 仓库** 部署到 `hx-ohm.com`，不使用 GitHub Pages。

Hostinger 配置（hPanel）：

- 网站 → 管理 → 高级 → **Git 部署 / Git Deployment**
- 连接 GitHub 仓库 `hhcnmtkrt8-lab/huaxing-resistor`
- 分支选择 `main`；仓库根目录即网站根目录
- 本项目是原生静态 HTML/CSS/JS，**不需要构建命令、不需要安装依赖**
- 开启自动部署后，每次 push 到 `main`，Hostinger 会自动拉取

推送后如果页面未更新：在 Hostinger 的 Git 部署页面查看拉取日志（确认已拉到 `main` 最新提交），必要时手动触发一次部署并清理 Hostinger/LiteSpeed 缓存。浏览器端 CSS/JS 已用 `?v=5` 做缓存刷新。

DNS 保持在 Hostinger（`ns1/ns2.dns-parking.com`）；不要改 A 记录指向 GitHub Pages。全站 canonical、hreflang、Open Graph、JSON-LD 和 sitemap 已指向 `https://hx-ohm.com/`。

## 性能与 SEO 优化（2026-12）

- **语言包按需加载**：`assets/i18n/*.js` 按语言拆分，首屏只加载英文核心逻辑，切换语言时才加载对应语言包；`global.js` 从 64KB 降至约 13KB。
- **字体**：Manrope 转为 WOFF2（164KB → 54KB），并预加载字体与首屏主图。
- **图片**：全部 WebP 重编码（总大小约减少 30%），非首屏图片 lazy-load + async decode；新增 1200×630 分享图 `assets/images/og-cover.jpg` 和 512×512 组织 Logo。
- **SEO**：更新 canonical / hreflang / x-default、绝对化 Open Graph 与 Twitter Card、JSON-LD Organization + WebSite、sitemap 与 robots；中国多页站点补齐 canonical 与分享信息。
- **交互**：语言菜单支持键盘操作和 ARIA 状态；移动端导航标签按语言切换；RFQ 复制内容包含主题行；404 页面改为自包含样式并使用绝对域名链接。
- **缓存**：CSS/JS 引用统一加版本号（首页 `?v=5`，中文站样式/脚本 `?v=4` + `v2-brand.css?v=5`）；图片通过内容变化刷新。

## 视觉改版 v5（2026-12）

- 英文首页改为「工业编辑 / 瑞士技术」风格：近黑石墨 + 暖纸色 + 信号橙，Archivo 大标题 + Instrument Serif 斜体强调 + Manrope 正文。
- 首屏重构：大标题 + 产品图框 + 浮层规格卡 + 数据条；产品区改为 4 列规格型卡片；制造区改为深色双栏 + 工厂图像拼贴；质量、应用、合作流程、RFQ 改为编辑式分栏。
- 中文多页站通过 `assets/css/v2-brand.css` 统一配色、字体与组件语言（深色顶栏、暖纸底、橙色强调、Archivo 标题）。
- 新增字体：`archivo-latin/latin-ext/vietnamese.woff2`、`instrument-serif-latin/latin-ext-italic.woff2`；`global.js` 语言包加载逻辑不变。
- 保留原有 i18n 键、RFQ 表单、产品筛选与 main.js 的滚动/移动导航行为。

## 视觉刷新 v6 · 日光精密（2026-12）

- 全站新增 `assets/css/refresh.css` 作为末层主题：浅纸色与薄荷绿底、深松绿文字、橙色克制强调；首屏改为浅色、圆角产品卡与清晰的数据条，移除大段衬线斜体和黑底网格带来的旧工业编辑感。
- 所有中文、英文与多语言首页、产品、制造品质、关于、联系、技术数据、条款与 404 页面统一加载该主题；卡片、表格、按钮、表单、页头与页脚同步收敛为同一套圆角与层级。
- **默认中文**：`/` 由 `.htaccess` 的 `DirectoryIndex zh.html index.html` 提供中文完整站；英文首页改为 `/index.html`，英文首页的多语言地址为 `/index.html?lang=…`。canonical / hreflang / JSON-LD / sitemap / feed / LLM 文档同步更新。
- 英文首页语言菜单选择“中文”会进入根路径的完整中文站；英文首页的旧 `?lang=zh` 客户端翻译入口不再作为常规导航路径。


## 视觉与信息架构刷新 v7 · 精密工业（2026-12）

- **设计方向**：参考工业电阻制造商的技术资料风格，采用冷白 / 极浅工业灰底、深石板灰正文、工业深蓝 `#173b58` 主色与铜橙 `#b9562f` 单一强调色；移除大圆角、投影、渐变和「像落地页」的大字首屏。
- **Design Tokens**：集中在 `assets/css/refresh.css` 的 `:root`，包含颜色、字体（Archivo / Manrope / Noto Sans SC / 系统中文字体回退）、1–6px 小圆角、4–104px 间距刻度、`--section-space`、`--container-max` 等；参数表、设备数量、指标卡统一使用 `font-variant-numeric: tabular-nums`。
- **信息架构**：中英文 Header 统一为 Products / Technical Data / Quality / About / Contact（中文：产品中心 / 技术资料 / 制造与品质 / 关于华星 / 联系我们）；Hero 改为列出七大电阻系列、电源与充电器 / 电视与家电 / 通讯 / 仪器仪表 / 照明应用与 OEM 配套；首页产品区加入 7 个系列代码索引；产品页将「七大电阻器系列，主规格速查」表提升到目录之前。
- **事实清理**：移除资料中没有依据的 automotive / renewable energy / rail transit / braking / 工业控制等应用宣称，统一为宣传册报告明确支持的五个应用领域；保持设备数量、检测项目、质量目标与电阻系列规格不变。地址因资料存在新旧两个版本，本轮未改，待确认。
- **版本号**：`refresh.css?v=2`、`global.js?v=7`、`products.js?v=5`、`agent-tools.js?v=2`、语言包按需加载 `?v=3`。
- **可访问性与 SEO 审计修复**：`refresh.css?v=3`、`global.js?v=8`、`main.js?v=5`（中文站）/ `v=6`（英文站）；接入自定义 `404.html`，补齐 Twitter Card，并将英文 about-us / contact-us 的 description 压缩至 160 字符以内。

### 本地验证建议

```bash
python -m http.server 4173
# 打开 http://localhost:4173/
# 检查语言切换（?lang=vi / es-mx / pt-br / fr）、产品筛选、RFQ 复制、移动端导航
```

上线后建议在 Google Search Console 添加 `hx-ohm.com` 并提交 `https://hx-ohm.com/sitemap.xml`。

## 上线前需要确认

- 认证适用范围与当前有效性应以正式证书为准。
- 产品阻值、功率、尺寸、包装与交付条件应以双方确认的规格书为准。
- 询价表单通过根目录 `rfq.php` 由 Hostinger PHP 的 `mail()` 发往 `szxyhx@163.com`，并设置客户邮箱为 Reply-To；接口异常时前端自动降级为邮件客户端 + 复制询价摘要。上线前请确认 `no-reply@hx-ohm.com` 发信权限与 Hostinger 邮件配置。
- 生产经营地址采用 2025 年公开产品规格书信息；正式发布前建议由公司再次确认到访接待地址。
