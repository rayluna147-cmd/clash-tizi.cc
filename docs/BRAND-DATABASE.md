# 机场品牌数据库规范（BRAND-DATABASE）

- **数据文件**：`src/data/brands/types.ts`、`src/data/brands/index.ts`
- **单源同步**：修改该文件后自动同步至首页卡片、`/brands/`、`/brands/[slug]/`、`/ranking/`、`/compare/` 与 `/compatibility/`。
- **核心字段**：`brandId`、`brandName`、`englishName`、`slug`、`registrationUrl`、`promotionUrl`、`officialWebsite`、`operationInfo`、`networkRoutes`、`protocolSupport`、`clientCompatibility`、`streamingInfo`、`aiCompatibility`、`speedReportNote`、`advantages`、`limitations`、`sourceType`、`sourceReference`、`updatedAt`、`dataStatus`、`updateLogs`。
- **数据状态原则**：严禁将 `demo_sample` 或 `pending_verification` 包装为实测结论；未获得真实注册链接时保持 `null`。
