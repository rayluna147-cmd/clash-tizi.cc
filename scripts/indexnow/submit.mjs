#!/usr/bin/env node
/**
 * Bing IndexNow 批量提交脚本（clash-tizi.cc）
 *
 * 功能特性：
 * - 域名校验（强制仅提交 https://clash-tizi.cc 下的规范 URL）
 * - URL 合法性校验与自动去重
 * - 支持 --dry-run 演练模式（不发送真实网络请求）
 * - 支持从 --file 读取变更 URL 列表，或直接传入多个 URL
 * - 支持提交新增/更新/删除通知（IndexNow 协议中删除页面返回 404/410 后提交同一 URL 即可通知）
 * - 自动写入 JSON 日志至 scripts/indexnow/logs/
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const HOST = 'clash-tizi.cc';
const ORIGIN = `https://${HOST}`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

function detectKeyFromPublic() {
  const publicDir = path.resolve(__dirname, '../../public');
  if (!fs.existsSync(publicDir)) return '';
  for (const name of fs.readdirSync(publicDir)) {
    const m = name.match(/^([0-9a-f]{32})\.txt$/i);
    if (m) return m[1];
  }
  return '';
}

function parseArgs(argv) {
  const opts = {
    key: process.env.INDEXNOW_KEY || detectKeyFromPublic(),
    file: '',
    dryRun: false,
    urls: [],
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--key' && argv[i + 1]) opts.key = argv[++i];
    else if (arg === '--file' && argv[i + 1]) opts.file = argv[++i];
    else if (arg.startsWith('http://') || arg.startsWith('https://')) opts.urls.push(arg);
  }
  return opts;
}

function validateAndDedupeUrls(rawUrls) {
  const seen = new Set();
  const valid = [];
  const rejected = [];

  for (const raw of rawUrls) {
    const trimmed = raw.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    try {
      const u = new URL(trimmed);
      if (u.protocol !== 'https:' || u.host !== HOST) {
        rejected.push({ url: trimmed, reason: `仅允许提交 ${ORIGIN} 下的 HTTPS 规范地址` });
        continue;
      }
      if (u.pathname.includes('/search/') || u.pathname.includes('/404')) {
        rejected.push({ url: trimmed, reason: '禁止提交 noindex 或 404 页面' });
        continue;
      }
      const normalized = u.toString();
      if (!seen.has(normalized)) {
        seen.add(normalized);
        valid.push(normalized);
      }
    } catch {
      rejected.push({ url: trimmed, reason: '无效的 URL 格式' });
    }
  }
  return { valid, rejected };
}

function writeLog(entry) {
  const logDir = path.join(__dirname, 'logs');
  fs.mkdirSync(logDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const logFile = path.join(logDir, `indexnow-${stamp}.json`);
  fs.writeFileSync(logFile, JSON.stringify(entry, null, 2), 'utf8');
  return logFile;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));

  if (opts.file) {
    const filePath = path.resolve(opts.file);
    if (!fs.existsSync(filePath)) {
      console.error(`[ERROR] URL 文件不存在: ${filePath}`);
      process.exit(1);
    }
    const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
    opts.urls.push(...lines);
  }

  const { valid, rejected } = validateAndDedupeUrls(opts.urls);

  if (rejected.length > 0) {
    console.warn(`[WARN] 已过滤 ${rejected.length} 条无效或非规范 URL:`);
    rejected.forEach((r) => console.warn(`  - ${r.url} (${r.reason})`));
  }

  if (valid.length === 0) {
    console.error('[ERROR] 没有可提交的有效 URL。请传入 URL 或使用 --file urls.txt。');
    process.exit(1);
  }

  if (!opts.key && !opts.dryRun) {
    console.error('[ERROR] 缺少 IndexNow 密钥。请设置环境变量 INDEXNOW_KEY 或传入 --key <你的32位密钥>。');
    console.error('提示：请同时在 public/<你的密钥>.txt 放置内容相同的验证文件并先部署上线。');
    process.exit(1);
  }

  const key = opts.key || 'DRY_RUN_PLACEHOLDER_KEY';
  const payload = {
    host: HOST,
    key,
    keyLocation: `${ORIGIN}/${key}.txt`,
    urlList: valid,
  };

  console.log(`[INFO] 准备处理 ${valid.length} 条唯一 URL (host: ${HOST}, dryRun: ${opts.dryRun})`);

  if (opts.dryRun) {
    console.log('[DRY-RUN] 请求体预览:');
    console.log(JSON.stringify(payload, null, 2));
    const logPath = writeLog({ timestamp: new Date().toISOString(), mode: 'dry-run', payload, rejected });
    console.log(`[DRY-RUN] 未发送网络请求。日志已保存: ${logPath}`);
    return;
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });
    const text = await res.text();
    const result = {
      timestamp: new Date().toISOString(),
      mode: 'live',
      httpStatus: res.status,
      ok: res.ok,
      responseBody: text,
      urlCount: valid.length,
      urlList: valid,
      rejected,
    };
    const logPath = writeLog(result);

    if (res.ok) {
      console.log(`[SUCCESS] IndexNow API 已接受请求 (HTTP ${res.status})。`);
      console.log('注意：API 接受仅代表提交成功，不代表 Bing 已立即抓取、收录或获得排名。');
    } else {
      console.error(`[FAILED] IndexNow API 返回 HTTP ${res.status}: ${text}`);
      process.exitCode = 1;
    }
    console.log(`[LOG] 详细日志已写入: ${logPath}`);
  } catch (err) {
    console.error('[ERROR] 网络请求失败:', err);
    process.exit(1);
  }
}

main();
