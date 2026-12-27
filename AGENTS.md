# AGENTS.md — clash-tizi.cc 长期开发与运营规则

每次恢复开发 `clash-tizi.cc` 前，请先阅读本文件与 `docs/PROJECT-STATUS.md`。

## 1. 核心定位与红线

- **正式域名**：`https://clash-tizi.cc`（HTTPS、非 www、尾斜杠规范化）。
- **数据真实性红线**：
  - 严禁虚构品牌价格、优惠码、注册链接、测速结果或搜索量/排名数据。
  - 所有品牌与套餐必须标注 `dataStatus`（`official_public` / `brand_provided` / `independent_test` / `demo_sample` / `pending_verification` 等）。
  - 推广位（`src/data/promotions.ts`）与客观编辑榜单严格分离，所有推广外链必须带 `target="_blank" rel="nofollow sponsored noopener"`。
- **架构纪律**：
  - 单源数据驱动：品牌数据只维护在 `src/data/brands/index.ts`，套餐只维护在 `src/data/plans/index.ts`，严禁在页面中硬编码重复报价。
  - 严格区分「每月重置流量（`monthly_reset`）」与「一次性总流量（`one_time_total`）」。
  - 严格区分「客户端」「代理内核（Mihomo）」「订阅格式（Clash YAML）」与「代理协议」。
  - 前端筛选与对比功能不得生成大量薄内容可索引 URL。
  - 纯静态输出（`output: 'static'`），统一采用 Cloudflare Pages 部署（`npm run build` -> `dist`），不混用 Workers 部署配置。

## 2. 常用验证命令

```powershell
npm run check
npm run build
.\scripts\indexnow\submit.ps1 -File .\scripts\indexnow\urls.example.txt -DryRun
```

## 3. 品牌数据更新标准流程

当用户提供真实品牌资料（含光速云或其他新品牌）时：
1. 核对来源与更新时间，检查与旧数据差异，避免覆盖未核验条款。
2. 更新 `src/data/brands/index.ts` 与 `src/data/plans/index.ts`，将对应 `dataStatus` 改为 `official_public` 或 `brand_provided`，并追加 `updateLogs`。
3. 如涉及主推位变更，更新 `src/data/promotions.ts`。
## 4. Git 自动推送规范（用户明确授权）

- **远程仓库**：`https://github.com/rayluna147-cmd/clash-tizi.cc.git`（分支：`main`）。
- 每次完成代码或内容更新并通过 `npm run check` / `npm run build` 后，直接自动执行 `git add -A`、`git commit` 与非交互推送（设置 `GIT_TERMINAL_PROMPT=0`、`GCM_INTERACTIVE=never` 并使用 `-c http.sslBackend=openssl -c credential.helper= -c credential.helper=store` 防止 Windows schannel 证书错误与 GCM 弹窗卡死），无需询问用户或让用户手动推送。
- 若因凭证或网络原因推送失败，立即如实回报错误并停止，绝不卡死等待。

