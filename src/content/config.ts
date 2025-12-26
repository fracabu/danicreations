import { defineCollection, z } from 'astro:content';

const productsCollection = defineCollection({
  type: 'content',
  schema: ({ image }) => z.object({
    title: z.string(),
    slug: z.string(),
    category: z.enum(['resina-pura', 'mix-metallo', 'inclusioni', 'metallo-classico']),
    materials: z.array(z.string()),
    description: z.string(),
    mainImage: image(),
    gallery: z.array(image()).optional(),
    featured: z.boolean().default(false),
    available: z.boolean().default(true),
    price: z.number().optional(),
    customizable: z.boolean().default(true),
    publishedDate: z.date(),
    order: z.number().default(0),
  }),
});

const pagesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
  }),
});

export const collections = {
  products: productsCollection,
  pages: pagesCollection,
};
