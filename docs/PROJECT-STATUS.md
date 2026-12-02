# 项目状态记录（PROJECT-STATUS）

> 最后更新：2026-12-02 | 当前版本：V1.1.0（6 大真实品牌入库 + 全站万字深度内容扩写完成）

## 1. 当前 6 大在榜品牌（严格按综合顺位排列）

| 排名 | 品牌名称 | Slug | 打折前月价 | 每月重置流量 | 折前每 100GB | 优惠码 | 数据状态 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| #1 | 光年梯（主推） | `guangnianti` | ¥18 | 120 GB | ¥15.00 | `GNT80` | `brand_provided` |
| #2 | 极连云 | `jilianyun` | ¥18 | 100 GB | ¥18.00 | `JLY888` | `brand_provided` |
| #3 | 快狸 | `kuaili` | ¥15 | 50 GB | ¥30.00 | `kl888` | `brand_provided` |
| #4 | 速界 | `sujie` | ¥15 | 50 GB | ¥30.00 | `sujie888` | `brand_provided` |
| #5 | 边缘节点 | `bianyuanjiedian` | ¥25 | 100 GB | ¥25.00 | `xk808` | `brand_provided` |
| #6 | 可信云 | `kexinyun` | ¥15 | 60 GB | ¥25.00 | `kxy80` | `brand_provided` |

## 2. 已完成内容矩阵（共 13 篇去 AI 化深度长文）

- **6 篇品牌深度评测（`src/content/reviews/`，每篇约 5,000 汉字）**：`guangnianti-review.md`、`jilianyun-review.md`、`kuaili-review.md`、`sujie-review.md`、`bianyuanjiedian-review.md`、`kexinyun-review.md`
- **7 篇全站支柱长文（每篇约 10,000 汉字）**：
  - `src/content/guides/what-is-clash-tizi-selection-guide.md`
  - `src/content/guides/monthly-vs-yearly-vs-lifetime-plans.md`
  - `src/content/guides/how-to-judge-airport-value.md`
  - `src/content/reviews/airport-review-dimensions-and-speedtest-guide.md`
  - `src/content/network/bgp-iepl-iplc-relay-direct-comparison.md`
  - `src/content/wiki/clash-vs-mihomo-and-protocols-wiki.md`
  - `src/content/wiki/nodes-latency-multiplier-dns-wiki.md`

## 3. 下一步任务

1. 推送最新代码至 GitHub 并通过 Cloudflare Pages 构建上线。
2. 在 Bing Webmaster Tools 完成验证、提交 `https://clash-tizi.cc/sitemap-index.xml`，并配置 IndexNow 密钥文件后手动推送更新 URL。
3. 后续如新增年付/不限时真实套餐或更多品牌，仅需更新 `src/data/brands/index.ts` 与 `src/data/plans/index.ts` 即可全站联动同步。
