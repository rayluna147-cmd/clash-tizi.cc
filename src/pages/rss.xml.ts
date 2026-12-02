import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '@data/site';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const [guides, reviews, network, wiki] = await Promise.all([
    getCollection('guides', ({ data }) => !data.draft),
    getCollection('reviews', ({ data }) => !data.draft),
    getCollection('network', ({ data }) => !data.draft),
    getCollection('wiki', ({ data }) => !data.draft),
  ]);

  const items = [
    ...guides.map((i) => ({ title: i.data.title, description: i.data.description, pubDate: i.data.pubDate, link: `/guide/${i.id}/` })),
    ...reviews.map((i) => ({ title: i.data.title, description: i.data.description, pubDate: i.data.pubDate, link: `/reviews/${i.id}/` })),
    ...network.map((i) => ({ title: i.data.title, description: i.data.description, pubDate: i.data.pubDate, link: `/network/${i.id}/` })),
    ...wiki.map((i) => ({ title: i.data.title, description: i.data.description, pubDate: i.data.pubDate, link: `/wiki/${i.id}/` })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: SITE.name,
    description: SITE.defaultDescription,
    site: context.site ?? SITE.url,
    items,
    customData: `<language>zh-cn</language>`,
  });
}
