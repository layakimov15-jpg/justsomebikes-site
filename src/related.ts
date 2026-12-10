import { getCollection } from 'astro:content';

type Kind = 'explained' | 'news' | 'gear' | 'guides';

/** Internal links: shared tags first, then latest from the other sections (news→explained, explained→gear, gear→explained). */
export async function relatedFor(entry: any, kind: Kind) {
  const kinds: Kind[] = ['explained', 'guides', 'gear', 'news'];
  const all: { href: string; title: string; hero?: string; score: number; date: number }[] = [];
  for (const k of kinds) {
    const items = await getCollection(k, ({ data }) => !data.draft);
    for (const e of items) {
      if (k === kind && e.id === entry.id) continue;
      const shared = e.data.tags.filter((t: string) => entry.data.tags.includes(t)).length;
      const sameBrand = entry.data.brand && e.data.brand === entry.data.brand ? 1 : 0;
      const crossBonus = k !== kind ? 0.5 : 0;
      all.push({ href: `/${k}/${e.id}/`, title: e.data.title, hero: e.data.hero, score: shared * 2 + sameBrand + crossBonus, date: e.data.date.valueOf() });
    }
  }
  return all.sort((a, b) => b.score - a.score || b.date - a.date).slice(0, 4);
}
