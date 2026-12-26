#!/usr/bin/env node
/**
 * 从 NarakuEric/EVE-NG-Lab-Exam 同步最新版《使用手册》到博客独立页面。
 *
 * 用法：
 *   npm run sync:manual
 *   GITHUB_TOKEN=xxx npm run sync:manual
 *   node scripts/sync-manual.mjs --from "W:/WorkBuddy/EVE-NG Lab Exam/EVE-NG-Lab-Exam-使用手册-v4.0.1.md"
 *
 * 输出：changed=true|false（供 GitHub Actions 判断是否需要重新构建部署）
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const REPO = process.env.MANUAL_REPO || 'NarakuEric/EVE-NG-Lab-Exam';
const API_CONTENTS = `https://api.github.com/repos/${REPO}/contents`;
const RAW_BASE = `https://raw.githubusercontent.com/${REPO}/main`;
const OUT_FILE = path.join(ROOT, 'src/content/manual/manual.md');
const IMG_DIR = path.join(ROOT, 'public/manual/images');
const LOCAL_IMG_DIR =
  process.env.MANUAL_IMAGES_DIR || 'W:/WorkBuddy/EVE-NG Lab Exam/github-repo-files/docs/images';

const NL = String.fromCharCode(10);

function fetchText(url, headers = {}) {
  if (process.env.HTTPS_PROXY || process.env.https_proxy) {
    const args = ['-fsSL', '--max-time', '90', '--retry', '3', '--retry-delay', '2', '--retry-all-errors'];
    for (const [k, v] of Object.entries(headers)) args.push('-H', `${k}: ${v}`);
    args.push(url);
    return execFileSync('curl', args, { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
  }
  return fetch(url, { headers }).then(async (res) => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.text();
  });
}

function fetchBinary(url, dest, headers = {}) {
  if (process.env.HTTPS_PROXY || process.env.https_proxy) {
    const args = ['-fsSL', '--max-time', '90', '--retry', '3', '--retry-delay', '2', '--retry-all-errors', '-o', dest];
    for (const [k, v] of Object.entries(headers)) args.push('-H', `${k}: ${v}`);
    args.push(url);
    execFileSync('curl', args, { stdio: 'inherit' });
    return;
  }
  return fetch(url, { headers }).then(async (res) => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
  });
}

function authHeaders() {
  const h = { Accept: 'application/vnd.github+json', 'User-Agent': 'narakueric-blog-manual-sync' };
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
}

function compareVersion(a, b) {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    if ((pa[i] || 0) !== (pb[i] || 0)) return (pb[i] || 0) - (pa[i] || 0);
  }
  return 0;
}

async function findLatestRemoteManual(headers) {
  const list = JSON.parse(await fetchText(API_CONTENTS, headers));
  const pattern = /^EVE-NG-Lab-Exam-使用手册-v(\d+\.\d+\.\d+)\.md$/;
  const candidates = list
    .map((item) => ({ item, version: item.name.match(pattern)?.[1] }))
    .filter((x) => x.version)
    .sort((a, b) => compareVersion(a.version, b.version));
  if (candidates.length === 0) throw new Error('仓库中未找到使用手册 Markdown');
  return candidates[0];
}

function yamlValue(value) {
  const s = String(value ?? '');
  return /[:#\[\]{}&*!|>'"%@`\n]/.test(s) || s === '' ? JSON.stringify(s) : s;
}

async function main() {
  const fromArg = process.argv.indexOf('--from');
  let raw;
  let version;
  let filename;
  let useLocalImages = false;

  if (fromArg !== -1) {
    const localPath = process.argv[fromArg + 1];
    raw = fs.readFileSync(localPath, 'utf8');
    filename = path.basename(localPath);
    version = filename.match(/v(\d+\.\d+\.\d+)/)?.[1] || '';
    useLocalImages = true;
    console.log(`数据源：本地文件 ${localPath}`);
  } else {
    const headers = authHeaders();
    const { item, version: ver } = await findLatestRemoteManual(headers);
    filename = item.name;
    version = ver;
    raw = await fetchText(`${RAW_BASE}/${encodeURIComponent(filename)}`, headers);
    console.log(`数据源：${REPO} / ${filename}`);
  }

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.mkdirSync(IMG_DIR, { recursive: true });

  const headers = authHeaders();
  const imageRefs = [...new Set([...raw.matchAll(/docs\/images\/([^)\s]+\.png)/g)].map((m) => m[1]))];
  for (const name of imageRefs) {
    const dest = path.join(IMG_DIR, name);
    if (useLocalImages) {
      const src = path.join(LOCAL_IMG_DIR, name);
      if (fs.existsSync(src)) {
        const buf = fs.readFileSync(src);
        if (!fs.existsSync(dest) || !fs.readFileSync(dest).equals(buf)) fs.writeFileSync(dest, buf);
      } else {
        console.warn(`  ! 本地未找到配图 ${name}`);
      }
    } else if (!fs.existsSync(dest)) {
      await fetchBinary(`${RAW_BASE}/docs/images/${encodeURIComponent(name)}`, dest, headers);
    }
  }
  console.log(`引用配图 ${imageRefs.length} 张`);

  // 去掉首行 H1（页面标题已渲染），并把相对图片路径改写为站点路径
  let body = raw.replace(/^#\s+EVE-NG Lab Exam 使用手册\s*\r?\n+/, '').trim();
  body = body.replace(/docs\/images\//g, '/manual/images/');

  const source = `https://github.com/${REPO}/blob/main/${encodeURIComponent(filename)}`;
  const content = [
    '---',
    'title: "EVE-NG Lab Exam使用手册"',
    `version: ${yamlValue(version ? `v${version}` : '')}`,
    `updatedDate: ${new Date().toISOString().slice(0, 10)}`,
    `source: ${yamlValue(source)}`,
    '---',
    '',
    body,
    '',
  ].join(NL);

  const changed = !fs.existsSync(OUT_FILE) || fs.readFileSync(OUT_FILE, 'utf8') !== content;
  if (changed) fs.writeFileSync(OUT_FILE, content, 'utf8');
  console.log(`手册版本 ${version ? `v${version}` : '未知'}，变更 ${changed ? 1 : 0} 项`);
  console.log(`changed=${changed ? 'true' : 'false'}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
