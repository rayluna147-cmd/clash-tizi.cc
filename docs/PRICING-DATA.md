# 套餐数据库与去重/周期规范（PRICING-DATA）

- **数据文件**：`src/data/plans/index.ts`、计算工具：`src/utils/pricing.ts`。
- **周期区分铁律**：
  - `monthly_reset`：每月重置流量（月付/季付/年付），月均成本 = `priceCny / cycleMonths`，每 100GB 成本 = `priceCny / (trafficGb * cycleMonths) * 100`。
  - `one_time_total`：一次性总流量（不限时流量包），每 100GB 成本 = `priceCny / trafficGb * 100`，不适用月均折算。
- **去重规则**：同一品牌、同一套餐名、同一计费周期、同一价格与流量的重复记录只保留一份；不同周期即使总价相同亦独立建档，保留特有条款。新旧数据冲突时记录差异与来源等待核验。
