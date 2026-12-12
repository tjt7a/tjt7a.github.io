import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getNotes } from '../lib/wiki';

// Lists every public page for search engines. Wiki pages are included only once notes are published.
export const GET: APIRoute = async ({ site }) => {
  const projects = await getCollection('projects');
  const notes = await getNotes();
  const paths = [
    '/',
    '/research/',
    ...projects.map((p) => `/research/${p.id}/`),
    '/publications/',
    '/cv/',
    ...(notes.length > 0 ? ['/wiki/', ...notes.map((n) => `/wiki/${n.id}/`)] : []),
  ];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
