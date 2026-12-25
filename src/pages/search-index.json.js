import { getPublishedPosts, readingTime, searchableText, slugParam } from '../lib/posts';

export async function GET() {
  const posts = await getPublishedPosts();
  const index = posts.map((post) => ({
    id: post.id,
    title: post.data.title,
    description: post.data.description ?? '',
    category: post.data.category,
    tags: post.data.tags,
    type: post.data.type,
    noteKind: post.data.noteKind ?? 'experiment',
    series: post.data.series ?? '',
    date: post.data.pubDate.toISOString().slice(0, 10),
    readingTime: readingTime(post.body),
    url: `/posts/${post.id}/`,
    categoryUrl: `/categories/${slugParam(post.data.category)}/`,
    // 实验笔记含大量配置命令，索引保留完整正文以便检索命令与协议关键字
    content: searchableText(post.body, 50000),
  }));

  return new Response(JSON.stringify(index), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
}
