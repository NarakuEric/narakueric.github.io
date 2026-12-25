#!/usr/bin/env node
/**
 * 将 Obsidian 笔记库同步到博客的 Markdown 文章目录。
 *
 * 用法：
 *   npm run sync:notes
 *   OBSIDIAN_VAULT="O:/Obsidian" npm run sync:notes
 *   npm run sync:notes -- --push   # 同步后自动 git commit & push
 *
 * 设计要点：
 * - 只读访问 Obsidian 库，绝不修改/删除源文件
 * - 转换 Obsidian 双链 [[...]] 与嵌入 ![[...]]，复制引用的图片到 public/notes/images
 * - 根据目录自动生成分类、系列与标签，生成合法 frontmatter
 * - 通过 .sync/obsidian-manifest.json 记录哈希，实现幂等增量同步
 * - 任务手册 PDF 体积较大（40MB+），仅保留引用说明，不复制到仓库
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const VAULT = process.env.OBSIDIAN_VAULT || 'O:/Obsidian';
const IMAGE_DIR = process.env.OBSIDIAN_IMAGES || 'O:/Obsidian/Image';
const POSTS_DIR = path.join(ROOT, 'src/content/posts/obsidian');
const ASSETS_DIR = path.join(ROOT, 'public/notes/images');
const MANIFEST_PATH = path.join(ROOT, '.sync/obsidian-manifest.json');
const IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg']);

/** 泛标题（如 Topology / 未命名）按笔记路径指定更清晰的标题 */
const TITLE_OVERRIDES = {
  '计算机网络/Huawei-Datacom/Experiment/Ensp_Pro设备web页面&SSH登录手册.md': 'eNSP Pro 设备 Web 页面与 SSH 登录手册',
  '计算机网络/Huawei-Datacom/Experiment/iStack.md': 'iStack 堆叠实验',
  '计算机网络/Huawei-Datacom/Experiment/未命名.md': '总部网络部署（Stack）',
  '计算机网络/Huawei-Datacom/Experiment/基于LDP的VPLS.md': '基于 LDP 的 VPLS 实验',
  '计算机网络/Huawei-Datacom/Experiment/HCIE R&S-Lab/HCIE-R&S-Lab1.md': 'HCIE R&S Lab1 综合实验',
  '计算机网络/Huawei-Datacom/Experiment/HCIE R&S-Lab/HCIE-R&S-Lab1-Topology.md': 'HCIE R&S Lab1 拓扑图集',
  '计算机网络/Huawei-Datacom/OSPF路由协议.md': 'OSPF 路由协议：报文类型与头部字段',
  '计算机网络/Huawei-Datacom/Experiment/Huawei-ICT大赛/Huawei-ICT-China-2020.md': 'Huawei ICT 大赛 2020 中国区实验记录',
  '计算机网络/Huawei-Datacom/Experiment/Huawei-ICT大赛/Huawei-ICT-China-2021.md': 'Huawei ICT 大赛 2021 中国区实验记录',
  '计算机网络/Huawei-Datacom/Experiment/Huawei-ICT大赛/Huawei-ICT-China-2022.md': 'Huawei ICT 大赛 2022 中国区实验记录',
  '计算机网络/Huawei-Datacom/Experiment/Huawei-ICT大赛/Huawei-ICT-China-2023.md': 'Huawei ICT 大赛 2023 中国区实验记录',
  '计算机网络/Huawei-Datacom/Experiment/Huawei-ICT大赛/Huawei-ICT-China-2024.md': 'Huawei ICT 大赛 2024 中国区实验记录',
  '计算机网络/Huawei-Datacom/Experiment/Huawei-ICT大赛/Huawei-ICT-China-2025.md': 'Huawei ICT 大赛 2025 中国区实验记录',
};

const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');
const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[&+]/g, '-')
    .replace(/[^\p{L}\p{N}-]+/gu, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '') || 'untitled';

function walk(dir, base = dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === '.obsidian' || entry.name === '任务手册') continue;
      out.push(...walk(full, base));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.md')) {
      out.push({ full, rel: path.relative(base, full).split(path.sep).join('/') });
    }
  }
  return out;
}

function splitFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { fm: {}, body: raw };
  const fm = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (kv) {
      let value = kv[2].trim().replace(/^["']|["']$/g, '');
      if (value.startsWith('[') && value.endsWith(']')) {
        value = value.slice(1, -1).split(',').map((x) => x.trim()).filter(Boolean);
      }
      fm[kv[1]] = value;
    }
  }
  return { fm, body: raw.slice(m[0].length) };
}

function yamlValue(value) {
  if (typeof value === 'boolean' || typeof value === 'number') return String(value);
  const s = String(value ?? '');
  if (/[:#\[\]{}&*!|>'"%@`\n]/.test(s) || s === '') return JSON.stringify(s);
  return s;
}

function normalizeHeadings(body, title) {
  const lines = body.split(/\r?\n/);
  let inFence = false;
  let removedFirstH1 = false;
  const result = [];
  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      result.push(line);
      continue;
    }
    if (inFence) {
      result.push(line);
      continue;
    }
    const m = line.match(/^(#{1,6})\s+(.+)$/);
    if (!m) {
      result.push(line);
      continue;
    }
    const level = m[1].length;
    const text = m[2].trim();
    if (level === 1 && !removedFirstH1 && text === title) {
      removedFirstH1 = true;
      continue;
    }
    // 所有标题层级 +1，使页面只有一个 H1（由 frontmatter title 渲染）
    result.push(`${'#'.repeat(Math.min(6, level + 1))} ${text}`);
  }
  return result.join('\n').trim();
}

function deriveCategory(rel) {
  const p = rel.replace(/\\/g, '/').replace(/^计算机网络\//, '');
  if (p.includes('Huawei-ICT大赛')) return 'Huawei ICT 大赛';
  if (p.includes('HCIE R&S-Lab')) return 'HCIE R&S';
  if (p.includes('Huawei-Datacom/Experiment')) return '华为 Datacom 实验';
  if (p.includes('Huawei-Datacom')) return '华为 Datacom';
  if (p.includes('H3C')) return 'H3C';
  if (p.includes('Cisco-Enterprise Infrastructure')) return 'Cisco 企业基础设施';
  return path.dirname(p) || '网络实验';
}

/**
 * 区分实验笔记与理论笔记：
 * - 优先读取 Obsidian 笔记 frontmatter 的 noteKind / type（theory 或 理论）
 * - 或放在名为「理论」/「Theory」的目录下
 * - 其余默认实验笔记
 */
function deriveNoteKind(rel, fm) {
  const explicit = String(fm.noteKind || fm.type || '').toLowerCase();
  if (explicit === 'theory' || explicit === '理论') return 'theory';
  if (explicit === 'experiment' || explicit === '实验') return 'experiment';
  if (/(^|\/)(理论|theory)(\/|$)/i.test(rel.replace(/\\/g, '/'))) return 'theory';
  return 'experiment';
}

function deriveTags(rel, body, noteKind) {
  const tags = new Set([noteKind === 'theory' ? '理论笔记' : '实验笔记']);
  const lower = rel.toLowerCase();
  if (lower.includes('huawei') || lower.includes('ensp')) tags.add('华为');
  if (lower.includes('h3c')) tags.add('H3C');
  if (lower.includes('cisco')) tags.add('Cisco');
  if (lower.includes('hcie')) tags.add('HCIE');
  if (lower.includes('ict')) tags.add('Huawei ICT 大赛');
  const keywords = [
    'OSPF', 'BGP', 'IS-IS', 'VLAN', 'MSTP', 'MPLS', 'LDP', 'VPLS',
    'iStack', 'SSH', 'IPv6', '拓扑', 'Eth-Trunk', 'VRRP',
  ];
  for (const kw of keywords) {
    if (body.toLowerCase().includes(kw.toLowerCase()) || lower.includes(kw.toLowerCase())) {
      tags.add(kw);
    }
  }
  return [...tags].slice(0, 8);
}

function makeDescription(title, series, body) {
  const plain = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!?\[\[[^\]]+\]\]/g, ' ')
    .replace(/^#{1,6}\s+.*$/gm, ' ')
    .replace(/[#>*_`~\-|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  // 优先取一段完整的中文说明句，避免把设备名列表当成摘要
  const sentence = plain.match(/[^。！？]{12,100}[。！？]/);
  if (sentence) return sentence[0].trim();
  return `${title}：网络技术笔记，来自 ${series}。`;
}

function copyImageIfNeeded(src, dest) {
  if (!fs.existsSync(src)) return false;
  const buf = fs.readFileSync(src);
  const hash = sha256(buf);
  if (fs.existsSync(dest) && sha256(fs.readFileSync(dest)) === hash) return true;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, buf);
  return true;
}

function resolvePath(noteDir, target) {
  const clean = decodeURIComponent(target.split('|')[0].trim());
  const base = path.basename(clean);
  // 云端 Actions 中笔记库位于 ./vault，图片已随库复制到 vault/Image
  // 本地运行时也可回退到外置的 O:/Obsidian/Image
  const candidates = [
    path.resolve(noteDir, clean),
    path.resolve(VAULT, 'Image', base),
    path.resolve(IMAGE_DIR, base),
    path.resolve(VAULT, clean),
  ];
  return candidates.find((p) => fs.existsSync(p));
}

function convertObsidianSyntax(body, noteDir) {
  const copiedImages = new Set();
  let out = body;

  // ![[path/to/image.png]] -> ![image](/notes/images/...)
  out = out.replace(/!\[\[([^\]]+)\]\]/g, (_, raw) => {
    const target = raw.split('|')[0].trim();
    const ext = path.extname(target).toLowerCase();
    if (IMAGE_EXT.has(ext)) {
      const src = resolvePath(noteDir, target);
      if (src) {
        const name = path.basename(src).replace(/[^\p{L}\p{N}. _-]/gu, '-');
        const dest = path.join(ASSETS_DIR, name);
        copyImageIfNeeded(src, dest);
        copiedImages.add(name);
        return `![${path.basename(target, ext)}](/notes/images/${encodeURIComponent(name)})`;
      }
      return `![${path.basename(target, ext)}]`;
    }
    if (ext === '.pdf') {
      const alias = raw.includes('|') ? raw.split('|')[1].trim() : path.basename(target, '.pdf');
      return `> **参考任务手册**：《${alias}》（原始 PDF 存于本地 Obsidian 笔记库）`;
    }
    return `[${target}]`;
  });

  // [[path|alias]] -> 文本（跨文件双链无需生成站内链接，避免失效）
  out = out.replace(/(?<!!)\[\[([^\]]+)\]\]/g, (_, raw) => {
    const [target, alias] = raw.split('|');
    return alias || path.basename(target);
  });

  return { body: out, copiedImages };
}

function buildPost(rel, raw, stat, usedSlugs, existingPubDate) {
  const { fm, body: rawBody } = splitFrontmatter(raw);
  const noteDir = path.dirname(path.join(VAULT, rel));

  // 先提取标题（忽略代码块内的 #）
  let title = fm.title || '';
  if (!title) {
    const lines = rawBody.split(/\r?\n/);
    let inFence = false;
    for (const line of lines) {
      if (/^\s*```/.test(line)) { inFence = !inFence; continue; }
      if (!inFence) {
        const m = line.match(/^#\s+(.+)$/);
        if (m) { title = m[1].trim(); break; }
      }
    }
  }
  if (!title) title = path.basename(rel, '.md');
  if (TITLE_OVERRIDES[rel]) title = TITLE_OVERRIDES[rel];

  const converted = convertObsidianSyntax(rawBody, noteDir);
  let body = normalizeHeadings(converted.body, title).trim();
  if (!body) return null;

  const baseSlug = slugify(path.basename(rel, '.md'));
  let slug = baseSlug;
  let n = 2;
  while (usedSlugs.has(slug)) slug = `${baseSlug}-${n++}`;
  usedSlugs.add(slug);

  const noteKind = deriveNoteKind(rel, fm);
  const category = fm.category || deriveCategory(rel);
  const tags = Array.isArray(fm.tags) ? fm.tags : deriveTags(rel, body, noteKind);
  // 发布日期优先级：frontmatter > 文件名日期前缀 > 同步清单已记录日期 > 文件 mtime
  // Actions 全新检出会把 mtime 重置为当天，因此必须复用清单中的历史日期
  const filenameDate = path.basename(rel, '.md').match(/^(\d{4}-\d{2}-\d{2})/)?.[1];
  const pubDate =
    fm.pubDate || filenameDate || existingPubDate || stat.mtime.toISOString().slice(0, 10);
  const sourceUrl = `https://github.com/NarakuEric/narakueric.github.io/blob/main/src/content/posts/obsidian/${slug}.md`;
  const series = (path.dirname(rel) || '根目录').replace(/^计算机网络\/?/, '') || '根目录';
  const description = fm.description || makeDescription(title, series, body);

  const frontmatter = [
    '---',
    `title: ${yamlValue(title)}`,
    `description: ${yamlValue(description)}`,
    `pubDate: ${yamlValue(pubDate)}`,
    `category: ${yamlValue(category)}`,
    `tags: [${tags.map((t) => yamlValue(t)).join(', ')}]`,
    'type: note',
    `noteKind: ${noteKind}`,
    `series: ${yamlValue(series)}`,
    `source: ${yamlValue(sourceUrl)}`,
    '---',
    '',
    body,
    '',
  ].join('\n');

  return { slug, content: frontmatter, hash: sha256(raw), category, title, pubDate };
}

function main() {
  if (!fs.existsSync(VAULT)) {
    console.error(`Obsidian 笔记目录不存在：${VAULT}`);
    process.exit(1);
  }

  fs.mkdirSync(POSTS_DIR, { recursive: true });
  fs.mkdirSync(ASSETS_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });

  const manifest = fs.existsSync(MANIFEST_PATH)
    ? JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'))
    : {};

  const files = walk(VAULT).sort((a, b) => a.rel.localeCompare(b.rel));
  const usedSlugs = new Set();
  const nextManifest = {};
  const changed = [];
  const skipped = [];

  for (const { full, rel } of files) {
    const raw = fs.readFileSync(full, 'utf8');
    if (!raw.trim()) { skipped.push(rel); continue; }
    const stat = fs.statSync(full);
    const post = buildPost(rel, raw, stat, usedSlugs, manifest[rel]?.pubDate);
    if (!post) { skipped.push(rel); continue; }

    const target = path.join(POSTS_DIR, `${post.slug}.md`);
    const old = manifest[rel];
    const hash = sha256(raw);
    if (old && old.hash === hash && old.target === `${post.slug}.md` && fs.existsSync(target)) {
      nextManifest[rel] = old;
      continue;
    }
    fs.writeFileSync(target, post.content, 'utf8');
    nextManifest[rel] = {
      target: `${post.slug}.md`,
      hash,
      title: post.title,
      category: post.category,
      pubDate: post.pubDate,
    };
    changed.push(`${post.title} -> ${post.slug}.md`);
  }

  // 清理源笔记已删除且不再被任何条目引用的文章（避免「移动笔记」时误删新位置的文章）
  const activeTargets = new Set(Object.values(nextManifest).map((item) => item.target));
  for (const [rel, info] of Object.entries(manifest)) {
    if (!nextManifest[rel] && !activeTargets.has(info.target)) {
      const target = path.join(POSTS_DIR, info.target);
      if (fs.existsSync(target)) fs.unlinkSync(target);
      changed.push(`删除失效文章 -> ${info.target}`);
    }
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(nextManifest, null, 2) + '\n', 'utf8');

  console.log(`扫描 ${files.length} 个 .md 文件，跳过 ${skipped.length} 个空文件`);
  console.log(`同步 ${Object.keys(nextManifest).length} 篇笔记，本次变更 ${changed.length} 项`);
  changed.forEach((line) => console.log('  -', line));
  console.log(`changed=${changed.length > 0 ? 'true' : 'false'}`);

  if (process.argv.includes('--push') && changed.length > 0) {
    execFileSync('git', ['add', 'src/content/posts/obsidian', 'public/notes/images', '.sync'], { stdio: 'inherit' });
    execFileSync('git', ['commit', '-m', `chore(sync): 同步 Obsidian 笔记（${changed.length} 项变更）`], { stdio: 'inherit' });
    execFileSync('git', ['push', 'origin', 'main'], { stdio: 'inherit' });
  }
}

main();
