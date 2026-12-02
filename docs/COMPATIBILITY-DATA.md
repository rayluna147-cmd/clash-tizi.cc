# Clash 订阅兼容性资料规范（COMPATIBILITY-DATA）

- **数据文件**：`src/data/compatibility/index.ts` 及 `src/data/brands/index.ts` 中的 `clientCompatibility` 字段。
- **四层概念隔离**：图形客户端（Clash Verge Rev / FlClash / CMFA / Stash）≠ 代理内核（Mihomo / 原版 Clash）≠ 订阅格式（Clash YAML / Mihomo Meta / Base64）≠ 代理协议（SS / Trojan / VLESS-Reality / Hysteria2）。
- **状态标注**：`supported`（支持）、`partial`（部分支持）、`pending`（待核验）。
