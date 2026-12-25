---
title: 现代 CSS 布局备忘：Grid、Flex 与响应式
description: 整理日常写页面最常用的几条布局范式，少写媒体查询，多让浏览器自己计算。
pubDate: 2025-09-14
category: 技术笔记
tags: [前端, 排版]
---

现代 CSS 已经能解决过去需要大量 `@media` 才能搞定的问题。下面这几条是我反复用到的。

## 自适应卡片网格

不用逐档写断点，让列宽自己决定数量：

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 18px;
}
```

## 响应式内容宽度

`min()` 与 `clamp()` 可以替代大部分手写断点：

```css
.container {
  width: min(100% - 64px, 1120px);
  margin-inline: auto;
}

.page-title {
  font-size: clamp(2rem, 5vw, 3rem);
}
```

## 什么时候用 Flex

- 一维排列：导航栏、按钮组、元信息行 → `flex`
- 二维对齐：文章列表的日期列与正文列、整体页面骨架 → `grid`

## 别忘记可读性

响应式不只是「不溢出」，还包括移动端依然保持合适的字号、行高与点击区域。让正文在手机上至少有 `1rem`、行高 `1.85`，触摸按钮不小于 `36px`。

好的布局应该像空气：用户察觉不到它，却始终舒服。
