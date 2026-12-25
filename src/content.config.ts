import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * 文章集合：src/content/posts 目录下的每一个 .md 文件即一篇文章。
 * 文件名（不含扩展名）默认作为文章 URL slug，例如：
 *   src/content/posts/hello-world.md -> /posts/hello-world/
 * 子目录用于区分内容来源：
 *   posts/           手写文章
 *   posts/obsidian/  由 Obsidian 笔记同步
 *   posts/changelog/ 由 GitHub Releases 同步
 */
const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string().min(1, '文章标题不能为空'),
    description: z.string().optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string().default('随笔'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    cover: z.string().optional(),
    /** 内容类型：手写文章 / 笔记 / 项目更新日志 */
    type: z.enum(['post', 'note', 'changelog']).default('post'),
    /** 笔记子类：实验笔记 / 理论笔记 */
    noteKind: z.enum(['experiment', 'theory']).optional(),
    /** 笔记所属系列（如 Huawei-Datacom/Experiment/HCIE R&S-Lab） */
    series: z.string().optional(),
    /** 原始来源链接（Obsidian 笔记或 GitHub Release） */
    source: z.string().optional(),
  }),
});

/** 项目使用手册：仅同步 EVE-NG-Lab-Exam 仓库中的最新版使用手册 */
const manual = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/manual' }),
  schema: z.object({
    title: z.string(),
    version: z.string().optional(),
    updatedDate: z.coerce.date().optional(),
    source: z.string().optional(),
  }),
});

export const collections = { posts, manual };
