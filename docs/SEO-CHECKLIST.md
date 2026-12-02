# SEO 技术自检清单（SEO-CHECKLIST）

- [x] 全站规范域名统一为 `https://clash-tizi.cc`（非 www、HTTPS、尾斜杠统一）。
- [x] 每个页面独立 Title、Meta Description、H1 与 Canonical。
- [x] 搜索页 (`/search/`) 与 `404.html` 配置 `noindex, follow`，且排除在 XML Sitemap 之外。
- [x] 结构化数据（JSON-LD）：Organization、WebSite、BreadcrumbList、Article、FAQPage、ItemList。
- [x] `public/robots.txt` 指向真实的 `https://clash-tizi.cc/sitemap-index.xml`。
- [x] HTML 网站地图 (`/sitemap/`) 使用正常 `<a href>`，与 XML Sitemap 保持一致。
- [x] 所有核心内容、表格、内链输出为静态 HTML，不依赖 JS 渲染关键文本。
- [x] 前端筛选与对比功能不生成大量无意义可索引参数 URL。
- [x] 商业外链统一 `target="_blank" rel="nofollow sponsored noopener"`。
