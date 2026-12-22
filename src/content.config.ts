import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const source = z.object({ name: z.string(), url: z.string() });

const base = z.object({
  title: z.string(),
  seo_title: z.string().max(65).optional(),
  description: z.string().max(170),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  brand: z.string().optional(),
  tags: z.array(z.string()).default([]),
  hero: z.string().optional(),
  hero_credit: z.string().optional(),
  hero_alt: z.string().optional(),
  hero_source: z.string().optional(),
  es_title: z.string().optional(),
  es_summary: z.array(z.string()).default([]),
  affiliate: z.boolean().default(false),
  reel: z.string().optional(),
  sources: z.array(source).default([]),
  draft: z.boolean().default(false),
  pick: z.object({ name: z.string(), url: z.string(), img: z.string().optional(), why: z.string() }).optional(),
  hot: z.boolean().optional(),
  // Paid partner name: shows a #ad paid-partnership notice. featured_until pins it as homepage lead until that date.
  sponsor: z.string().optional(),
  featured_until: z.coerce.date().optional(),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
});

export const collections = {
  explained: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/explained' }), schema: base }),
  news: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/news' }), schema: base }),
  gear: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/gear' }), schema: base }),
  guides: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/guides' }), schema: base }),
  // Full Spanish translations. File path mirrors the English one: src/content/es/<kind>/<slug>.md
  es: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/es' }),
    schema: z.object({
      title: z.string(),
      seo_title: z.string().max(70).optional(),
      description: z.string().max(200),
      hero_alt: z.string().optional(),
      pick_name: z.string().optional(),
      pick_why: z.string().optional(),
      faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    }),
  }),
};
