# 站点架构与 URL 路由规范（SITE-ARCHITECTURE）

> 更新时间：2026-12-02

## 1. 一级导航结构（10 大频道）

1. 首页 (`/`)
2. 梯子推荐 (`/recommend/`)
3. 机场排行 (`/ranking/`)
4. 品牌数据库 (`/brands/`)
5. 机场评测 (`/reviews/`)
6. 套餐对比 (`/compare/`)
7. 订阅兼容 (`/compatibility/`)
8. 线路指南 (`/network/`)
9. 选购指南 (`/guide/`)
10. 知识百科 (`/wiki/`)

## 2. 完整静态路由树

- `/` — 首页（Hero + 品牌快搜 + 热门推荐 + 三列套餐榜单 + 兼容矩阵预览 + 套餐对比速览 + 选购场景 + 最新评测与指南）
- `/recommend/` — 梯子推荐中心
  - `/recommend/value/` — 性价比 Clash 机场
  - `/recommend/cheap/` — 便宜低预算梯子
  - `/recommend/stable/` — 稳定线路梯子
  - `/recommend/beginner/` — 新手梯子推荐
  - `/recommend/ai/` — AI 使用场景（ChatGPT / Claude / Gemini）
  - `/recommend/multi-device/` — 多设备与大流量场景
- `/ranking/` — 综合排行榜（含评分标准、数据来源与推广披露）
  - `/ranking/monthly/` — 月付排行榜
  - `/ranking/yearly/` — 年付排行榜
  - `/ranking/lifetime/` — 一次性/不限时套餐排行榜
  - `/ranking/value/` — 性价比排行榜
  - `/ranking/traffic/` — 大流量排行榜
- `/brands/` — 品牌数据库（支持实时搜索、协议/线路/状态筛选）
  - `/brands/[slug]/` — 品牌详情页（资料、套餐表、兼容性、线路、优缺点、更新记录）
- `/reviews/` — 机场评测中心
  - `/reviews/[slug]/` — 独立品牌深度评测页
- `/compare/` — 交互式多品牌套餐对比 + 套餐成本计算器 + 智能选购助手
- `/compatibility/` — Clash 订阅兼容性中心（完整交互矩阵）
  - `/compatibility/[slug]/` — 客户端与内核专题（`clash`、`mihomo`、`clash-verge`、`flclash`、`protocols`）
- `/subscription/` — Clash 订阅格式与第三方订阅指南
- `/network/` — 机场线路指南中心（BGP / IEPL / IPLC / 中转 / 直连）
  - `/network/[slug]/` — 独立线路技术详解
- `/guide/` — 机场选购指南中心
  - `/guide/[slug]/` — 深度选购指南文章
- `/wiki/` — 知识百科中心
  - `/wiki/[slug]/` — 技术百科词条文章
- 辅助与合规页面：
  - `/search/` — Pagefind 全站静态全文搜索页（`noindex` 防搜索结果页被索引）
  - `/about/` — 关于 Clash 梯子指南
  - `/contact/` — 联系与品牌收录提交
  - `/privacy/` — 隐私政策
  - `/terms/` — 服务条款与免责声明
  - `/editorial-policy/` — 编辑与评分方法论
  - `/affiliate-disclosure/` — 商业推广与联盟链接披露
  - `/sitemap/` — HTML 网站地图
  - `/rss.xml` — 全站内容 RSS 订阅源
  - `/llms.txt` — AI 爬虫与大模型可读站点索引
  - `/404` — 自定义 404 引导页

## 3. 技术架构原则

- **纯静态输出 (`output: 'static'`)**：所有重要内容、表格、内链与结构化数据直接输出为静态 HTML，不依赖客户端 JS 渲染核心 SEO 文本。
- **单源数据驱动**：`src/data/brands/` 与 `src/data/plans/` 为全站唯一数据源，修改后全站首页、榜单、品牌页、对比工具、兼容矩阵同步更新。
- **Astro Content Collections**：统一管理 `guides`、`reviews`、`network`、`wiki` 四大 Markdown/MDX 内容集合，强类型 Schema 校验。
