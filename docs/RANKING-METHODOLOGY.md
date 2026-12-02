# 排行榜评分方法论（RANKING-METHODOLOGY）

- **算法实现**：`src/utils/ranking.ts`
- **6 大独立榜单**：综合（`/ranking/`）、月付（`/ranking/monthly/`）、年付（`/ranking/yearly/`）、一次性/不限时（`/ranking/lifetime/`）、性价比（`/ranking/value/`）、大流量（`/ranking/traffic/`）。
- **商业分离原则**：`PromotionSlot.astro` 展示主推合作位并附推广披露，客观评分函数不读取 `isFeaturedPromo` 字段，确保不因佣金篡改编辑排序。待核验品牌（得分为 0）不参与数值排序。
