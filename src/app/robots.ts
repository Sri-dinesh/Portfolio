import { MetadataRoute } from 'next';
import { SITE_URL } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/admin/*'],
      },
      {
        userAgent: ['GPTBot', 'ChatGPT-User', 'Googlebot-Extended', 'CCBot', 'Claude-Web', 'anthropic-ai', 'ClaudeBot', 'OAI-SearchBot'],
        allow: '/',
      }
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
