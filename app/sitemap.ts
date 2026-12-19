import type { MetadataRoute } from 'next';
import { getSiteUrl, navLinks } from '../lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  return navLinks.map((link) => ({
    url: `${siteUrl}${link.href === '/' ? '' : link.href}`,
    lastModified,
    changeFrequency: link.href === '/' ? 'weekly' : 'monthly',
    priority: link.href === '/' ? 1 : 0.8
  }));
}
