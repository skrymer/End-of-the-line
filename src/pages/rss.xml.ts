import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { buildFeed } from '../feed';

// Published posts only: drafts stay out of the feed.
export const GET: APIRoute = async ({ site }) => {
  const home = new URL(import.meta.env.BASE_URL, site);
  const entries = await getCollection('posts', ({ data }) => !data.draft);
  const xml = buildFeed({
    title: 'End of the Line',
    description: 'Riding every Brisbane train line to its last stop, starting from Roma Street, and finding out what there is to do at the end.',
    home: home.href,
    self: new URL('rss.xml', home).href,
    items: entries.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      url: new URL(`posts/${id}/`, home).href,
      date: data.date,
    })),
  });
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
