export const siteConfig = {
  title: '留白',
  author: 'nailuowu',
  tagline: '慢下来，写点值得留下的东西。',
  description:
    '记录网络工程实验笔记、EVE-NG Lab Exam 项目更新，以及技术与生活中的细碎观察。',
  nav: [
    { label: '文章', href: '/', match: 'posts' },
    { label: '实验笔记', href: '/notes/', match: 'notes' },
    { label: '更新日志', href: '/changelog/', match: 'changelog' },
    { label: '分类', href: '/categories/', match: 'categories' },
    { label: '标签', href: '/tags/', match: 'tags' },
    { label: '归档', href: '/archive/', match: 'archive' },
    { label: '关于', href: '/about/', match: 'about' },
  ] as const,
  social: [
    { label: 'GitHub', href: 'https://github.com/nailuowu' },
  ],
  project: {
    name: 'EVE-NG Lab Exam',
    repo: 'nailuowu/EVE-NG-Lab-Exam',
    url: 'https://github.com/nailuowu/EVE-NG-Lab-Exam',
    releasesUrl: 'https://github.com/nailuowu/EVE-NG-Lab-Exam/releases',
  },
  pageSize: 8,
};
