---
title: EVE-NG Lab Exam v3.4.0
description: 纯理论考核的答题区直接展示在考试主页，不再打开独立「考试内容」窗口；单屏全屏锁定，隐藏设备控制台、拓扑图与 EVE 连接状态。
pubDate: 2026-12-24
category: "EVE-NG Lab Exam"
tags: [EVE-NG-Lab-Exam, 更新日志]
type: changelog
source: "https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v3.4.0"
---

## v3.4.0

**变更**
- 纯理论考核的答题区直接展示在考试主页，不再打开独立「考试内容」窗口；单屏全屏锁定，隐藏设备控制台、拓扑图与 EVE 连接状态。
- 评分采用满分 100 分制，按 A 档 90–100 分、B 档 80–89 分、C 档 60–79 分、D 档 60 分以下划分；及格档位由管理端自由设定，对所有考试生效。
- 判卷报告、考试历史与成绩 PDF 同步显示百分制得分、档位、及格 / 不及格与及格档位。
- 新增题目标记管理，内置「纯理论考核」与「疑问 / 答案待确认」；题库与试卷列表支持展示标记徽标并按标记筛选。
- 新增理论题 CSV 批量导入，模板覆盖全部 9 种理论题型，支持追加 / 覆盖、重复跳过与逐行错误提示，并可导出当前理论题。
- 新增随机抽题组卷，可按数量、题型、章节与包含 / 排除标记从大题库随机抽取并打乱题目顺序和各题选项顺序；选项与标准答案同步重映射，乱序后判卷保持一致。

**兼容性**
- 已有试卷、答题记录与考试历史继续可用；成绩按当前评分规则折算百分制得分与档位，默认及格档位为 A / B / C。
- 题目标记与评分规则为全局设置；纯理论试卷与全局理论上下文不绑定 Lab 与启动配置。

---

**发布信息**

- 版本：`v3.4.0`
- 发布时间：2026-12-24T19:51:47Z
- [查看 GitHub Release](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v3.4.0)

**下载附件**

- [EVE-NG-Lab-Exam-Web-3.4.0+20261225-0348.zip](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.4.0/EVE-NG-Lab-Exam-Web-3.4.0%2B20261225-0348.zip)
- [EVE-NG.Lab.Exam.3.4.0.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.4.0/EVE-NG.Lab.Exam.3.4.0.exe)
- [EVE-NG.Lab.Exam.Setup.3.4.0.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.4.0/EVE-NG.Lab.Exam.Setup.3.4.0.exe)
