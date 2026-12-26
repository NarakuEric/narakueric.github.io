# Naraku · Markdown 个人博客

一个简约、克制、以阅读体验为核心的静态个人博客。所有内容都是 `src/content/posts/` 下的 `.md` 文件，**提交 Markdown 即自动发布**，无需后台或数据库。

线上地址：<https://narakueric.github.io>

---

## 内容组成

| 栏目 | 路径 | 来源 | 更新方式 |
| --- | --- | --- | --- |
| 文章 | `/` | 手写 `.md` 文章（不含更新日志） | Git 提交即发布 |
| 实验笔记 | `/notes/experiment/` | Obsidian 笔记库 `O:/Obsidian` | 云端自动同步（也可本地手动同步） |
| 理论笔记 | `/notes/theory/` | Obsidian 中标记 `noteKind: theory` 的笔记 | 同上，自动进入该栏目 |
| 使用手册 | `/manual/` | `NarakuEric/EVE-NG-Lab-Exam` 仓库最新版使用手册 | GitHub Actions 每 20 分钟随部署同步 |
| 更新日志 | `/changelog/` | `NarakuEric/EVE-NG-Lab-Exam` 的 GitHub Releases | GitHub Actions 每 20 分钟随部署同步 |

针对网络工程实验笔记的特点做了专门适配：

- 大量 CLI 配置代码块：明暗双主题语法高亮、一键复制按钮、横向滚动不折行
- 拓扑图：点击任意图片放大查看（灯箱），Esc 或点击关闭
- 长文档目录：自动提取 H2/H3 标题并随滚动高亮
- 全文搜索：索引覆盖完整正文，可直接搜索 `vlan batch`、`OSPF`、`v4.0.0` 等命令与版本号
- 卡片展示配置段数、阅读时长与所属系列，按厂商/赛事自动分类并提取协议标签

---

## 功能一览

文章列表（精选 + 分页）、分类、标签、按年归档、全文搜索、目录导航、明暗主题切换、RSS、Sitemap、404；桌面端双栏、移动端折叠菜单与单栏阅读。

---

## 技术栈

Astro 7 · Content Collections（astro/zod 校验）· Shiki 双主题 · @astrojs/rss · @astrojs/sitemap · GitHub Actions + GitHub Pages

---

## 项目结构

```text
.
├── .github/workflows/
│   └── deploy.yml              # 统一工作流：同步笔记与更新日志 -> 构建并部署
├── .sync/
│   └── obsidian-manifest.json  # Obsidian 同步清单（哈希增量）
├── public/
│   ├── .nojekyll
│   ├── favicon.svg
│   └── notes/images/           # 从 Obsidian 复制的拓扑图
├── scripts/
│   ├── sync-obsidian.mjs       # Obsidian -> Markdown 同步脚本
│   └── sync-releases.mjs       # GitHub Releases -> 更新日志同步脚本
├── src/
│   ├── components/             # PostCard / PostListing / NotesListing
│   ├── content/
│   │   └── posts/
│   │       ├── *.md            # 手写文章
│   │       ├── obsidian/*.md   # 同步的笔记（含 noteKind 区分）
│   │       └── changelog/*.md  # 同步的项目更新日志
│   ├── content.config.ts       # frontmatter schema
│   ├── layouts/BaseLayout.astro
│   ├── lib/{posts,site}.ts
│   ├── pages/
│   │   ├── index.astro         # 首页
│   │   ├── page/[page].astro   # 分页
│   │   ├── notes.astro         # 笔记总览
│   │   ├── notes/experiment.astro · notes/theory.astro  # 两类笔记分栏
│   │   ├── changelog.astro     # 更新日志（按版本号倒序）
│   │   ├── posts/[...id].astro # 文章详情（支持子目录）
│   │   ├── categories/ · tags/ · archive.astro · search.astro · about.astro
│   │   ├── search-index.json.js · rss.xml.js · 404.astro
│   └── styles/global.css       # 主题变量与全站样式
├── astro.config.mjs
└── package.json
```

---

## 本地运行

需要 Node.js 20+（推荐 22）。

```bash
npm install       # 首次安装
npm run dev       # 本地预览 http://localhost:4321
npm run build     # 生成静态站点到 dist/
npm run preview   # 预览构建产物
npm run check     # 类型检查
```

---

## 同步 Obsidian 笔记

脚本只读访问 Obsidian vault 根目录 `O:/Obsidian`，不会修改或删除原始笔记：

```bash
npm run sync:notes                  # 增量同步；生成 .md 与引用图片
npm run sync:notes -- --push        # 同步后自动 commit & push
OBSIDIAN_VAULT="其他路径" npm run sync:notes
```

转换规则：
- 跳过空文件；自动补全 frontmatter（标题、日期、分类、系列、标签、类型、`noteKind`）
- **实验笔记 / 理论笔记区分**：默认 `noteKind: experiment`；在 Obsidian 笔记顶部加上以下 frontmatter 即归入理论笔记，或把笔记放进名为 `理论` / `Theory` 的目录：

  ```markdown
  ---
  noteKind: theory
  ---
  ```

- `![[../../Image/xxx.png]]` → 复制图片到 `public/notes/images/` 并改写为 `/notes/images/xxx.png`
- `[[...]]` 双链 → 转为可读文本，避免失效链接
- 40MB+ 的任务手册 PDF 不复制到仓库，仅保留引用说明
- 通过 `.sync/obsidian-manifest.json` 记录哈希，重复运行不会重复生成；源笔记删除时对应文章一并清理
- 泛标题（如 `Topology`、`未命名`）在脚本的 `TITLE_OVERRIDES` 中映射为清晰标题

### 云端自动同步（已启用）

流程：`Obsidian 写笔记 → Obsidian Git 插件推送到私有仓库 NarakuEric/obsidian-notes → 私有仓库工作流立即通知博客 → 博客 Actions 拉取并转换 → 自动部署`；每 20 分钟的定时任务作为兜底（GitHub 定时调度偶有延迟或丢弃）。

一次性配置：

1. 在 GitHub 创建**私有**仓库 `NarakuEric/obsidian-notes`（不要初始化 README），把 vault 根目录 `O:\Obsidian` 的初始提交推送到 `main`。
2. 在 Obsidian 安装并启用 **Git** 插件（Vinzent03/obsidian-git），设置：
   - Remote URL：`https://github.com/NarakuEric/obsidian-notes.git`
   - Branch：`main`
   - 开启 `Automatic commit-and-sync`（建议每 10 分钟）与 `Auto pull on startup`
3. 生成可读取该私有仓库的 PAT（fine-grained token，仅授予 `obsidian-notes` 的 `Contents: Read-only`），在博客仓库 **Settings → Secrets and variables → Actions** 添加密钥 `OBSIDIAN_VAULT_TOKEN`。
4. 在博客仓库 Actions 页面可手动运行 `Deploy Blog to GitHub Pages` 验证；之后每 20 分钟自动检查一次，有变更才提交并部署。
5. **即时通知（推荐）**：在私有笔记仓库 `NarakuEric/obsidian-notes` 的 **Settings → Secrets and variables → Actions** 添加 `BLOG_DISPATCH_TOKEN`（fine-grained PAT，仅授予 `NarakuEric/narakueric.github.io` 的 `Actions: Read and write`）。仓库内 `.github/workflows/notify-blog.yml` 会在每次笔记推送后立刻触发博客的 `repository_dispatch`，几秒内开始同步，不再依赖 cron。

> vault 根目录 `O:\Obsidian` 已包含 `Image/`（拓扑图）与 `计算机网络/`、`Inbox/` 等笔记目录；`.gitignore` 排除了任意层级的 `任务手册/` PDF（约 147MB）与 Obsidian 工作区临时文件。Obsidian 笔记新增/修改后，插件会自动推送，无需手动运行脚本。

---

## 同步项目更新日志

**云端自动同步**（已配置）：`.github/workflows/deploy.yml` 每 20 分钟及手动触发时，抓取 `NarakuEric/EVE-NG-Lab-Exam` 的 GitHub Releases，生成/更新 `src/content/posts/changelog/*.md`，提交回仓库并自动构建部署。API 不可用时回退到 `releases.atom` 订阅源；项目仓库发版后也可通过 `repository_dispatch: project-update` 即时触发（需在 EVE-NG-Lab-Exam 仓库配置 `BLOG_DISPATCH_TOKEN`）。

**本地手动同步**：

```bash
npm run sync:releases
node scripts/sync-releases.mjs --from .sync/releases.json   # 从本地 JSON 导入
```

版本标题按语义化版本倒序展示，附件下载链接与原始 Release 链接一并保留。

### 同步项目使用手册

`npm run sync:manual` 自动查找 `NarakuEric/EVE-NG-Lab-Exam` 仓库中版本号最高的 `EVE-NG-Lab-Exam-使用手册-vX.Y.Z.md`，下载正文与 `docs/images/` 配图，生成独立页面 `/manual/`；同样已接入 `deploy.yml`，项目发版后博客手册自动更新。

本地预览可用：`node scripts/sync-manual.mjs --from "W:/WorkBuddy/EVE-NG Lab Exam/EVE-NG-Lab-Exam-使用手册-v4.0.1.md"`。

---

## 发布手写文章

在 `src/content/posts/` 下新建 `.md` 文件，写入：

```markdown
---
title: 文章标题
description: 一句话摘要
pubDate: 2026-12-25
category: 技术笔记
tags: [Markdown, Astro]
draft: false
featured: false
type: post          # post | note | changelog
---

正文内容...
```

提交到 `main` 分支后，GitHub Actions 自动构建并发布。开发模式下可预览 `draft: true` 的草稿，生产构建自动排除。

---

## GitHub Pages 部署

仓库 `NarakuEric/narakueric.github.io` 为 GitHub 用户站点，**Settings → Pages → Source** 已设为 **GitHub Actions**。

如需改为 `<用户名>.github.io/<仓库名>/` 形式，同时修改 `astro.config.mjs` 的 `site` 与 `base`；自定义域名只需修改 `site` 并在 Pages 设置中绑定域名。

---

## 个性化定制

| 想改什么 | 改哪里 |
| --- | --- |
| 站点名称、标语、导航、项目链接、分页大小 | `src/lib/site.ts` |
| 配色、字体、间距、代码块与灯箱样式 | `src/styles/global.css` 顶部变量 |
| 站点 URL、代码高亮主题 | `astro.config.mjs` |
| frontmatter 字段规则（含 `noteKind`） | `src/content.config.ts` |
| Obsidian 标题映射、笔记分类与标签规则 | `scripts/sync-obsidian.mjs` |
| 关于页内容 | `src/pages/about.astro` |
