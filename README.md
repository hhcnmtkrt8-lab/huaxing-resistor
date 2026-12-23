# 咸阳华星官网

深圳市咸阳华星机电有限公司的静态品牌官网，使用原生 HTML、CSS 与 JavaScript 构建，可直接部署到 GitHub Pages。当前版本采用外贸优先的双语站结构，以暖纸色、石墨黑和信号橙为主色，并将工厂影像、产品结构与技术参数作为主要视觉语言。

## 语言结构

- `/`：英文首页，面向海外采购与工程客户
- `/?lang=zh`：新版中文首页，与英文首页使用同一套视觉
- `/zh.html`：中文完整多页官网入口
- `/?lang=es-mx`：西班牙语（墨西哥）
- `/?lang=vi`：越南语
- `/?lang=pt-br`：葡萄牙语（巴西）
- `/?lang=es-ar`：西班牙语（阿根廷）
- `/?lang=fr`：法语

英文首页内置产品筛选、工艺能力、认证、应用场景和 RFQ 询价表单。所有语言通过前端语言包即时切换；中文完整多页官网仍保留在 `zh.html`。

## 页面

- `index.html`：英文外贸品牌首页、产品、制造、品质、应用与 RFQ
- `zh.html`：中文品牌首页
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

仓库推送到 GitHub 后，在仓库的 **Settings → Pages** 中选择 **Deploy from a branch**，分支选择 `main`，目录选择 `/ (root)`。

正式域名为 `hx-ohm.com`，仓库根目录的 `CNAME` 文件已写入该域名。GitHub Pages 预览地址仍为：

```text
https://hhcnmtkrt8-lab.github.io/huaxing-resistor/
```

### 绑定 hx-ohm.com 的 DNS 设置

在域名 DNS 管理后台（当前为 Hostinger，NS 为 `ns1/ns2.dns-parking.com`）添加以下记录，并删除旧站点的 A/AAAA 记录：

| 类型 | 主机记录 | 值 |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `hhcnmtkrt8-lab.github.io` |

**不要修改 MX、TXT 记录**（`mx1/mx2.hostinger.com` 与 SPF 用于企业邮箱）。DNS 生效后在 GitHub Pages 设置中确认 `hx-ohm.com` 并通过 HTTPS 检查。全站 canonical、hreflang、Open Graph、JSON-LD 和 sitemap 已全部指向 `https://hx-ohm.com/`。

## 性能与 SEO 优化（2026-12）

- **语言包按需加载**：`assets/i18n/*.js` 按语言拆分，首屏只加载英文核心逻辑，切换语言时才加载对应语言包；`global.js` 从 64KB 降至约 8KB。
- **字体**：Manrope 转为 WOFF2（164KB → 54KB），并预加载字体与首屏主图。
- **图片**：全部 WebP 重编码（总大小约减少 30%），非首屏图片 lazy-load + async decode；新增 1200×630 分享图 `assets/images/og-cover.jpg` 和 512×512 组织 Logo。
- **SEO**：更新 canonical / hreflang / x-default、绝对化 Open Graph 与 Twitter Card、JSON-LD Organization + WebSite、sitemap 与 robots；中国多页站点补齐 canonical 与分享信息。
- **交互**：语言菜单支持键盘操作和 ARIA 状态；移动端导航标签按语言切换；RFQ 复制内容包含主题行；404 页面改为自包含样式并使用绝对域名链接。
- **缓存**：CSS/JS 引用统一加 `?v=4` 版本号；图片通过新文件名或内容变化刷新。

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
- 询价表单为静态 `mailto:` 方案，不会在第三方服务器保存表单内容。如需后台收集询价，可接入 Formspree、企业邮箱 API 或其他表单服务。
- 生产经营地址采用 2025 年公开产品规格书信息；正式发布前建议由公司再次确认到访接待地址。
