---
title: EVE-NG Lab Exam v2.2.3
description: 用户希望拓扑图不再显示接口标签（接口名已由悬停节点信息卡片承载），线缆退回最初版的简洁形态；补充要求「最好都是直线」，同时明确「不要重合线缆」；随后进一步指定车道规则：一根居中、两根一上一下、三根中间一根 + 上下各一根…
pubDate: 2026-12-23
category: "EVE-NG Lab Exam"
tags: [EVE-NG-Lab-Exam, 更新日志]
type: changelog
source: "https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v2.2.3"
---

## v2.2.3

### 背景
用户希望拓扑图不再显示接口标签（接口名已由悬停节点信息卡片承载），线缆退回最初版的简洁形态；补充要求「最好都是直线」，同时明确「不要重合线缆」；随后进一步指定车道规则：一根居中、两根一上一下、三根中间一根 + 上下各一根、以此类推。

### 改动
- `renderTopologySvg()` 移除全部接口标签、端口圆点、短桩线与标签轨道相关常量/接口（`TRACK_SLOT` / `TRACK_OUT` / `LABEL_OUT` / `Anchor` / `Pt2`）；图例改称「链路类型 / EVE 主题色」，标题栏改为「平行链路展开 N · 接口信息悬停查看」。
- 线缆回到**中心直连的直线**形态：`connectorPath()` 尊重 EVE `linkstyle`，默认为 `Straight`；先画线后画白色节点衬底，遮住穿入图标的部分。
- 新增「车道分配」：**先按同一对节点**把平行链路分组，N 条按 `off=(k-(N-1)/2)*gap` 中心对称分布（1 根居中 / 2 根上下 / 3 根中间+上下 / 以此类推，`LANE_GAP=12`、`LANE_MAX=26` 小于节点半宽），**整条直线连同两端点一起平移**成一束平行直线；再对不同节点对却共线、投影区间重叠的链路做冲突检测与对称微调，保证零重合。方向统一规范化（A→B 与 B→A 同一法向），EVE 中点 label 按平移后端点定位。
- `topologyLayout()` / `topologyHotspots()` 与解析、统计、链路构建、动态拓扑聚合逻辑均未改动，热点仍严格落在节点图标中心。

### 验证
`npm run typecheck`（含 UI 规范守卫）通过；对称样本（5 对节点分别有 1/2/3/4/5 条平行链路）+ 小拓扑（4 节点 / 6 链路含共线 A-B-C+A-C）+ 密集拓扑（12 节点 / 23 链路）渲染回归 14/14：1~5 根线的偏移实测 `0` / `-6,6` / `-12,0,12` / `-18,-6,6,18` / `-24,-12,0,12,24` 完全对称，所有链路 path 唯一、全部为 `M… L…` 直线、零接口标签/端口点/短桩、中点 label 保留、热点与节点数一致；Chrome 截图自查线束整齐不重合。

### 版本判定
渲染形态调整，对外 API / 数据结构 / 功能集合不变，按发布约定走 **patch `2.2.3`**。

---

**发布信息**

- 版本：`v2.2.3`
- 发布时间：2026-12-23T00:04:35Z
- [查看 GitHub Release](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v2.2.3)

**下载附件**

- [EVE-NG-Lab-Exam-Web-2.2.3+20261223-0801.zip](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v2.2.3/EVE-NG-Lab-Exam-Web-2.2.3%2B20261223-0801.zip)
- [EVE-NG.Lab.Exam.2.2.3.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v2.2.3/EVE-NG.Lab.Exam.2.2.3.exe)
- [EVE-NG.Lab.Exam.Setup.2.2.3.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v2.2.3/EVE-NG.Lab.Exam.Setup.2.2.3.exe)
