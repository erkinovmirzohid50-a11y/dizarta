import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  schema: z.object({
    title: z.string(),
    image: z.string(),
  }),
});

export const collections = { posts };
