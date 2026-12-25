---
title: EVE-NG Lab Exam v3.0.0
description: 用户不希望允许商用。
pubDate: 2026-12-23
category: "EVE-NG Lab Exam"
tags: [EVE-NG-Lab-Exam, 更新日志]
type: changelog
source: "https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v3.0.0"
---

## v3.0.0

### 背景
用户不希望允许商用。经确认改用 **CC BY-NC-SA 4.0**（署名 / 非商业性使用 / 相同方式共享），并把全项目措辞统一为「**免费公开源码 · 禁止商用**」。

### 法律说明
- **已按 MIT 发布的 v2.2.3 及之前版本，其 MIT 授权不可追溯撤销**；本许可仅适用于 v3.0.0 及之后的版本。LICENSE 与 NOTICE 均写明过渡条款，避免误导。
- 非商用许可不符合 OSI 的开源定义，故全文去掉「免费开源」表述，改为「免费公开源码 · 禁止商用」。
- 禁止的商业用途包括：销售本软件或副本、收费培训 / 商业考试服务、作为商用产品或服务的一部分分发、收取相关服务 / 维护 / 支持费用等；商用须另行联系原作者取得书面许可（LICENSE 留有联系方式，形成双许可可能）。
- 派生作品须以同一许可共享；第三方 fork 不得声称为官方发布版，官方防伪机制不变。

### 改动
- `LICENSE` 与镜像全量重写为 CC BY-NC-SA 4.0 声明：法律文本链接、中文要点（BY / NC / SA / 不得附加限制）、软件场景下的商用边界、无担保声明、过渡条款与商用授权联系入口；`NOTICE` 同步改口径。
- `author.json`（根 / 镜像）`license` 与 `statement`、`package.json` 的 `license` 与 `legalTrademarks`（EXE 版本资源）、`identity.ts` fallback 全部改为 `CC BY-NC-SA 4.0`。
- 关于面板授权说明、副标题与角色入口页脚改为新口径；`i18n-dict.ts` 换词条并新增「本软件由 {*} 原创…采用 {*} 许可」动态模板；`start-web.bat`、`scripts/pack-web.mjs` 注释、手册 PDF 生成脚本的许可行同步。
- README / USER-GUIDE / SECURITY（含仓库镜像）、手册 PDF、论坛 POST.md / POST.bbcode、GITHUB-UPLOAD.md 全部统一为「免费公开源码 · 禁止商用」；CHANGELOG 历史条目中的 MIT 属当时事实，保留不改。

### 版本判定
授权条款重大变更属于产品级里程碑 / 破坏性变更，按发布约定走 **major `3.0.0`**（不是 patch / minor）。

---

**发布信息**

- 版本：`v3.0.0`
- 发布时间：2026-12-23T00:22:02Z
- [查看 GitHub Release](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v3.0.0)

**下载附件**

- [EVE-NG-Lab-Exam-Web-3.0.0+20261223-0819.zip](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.0/EVE-NG-Lab-Exam-Web-3.0.0%2B20261223-0819.zip)
- [EVE-NG.Lab.Exam.3.0.0.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.0/EVE-NG.Lab.Exam.3.0.0.exe)
- [EVE-NG.Lab.Exam.Setup.3.0.0.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.0/EVE-NG.Lab.Exam.Setup.3.0.0.exe)
