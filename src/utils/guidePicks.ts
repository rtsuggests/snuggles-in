import { getCollection } from 'astro:content';
import type { MatchingPick } from '../scripts/toolHelpers';

export async function getGuidePicksBySlug(
  slugs: string[]
): Promise<Record<string, MatchingPick[]>> {
  const entries = await getCollection('guides');
  const map: Record<string, MatchingPick[]> = {};

  for (const slug of slugs) {
    const entry = entries.find((item) => item.slug === slug);
    if (!entry) {
      map[slug] = [];
      continue;
    }
    map[slug] = entry.data.products.map((product) => ({
      name: product.name,
      badge: product.badge,
      togOrSpec: product.togOrSpec,
      bestFor: product.bestFor,
      priceTier: product.priceTier,
      image: product.image,
      editorialRating: product.editorialRating,
      amazonSearchUrl: product.amazonSearchUrl,
      guideTitle: entry.data.title,
      guideHref: `/guides/${entry.slug}/`,
    }));
  }

  return map;
}
