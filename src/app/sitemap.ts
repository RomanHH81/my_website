import type { MetadataRoute } from 'next';

// Impressum and Datenschutz are set to noindex and stay out of the sitemap.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: 'https://primaflow.de/', changeFrequency: 'monthly', priority: 1 }];
}
