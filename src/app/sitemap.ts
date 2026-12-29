import type { MetadataRoute } from 'next';
import { client } from '../sanity/client';

const BASE_URL = 'https://app.chefscanvas.io';

type SitemapRestaurant = {
  slug: string | null;
  _updatedAt: string;
};

type SitemapDish = {
  slug: string | null;
  restaurantSlug: string | null;
  _updatedAt: string;
};

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const restaurantsQuery = `
    *[_type == "restaurant" && isSample != true]{
      "slug": slug.current,
      _updatedAt
    }
  `;

  const dishesQuery = `
    *[_type == "dish"
      && isPublished == true
      && isSample != true
      && restaurant->isSample != true
    ]{
      "slug": slug.current,
      "restaurantSlug": restaurant->slug.current,
      _updatedAt
    }
  `;

  const [restaurants, dishes] = await Promise.all([
    client.fetch<SitemapRestaurant[]>(restaurantsQuery),
    client.fetch<SitemapDish[]>(dishesQuery),
  ]);

  const entries: MetadataRoute.Sitemap = [];

  // Home page
  entries.push({
    url: BASE_URL,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 1.0,
  });

  // Restaurant pages
  for (const restaurant of restaurants) {
    if (!restaurant.slug) continue;
    entries.push({
      url: `${BASE_URL}/${restaurant.slug}`,
      lastModified: restaurant._updatedAt ? new Date(restaurant._updatedAt) : new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    });
  }

  // Dish pages
  for (const dish of dishes) {
    if (!dish.slug || !dish.restaurantSlug) continue;
    entries.push({
      url: `${BASE_URL}/${dish.restaurantSlug}/dish/${dish.slug}`,
      lastModified: dish._updatedAt ? new Date(dish._updatedAt) : new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    });
  }

  return entries;
}