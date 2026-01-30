import { getSortedPostsData } from '@/lib/posts';

export async function GET() {
    const posts = getSortedPostsData();
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

    const feedItems = posts
        .map((post) => `
    <item>
      <title>${post.title}</title>
      <link>${baseUrl}/blog/${post.slug}</link>
      <description>${post.excerpt}</description>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <guid>${baseUrl}/blog/${post.slug}</guid>
    </item>`)
        .join('');

    const rssFeed = `<?xml version="1.0" encoding="UTF-8" ?>
  <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
    <channel>
      <title>NextBlog</title>
      <link>${baseUrl}</link>
      <description>A high-performance blog built with Next.js and MDX</description>
      <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml" />
      ${feedItems}
    </channel>
  </rss>`;

    return new Response(rssFeed, {
        headers: {
            'Content-Type': 'application/xml',
            'Cache-Control': 's-maxage=3600, stale-while-revalidate',
        },
    });
}
