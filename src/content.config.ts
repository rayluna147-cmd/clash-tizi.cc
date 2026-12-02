import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.array(z.string()).default([]),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  author: z.string().default('Clash 梯子指南编辑部'),
  cover: z.string().optional(),
  coverAlt: z.string().optional(),
  draft: z.boolean().default(false),
  featured: z.boolean().default(false),
  keywords: z.array(z.string()).default([]),
  relatedArticles: z.array(z.string()).default([]),
  relatedBrands: z.array(z.string()).default([]),
  sources: z.array(z.object({
    label: z.string(),
    url: z.string().optional(),
    note: z.string().optional(),
  })).default([]),
  canonicalURL: z.string().optional(),
  summaryBox: z.object({
    question: z.string(),
    directAnswer: z.string(),
    keyTakeaways: z.array(z.string()),
  }).optional(),
  faqs: z.array(z.object({
    q: z.string(),
    a: z.string(),
  })).default([]),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: articleSchema,
});

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/reviews' }),
  schema: articleSchema.extend({
    brandSlug: z.string().optional(),
    reviewType: z.enum(['brand', 'methodology', 'category']).default('brand'),
    dataStatus: z.enum(['official_public', 'brand_provided', 'independent_test', 'demo_sample', 'pending_verification']).default('pending_verification'),
  }),
});

const network = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/network' }),
  schema: articleSchema.extend({
    routeType: z.string().optional(),
    latencyLevel: z.string().optional(),
    costLevel: z.string().optional(),
  }),
});

const wiki = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/wiki' }),
  schema: articleSchema.extend({
    term: z.string().optional(),
    englishTerm: z.string().optional(),
  }),
});

export const collections = {
  guides,
  reviews,
  network,
  wiki,
};
