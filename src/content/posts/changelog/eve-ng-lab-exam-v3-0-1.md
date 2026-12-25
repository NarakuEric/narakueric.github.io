---
title: EVE-NG Lab Exam v3.0.1
description: "用户通过 WireGuard 连接 EVE 站点；未连接时更新中心能检出 v3.0.0（清单来自 `api.github.com`），但点更新提示「下载失败（HTTP 404）」，浏览器却能正常打开 Release 页面…"
pubDate: 2026-12-23
category: "EVE-NG Lab Exam"
tags: [EVE-NG-Lab-Exam, 更新日志]
type: changelog
source: "https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v3.0.1"
---

## v3.0.1

### 根因
用户通过 WireGuard 连接 EVE 站点；未连接时更新中心能检出 v3.0.0（清单来自 `api.github.com`），但点更新提示「下载失败（HTTP 404）」，浏览器却能正常打开 Release 页面；连接 EVE 站点后就更新成功。原因是**应用里存在两套网络栈**：`updater.ts` 用 Node `fetch`（不读系统代理，直连 `github.com/.../releases/download/` 被网络/代理拦截返回 404），而浏览器走 Chromium 栈（遵循系统代理 / WPAD / PAC）可正常访问。连上 WireGuard 改变路由后，Node 直连也通，现象随之消失。

### 修复
- 新增 `update-source.ts` 的 `setNetworkFetch()` 注入点；`src/main/index.ts` 在桌面主进程注入 Electron `net.fetch`（Chromium 网络栈），使「检查更新」与「下载安装包」都和浏览器使用同一套系统代理配置。Web 服务端不注入时仍回退 Node `fetch`，行为不变。
- 新增 `update-download.ts`：把下载/校验抽成不依赖 Electron 的模块，支持多官方通道按序回退、每通道重试 2 次、切换通道时给出进度文案、下载完立即按清单校验 SHA512（不符则换下一通道）、清理半成品，全部失败才抛出统一提示「官方下载源不可达，请检查系统代理或网络（如 WireGuard / VPN）后重试，也可点击「官方 Release 页面」手动下载。」；只接受 https 官方地址，失败明细写入控制台。
- `updater.ts` 新增 `officialInstallerUrls()`：由官方 API 现取资产地址，候选为「清单直链 → `api.github.com` 资产端点（带 `Accept: application/octet-stream`）→ API 返回的直链」，不再依赖可能过期的构造链接；清单签名与 SHA512 的安全约束完全不变。
- i18n 词典补错误提示、通道切换与下载进度的英文词条 / 模板；README、USER-GUIDE 同步说明。

### 验证
typecheck（含 UI 规范守卫）通过；`update-download.ts` 回归 13/13（主地址 404 回退成功、API 端点 Accept 正确、同通道重试、SHA512 不符换通道、失败清理、统一错误提示、非 https 过滤、缺 SHA512 拒绝）；网络注入回归 5/5；英文文案回归 5/5。

### 版本判定
缺陷修复，对外 API / 数据结构不变，按发布约定走 **patch `3.0.1`**。

---

**发布信息**

- 版本：`v3.0.1`
- 发布时间：2026-12-23T00:41:25Z
- [查看 GitHub Release](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v3.0.1)

**下载附件**

- [EVE-NG-Lab-Exam-Web-3.0.1+20261223-0838.zip](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.1/EVE-NG-Lab-Exam-Web-3.0.1%2B20261223-0838.zip)
- [EVE-NG.Lab.Exam.3.0.1.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.1/EVE-NG.Lab.Exam.3.0.1.exe)
- [EVE-NG.Lab.Exam.Setup.3.0.1.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.1/EVE-NG.Lab.Exam.Setup.3.0.1.exe)
