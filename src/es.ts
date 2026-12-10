import { getCollection } from 'astro:content';

// Spanish translations live at src/content/es/<kind>/<slug>.md → id "<kind>/<slug>"
export async function esMap() {
  const all = await getCollection('es');
  return new Map(all.map((e) => [e.id, e]));
}
export async function esHrefFor(kind: string, slug: string) {
  const m = await esMap();
  return m.has(`${kind}/${slug}`) ? `/es/${kind}/${slug}/` : undefined;
}
// Point related cards at the Spanish version (and Spanish title) when one exists
export async function localizeRelated(related: any[]) {
  const m = await esMap();
  return related.map((r) => {
    const id = r.href.replace(/^\/|\/$/g, '');
    const es = m.get(id);
    return es ? { ...r, href: `/es/${id}/`, title: es.data.title } : r;
  });
}
