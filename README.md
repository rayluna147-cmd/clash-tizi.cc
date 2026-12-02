# clash-tizi.cc｜Clash 梯子指南

中文 Clash 梯子推荐、机场品牌数据库、套餐价格排行榜、订阅兼容性矩阵与选购决策平台。

- **正式规范域名**：`https://clash-tizi.cc`（HTTPS、非 www、尾斜杠统一 Canonical）
- **核心技术栈**：Astro 5 + TypeScript + Markdown/MDX + Astro Content Collections + `@astrojs/sitemap` + `@astrojs/rss` + Pagefind
- **部署平台**：GitHub + Cloudflare Pages（纯静态生成 `output: 'static'`）

## 本地开发与构建

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务器
npm run dev

# 3. TypeScript 与 Astro 静态类型检查
npm run check

# 4. 生产构建（自动生成静态站 + XML Sitemap + Pagefind 全文搜索索引）
npm run build

# 5. 本地预览生产构建结果
npm run preview
```

## 单源数据与内容管理

- **机场品牌数据库**：`src/data/brands/index.ts`（含 `dataStatus` 状态标签、协议、线路与更新日志）
- **套餐价格数据库**：`src/data/plans/index.ts`（严格区分 `monthly_reset` 月重置流量与 `one_time_total` 一次性总流量）
- **主推品牌与广告位配置**：`src/data/promotions.ts`（默认主推 `光速云`，可随时切换，未核验注册链接自动降级保护）
- **Clash 兼容性专题**：`src/data/compatibility/index.ts`
- **内容集合（Content Collections）**：
  - 选购指南：`src/content/guides/`
  - 机场评测：`src/content/reviews/`
  - 线路指南：`src/content/network/`
  - 知识百科：`src/content/wiki/`

修改 `src/data/brands/` 或 `src/data/plans/` 中的任意品牌/套餐数据后，首页、排行榜、品牌详情页、套餐对比工具与兼容矩阵将自动同步更新，无需多处硬编码。

## Bing IndexNow 手动提交

详见 `scripts/indexnow/README.md`，支持 Node.js、PowerShell、BAT 与 `--dry-run` 演练模式。

## 部署文档与长期记忆

- 部署流程请查看 [DEPLOY.md](./DEPLOY.md)
- 后续协作与开发规则请先阅读 [AGENTS.md](./AGENTS.md) 与 [docs/PROJECT-STATUS.md](./docs/PROJECT-STATUS.md)
