import { BRANDS } from '../data/brands';
import { PLANS, getPlansByBrandId } from '../data/plans';
import type { Brand, Plan } from '../data/brands/types';
import { calculatePlanMetrics } from './pricing';

export type RankingKey = 'overall' | 'monthly' | 'yearly' | 'lifetime' | 'value' | 'traffic';

export interface RankedEntry {
  rank: number;
  brand: Brand;
  featuredPlan: Plan | null;
  compositeScore: number;
  scoreBreakdown: string;
}

export interface RankingMeta {
  key: RankingKey;
  title: string;
  shortTitle: string;
  description: string;
  criteria: string[];
  weightsText: string;
}

/**
 * 编辑部综合排序基准顺序：
 * 1. 光年梯 (guangnianti) -> 2. 极连云 (jilianyun) -> 3. 快狸 (kuaili) -> 4. 速界 (sujie) -> 5. 边缘节点 (bianyuanjiedian) -> 6. 可信云 (kexinyun)
 */
export const EDITORIAL_RANK_ORDER: string[] = [
  'guangnianti',
  'jilianyun',
  'kuaili',
  'sujie',
  'bianyuanjiedian',
  'kexinyun',
];

export const RANKING_META: Record<RankingKey, RankingMeta> = {
  overall: {
    key: 'overall',
    title: 'Clash 机场综合排行榜',
    shortTitle: '综合排行',
    description: '综合评估月付性价比（每 100GB 成本）、起步门槛、流量余量、优惠码支持及 Clash/Mihomo 适配度，按编辑部综合推荐顺位排列：光年梯第 1、极连云第 2、快狸第 3、速界第 4、边缘节点第 5、可信云第 6。',
    criteria: ['套餐价格与每 100GB 单位流量价值（30%）', 'Clash/Mihomo 客户端兼容性（25%）', '月付起步门槛与场景覆盖（20%）', '资料完整度与优惠码核验（15%）', '更新及时性（10%）'],
    weightsText: '性价比 30% + 兼容性 25% + 门槛与场景 20% + 完整度 15% + 时效 10%',
  },
  monthly: {
    key: 'monthly',
    title: 'Clash 月付机场排行榜',
    shortTitle: '月付榜单',
    description: '6 家入库品牌均提供真实月付方案（折前 ¥15–¥25/月）及专属优惠码，适合新手零压力试错。',
    criteria: ['月付起步价格与优惠码支持', '月重置流量额度与每 100GB 成本', '编辑部综合推荐顺位'],
    weightsText: '月付性价比 45% + 兼容性 30% + 综合体验 25%',
  },
  yearly: {
    key: 'yearly',
    title: 'Clash 年付机场排行榜',
    shortTitle: '年付榜单',
    description: '当前入库品牌以月付方案核验为主；遵循「先月付试错、不盲目大额年付」原则，下表展示各品牌按月付折算 12 个月的参考成本（实际年付折扣请以官网登录后面板为准）。',
    criteria: ['按 12 个月折算年度参考成本', '全年累计月重置流量', '优惠码叠加与月付可验证性'],
    weightsText: '年度参考成本 40% + 兼容性 35% + 综合评分 25%',
  },
  lifetime: {
    key: 'lifetime',
    title: 'Clash 一次性 / 不限时套餐排行榜',
    shortTitle: '一次性/不限时',
    description: '当前 6 家已核验品牌录入的均为月付重置套餐（暂未录入不限时总流量包）。如需低成本备用方案，建议优先关注折前 ¥15 档位的快狸、速界或可信云。',
    criteria: ['是否具备已核验的一次性总流量包', '低价备用替代门槛（¥15 月付档）'],
    weightsText: '待补充真实不限时流量包数据（绝不虚构报价）',
  },
  value: {
    key: 'value',
    title: '性价比 Clash 机场排行榜',
    shortTitle: '性价比榜',
    description: '严格按照「折前每 100GB 流量成本」与综合顺位排序：光年梯（¥15/100GB）与极连云（¥18/100GB）领跑。',
    criteria: ['标准化每 100GB 流量成本（折前）', '专属优惠码可用性', '月流量实用余量'],
    weightsText: '单位流量成本 55% + 兼容性 25% + 门槛 20%',
  },
  traffic: {
    key: 'traffic',
    title: '大流量 Clash 机场排行榜',
    shortTitle: '大流量榜',
    description: '按基础月付套餐包含的月重置流量排序，优先展示 100GB–120GB 档位方案（光年梯 120GB、极连云 100GB、边缘节点 100GB）。',
    criteria: ['基础套餐月重置流量额度', '每 100GB 边际成本', '多端日常使用余量'],
    weightsText: '流量额度 50% + 性价比 25% + 兼容性 25%',
  },
};

export function computeOverallScore(brand: Brand): number {
  const s = brand.scores;
  if (s.priceValue === 0 && s.compatibility === 0 && s.routeSpec === 0) return 0;
  return Number(
    (
      s.priceValue * 0.3 +
      s.compatibility * 0.25 +
      s.routeSpec * 0.2 +
      s.dataCompleteness * 0.15 +
      s.freshness * 0.1
    ).toFixed(1)
  );
}

function editorialIndex(slug: string): number {
  const idx = EDITORIAL_RANK_ORDER.indexOf(slug);
  return idx === -1 ? 999 : idx;
}

export function getRankedEntries(key: RankingKey): RankedEntry[] {
  const activeBrands = BRANDS.filter((b) => computeOverallScore(b) > 0);

  if (key === 'overall' || key === 'monthly' || key === 'yearly') {
    return activeBrands
      .map((brand) => {
        const plans = getPlansByBrandId(brand.brandId);
        const featuredPlan = plans.find((p) => p.billingCycle === 'monthly') ?? plans[0] ?? null;
        const m = featuredPlan ? calculatePlanMetrics(featuredPlan) : null;
        const couponText = featuredPlan?.couponCode ? `｜码 ${featuredPlan.couponCode}` : '';
        return {
          rank: 0,
          brand,
          featuredPlan,
          compositeScore: computeOverallScore(brand),
          scoreBreakdown:
            key === 'yearly' && m?.yearlyEquivalent !== null && m?.yearlyEquivalent !== undefined
              ? `按月付折算 ¥${m.yearlyEquivalent}/年${couponText}`
              : m?.costPer100Gb !== null && m?.costPer100Gb !== undefined
              ? `折前 ¥${m.costPer100Gb}/100GB${couponText}`
              : '待核验',
        };
      })
      .sort((a, b) => editorialIndex(a.brand.slug) - editorialIndex(b.brand.slug))
      .map((item, idx) => ({ ...item, rank: idx + 1 }));
  }

  if (key === 'lifetime') {
    const lifetimePlans = PLANS.filter((p) => p.billingCycle === 'lifetime' && p.priceCny !== null);
    if (lifetimePlans.length === 0) {
      // Fall back transparently to the ¥15 entry backup tier without pretending they are lifetime plans
      return activeBrands
        .filter((b) => {
          const p = getPlansByBrandId(b.brandId)[0];
          return p && (p.priceCny ?? 999) <= 15;
        })
        .sort((a, b) => editorialIndex(a.slug) - editorialIndex(b.slug))
        .map((brand, idx) => {
          const plan = getPlansByBrandId(brand.brandId)[0] ?? null;
          return {
            rank: idx + 1,
            brand,
            featuredPlan: plan,
            compositeScore: computeOverallScore(brand),
            scoreBreakdown: `低价月付备用参考（折前 ¥${plan?.priceCny ?? '--'}/月｜码 ${plan?.couponCode ?? '--'}）`,
          };
        });
    }
  }

  if (key === 'value') {
    return activeBrands
      .map((brand) => {
        const plan = getPlansByBrandId(brand.brandId)[0] ?? null;
        const m = plan ? calculatePlanMetrics(plan) : null;
        return {
          rank: 0,
          brand,
          featuredPlan: plan,
          compositeScore: computeOverallScore(brand),
          scoreBreakdown: m?.costPer100Gb ? `折前 ¥${m.costPer100Gb}/100GB（码 ${plan?.couponCode ?? '--'}）` : '待核验',
        };
      })
      .sort((a, b) => {
        const ca = a.featuredPlan ? calculatePlanMetrics(a.featuredPlan).costPer100Gb ?? 999 : 999;
        const cb = b.featuredPlan ? calculatePlanMetrics(b.featuredPlan).costPer100Gb ?? 999 : 999;
        if (ca !== cb) return ca - cb;
        return editorialIndex(a.brand.slug) - editorialIndex(b.brand.slug);
      })
      .map((item, idx) => ({ ...item, rank: idx + 1 }));
  }

  // traffic
  return activeBrands
    .map((brand) => {
      const plan = getPlansByBrandId(brand.brandId)[0] ?? null;
      return {
        rank: 0,
        brand,
        featuredPlan: plan,
        compositeScore: computeOverallScore(brand),
        scoreBreakdown: plan?.trafficGb ? `基础档 ${plan.trafficGb} GB/月（码 ${plan.couponCode ?? '--'}）` : '待核验',
      };
    })
    .sort((a, b) => {
      const ta = a.featuredPlan?.trafficGb ?? 0;
      const tb = b.featuredPlan?.trafficGb ?? 0;
      if (tb !== ta) return tb - ta;
      return editorialIndex(a.brand.slug) - editorialIndex(b.brand.slug);
    })
    .map((item, idx) => ({ ...item, rank: idx + 1 }));
}
