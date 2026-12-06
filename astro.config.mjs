import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Static pages stay 100% pre-rendered on Vercel's edge CDN;
// only /api/inquire runs as a serverless function (export const prerender = false).
export default defineConfig({
  site: process.env.SITE_URL || 'https://chadweiske.com',
  output: 'static',
  adapter: vercel(),
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
