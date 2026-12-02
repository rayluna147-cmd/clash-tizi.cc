export type DataStatus =
  | 'official_public'
  | 'brand_provided'
  | 'user_provided'
  | 'third_party_public'
  | 'independent_test'
  | 'demo_sample'
  | 'pending_verification'
  | 'expired';

export const DATA_STATUS_META: Record<
  DataStatus,
  { label: string; badgeClass: string; description: string }
> = {
  official_public: {
    label: '官方公开资料',
    badgeClass: 'badge-emerald',
    description: '整理自品牌官网公开页面，已核对字段与更新时间。',
  },
  brand_provided: {
    label: '品牌提供资料',
    badgeClass: 'badge-blue',
    description: '由品牌方提供，仍需用户以注册下单页面最终条款为准。',
  },
  user_provided: {
    label: '用户提交资料',
    badgeClass: 'badge-cyan',
    description: '由社区用户反馈整理，建议结合最新公告核对。',
  },
  third_party_public: {
    label: '第三方公开资料',
    badgeClass: 'badge-neutral',
    description: '参考公开社群与第三方资料汇总。',
  },
  independent_test: {
    label: '独立测试资料',
    badgeClass: 'badge-emerald',
    description: '基于本站记录的独立测试环境数据，受地区与运营商影响。',
  },
  demo_sample: {
    label: '演示样本数据',
    badgeClass: 'badge-amber',
    description: '用于演示榜单、对比与成本计算功能的模拟数据，不代表真实在售品牌价格或实测结论。',
  },
  pending_verification: {
    label: '待补充核验',
    badgeClass: 'badge-amber',
    description: '已建立品牌档案结构，真实套餐价格、注册链接与线路参数待补充核验。',
  },
  expired: {
    label: '资料已过期',
    badgeClass: 'badge-neutral',
    description: '历史档案记录，最新在售信息可能已变更。',
  },
};

export type BillingCycle = 'monthly' | 'quarterly' | 'yearly' | 'lifetime';
export type TrafficCycle = 'monthly_reset' | 'one_time_total';

export interface BrandCompatibility {
  clashYaml: 'supported' | 'partial' | 'pending';
  clashVergeRev: 'supported' | 'partial' | 'pending';
  mihomo: 'supported' | 'partial' | 'pending';
  flclash: 'supported' | 'partial' | 'pending';
  thirdPartyImport: 'supported' | 'partial' | 'pending';
  subscriptionFormats: string[];
  protocols: string[];
  notes: string;
}

export interface BrandUpdateLog {
  date: string;
  summary: string;
  source: string;
}

export interface Brand {
  brandId: string;
  brandName: string;
  englishName: string;
  slug: string;
  logoText: string;
  accentColor: string;
  introduction: string;
  registrationUrl: string | null;
  promotionUrl: string | null;
  officialWebsite: string | null;
  isFeaturedPromo?: boolean;
  promoTag?: string;
  operationInfo: string;
  networkRoutes: string[];
  routeCategory: 'IEPL/IPLC' | '中转线路' | 'BGP混合' | '直连优化' | '待补充';
  protocolSupport: string[];
  clientCompatibility: BrandCompatibility;
  streamingInfo: string;
  aiCompatibility: string;
  speedReportNote: string;
  scenarios: ('value' | 'cheap' | 'stable' | 'beginner' | 'ai' | 'multi-device' | 'lifetime')[];
  advantages: string[];
  limitations: string[];
  scores: {
    priceValue: number;
    compatibility: number;
    routeSpec: number;
    dataCompleteness: number;
    freshness: number;
  };
  sourceType: DataStatus;
  sourceReference: string;
  updatedAt: string;
  dataStatus: DataStatus;
  updateLogs: BrandUpdateLog[];
}

export interface Plan {
  planId: string;
  brandId: string;
  brandSlug: string;
  planName: string;
  priceCny: number | null;
  billingCycle: BillingCycle;
  cycleMonths: number | null; // null for lifetime
  trafficGb: number | null;
  trafficCycle: TrafficCycle;
  deviceLimit: string;
  planDescription: string;
  couponCode?: string | null;
  couponNote?: string;
  sourceType: DataStatus;
  sourceReference: string;
  updatedAt: string;
  dataStatus: DataStatus;
}
