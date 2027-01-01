// Builds the RSS feed by hand, so the site needs no extra package.
export interface FeedItem { title: string; description: string; url: string; date: Date }
interface Feed { title: string; description: string; home: string; self: string; items: FeedItem[] }

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function buildFeed({ title, description, home, self, items }: Feed): string {
  const newest = [...items].sort((a, b) => b.date.valueOf() - a.date.valueOf());
  const entries = newest.map((i) => `
    <item>
      <title>${esc(i.title)}</title>
      <link>${esc(i.url)}</link>
      <guid isPermaLink="true">${esc(i.url)}</guid>
      <description>${esc(i.description)}</description>
      <pubDate>${i.date.toUTCString()}</pubDate>
    </item>`).join('');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(title)}</title>
    <link>${esc(home)}</link>
    <description>${esc(description)}</description>
    <language>en-AU</language>
    <atom:link href="${esc(self)}" rel="self" type="application/rss+xml" />${newest.length ? `
    <lastBuildDate>${newest[0].date.toUTCString()}</lastBuildDate>` : ''}${entries}
  </channel>
</rss>
`;
}
