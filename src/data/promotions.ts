export interface PromotionConfig {
  primaryBrandSlug: string;
  secondaryBrandSlugs: string[];
  slots: {
    homeHeroFeatured: {
      enabled: boolean;
      label: string;
      ctaText: string;
      pendingCtaText: string;
    };
    rankingBanner: {
      enabled: boolean;
      label: string;
      note: string;
    };
    articleInline: {
      enabled: boolean;
      label: string;
    };
    sidebarCard: {
      enabled: boolean;
      label: string;
    };
  };
}

/**
 * 商业推广与主推品牌集中配置文件
 * 当前主推品牌：光年梯（综合榜第 1 名，优惠码 GNT80）
 */
export const PROMOTIONS: PromotionConfig = {
  primaryBrandSlug: 'guangnianti',
  secondaryBrandSlugs: ['jilianyun', 'kuaili'],
  slots: {
    homeHeroFeatured: {
      enabled: true,
      label: '本站主推 · 综合第 1',
      ctaText: '前往光年梯官网注册',
      pendingCtaText: '查看品牌档案',
    },
    rankingBanner: {
      enabled: true,
      label: '合作推广位（优惠码 GNT80）',
      note: '商业合作推荐位与编辑排名独立标注，外链均带 rel="nofollow sponsored noopener"。',
    },
    articleInline: {
      enabled: true,
      label: '主推品牌直达（含优惠码）',
    },
    sidebarCard: {
      enabled: true,
      label: '主推品牌配置位',
    },
  },
};
