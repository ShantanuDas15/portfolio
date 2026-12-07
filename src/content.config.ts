import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    highlights: z.array(z.string()),
    tags: z.array(z.string()),
    demoUrl: z.url(),
    repoUrl: z.url(),
    media: z.enum(['voice', 'compare']),
  }),
});

export const collections = { projects };
