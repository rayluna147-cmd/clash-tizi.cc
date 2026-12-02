# Bing IndexNow 手动提交工具说明（clash-tizi.cc）

## 1. 首次配置验证密钥（仅需执行一次）

1. 生成一个 32 位十六进制随机密钥（例如使用 PowerShell）：
   ```powershell
   -join ((1..32) | ForEach-Object { "{0:x}" -f (Get-Random -Maximum 16) })
   ```
2. 在项目 `public/` 目录下创建同名文本文件 `public/<你的密钥>.txt`，文件内容只包含该密钥本身（无多余空格）。
3. 构建并部署至 Cloudflare Pages，在浏览器确认 `https://clash-tizi.cc/<你的密钥>.txt` 可正常访问并返回纯文本密钥。

## 2. 演练模式（Dry-Run，推荐先测）

```powershell
# PowerShell
.\scripts\indexnow\submit.ps1 -File .\scripts\indexnow\urls.example.txt -DryRun

# 或直接使用 Node
node scripts/indexnow/submit.mjs --file scripts/indexnow/urls.example.txt --dry-run
```

## 3. 正式提交变更页面

```powershell
$env:INDEXNOW_KEY="你的32位密钥"
.\scripts\indexnow\submit.ps1 -File .\scripts\indexnow\urls.example.txt

# 提交单条新增或更新 URL
.\scripts\indexnow\submit.ps1 https://clash-tizi.cc/brands/guangsuyun/
```

Windows CMD 用户可直接运行 `scripts\indexnow\submit.bat`。

## 4. 重要运营纪律

- **禁止重复刷屏**：仅提交本次实际新增、内容更新或已下线（返回 404/410）的页面。
- **区分状态**：HTTP 200 / 202 仅代表 IndexNow API 接受通知，不等同于 Bing 已抓取、已收录或已产生排名。请在 Bing Webmaster Tools 中持续观察发现与收录进度。
