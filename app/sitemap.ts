import type {MetadataRoute} from 'next';
import {projects} from '@/data/portfolio';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';
  return ['',...projects.map(p=>`/projects/${p.slug}`)].map(path=>({url:`${base}${path}`,changeFrequency:'monthly' as const,priority:path?0.7:1}));
}
