#!/usr/bin/env node
/**
 * 从 NarakuEric/EVE-NG-Lab-Exam 的 GitHub Releases 同步更新日志到博客。
 *
 * 用法：
 *   npm run sync:releases
 *   GITHUB_TOKEN=xxx npm run sync:releases
 *   node scripts/sync-releases.mjs --from .sync/releases.json   # 从本地 JSON 导入
 *
 * 数据源优先级：GitHub REST API（含下载附件） -> releases.atom（最近 10 个版本）
 * 输出：changed=true|false（供 GitHub Actions 判断是否触发构建部署）
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const REPO = process.env.RELEASES_REPO || 'NarakuEric/EVE-NG-Lab-Exam';
const API = `https://api.github.com/repos/${REPO}/releases?per_page=100`;
const ATOM = `https://github.com/${REPO}/releases.atom`;
const POSTS_DIR = path.join(ROOT, 'src/content/posts/changelog');

const yamlValue = (value) => {
  const s = String(value ?? '');
  return /[:#\[\]{}&*!|>'"%@`\n]/.test(s) || s === '' ? JSON.stringify(s) : s;
};

const slugifyTag = (tag) =>
  `eve-ng-lab-exam-${tag.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;

const decodeEntities = (s) =>
  s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ');

/** 把 GitHub Release 的渲染 HTML 还原为简洁 Markdown（Atom 兜底用） */
function htmlToMarkdown(html) {
  let s = decodeEntities(html);
  s = s.replace(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/g, (_, t) => `\n## ${t.replace(/<[^>]+>/g, '')}\n`);
  s = s.replace(/<p><strong>([\s\S]*?)<\/strong><\/p>/g, '\n**$1**\n');
  s = s.replace(/<li>([\s\S]*?)<\/li>/g, (_, t) => `- ${t.replace(/<[^>]+>/g, '').trim()}\n`);
  s = s.replace(/<p>([\s\S]*?)<\/p>/g, '\n$1\n');
  s = s.replace(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, '[$2]($1)');
  s = s.replace(/<[^>]+>/g, '');
  return s
    .replace(/(- [^\n]+)\n\n(?=- )/g, '$1\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function makeDescription(body, name) {
  const plain = (body || '')
    .replace(/^#{1,6}\s+.*$/gm, ' ')
    .replace(/\*\*(变更|兼容性|改动|修复|验证|背景|版本判定|调整)\*\*/g, ' ')
    .replace(/\*\*/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\s+/g, ' ')
    .replace(/^[-\s]+/, '')
    .trim();
  const first = plain.split(/(?<=[。！？])/)[0] || '';
  return first.length > 110 ? `${first.slice(0, 110)}…` : first || `${name} 版本发布与变更记录`;
}

function buildPost(release) {
  const tag = release.tag_name;
  const title = release.name || `EVE-NG Lab Exam ${tag}`;
  const description = makeDescription(release.body, title);
  const pubDate = (release.published_at || release.created_at).slice(0, 10);
  const assets = (release.assets || []).filter(
    (a) => a.state === 'uploaded' && a.name !== 'latest.json'
  );
  const assetLines = assets.map((a) => `- [${a.name}](${a.browser_download_url})`);

  const footer = [
    '',
    '---',
    '',
    '**发布信息**',
    '',
    `- 版本：\`${tag}\``,
    `- 发布时间：${release.published_at || release.created_at}`,
    `- [查看 GitHub Release](${release.html_url})`,
    ...(assetLines.length > 0 ? ['', '**下载附件**', '', ...assetLines] : []),
    '',
  ].join('\n');

  return [
    '---',
    `title: ${yamlValue(title)}`,
    `description: ${yamlValue(description)}`,
    `pubDate: ${yamlValue(pubDate)}`,
    'category: "EVE-NG Lab Exam"',
    'tags: [EVE-NG-Lab-Exam, 更新日志]',
    'type: changelog',
    `source: ${yamlValue(release.html_url)}`,
    '---',
    '',
    (release.body || '').trim(),
    footer,
  ].join('\n');
}

/** Node fetch 不读取系统代理；存在 HTTPS_PROXY 时改用 curl（遵循代理设置） */
function fetchText(url, headers = {}) {
  if (process.env.HTTPS_PROXY || process.env.https_proxy) {
    const args = ['-fsSL', '--max-time', '30'];
    for (const [k, v] of Object.entries(headers)) args.push('-H', `${k}: ${v}`);
    args.push(url);
    return execFileSync('curl', args, { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
  }
  return fetch(url, { headers }).then(async (res) => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.text();
  });
}

async function fetchFromAPI() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'NarakuEric-blog-release-sync',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const data = JSON.parse(await fetchText(API, headers));
  if (!Array.isArray(data)) throw new Error('REST API 返回格式异常');
  console.log('数据源：GitHub REST API');
  return data.filter((r) => !r.draft && !r.prerelease);
}

async function fetchFromAtom() {
  const xml = await fetchText(ATOM, { 'User-Agent': 'NarakuEric-blog-release-sync' });
  const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, entry]) => {
    const id = entry.match(/<id>([\s\S]*?)<\/id>/)?.[1] || '';
    const tag = id.split('/').pop() || '';
    const title = decodeEntities(entry.match(/<title>([\s\S]*?)<\/title>/)?.[1] || tag);
    const html = entry.match(/<content[^>]*>([\s\S]*?)<\/content>/)?.[1] || '';
    const published = entry.match(/<updated>([\s\S]*?)<\/updated>/)?.[1] || '';
    const htmlUrl = entry.match(/<link rel="alternate"[^>]*href="([^"]+)"/)?.[1] || '';
    return {
      tag_name: tag,
      name: title,
      body: htmlToMarkdown(html),
      published_at: published,
      created_at: published,
      html_url: htmlUrl,
      assets: [],
      draft: false,
      prerelease: false,
    };
  });
  console.log('数据源：GitHub Releases Atom（最近 10 个版本）');
  return entries;
}

async function main() {
  const fromArg = process.argv.indexOf('--from');
  let releases;
  if (fromArg !== -1) {
    const file = process.argv[fromArg + 1];
    releases = JSON.parse(fs.readFileSync(file, 'utf8'));
    console.log(`数据源：本地文件 ${file}`);
    releases = releases.filter((r) => !r.draft && !r.prerelease);
  } else {
    try {
      releases = await fetchFromAPI();
    } catch (err) {
      console.warn(`REST API 不可用（${err.message}），回退到 Atom 订阅`);
      releases = await fetchFromAtom();
    }
  }

  fs.mkdirSync(POSTS_DIR, { recursive: true });
  const expected = new Set();
  let changedCount = 0;

  for (const release of releases) {
    if (!release.tag_name) continue;
    const slug = slugifyTag(release.tag_name);
    const file = path.join(POSTS_DIR, `${slug}.md`);
    expected.add(`${slug}.md`);
    const content = buildPost(release);
    if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === content) continue;
    fs.writeFileSync(file, content, 'utf8');
    changedCount++;
    console.log(`  + ${release.tag_name} -> ${slug}.md`);
  }

  for (const name of fs.readdirSync(POSTS_DIR)) {
    if (!name.endsWith('.md')) continue;
    if (!expected.has(name)) {
      fs.unlinkSync(path.join(POSTS_DIR, name));
      changedCount++;
      console.log(`  - 删除失效日志 -> ${name}`);
    }
  }

  console.log(`同步 ${releases.length} 个 Release，变更 ${changedCount} 项`);
  console.log(`changed=${changedCount > 0 ? 'true' : 'false'}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
