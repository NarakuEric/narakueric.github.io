import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 部署到 https://narakueric.github.io 时无需 base 路径。
// 若改为「仓库名」形式的 GitHub Pages（https://<用户名>.github.io/<仓库名>/），
// 请同时将 site 与 base 一起修改，例如：
// site: 'https://narakueric.github.io/my-blog',
// base: '/my-blog',
export default defineConfig({
  site: 'https://narakueric.github.io',
  trailingSlash: 'ignore',
  markdown: {
    shikiConfig: {
      // 双主题：明暗模式下分别使用对应的语法配色
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      defaultColor: false,
      wrap: false,
    },
  },
  integrations: [sitemap()],
});
