# 变更日志（CHANGELOG）

## [1.1.0] - 2026-12-02
- 全面切换至 6 家真实入库品牌（1 光年梯、2 极连云、3 快狸、4 速界、5 边缘节点、6 可信云），同步写入真实折前月价、月重置流量、专属优惠码与推广跳转链接（全站统一 `target="_blank" rel="nofollow sponsored noopener"`）。
- 更新 `src/data/promotions.ts` 主推品牌为光年梯（优惠码 `GNT80`），并在 `BrandCard.astro` 增加优惠码一键复制按钮。
- 严格按综合顺位更新排行榜引擎与 `/reviews/` 列表排序，新增 6 篇约 5,000 汉字的去 AI 化品牌深度评测（写清各自排名逻辑与横向对比）。
- 将全站其余 7 篇选购指南、评测方法论、线路科普与知识百科全部扩写至约 10,000 汉字，彻底去 AI 化并融合 6 大品牌真实案例。

## [1.0.0] - 2026-12-02
- 完成 `clash-tizi.cc` Astro 5 + TypeScript 全栈静态架构建设、视觉系统、SEO/GEO/AEO 体系、Pagefind 搜索、IndexNow 工具与 Cloudflare Pages 部署文档。
