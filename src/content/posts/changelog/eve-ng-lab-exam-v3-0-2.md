---
title: EVE-NG Lab Exam v3.0.2
description: "`connected` 只是运行时布尔值，未连接时没有统一的清空与重载机制；`config.labPath` / `config.configSet`、站点、节点快照与拓扑底图都持久化在 `data/store.json…"
pubDate: 2026-12-23
category: "EVE-NG Lab Exam"
tags: [EVE-NG-Lab-Exam, 更新日志]
type: changelog
source: "https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v3.0.2"
---

## v3.0.2

### 根因
`connected` 只是运行时布尔值，未连接时没有统一的清空与重载机制；`config.labPath` / `config.configSet`、站点、节点快照与拓扑底图都持久化在 `data/store.json`，`SitesPage`、`TopologyPage`、`QuestionsPage` 等页面挂载时直接读取本机缓存，不检查连接状态；`App` 也没有连接心跳，停在非「连接与实验室」页面时 EVE 掉线/恢复无法感知。

### 修复
- `store/useStore.ts`：统一 `setConnected` / `checkConnection` / `eveEpoch` / `connectionChecked` / `connectionError`；断连时废止在途快照请求并清空 `nodes`、`sites`；`loadSites` / `saveSites` 在未连接时拒绝读取与写入；重连时递增 `eveEpoch` 通知所有页面重载。
- `App.tsx`：挂载时与每 15 秒统一探测连接；侧边栏「当前实验环境」未连接时显示「EVE 未连接 · 不显示缓存环境」，不再展示缓存 Lab / 配置集。
- `LabPage.tsx`：连接检测统一走 `checkConnection`，按 `eveEpoch` 自动重新检测校验；未连接时禁用节点操作与配置集下拉，不显示「已保存」配置集与当前配置集文案。
- `SitesPage.tsx` / `TopologyPage.tsx`：按 `connected + eveEpoch` 门控，未连接时清空本地状态、不读持久化缓存、显示离线引导并禁用操作；恢复连接后自动重新加载最新站点 / 节点 / 拓扑。
- `QuestionsPage.tsx`、`ExamSetupPage.tsx`、`WorkspacePage.tsx`、`ConsolePage.tsx`、`ReportPage.tsx`：清理同类缓存残留与状态不同步；本地试卷、题库、答题、历史数据保持不变。
- `i18n-dict.ts`：补齐新增离线文案英文词条，英文模式零中文残留。

### 验证
typecheck（含 UI 规范守卫）通过；Web 构建通过；隔离数据 + 可切换在线状态的 EVE 模拟服务 + 真实浏览器端到端回归 **21/21 PASS**（在线基线 → 心跳自动检出断连 → 三模块零缓存残留与操作禁用 → 心跳自动检出重连并加载最新节点 / 站点 / 重新生成拓扑热点）；英文离线界面零中文残留。

---

**发布信息**

- 版本：`v3.0.2`
- 发布时间：2026-12-23T18:54:41Z
- [查看 GitHub Release](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v3.0.2)

**下载附件**

- [EVE-NG-Lab-Exam-Web-3.0.2+20261224-0251.zip](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.2/EVE-NG-Lab-Exam-Web-3.0.2%2B20261224-0251.zip)
- [EVE-NG.Lab.Exam.3.0.2.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.2/EVE-NG.Lab.Exam.3.0.2.exe)
- [EVE-NG.Lab.Exam.Setup.3.0.2.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.2/EVE-NG.Lab.Exam.Setup.3.0.2.exe)
