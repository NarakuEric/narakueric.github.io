---
title: EVE-NG Lab Exam v3.6.0
description: 按题目分类（纯理论题 / 带配置的题）分别适用规则 T / D；综合考核两类共同算分并分列统计，纯设备实操考核必须启用配置比对，否则考试端禁止进入。
pubDate: 2026-12-24
category: "EVE-NG Lab Exam"
tags: [EVE-NG-Lab-Exam, 更新日志]
type: changelog
source: "https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v3.6.0"
---

## v3.6.0

**变更**
- 按题目分类（纯理论题 / 带配置的题）分别适用规则 T / D；综合考核两类共同算分并分列统计，纯设备实操考核必须启用配置比对，否则考试端禁止进入。
- 试卷满分恒为 100 分：按可自动判分题原始分值等比折算，抽题数量不再影响满分；综合考核支持设定理论与设备实操的计分权重（默认 50 / 50）；人工题与 0 分题不进分母，空卷显示「尚未判分」；档位按展示分判定，及格档位至少保留一个。
- 配置比对规则与设备操作题按「显式题目绑定 → 节点匹配且每条规则只归属一道题」一一对应，避免同一规则被多道题重复计分；无适用规则的题保持人工。
- 考试端新增「标记待复查」：做题时标记，按「仅看标记」筛出回看重答；标记按考试会话隔离，不影响判卷得分。
- 纯理论考核改用独立主页面壳，精简顶栏与内联答题区，不再复用设备考试的物理拓扑与双屏窗口框架。

**兼容性**
- 已有题库、试卷、答题记录与考试历史继续可用；旧历史成绩保持冻结，不追溯重算。

---

**发布信息**

- 版本：`v3.6.0`
- 发布时间：2026-12-24T21:13:21Z
- [查看 GitHub Release](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v3.6.0)

**下载附件**

- [EVE-NG-Lab-Exam-Web-3.6.0+20261225-0510.zip](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.6.0/EVE-NG-Lab-Exam-Web-3.6.0%2B20261225-0510.zip)
- [EVE-NG.Lab.Exam.3.6.0.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.6.0/EVE-NG.Lab.Exam.3.6.0.exe)
- [EVE-NG.Lab.Exam.Setup.3.6.0.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.6.0/EVE-NG.Lab.Exam.Setup.3.6.0.exe)
