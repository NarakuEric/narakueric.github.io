# 留白 · Markdown 个人博客

一个简约、克制、以阅读体验为核心的静态个人博客。所有内容都是 `src/content/posts/` 下的 `.md` 文件，**在 GitHub 提交 Markdown 即自动发布**，无需后台、数据库或手动部署。

线上地址：<https://nailuowu.github.io>

---

## 功能一览

| 功能 | 实现 |
| --- | --- |
| 文章列表 | 首页按时间倒序展示，支持精选文章与分页 |
| 分类 / 标签 | 分类总览与详情页、标签云与详情页，中英文路径自动编码 |
| 文章详情 | 目录（TOC）自动高亮、阅读时长、上下篇导航、代码高亮、表格/引用排版 |
| 归档 | 按年份分组的时间线 |
| 搜索 | 构建期生成 `search-index.json`，前端即时全文检索，支持多关键词与 `Ctrl/⌘ + K` |
| 主题 | 浅色 / 深色切换（记忆偏好、跟随系统、无闪烁） |
| 响应式 | 桌面端双栏（正文 + 目录），移动端折叠菜单与单栏阅读 |
| 订阅与 SEO | RSS、Sitemap、Canonical、Open Graph、404 页面 |

---

## 技术栈

- **Astro 7**：静态站点生成，Content Collections 管理 Markdown
- **astro/zod**：frontmatter 字段校验，写错字段在构建期即报错
- **@astrojs/sitemap** + **@astrojs/rss**：自动生成为站点地图与订阅源
- **GitHub Actions + GitHub Pages**：零成本托管与自动部署

---

## 项目结构

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml              # 提交 main 分支自动构建并部署到 GitHub Pages
├── public/
│   ├── .nojekyll                   # 避免 Jekyll 处理 _astro 目录
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── PostCard.astro          # 文章列表项
│   │   └── PostListing.astro       # 首页与分页页共用的列表区块
│   ├── content/
│   │   └── posts/                  # ★ 所有 .md 文章都放在这里
│   │       ├── 2026-12-20-markdown-blog-guide.md
│   │       └── ...
│   ├── content.config.ts           # 文章集合与 frontmatter schema
│   ├── layouts/
│   │   └── BaseLayout.astro        # 页头、导航、页脚、主题切换、SEO
│   ├── lib/
│   │   ├── posts.ts                # 文章查询、分类/标签/归档、阅读时长
│   │   └── site.ts                 # ★ 站点名称、作者、导航、分页大小
│   ├── pages/
│   │   ├── index.astro             # 首页（第 1 页）
│   │   ├── page/[page].astro       # 第 2 页及以后
│   │   ├── posts/[id].astro        # 文章详情
│   │   ├── categories/index.astro  # 分类总览
│   │   ├── categories/[category].astro
│   │   ├── tags/index.astro        # 标签总览
│   │   ├── tags/[tag].astro
│   │   ├── archive.astro           # 归档
│   │   ├── search.astro            # 搜索页
│   │   ├── about.astro             # 关于页
│   │   ├── search-index.json.js    # 搜索索引（构建时生成）
│   │   ├── rss.xml.js              # RSS 订阅
│   │   └── 404.astro
│   └── styles/
│       └── global.css              # ★ 主题设计变量与全站样式
├── astro.config.mjs                # ★ 站点 URL 与构建配置
├── package.json
├── tsconfig.json
└── README.md
```

---

## 本地运行

需要 Node.js 20+（推荐 22）。

```bash
npm install       # 安装依赖（首次执行）
npm run dev       # 启动本地预览，默认 http://localhost:4321
npm run build     # 生成静态站点到 dist/
npm run preview   # 本地预览构建产物
npm run check     # 类型检查
```

开发模式下会显示 `draft: true` 的草稿；构建生产版本时草稿会被自动排除。

---

## 发布新文章

### 方式一：直接在 GitHub 网页上写（最省事）

1. 打开仓库的 `src/content/posts/` 目录。
2. 点击 **Add file → Create new file**，文件名格式为 `YYYY-MM-DD-英文短名.md`，例如 `2026-12-25-my-new-post.md`。
3. 粘贴下面的模板并填写内容，点击 **Commit changes**。
4. 等待约 1 分钟，GitHub Actions 构建完成后线上自动出现新文章。

### 方式二：本地 Git 提交

```bash
# 在 src/content/posts/ 下新建 .md 文件后
git add src/content/posts/2026-12-25-my-new-post.md
git commit -m "post: 新增文章《标题》"
git push origin main
```

### 文章模板与字段说明

```markdown
---
title: 文章标题
description: 一句话摘要，用于列表展示、搜索与 SEO（可选但推荐）
pubDate: 2026-12-25
updatedDate: 2026-12-26       # 可选
category: 技术笔记             # 默认「随笔」
tags: [Markdown, Astro]        # 默认 []
draft: false                   # 默认 false；true 时构建时不会发布
featured: false                # 默认 false；true 时展示为首页「精选文章」
cover: /images/cover.png       # 可选，放 public/ 下的封面图路径
---

正文从这里开始，支持标准 Markdown、表格、代码块、引用与图片。
```

> **注意**：文件名（不含 `.md`）就是文章的 URL slug，建议使用小写英文、数字和连字符，避免后续改名导致旧链接失效。

---

## GitHub Pages 部署配置

本仓库已包含 `.github/workflows/deploy.yml`，只需在 GitHub 上完成一次 Pages 来源设置：

1. 在 GitHub 创建公开仓库（本仓库使用 `nailuowu.github.io`，即用户站点仓库，可直接通过 `https://nailuowu.github.io` 访问）。
2. 将本项目推送到仓库 `main` 分支。
3. 进入仓库 **Settings → Pages → Build and deployment**。
4. 将 **Source** 设置为 **GitHub Actions**（不要选 "Deploy from a branch"）。
5. 打开 **Actions** 标签页，确认 `Deploy Blog to GitHub Pages` 工作流运行成功；随后访问站点地址。

之后任何对 `main` 分支的提交（尤其是新增 `.md` 文件）都会自动触发构建与发布。

### 如需改为「仓库名」形式的 Pages

例如仓库名为 `my-blog`，访问地址为 `https://<用户名>.github.io/my-blog/`，需同时修改 `astro.config.mjs`：

```js
export default defineConfig({
  site: 'https://nailuowu.github.io/my-blog',
  base: '/my-blog',
  // ...
});
```

同时把 `src/pages/rss.xml.js` 中的兜底 `site` 与 `src/lib/site.ts` 中的链接按实际地址调整。

### 绑定自定义域名

1. 在域名服务商添加 `CNAME` 记录指向 `<用户名>.github.io`。
2. 在 GitHub 仓库 **Settings → Pages → Custom domain** 填入域名并保存（可勾选 Enforce HTTPS）。
3. 把 `astro.config.mjs` 的 `site` 改为 `https://你的域名`。

---

## 个性化定制

| 想改什么 | 改哪里 |
| --- | --- |
| 站点名称、作者、标语、导航、社交链接、每页文章数 | `src/lib/site.ts` |
| 主题配色、字体、间距、圆角 | `src/styles/global.css` 顶部的 `:root` 变量 |
| 站点 URL、代码高亮主题、Sitemap | `astro.config.mjs` |
| 文章字段校验规则 | `src/content.config.ts` |
| 关于页内容 | `src/pages/about.astro` |

浅色 / 深色配色都集中在 `global.css` 的 `:root`、`[data-theme="dark"]` 两个区块中，修改变量即可整体换肤。

---

## 常见问题

- **提交后网站没更新？** 检查 Actions 是否有失败记录，以及 `Settings → Pages` 的 Source 是否为 `GitHub Actions`。
- **中文分类/标签链接会乱码吗？** 不会，链接参数已做 `encodeURIComponent` 编码，Astro 会自动解码匹配。
- **为什么搜索不到刚发的文章？** 搜索索引在构建期生成，部署完成后刷新一次页面即可。
- **想先写但不发布？** 在 frontmatter 中设置 `draft: true`，本地 `npm run dev` 可预览，构建时自动跳过。
