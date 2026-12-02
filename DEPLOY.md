# GitHub + Cloudflare Pages 部署指南（clash-tizi.cc）

> 本项目采用 Astro 纯静态输出（`output: 'static'`），统一使用 **Cloudflare Pages Git 集成** 部署方案，不混用 Workers / Wrangler 配置。

## 1. 推送至 GitHub

```bash
git init
git branch -M main
git add .
git commit -m "feat: initial clash-tizi.cc Astro platform"
git remote add origin https://github.com/<你的用户名>/<你的仓库名>.git
git push -u origin main
```

## 2. Cloudflare Pages 接入步骤（需由管理员手动完成）

1. 登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 授权并选择本项目 GitHub 仓库，生产分支设为 **`main`**。
3. 填写构建配置：
   - **Framework preset**：`Astro`（或 `None`）
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
   - **Node.js 环境变量**（建议在 Environment variables 中设置）：`NODE_VERSION = 22`（或 `20`+）
4. 点击 **Save and Deploy**，检查构建日志确认 `astro build` 与 `pagefind --site dist` 均成功退出。

## 3. 自定义域名与规范化设置

1. 在 Pages 项目的 **Custom domains** 中绑定主域名：`clash-tizi.cc`。
2. 确认 DNS 解析与 SSL/TLS（建议 Full Strict）生效，开启 **Always Use HTTPS**。
3. 如同时解析 `www.clash-tizi.cc`，在 Cloudflare Rules 中配置 301 永久重定向至 `https://clash-tizi.cc/$1`，保持全站非 www 规范 Canonical。
4. **预览部署防索引**：Cloudflare Pages 的 `*.pages.dev` 预览域名应避免提交给搜索引擎，建议在 Cloudflare 侧为预览环境添加 `X-Robots-Tag: noindex` 响应头规则（请勿影响正式域名 `clash-tizi.cc`）。

## 4. 构建失败与回滚

- 若构建失败，先在本地运行 `npm run check` 与 `npm run build` 复现修复。
- Cloudflare Pages 保留每次历史成功部署快照，可在 Deployments 列表中一键 **Rollback to this deployment**。
