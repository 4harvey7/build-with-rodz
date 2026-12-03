import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const workflows = defineCollection({
  // Files starting with _ (like _template.md) are skipped.
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/workflows' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()),
    file: z.string(), // path under public/, e.g. /workflows/x.json
    image: z.string(),
    setupTime: z.string(),
    date: z.coerce.date(),
  }),
});

export const collections = { workflows };
