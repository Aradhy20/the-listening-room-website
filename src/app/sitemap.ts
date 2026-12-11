import type { MetadataRoute } from 'next';
import { SITE } from '@/data/site';
import { ARTICLES } from '@/data/resources';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/services/individual-counselling',
    '/services/child-therapy',
    '/services/mentoring',
    '/find-support',
    '/book-session',
    '/resources',
    '/resources/worksheets',
    '/faqs',
    '/contact',
    '/features',
    '/privacy-policy',
    '/disclaimer',
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified: new Date('2026-12-11'),
    changeFrequency: route === '' || route === '/resources' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route.startsWith('/services') ? 0.9 : 0.8,
  }));

  const articleEntries: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: `${SITE.url}/resources/${article.slug}`,
    lastModified: new Date('2026-12-11'),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticEntries, ...articleEntries];
}
