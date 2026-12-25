---
title: EVE-NG Lab Exam v4.0.1
description: 题库管理拆分为「纯理论题库」与「实操 / 综合题库」两个独立标签，各自使用对应编辑器、CSV 模板与组卷候选池，并支持题目在两库间移动。
pubDate: 2026-12-25
category: "EVE-NG Lab Exam"
tags: [EVE-NG-Lab-Exam, 更新日志]
type: changelog
source: "https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v4.0.1"
---

## v4.0.1

**变更**
- 题库管理拆分为「纯理论题库」与「实操 / 综合题库」两个独立标签，各自使用对应编辑器、CSV 模板与组卷候选池，并支持题目在两库间移动。
- 全部题目等权，移除单题分值字段与 CSV 分值列；纯理论按可自动判分题数等比折算到 100 分，综合考核按理论与设备分类权重折算。
- 纯理论考核改用答题卡布局（题号矩阵 + 当前题作答区 + 作答进度条），不再显示章节目录与「未分组」。
- 全项目文案肃查：统一「考试端」措辞，首页角色入口、英文词典与手册同步当前功能；新增文案守卫接入类型检查，后续新功能发版前自动核对。

**兼容性**
- 旧题库按是否含章节或设备关联自动归入对应题库；旧试卷、答题记录与考试历史继续可用，历史成绩保持冻结不追溯重算。

---

**发布信息**

- 版本：`v4.0.1`
- 发布时间：2026-12-25T09:34:45Z
- [查看 GitHub Release](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v4.0.1)

**下载附件**

- [EVE-NG-Lab-Exam-Web-4.0.1+20261225-1730.zip](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v4.0.1/EVE-NG-Lab-Exam-Web-4.0.1%2B20261225-1730.zip)
- [EVE-NG.Lab.Exam.4.0.1.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v4.0.1/EVE-NG.Lab.Exam.4.0.1.exe)
- [EVE-NG.Lab.Exam.Setup.4.0.1.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v4.0.1/EVE-NG.Lab.Exam.Setup.4.0.1.exe)
