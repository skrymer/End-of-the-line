import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/posts', generateId: ({ entry }) => entry.replace(/\/index\.md$/, '') }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      line: z.string(),
      lineCode: z.string(),
      destination: z.string(),
      // Drafts can start without a cover photo; published posts must have one.
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }).refine((d) => d.draft || (d.cover && d.coverAlt), {
      message: 'Published posts need a cover and coverAlt',
    }),
});

export const collections = { posts };
