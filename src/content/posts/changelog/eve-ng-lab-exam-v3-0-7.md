---
title: EVE-NG Lab Exam v3.0.7
description: "> 修复 / 文案调整，按约定走 patch。"
pubDate: 2026-12-24
category: "EVE-NG Lab Exam"
tags: [EVE-NG-Lab-Exam, 更新日志]
type: changelog
source: "https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v3.0.7"
---

## v3.0.7

> 修复 / 文案调整，按约定走 patch。

### 调整
- 连接改为手动：启动时不自动登录 EVE-NG Pro，移除 15 秒后台心跳；在「连接与实验室」点「连接 EVE-NG Pro」建立会话，保存连接配置只保存不自动连接。断连门控保留，连接失败或断开时清空 EVE 派生数据并禁用相关操作。
- 删除冗余离线提醒：侧栏「当前实验环境」未连接时不显示卡片；「Lab 节点」区不再显示「EVE 未连接，不显示缓存配置集」；考试端主页与题库页删除同类提示。
- 统一命名：「启动配置集」→「启动配置」，「Lab 节点快照与多厂商识别」→「Lab 节点」；同步 i18n 字典、README、使用手册与论坛物料。

### 验证
typecheck（含 UI 规范守卫）与 Web 构建通过；真实 Chrome UI 冒烟 **14/14 PASS**（启动不请求 `/api/eve/login`、无侧栏当前实验环境卡片、无「不显示缓存 / 自动重新加载 / 启动配置集 / Lab 节点快照与多厂商识别」、点「连接 EVE-NG Pro」后才发起登录）。

---

**发布信息**

- 版本：`v3.0.7`
- 发布时间：2026-12-24T08:21:31Z
- [查看 GitHub Release](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v3.0.7)

**下载附件**

- [EVE-NG-Lab-Exam-Web-3.0.7+20261224-1617.zip](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.7/EVE-NG-Lab-Exam-Web-3.0.7%2B20261224-1617.zip)
- [EVE-NG.Lab.Exam.3.0.7.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.7/EVE-NG.Lab.Exam.3.0.7.exe)
- [EVE-NG.Lab.Exam.Setup.3.0.7.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.7/EVE-NG.Lab.Exam.Setup.3.0.7.exe)
