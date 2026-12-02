import type { Plan, BillingCycle, TrafficCycle } from '../data/brands/types';

export const BILLING_CYCLE_LABELS: Record<BillingCycle, string> = {
  monthly: '月付',
  quarterly: '季付',
  yearly: '年付',
  lifetime: '一次性 / 不限时',
};

export const TRAFFIC_CYCLE_LABELS: Record<TrafficCycle, string> = {
  monthly_reset: '每月重置',
  one_time_total: '一次性总流量',
};

export interface PlanCostMetrics {
  monthlyEquivalent: number | null;
  yearlyEquivalent: number | null;
  costPer100Gb: number | null;
  costPer100GbNote: string;
}

/**
 * 严格区分“每月重置流量 (monthly_reset)”与“一次性总流量 (one_time_total)”
 */
export function calculatePlanMetrics(plan: Plan): PlanCostMetrics {
  if (plan.priceCny === null || plan.trafficGb === null || plan.trafficGb <= 0) {
    return {
      monthlyEquivalent: null,
      yearlyEquivalent: null,
      costPer100Gb: null,
      costPer100GbNote: '待核验价格与流量',
    };
  }

  if (plan.billingCycle === 'lifetime' || plan.trafficCycle === 'one_time_total') {
    const costPer100Gb = Number(((plan.priceCny / plan.trafficGb) * 100).toFixed(2));
    return {
      monthlyEquivalent: null,
      yearlyEquivalent: null,
      costPer100Gb,
      costPer100GbNote: '按一次性总流量折算（每 100GB 总流量）',
    };
  }

  const months = plan.cycleMonths ?? 1;
  const monthlyEquivalent = Number((plan.priceCny / months).toFixed(2));
  const yearlyEquivalent = Number((monthlyEquivalent * 12).toFixed(2));
  const totalPeriodTraffic = plan.trafficGb * months;
  const costPer100Gb = Number(((plan.priceCny / totalPeriodTraffic) * 100).toFixed(2));

  return {
    monthlyEquivalent,
    yearlyEquivalent,
    costPer100Gb,
    costPer100GbNote: '按周期内每月重置流量折算（每 100GB 月度可用额度）',
  };
}

export function formatPrice(priceCny: number | null): string {
  if (priceCny === null) return '待核验';
  return `¥${priceCny}`;
}

export function formatTraffic(trafficGb: number | null, cycle: TrafficCycle): string {
  if (trafficGb === null) return '待核验';
  const unit = trafficGb >= 1000 ? `${(trafficGb / 1000).toFixed(trafficGb % 1000 === 0 ? 0 : 1)} TB` : `${trafficGb} GB`;
  return cycle === 'monthly_reset' ? `${unit}/月` : `${unit}（总流量）`;
}
