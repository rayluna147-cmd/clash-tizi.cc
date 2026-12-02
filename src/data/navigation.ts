export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; desc?: string }[];
}

export const PRIMARY_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '梯子推荐',
    href: '/recommend/',
    children: [
      { label: '全部梯子推荐', href: '/recommend/', desc: '按使用场景综合筛选' },
      { label: '性价比梯子', href: '/recommend/value/', desc: '单位流量成本与长期价值' },
      { label: '便宜低预算', href: '/recommend/cheap/', desc: '轻度使用与学生入门预算' },
      { label: '稳定线路推荐', href: '/recommend/stable/', desc: 'IEPL/IPLC 专线与高可用中转' },
      { label: '新手梯子推荐', href: '/recommend/beginner/', desc: '低门槛月付试错与一键导入' },
      { label: 'AI 使用场景', href: '/recommend/ai/', desc: 'ChatGPT / Claude / Gemini 适配' },
      { label: '多设备与大流量', href: '/recommend/multi-device/', desc: '高并发与大流量档位选择' },
    ],
  },
  {
    label: '机场排行',
    href: '/ranking/',
    children: [
      { label: '综合排行榜', href: '/ranking/', desc: '公开评分维度的综合排序' },
      { label: '月付排行榜', href: '/ranking/monthly/', desc: '低风险灵活月付套餐' },
      { label: '年付排行榜', href: '/ranking/yearly/', desc: '长周期折算月均成本' },
      { label: '一次性/不限时', href: '/ranking/lifetime/', desc: '按量付费与备用流量包' },
      { label: '性价比排行榜', href: '/ranking/value/', desc: '每 100GB 成本对比' },
      { label: '大流量排行榜', href: '/ranking/traffic/', desc: '重度视频与多端流量方案' },
    ],
  },
  { label: '品牌数据库', href: '/brands/' },
  { label: '机场评测', href: '/reviews/' },
  { label: '套餐对比', href: '/compare/' },
  {
    label: '订阅兼容',
    href: '/compatibility/',
    children: [
      { label: '兼容性总览矩阵', href: '/compatibility/', desc: '品牌 × 客户端 × 内核 × 协议' },
      { label: 'Clash 订阅兼容', href: '/compatibility/clash/', desc: '原版与现代 Clash 订阅差异' },
      { label: 'Mihomo 内核兼容', href: '/compatibility/mihomo/', desc: 'VLESS-Reality / Hysteria2 支持' },
      { label: 'Clash Verge Rev', href: '/compatibility/clash-verge/', desc: '桌面端主流客户端适配' },
      { label: 'FlClash 兼容', href: '/compatibility/flclash/', desc: '跨平台新锐客户端适配' },
      { label: '代理协议支持', href: '/compatibility/protocols/', desc: '协议代际与抗干扰特征' },
      { label: '订阅格式指南', href: '/subscription/', desc: 'YAML 与第三方订阅导入说明' },
    ],
  },
  { label: '线路指南', href: '/network/' },
  { label: '选购指南', href: '/guide/' },
  { label: '知识百科', href: '/wiki/' },
];

export const FOOTER_COLUMNS = [
  {
    title: '核心商业导航',
    links: [
      { label: 'Clash 梯子推荐中心', href: '/recommend/' },
      { label: '机场综合排行榜', href: '/ranking/' },
      { label: '机场品牌数据库', href: '/brands/' },
      { label: '套餐对比与成本计算器', href: '/compare/' },
      { label: '机场深度评测', href: '/reviews/' },
    ],
  },
  {
    title: '热门榜单与场景',
    links: [
      { label: 'Clash 月付机场榜', href: '/ranking/monthly/' },
      { label: 'Clash 年付机场榜', href: '/ranking/yearly/' },
      { label: '不限时一次性套餐榜', href: '/ranking/lifetime/' },
      { label: 'ChatGPT / AI 梯子推荐', href: '/recommend/ai/' },
      { label: '新手 Clash 梯子指南', href: '/recommend/beginner/' },
    ],
  },
  {
    title: '兼容与技术知识',
    links: [
      { label: 'Clash 订阅兼容矩阵', href: '/compatibility/' },
      { label: 'Mihomo 内核兼容性', href: '/compatibility/mihomo/' },
      { label: '订阅格式与第三方导入', href: '/subscription/' },
      { label: 'BGP / IEPL / IPLC 线路指南', href: '/network/' },
      { label: '选购指南与百科', href: '/guide/' },
    ],
  },
  {
    title: '站点规范与合规',
    links: [
      { label: '关于 Clash 梯子指南', href: '/about/' },
      { label: '编辑与评分政策', href: '/editorial-policy/' },
      { label: '推广披露声明', href: '/affiliate-disclosure/' },
      { label: '隐私政策与服务条款', href: '/privacy/' },
      { label: 'HTML 网站地图', href: '/sitemap/' },
    ],
  },
];
