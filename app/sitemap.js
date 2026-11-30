import { getCategories, getProducts } from '@/lib/data';
import { getSiteBaseUrl } from '@/lib/validation';
import { EXPORT_HUBS } from '@/lib/seo';

export const revalidate = 300;

export default async function sitemap() {
  const baseUrl = getSiteBaseUrl();
  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts(),
  ]);

  const now = new Date();

  const staticRoutes = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/export`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
  ];

  const exportHubRoutes = EXPORT_HUBS.map((hub) => ({
    url: `${baseUrl}/export/${hub.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const categoryRoutes = (categories || [])
    .filter((c) => c?.slug)
    .map((c) => ({
      url: `${baseUrl}/category/${c.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    }));

  const productRoutes = (products || [])
    .filter((p) => p?.slug)
    .map((p) => ({
      url: `${baseUrl}/product/${p.slug}`,
      lastModified: p.updatedAt ? new Date(p.updatedAt) : now,
      changeFrequency: 'weekly',
      priority: 0.9,
    }));

  return [...staticRoutes, ...exportHubRoutes, ...categoryRoutes, ...productRoutes];
}
