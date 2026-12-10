import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../site';

export async function GET(context) {
  const items = [];
  for (const kind of ['news', 'explained', 'guides', 'gear']) {
    for (const e of await getCollection(kind, ({ data }) => !data.draft)) {
      items.push({ title: e.data.title, description: e.data.description, pubDate: e.data.date, link: `/${kind}/${e.id}/` });
    }
  }
  items.sort((a, b) => b.pubDate - a.pubDate);
  return rss({ title: SITE.name, description: SITE.tagline, site: context.site, items });
}
