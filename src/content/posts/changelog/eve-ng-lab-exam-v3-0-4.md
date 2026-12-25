---
title: EVE-NG Lab Exam v3.0.4
description: "> 版本说明：`v3.0.3` 标签此前被误发的不可变 Release 用过，GitHub 规则禁止同名标签再次发布，故本次按远端版本顺延到 `v3.0.4`，并非功能跳版。"
pubDate: 2026-12-23
category: "EVE-NG Lab Exam"
tags: [EVE-NG-Lab-Exam, 更新日志]
type: changelog
source: "https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v3.0.4"
---

## v3.0.4

> 版本说明：`v3.0.3` 标签此前被误发的不可变 Release 用过，GitHub 规则禁止同名标签再次发布，故本次按远端版本顺延到 `v3.0.4`，并非功能跳版。

### 根因
`ReportPage` 挂载时调用 `/api/export/latest` 把本机 `data/exports/` 里**上一场考试留下的归档**（同一 Lab + 配置集）直接回填成「按节点采集结果」，并据此把 `archived` 置为 true、放开「仅重试清理」与 ZIP 下载；归档只按 `examKey` 隔离，没有会话维度，也没有校验设备是否开机，所以设备未开机也会看到 21 台「已采集并保存 · 1273B」。同类旧归档还会进入判卷 PDF、配置比对与考试历史。

### 修复
- 归档绑定考试会话：`/api/export/save` 写入 `sessionStartedAt`（无会话 / 存在失败项 / 空配置一律拒绝归档）；`/api/export/latest`、`compare.readLatestExport` 只认当前会话的归档，上一场或无会话标记的旧归档一律忽略；判卷 PDF、比对、历史快照统一走同一入口。
- 采集前校验开机状态：`/api/export/configs` 先向 EVE 读取实时节点 status（2 运行中 / 3 启动中），关机节点直接返回「节点未开机」失败项且不建立 console 连接；状态读取失败则整体拒绝，绝不误报成功；采集结果为空也判失败。
- `ReportPage`：执行交卷前按节点快照拦截未开机设备并给出明确提示；「按节点采集结果」改为「本次会话成功 N / 总节点」，未采集显示「本次会话尚未采集」；旧归档被忽略时写入日志说明，且不再放开擦除与下载。
- 管理员端「站点管理」「拓扑图管理」未连接时不再显示离线提示卡片，也不显示任何缓存卡片；连接恢复后仍按 `eveEpoch` 自动重新加载最新数据。相关冗余文案与 i18n 词条清理，`USER-GUIDE.md` 同步。

### 验证
typecheck（含 UI 规范守卫）与 Web 构建通过；mock EVE + 隔离数据目录端到端 **26/26 PASS**（旧归档忽略、新会话隔离、关机节点零成功项、拒绝不完整归档、本会话归档可读、判卷 PDF 与历史不受污染）；真实 Chrome UI 冒烟 **16/16 PASS**（离线两页零卡片、交卷窗口不显示「已采集并保存」、显示「本次会话尚未采集」、无「仅重试清理」）。

---

**发布信息**

- 版本：`v3.0.4`
- 发布时间：2026-12-23T19:33:50Z
- [查看 GitHub Release](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v3.0.4)

**下载附件**

- [EVE-NG-Lab-Exam-Web-3.0.4+20261224-0330.zip](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.4/EVE-NG-Lab-Exam-Web-3.0.4%2B20261224-0330.zip)
- [EVE-NG.Lab.Exam.3.0.4.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.4/EVE-NG.Lab.Exam.3.0.4.exe)
- [EVE-NG.Lab.Exam.Setup.3.0.4.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.4/EVE-NG.Lab.Exam.Setup.3.0.4.exe)
