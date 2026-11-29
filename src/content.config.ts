import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const publications = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    section: z.enum(['research', 'perspectives']),
    published: z.boolean().default(false),
    date: z.coerce.date(),
    author: z.string(),
    series: z.string().optional(),
    part: z.number().int().positive().optional(),
    parts: z.number().int().positive().optional(),
  }),
});
export const collections = { publications };
