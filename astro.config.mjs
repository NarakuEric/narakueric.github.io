import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 部署到 https://nailuowu.github.io 时无需 base 路径。
// 若改为「仓库名」形式的 GitHub Pages（https://<用户名>.github.io/<仓库名>/），
// 请同时将 site 与 base 一起修改，例如：
// site: 'https://nailuowu.github.io/my-blog',
// base: '/my-blog',
export default defineConfig({
  site: 'https://nailuowu.github.io',
  trailingSlash: 'ignore',
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
  integrations: [sitemap()],
});
