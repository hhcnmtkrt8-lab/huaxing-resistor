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

推送后如果页面未更新：在 Hostinger 的 Git 部署页面查看拉取日志（确认已拉到 `main` 最新提交），必要时手动触发一次部署并清理 Hostinger/LiteSpeed 缓存。浏览器端 CSS/JS 已用 `?v=` 做缓存刷新，具体版本见 HTML 引用。

DNS 保持在 Hostinger（`ns1/ns2.dns-parking.com`）；不要改 A 记录指向 GitHub Pages。全站 canonical、hreflang、Open Graph、JSON-LD 和 sitemap 已指向 `https://hx-ohm.com/`。

## 当前站点架构（2026-12 收口）

- **单套 CSS**：全站所有 HTML 只引用 `assets/css/flagship.css`。旧的 `global.css`、`pages.css`、`v2.css`、`v2-brand.css`、`refresh.css` 已从仓库移除。
- **严格双语镜像**：首页、产品中心、技术资料、制造与品质、关于我们、联系询价、条款与隐私页均为中英文 1:1 镜像页。中文页只链接中文页，英文页只链接英文页，右上角语言按钮只切换到当前页对应的镜像页。
- **默认首页**：`/` 由 `.htaccess` 的 `DirectoryIndex zh.html index.html` 提供中文站；英文首页为 `/index.html`。站点 UI 当前聚焦中英双语，`hreflang` 与 `sitemap.xml` 也只列这两套语言。
- **字体**：`Space Grotesk`、`Instrument Serif`、`IBM Plex Mono`、`Inter` 已自托管到 `assets/fonts/`，由 `flagship.css` 的 `@font-face` 加载；中文使用系统黑体/宋体回退，不再请求 Google Fonts。
- **在线询价**：表单优先 POST 到 `rfq.php`，由 Hostinger PHP `mail()` 发往 `sales@hx-ohm.com`；异常时自动降级为复制摘要 + 打开邮件客户端。表单含 Honeypot、邮箱校验、长度限制与头注入过滤。
- **分享与缓存**：`og-cover.jpg` 已更新为 1200×630 暗调首屏图；所有 `og:image` / `twitter:image` 带版本参数；`.htaccess` 配置了 HSTS 与长周期静态缓存。
- **检查脚本**：运行 `node tools/check-site.mjs`，自动检查双语链接隔离、失效锚点、缺失资源、单 CSS 引用，以及 1440px / 390px 下的横向溢出与 console/404 错误。

### 本地验证建议

```bash
python -m http.server 4173
# 打开 http://localhost:4173/
# 检查中文/英文页互跳、产品筛选、表单提交与移动端导航

node tools/check-site.mjs
# 自动执行静态链接检查 + 本地浏览器 1440/390 验收
```



上线后建议在 Google Search Console 添加 `hx-ohm.com` 并提交 `https://hx-ohm.com/sitemap.xml`。

## 上线前需要确认

- 认证适用范围与当前有效性应以正式证书为准。
- 产品阻值、功率、尺寸、包装与交付条件应以双方确认的规格书为准。
- 询价表单通过根目录 `rfq.php` 由 Hostinger PHP 的 `mail()` 发往 `sales@hx-ohm.com`，并设置客户邮箱为 Reply-To；接口异常时前端自动降级为邮件客户端 + 复制询价摘要。上线前请确认 `no-reply@hx-ohm.com` 发信权限与 Hostinger 邮件配置。
- 生产经营地址采用 2025 年公开产品规格书信息；正式发布前建议由公司再次确认到访接待地址。
