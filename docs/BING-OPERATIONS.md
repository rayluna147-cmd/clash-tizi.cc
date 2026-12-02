# Bing Webmaster Tools 运营与数据监控手册

> 更新时间：2026-12-02 | 说明：本站不编造任何站长工具数据；以下为正式上线后的标准接入流程与周度记录模板。

## 1. 上线首日配置清单

1. **添加网站**：登录 [Bing Webmaster Tools](https://www.bing.com/webmasters/)，添加 `https://clash-tizi.cc`。
2. **域名验证**：推荐使用 Cloudflare DNS TXT 记录验证（或 HTML Meta 标签验证）。
3. **提交 Sitemap**：在 Sitemaps 面板提交 `https://clash-tizi.cc/sitemap-index.xml`。
4. **配置 IndexNow**：生成 32 位密钥并部署 `public/<key>.txt` 后，使用 `scripts/indexnow/submit.ps1` 手动提交新增/变更页面。
5. **URL Inspection 抽检**：重点检查 `/`、`/recommend/`、`/ranking/`、`/brands/`、`/compare/`、`/compatibility/` 的抓取状态、规范 Canonical 与结构化数据识别。
6. **运行 Site Scan**：排查死链、重复 Title/Description、H1 缺失或移动端可用性问题。

## 2. 长期核心监控指标记录模板

| 统计周期 | 已发布页数 | 已发现 URL | 已抓取 URL | 已收录 URL | 曝光量 | 点击量 | CTR | 平均排名 | TOP 10 词数 | 备注 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| W1（上线首周） | 待填 | 待填 | 待填 | 待填 | 待填 | 待填 | 待填 | 待填 | 待填 | 完成 Sitemap 提交与首轮抓取 |
| W4（第 1 个月） | 待填 | 待填 | 待填 | 待填 | 待填 | 待填 | 待填 | 待填 | 待填 | 根据 Search Performance 调优标题 |
| W12（90 天） | 待填 | 待填 | 待填 | 待填 | 待填 | 待填 | 待填 | 待填 | 待填 | 核心商业词与品牌词复盘 |
