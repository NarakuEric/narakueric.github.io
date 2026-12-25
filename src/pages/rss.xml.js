import rss from '@astrojs/rss';
import { getPublishedPosts, excerpt } from '../lib/posts';
import { siteConfig } from '../lib/site';

export async function GET(context) {
  const posts = await getPublishedPosts();
  return rss({
    title: siteConfig.title,
    description: siteConfig.description,
    site: context.site ?? 'https://narakueric.github.io',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description ?? excerpt(post.body, 160),
      pubDate: post.data.pubDate,
      link: `/posts/${post.id}/`,
      categories: [post.data.category, ...post.data.tags],
    })),
    customData: '<language>zh-cn</language>',
  });
}
