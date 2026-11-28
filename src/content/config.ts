import { defineCollection, z } from 'astro:content';

const guides = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.string(),
    updatedDate: z.string(),
    category: z.string(),
    quickVerdict: z.string(),
    relatedTool: z
      .object({
        label: z.string(),
        href: z.string(),
      })
      .optional(),
    products: z.array(
      z.object({
        name: z.string(),
        badge: z.string(),
        togOrSpec: z.string(),
        bestFor: z.string(),
        priceTier: z.string(),
        pros: z.array(z.string()),
        cons: z.array(z.string()),
        amazonSearchUrl: z.string().url(),
      })
    ),
    faqs: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    ),
  }),
});

export const collections = { guides };
