export interface ClientCompatibilityTopic {
  slug: string;
  name: string;
  category: '客户端' | '代理内核' | '协议规范';
  platforms: string;
  kernel: string;
  status: '推荐活跃维护' | '活跃维护' | '已停止维护（不推荐）' | '核心协议层';
  summary: string;
  supportedProtocols: string[];
  subscriptionNotes: string;
  keyTakeaways: string[];
  faqs: { q: string; a: string }[];
}

export const COMPATIBILITY_TOPICS: ClientCompatibilityTopic[] = [
  {
    slug: 'clash',
    name: 'Clash 订阅兼容总览',
    category: '客户端',
    platforms: 'Windows / macOS / Linux / Android / iOS（生态）',
    kernel: '原版 Clash（已停更） vs Mihomo（现行主流）',
    status: '推荐活跃维护',
    summary:
      '通常所说的「支持 Clash 的机场」，本质上指机场后台能够输出符合 Clash YAML 规范的配置文件，并包含与客户端内核匹配的代理协议字段。选型时必须先区分原版 Clash 内核与 Mihomo 内核。',
    supportedProtocols: ['Shadowsocks', 'VMess', 'Trojan', 'VLESS-Reality（需 Mihomo）', 'Hysteria2（需 Mihomo）'],
    subscriptionNotes:
      '多数现代机场的 Clash 订阅已默认包含 VLESS 或 Hysteria2 节点，使用已停更的原版 Clash for Windows 导入常出现「Unsupported proxy type」报错，更换为基于 Mihomo 内核的 Clash Verge Rev 或 FlClash 即可解决。',
    keyTakeaways: [
      '「Clash 订阅」是一种 YAML 配置文件格式，不是某一款单一软件或代理协议。',
      '选择机场时应确认是否提供原生 Clash / Mihomo 订阅，而非仅提供 Base64 通用链接。',
      '优先确认是否支持第三方客户端自由导入，避免被锁定在闭源专用 App 内。',
    ],
    faqs: [
      {
        q: '为什么机场标明支持 Clash，导入旧版 Clash 却报错？',
        a: '因为原版 Clash 内核已于 2023 年底归档停更，不支持 VLESS-Reality、Hysteria2、TUIC 等新协议。升级至基于 Mihomo 内核的 Clash Verge Rev 或 FlClash 即可正常解析。',
      },
      {
        q: '机场只给通用订阅链接，能在 Clash 里用吗？',
        a: '可以借助自建或可信的订阅转换服务转为 Clash YAML，但涉及订阅安全与规则维护成本，因此优先选择原生提供 Clash/Mihomo 订阅的机场。',
      },
    ],
  },
  {
    slug: 'mihomo',
    name: 'Mihomo 内核兼容性（原 Clash Meta）',
    category: '代理内核',
    platforms: '跨平台内核（被 Clash Verge Rev / FlClash / CMFA 等调用）',
    kernel: 'Mihomo (Clash.Meta)',
    status: '推荐活跃维护',
    summary:
      'Mihomo（原 Clash.Meta）是目前 Clash 生态事实上的标准开源代理内核，完整支持 VLESS-Reality、Hysteria2、TUIC v5、Shadowsocks-2022、AnyTLS 等现代抗干扰协议以及增强分流规则。',
    supportedProtocols: ['Shadowsocks / SS-2022', 'VMess', 'VLESS + XTLS-Reality', 'Trojan', 'Hysteria2', 'TUIC v5', 'WireGuard'],
    subscriptionNotes:
      '当机场后台同时提供「Clash 订阅」和「Clash Meta / Mihomo 订阅」时，使用现代客户端应优先复制 Mihomo/Meta 专用订阅，以解锁全部新协议节点。',
    keyTakeaways: [
      'Mihomo 是底层内核而非图形界面；Clash Verge Rev、FlClash、CMFA 等客户端均基于该内核构建。',
      '如果目标机场主打 Hysteria2 或 VLESS-Reality 节点，Mihomo 内核是硬性兼容前提。',
      '支持 GeoSite / GeoIP / Rule-Providers，便于为 ChatGPT、Claude 与流媒体配置精细分流。',
    ],
    faqs: [
      {
        q: 'Mihomo 和 Clash 是什么关系？',
        a: 'Mihomo 原名 Clash.Meta，是在原版 Clash 基础上发展并独立维护的增强内核，向下兼容原有 Clash YAML 语法，同时大幅扩展了新协议和分流特性。',
      },
    ],
  },
  {
    slug: 'clash-verge',
    name: 'Clash Verge Rev 机场兼容性',
    category: '客户端',
    platforms: 'Windows / macOS / Linux',
    kernel: 'Mihomo（内置可切换版本）',
    status: '推荐活跃维护',
    summary:
      'Clash Verge Rev 是当前桌面端（Windows / macOS / Linux）最主流的开源 Clash 图形客户端，内置 Mihomo 内核，支持机场一键导入（clash:// 协议）、TUN 虚拟网卡模式与自定义覆写脚本。',
    supportedProtocols: ['Shadowsocks / SS-2022', 'VMess', 'VLESS-Reality', 'Trojan', 'Hysteria2', 'TUIC'],
    subscriptionNotes:
      '在机场面板点击「一键导入 Clash」或复制 Clash 订阅链接粘贴至 Profiles（订阅）页即可。若遇到拉取失败，可尝试在导入设置中开启「使用系统代理更新」或更换机场备用订阅域名。',
    keyTakeaways: [
      '桌面端新手与进阶用户的首选客户端，对主流机场的 Clash YAML 订阅兼容性极高。',
      '支持 Merge/Script 覆写功能，可在不修改机场原订阅的前提下自定义 AI 与流媒体分流规则。',
      '请务必从官方开源仓库下载，避免搜索引擎广告中的仿冒安装包。',
    ],
    faqs: [
      {
        q: 'Clash Verge Rev 需要机场专门适配吗？',
        a: '不需要。只要机场输出标准的 Clash 或 Mihomo YAML 订阅链接，Clash Verge Rev 均可直接导入并自动更新节点与剩余流量信息。',
      },
    ],
  },
  {
    slug: 'flclash',
    name: 'FlClash 机场兼容性',
    category: '客户端',
    platforms: 'Windows / macOS / Linux / Android',
    kernel: 'Mihomo',
    status: '活跃维护',
    summary:
      'FlClash 是一款基于 Flutter 与 Mihomo 内核开发的跨平台客户端，界面轻量现代，在桌面端与安卓端保持一致的交互体验，适合希望在手机与电脑上使用同一套操作逻辑的多设备用户。',
    supportedProtocols: ['Shadowsocks', 'VMess', 'VLESS-Reality', 'Trojan', 'Hysteria2', 'TUIC'],
    subscriptionNotes:
      '同样直接导入标准 Clash / Mihomo YAML 订阅链接。部分机场的特殊自定义面板字段在极少数情况下可能被忽略，核心代理节点与策略组均能正常解析。',
    keyTakeaways: [
      '底层同为 Mihomo 内核，协议支持范围与 Clash Verge Rev 基本一致。',
      '跨 Windows、macOS、Linux 与 Android 的统一界面，降低多设备配置门槛。',
    ],
    faqs: [
      {
        q: 'FlClash 和 Clash Verge Rev 选哪个更好？',
        a: '桌面端深度定制与覆写脚本生态优先选 Clash Verge Rev；若希望电脑和安卓手机拥有统一轻量界面，FlClash 是极佳替代方案。',
      },
    ],
  },
  {
    slug: 'protocols',
    name: 'Clash 机场代理协议兼容性详解',
    category: '协议规范',
    platforms: '协议层（跨客户端）',
    kernel: '由客户端内核决定支持情况',
    status: '核心协议层',
    summary:
      '机场节点使用的传输协议决定了抗干扰能力、握手延迟与客户端兼容门槛。选购机场时，需结合自身设备所使用的客户端内核确认协议支持情况。',
    supportedProtocols: ['Shadowsocks (SS / SS-2022)', 'Trojan', 'VMess', 'VLESS + Reality', 'Hysteria2', 'TUIC'],
    subscriptionNotes:
      'IEPL/IPLC 专线机场通常大量使用轻量级的 Shadowsocks 或 Trojan 协议以降低加解密开销；直连与普通中转机场则广泛采用 VLESS-Reality 或 Hysteria2 提升抗封锁与弱网吞吐。',
    keyTakeaways: [
      'Shadowsocks / Trojan：兼容性最广，几乎所有主流客户端均支持，常搭配专线使用。',
      'VLESS-Reality / Hysteria2：现代抗干扰与弱网高速协议，必须使用 Mihomo 或 sing-box 内核客户端。',
      '协议本身不等于线路质量：优秀专线上的 SS 体验往往远超劣质直连上的新协议。',
    ],
    faqs: [
      {
        q: 'Hysteria2 协议一定比 Shadowsocks 快吗？',
        a: '不一定。Hysteria2 基于 QUIC/UDP，在丢包率较高的直连网络上优势明显；但部分运营商会对 UDP 进行 QoS 限速，而在低丢包的 IEPL 专线上，TCP 类的 SS/Trojan 往往更稳定。',
      },
    ],
  },
];

export function getCompatibilityBySlug(slug: string): ClientCompatibilityTopic | undefined {
  return COMPATIBILITY_TOPICS.find((t) => t.slug === slug);
}
