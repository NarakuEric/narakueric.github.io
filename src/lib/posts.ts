import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** 获取已发布文章，按发布日期倒序排列。开发模式下可预览草稿。 */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) =>
    import.meta.env.DEV ? true : !data.draft
  );
  return posts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
}

/** 格式化日期：2026-12-25 */
export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** 格式化中文日期：2026 年 12 月 25 日 */
export function formatDateCN(date: Date): string {
  return `${date.getFullYear()} 年 ${date.getMonth() + 1} 月 ${date.getDate()} 日`;
}

/** 估算阅读时长（分钟），兼容中英文混排 */
export function readingTime(body: string | undefined): number {
  if (!body) return 1;
  const plain = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~\-|]/g, ' ');
  const cjk = (plain.match(/[\u4e00-\u9fff]/g) || []).length;
  const latin = (plain.match(/[A-Za-z0-9]+/g) || []).length;
  return Math.max(1, Math.round(cjk / 300 + latin / 200));
}

/** 提取纯文本摘要（用于搜索与列表） */
export function excerpt(body: string | undefined, max = 160): string {
  if (!body) return '';
  const plain = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`~\-|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return plain.length > max ? `${plain.slice(0, max)}…` : plain;
}

/** 提取用于全文检索的纯文本（保留代码块内的命令，仅去掉围栏与标记） */
export function searchableText(body: string | undefined, max = 50000): string {
  if (!body) return '';
  const plain = body
    .replace(/```[^\n]*\n?/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`~|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return plain.length > max ? `${plain.slice(0, max)}…` : plain;
}

/** 分类汇总（按文章数倒序） */
export function getCategories(posts: Post[]): { name: string; count: number }[] {
  const map = new Map<string, number>();
  for (const post of posts) {
    const name = post.data.category;
    map.set(name, (map.get(name) || 0) + 1);
  }
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
}

/** 标签汇总（按文章数倒序） */
export function getTags(posts: Post[]): { name: string; count: number }[] {
  const map = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      map.set(tag, (map.get(tag) || 0) + 1);
    }
  }
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
}

/** 按年份归档 */
export function getArchiveGroups(posts: Post[]): {
  year: number;
  posts: Post[];
}[] {
  const map = new Map<number, Post[]>();
  for (const post of posts) {
    const year = post.data.pubDate.getFullYear();
    const list = map.get(year) || [];
    list.push(post);
    map.set(year, list);
  }
  return [...map.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([year, list]) => ({ year, posts: list }));
}

/**
 * 获取上一篇 / 下一篇：只在同内容轨道内跳转，更新日志与笔记完全隔离，
 * 实验笔记与理论笔记也各自成序。
 */
export function getAdjacentPosts(posts: Post[], currentId: string): {
  newer?: Post;
  older?: Post;
} {
  const current = posts.find((p) => p.id === currentId);
  if (!current) return {};
  let lane = posts.filter((p) => {
    if (p.data.type !== current.data.type) return false;
    if (p.data.type === 'note') {
      return (p.data.noteKind ?? 'experiment') === (current.data.noteKind ?? 'experiment');
    }
    return true;
  });
  if (current.data.type === 'changelog') {
    lane = [...lane].sort((a, b) => compareVersion(a.data.title, b.data.title));
  }
  const index = lane.findIndex((p) => p.id === currentId);
  if (index === -1) return {};
  return {
    newer: lane[index - 1],
    older: lane[index + 1],
  };
}

/** 文章与笔记（不含项目更新日志），用于首页、分类、标签、归档与订阅 */
export async function getContentPosts(): Promise<Post[]> {
  return (await getPublishedPosts()).filter((p) => p.data.type !== 'changelog');
}

/** 按内容类型筛选 */
export function filterByType(posts: Post[], type: Post['data']['type']): Post[] {
  return posts.filter((post) => post.data.type === type);
}

/** 按笔记子类筛选 */
export function filterByNoteKind(
  posts: Post[],
  kind: 'experiment' | 'theory'
): Post[] {
  return posts.filter((post) => post.data.type === 'note' && (post.data.noteKind ?? 'experiment') === kind);
}

/** 笔记子类显示名 */
export function noteKindLabel(kind: 'experiment' | 'theory' | undefined): string {
  return kind === 'theory' ? '理论笔记' : '实验笔记';
}

/** 按系列（笔记目录）分组 */
export function getSeriesGroups(posts: Post[]): {
  name: string;
  posts: Post[];
}[] {
  const map = new Map<string, Post[]>();
  for (const post of posts) {
    const name = post.data.series || post.data.category;
    const list = map.get(name) || [];
    list.push(post);
    map.set(name, list);
  }
  return [...map.entries()]
    .map(([name, list]) => ({ name, posts: list }))
    .sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
}

/** 把笔记目录路径转成可读的系列名称 */
export function formatSeries(series: string | undefined): string {
  if (!series) return '';
  const map: Record<string, string> = {
    'Huawei-Datacom': '华为 Datacom',
    'Huawei-Datacom/Experiment': '华为 Datacom · 实验',
    'Huawei-Datacom/Experiment/HCIE R&S-Lab': 'HCIE R&S Lab',
    'Huawei-Datacom/Experiment/Huawei-ICT大赛': 'Huawei ICT 大赛',
    H3C: 'H3C',
    'Cisco-Enterprise Infrastructure': 'Cisco 企业基础设施',
  };
  return map[series] || series;
}

/** 从更新日志标题中提取版本号并比较（用于同日发版排序） */
export function compareVersion(a: string, b: string): number {
  const pa = (a.match(/v(\d+)\.(\d+)\.(\d+)/) || []).slice(1).map(Number);
  const pb = (b.match(/v(\d+)\.(\d+)\.(\d+)/) || []).slice(1).map(Number);
  for (let i = 0; i < 3; i++) {
    if ((pa[i] || 0) !== (pb[i] || 0)) return (pb[i] || 0) - (pa[i] || 0);
  }
  return b.localeCompare(a);
}

/** 统计文章中的代码块数量，用于笔记卡片展示 */
export function countCodeBlocks(body: string | undefined): number {
  if (!body) return 0;
  return Math.floor((body.match(/^```/gm) || []).length / 2);
}

/** URL 编码：用于分类/标签路径，兼容中文 */
export function slugParam(value: string): string {
  return encodeURIComponent(value);
}
