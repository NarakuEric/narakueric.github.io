---
title: EVE-NG Lab Exam v3.3.1
description: 修复再次进入考试时新答案被上一场提交标记冻结、判卷显示「未作答」的问题，作答结果按当前考试会话保存并判卷。
pubDate: 2026-12-24
category: "EVE-NG Lab Exam"
tags: [EVE-NG-Lab-Exam, 更新日志]
type: changelog
source: "https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v3.3.1"
---

## v3.3.1

**变更**
- 修复再次进入考试时新答案被上一场提交标记冻结、判卷显示「未作答」的问题，作答结果按当前考试会话保存并判卷。
- 纯理论考核改用全局试卷，不绑定 Lab（.unl）与启动配置版本；管理端组卷切换为纯理论后不再显示启动配置版本。
- 考试端准备页始终提供「理论与设备实操综合考核」与「纯理论考核」两种选项，纯理论读取全局理论试卷。
- 纯理论考核只锁定主屏单屏全屏，考试内容窗口与辅助工具均在单屏内使用；其它考核类型仍可跨屏。

**兼容性**
- 已有按 Lab 与启动配置保存的试卷、答题记录与考试历史保持不变；此前在 Lab 下创建的纯理论试卷可在组卷页切换后重新保存为全局理论试卷。

---

**发布信息**

- 版本：`v3.3.1`
- 发布时间：2026-12-24T19:11:05Z
- [查看 GitHub Release](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v3.3.1)

**下载附件**

- [EVE-NG-Lab-Exam-Web-3.3.1+20261225-0308.zip](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.3.1/EVE-NG-Lab-Exam-Web-3.3.1%2B20261225-0308.zip)
- [EVE-NG.Lab.Exam.3.3.1.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.3.1/EVE-NG.Lab.Exam.3.3.1.exe)
- [EVE-NG.Lab.Exam.Setup.3.3.1.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.3.1/EVE-NG.Lab.Exam.Setup.3.3.1.exe)
