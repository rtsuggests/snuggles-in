import { defineCollection, z } from 'astro:content';

const guides = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    publishDate: z.string(),
    updatedDate: z.string(),
    category: z.string(),
    coverImage: z.string().optional(),
    quickVerdict: z.string(),
    relatedTool: z
      .object({
        label: z.string(),
        href: z.string(),
      })
      .optional(),
    howTo: z
      .object({
        name: z.string(),
        description: z.string(),
        totalTime: z.string().optional(),
        steps: z.array(
          z.object({
            name: z.string(),
            text: z.string(),
          })
        ),
      })
      .optional(),
    products: z.array(
      z.object({
        name: z.string(),
        badge: z.string(),
        togOrSpec: z.string(),
        bestFor: z.string(),
        priceTier: z.string(),
        image: z.string(),
        editorialRating: z.number().min(1).max(5),
        safetyScore: z.number().min(1).max(5),
        climateScore: z.number().min(1).max(5),
        valueScore: z.number().min(1).max(5),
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
