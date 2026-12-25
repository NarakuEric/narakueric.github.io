---
title: 提交即发布：用 GitHub Actions 自动部署静态站点
description: 从仓库设置到工作流配置，完整梳理 GitHub Pages 的现代部署方式，让每次 push 都成为一次发布。
pubDate: 2026-10-05
category: 技术笔记
tags: [GitHub, 自动化, 前端]
---

GitHub Pages 早已不只是放静态 HTML 的地方。配合 Actions，它可以变成一个零成本、可审计、天然带版本回滚的发布流水线。

## 工作流长什么样

在 `.github/workflows/deploy.yml` 中声明触发条件与构建步骤：

```yaml
on:
  push:
    branches: [main]
    paths:
      - 'src/content/posts/**'
      - 'src/**'
      - 'package*.json'
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

## 几个容易踩的坑

- **Source 要选 GitHub Actions**：在仓库 `Settings → Pages` 中，把 Build and deployment 的来源切到 `GitHub Actions`，否则工作流不会触发页面更新。
- **权限要写全**：`pages: write` 与 `id-token: write` 是 `deploy-pages` 的硬性要求。
- **锁文件要提交**：`npm ci` 依赖 `package-lock.json`，务必把它纳入版本控制。
- **并发控制**：加一个 `concurrency` 组，避免连续两次 push 互相覆盖产物。

## 为什么值得这样折腾

一旦流程跑通，发布就不再是「一项任务」，而只是写作的自然尾声。你只需要把注意力放在内容上，剩下的交给流水线。

甚至可以在手机上用 GitHub 网页版直接新建 `.md` 文件并提交——一篇新文章就这样上线了。
