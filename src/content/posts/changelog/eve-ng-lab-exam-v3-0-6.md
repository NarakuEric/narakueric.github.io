---
title: EVE-NG Lab Exam v3.0.6
description: "> 修复类改动，按约定走 patch。"
pubDate: 2026-12-23
category: "EVE-NG Lab Exam"
tags: [EVE-NG-Lab-Exam, 更新日志]
type: changelog
source: "https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v3.0.6"
---

## v3.0.6

> 修复类改动，按约定走 patch。后续版本规划以 3.0.0 及之后版本为统一基准，不再单独讨论 2.0.0 系列各版本。

### 修复
- 管理员工作台「拓扑图管理」预览不再展示节点悬停信息卡片：移除 `useNodeCard` / `NodeInfoCard` 与热点 `onMouseEnter` / `onMouseLeave`，管理端不再请求 `/api/topology/live/node/:id`；节点热点只保留统一的 `data-hint` 名称提示与原有的圆形标记。
- 「EVE-NG 连接设置」弹窗删除灰底说明块。弹窗副标题「只需服务器地址与登录凭据即可连接；保存在本机」已完整表达该处无需填写 Lab 路径与启动配置集，遗留文字反而容易让人误以为仍需在此处理考试级设置。
- 卡片展示范围收敛为：仅考试端主页的物理拓扑显示悬停卡片；独立「拓扑图」窗口（`ZoomableImage` 的 `enableNodeCard` 默认关闭）与管理员工作台均不显示。
- POS 线缆改为紫色：管理端 POS 徽标与说明文字一直是紫色（violet），底图里 POS 却沿用 Serial 的 `#ffcc00`。`EVE_COLORS` 新增 `pos: '#7c3aed'`，`TYPE_STYLE.pos` 与 `colorOf` 固定取该色（不受 UNL 残留桥接色影响），图例线、线缆与链路标签同步变紫；管理端配色说明与 i18n 词条改为「以太网 #3e7089 · Serial #ffcc00 · POS #7c3aed · 接口标签 #e6f5ff」。

### 验证
typecheck（含 UI 规范守卫）与桌面端构建通过；全量检索 `NodeInfoCard` / `useNodeCard` 引用，管理员端为零，考试端主页保留一处，独立窗口按开关控制；`renderTopologySvg` 回归确认 POS 链路与图例为 `#7c3aed`、Serial 仍为 `#ffcc00`、以太网仍为 `#3e7089`。

---

**发布信息**

- 版本：`v3.0.6`
- 发布时间：2026-12-23T21:02:37Z
- [查看 GitHub Release](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v3.0.6)

**下载附件**

- [EVE-NG-Lab-Exam-Web-3.0.6+20261224-0459.zip](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.6/EVE-NG-Lab-Exam-Web-3.0.6%2B20261224-0459.zip)
- [EVE-NG.Lab.Exam.3.0.6.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.6/EVE-NG.Lab.Exam.3.0.6.exe)
- [EVE-NG.Lab.Exam.Setup.3.0.6.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.6/EVE-NG.Lab.Exam.Setup.3.0.6.exe)
