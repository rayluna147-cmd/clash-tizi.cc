# Clash Tizi Navigator 视觉与设计系统（DESIGN-SYSTEM）

> 更新时间：2026-12-02 | 设计方向：**Clash Tizi Navigator** —— 现代科技导航 × 商业数据仪表盘 × 极简知识库

## 1. 品牌视觉识别

- **Logo**：原创双节点路由菱形徽标（SVG 矢量），象征高速代理链路与多维导航坐标。
- **视觉气质**：清爽高对比度浅色仪表盘为主（支持暗色模式切换），拒绝廉价黑产广告风与臃肿弹窗，强调数据清晰度、结构层次与可信感。

## 2. 色彩体系（CSS Variables）

| 语义角色 | 浅色模式色值 | 暗色模式色值 | 用途 |
| --- | --- | --- | --- |
| 页面背景 `--bg-page` | `#F8FAFC` | `#0B1120` | 主体画布 |
| 表面卡片 `--bg-card` | `#FFFFFF` | `#111827` | 品牌卡片、表格、工具面板 |
| 次级底色 `--bg-subtle` | `#F1F5F9` | `#1E293B` | 标签、表头、代码块底色 |
| 主文字 `--text-primary` | `#0F172A` | `#F8FAFC` | 标题、正文核心数据 |
| 次文字 `--text-secondary` | `#475569` | `#CBD5E1` | 说明文字、摘要 |
| 辅助文字 `--text-muted` | `#64748B` | `#94A3B8` | 时间戳、数据状态注脚 |
| 品牌蓝 `--brand-primary` | `#2563EB` | `#3B82F6` | 主 CTA、活跃导航、核心链接 |
| 科技青 `--brand-cyan` | `#06B6D4` | `#22D3EE` | 链路节点图标、兼容矩阵高亮 |
| 强调绿 `--brand-emerald` | `#10B981` | `#34D399` | 已核验标识、支持标记、省钱提示 |
| 警示琥珀 `--brand-amber` | `#F59E0B` | `#FBBF24` | 演示数据提示、待核验徽章、推广披露 |
| 边框线 `--border-color` | `#E2E8F0` | `#1F2937` | 卡片描边、表格分隔线 |

## 3. 字体与排版层级

- **无衬线字体栈**：`system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif`（零外部字体加载阻塞，确保极致 Core Web Vitals）。
- **等宽字体栈**：`ui-monospace, SFMono-Regular, "JetBrains Mono", Menlo, Consolas, monospace`（用于价格、流量、协议名、YAML 订阅示例与 URL）。
- **字号阶梯**：H1 `clamp(1.85rem, 3.2vw, 2.75rem)` / H2 `1.5rem` / H3 `1.2rem` / 正文 `1rem (1.75 行高)` / 数据表格 `0.92rem`。

## 4. 核心组件视觉规范

- **数据状态徽章（DataStatusBadge）**：
  - `official_public` / `independent_test` → 绿色实心微标
  - `brand_provided` → 蓝色描边微标
  - `demo_sample` / `pending_verification` → 琥珀色显眼标识，杜绝误导
- **推广披露徽章**：所有商业推荐位显式标注「合作推广」或「主推品牌」标识，与客观榜单区分。
- **响应式表格容器**：所有套餐对比表与兼容性矩阵均包裹 `.table-scroll-wrap`，移动端支持横向平滑滚动并保留左侧首列可读性。
- **微动效**：卡片 hover `translateY(-2px)` 与柔和阴影过渡；数字与筛选切换即时响应，无卡顿动画。
