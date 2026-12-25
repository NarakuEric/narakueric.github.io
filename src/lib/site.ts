export const siteConfig = {
  title: '留白',
  author: 'nailuowu',
  tagline: '慢下来，写点值得留下的东西。',
  description:
    '一个基于 Markdown 的个人博客，记录技术实践、阅读思考与生活中的细碎观察。',
  nav: [
    { label: '文章', href: '/', match: 'posts' },
    { label: '分类', href: '/categories/', match: 'categories' },
    { label: '标签', href: '/tags/', match: 'tags' },
    { label: '归档', href: '/archive/', match: 'archive' },
    { label: '关于', href: '/about/', match: 'about' },
  ] as const,
  social: [
    { label: 'GitHub', href: 'https://github.com/nailuowu' },
  ],
  pageSize: 5,
};
