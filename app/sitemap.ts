import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env['NEXT_PUBLIC_APP_URL'] || 'https://noxusdynamics.com';
  const lastModified = new Date();

  const routes = [
    '',
    '/lamina',
    '/studios',
    '/studios/index.html',
    '/studios/contact.html',
    '/team',
    '/privacy-policy',
    '/terms-of-service',
    '/#projects',
    '/#services',
    '/#contact',
  ];

  const routeEntries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency:
      route === '' || route === '/lamina' || route === '/studios' || route === '/studios/index.html'
        ? 'weekly'
        : 'monthly',
    priority: route === '' ? 1.0 : route === '/lamina' || route.startsWith('/studios') ? 0.9 : 0.8,
  }));

  return routeEntries;
}