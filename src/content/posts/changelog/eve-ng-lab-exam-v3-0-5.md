---
title: EVE-NG Lab Exam v3.0.5
description: "> 修复类改动，按约定走 patch（在远端 `v3.0.4` 基础上递增）。"
pubDate: 2026-12-23
category: "EVE-NG Lab Exam"
tags: [EVE-NG-Lab-Exam, 更新日志]
type: changelog
source: "https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v3.0.5"
---

## v3.0.5

> 修复类改动，按约定走 patch（在远端 `v3.0.4` 基础上递增）。

### 检测到的问题
1. **RDP / VNC 镜像会阻断交卷**：`/api/export/configs` 只收 `{id,name,vendor,url}`，`console-export.ts` 一律按 telnet 连 `resolveConsoleEndpoint(...)`；图形节点的 `/rdp/?target=…&port=…` 端口是 Guacamole/RFB 端口，拿不到设备提示符，最终以「命令等待提示符超时」失败。`ReportPage` 只要有失败项就「为避免丢失现场配置，已中止交卷：不会执行 Wipe」，归档与 ZIP 下载也随之无法进行。
2. **Cisco / 华为型号差异未细分**：`guessVendor` 把 `csr1000v/titanium/nxos/xrv/asa/asav` 合并成 `Cisco NX-OS/ASA`，`ciscoFamily` 又把全部 Cisco 走同一套 `configure terminal → line console 0 → length 0 → write memory`；IOS-XR 没有 `write memory`（需 `commit`）、NX-OS 不做 `line console 0`（需 `copy running-config startup-config`）、ASA 用 `terminal pager 0`，旧命令在这些平台上会报 `% Invalid input` 却被静默忽略，保存是否成功无从判断。华为侧 VRP5/VRP8 两阶段虽有探测，但 `screen-length 0 temporary`、`save` 的 Y/N 与文件名交互、老版本 `return` 不被支持时无兜底。此外准备命令不检查错误回显、采集命令只有 12 秒超时、`system-view immediately` 探测不看回显。
3. **连接设置里的灰底说明过时**：弹窗确实不填 Lab 路径与配置集（`openSettings` 只把现值放进 draft 原样回传），但文案仍写「考试配置集在节点快照区域填写」；现在叫「启动配置集」，是「Lab 节点快照与多厂商识别」标题栏的下拉选择，不是填写，属于早期版本遗留解释。
4. **独立拓扑图窗口也弹悬停卡片**：`ZoomableImage` 内部自带 `useNodeCard` + `NodeInfoCard`，凡是使用它的地方都会请求 `/api/topology/live/node/:id` 并弹卡片，与「只在考试端主页显示」的要求不符。

### 修复
- 新增 `shared/console.ts#isTelnetConsoleNode()`（前后端共用）：按 `console` 类型与 url 形态识别 telnet 通道；`ReportPage` 的默认采集清单、`/api/export/configs` 的 targets 与 `exportRunningConfig` 入口三层同时拦截 VPCS / VNC / RDP 节点，结果表明确显示「VNC/RDP 控制台已跳过（无 telnet 配置采集通道）」，不再误连图形端口、不再阻断交卷与 ZIP 下载。
- `guessVendor` 细分 `Cisco IOS-XR / NX-OS / ASA / IOS-XE`；`console-export.ts` 新增 `detectProfile()`（模板名优先、厂商次之、提示符兜底），按 `cisco-ios / cisco-ios-xr / cisco-nxos / cisco-asa / huawei-vrp / h3c / juniper / ruijie / linux / generic` 分别准备会话与保存命令。
- 保存命令带回退与错误校验：`saveConfig()` 依次尝试首选/备选（`write memory` ↔ `copy running-config startup-config`、`save` ↔ `save force`、`write` ↔ `write memory`），回显含 `% Invalid input` / `Unrecognized command` 等特征或超时就换下一条，全失败才明确报错；XR 用 `commit`，NX-OS/ASA 不再发 `line console 0`。
- 交互与超时加固：补充 `[confirm]`、`Destination filename [startup-config]?`、`Overwrite?`、`<--- More --->` 的自动应答；准备命令改为宽容执行（`optional`），初始提示符拿不到直接报「可能不是 telnet 控制台」；采集命令 45 秒、保存 40 秒、整体 180 秒；`looksLikeConfig` 扩充 IOS-XR/华为特征并排除 `no such file` 等错误；华为 `return` 不生效时按提示符补 `quit`。
- 连接设置灰底文案改为与当前 UI 一致的一句指引；`ZoomableImage` 新增 `enableNodeCard`（默认关闭），独立拓扑图窗口不再请求或显示卡片，考试端主页物理拓扑的悬停卡片保持不变。

### 验证
typecheck（含 UI 规范守卫）、桌面端与 Web 端构建通过；平台判定回归 **21/21 PASS**（IOL、vIOS、CSR1000v、xrv9k、nxosv9000、asav、huaweice/ar3260/usg6000v、vsrx、H3C、Fortinet、Palo Alto、仅 vendor 标签、未知模板、VyOS）；`isTelnetConsoleNode` 8 组控制台类型/url 组合全部符合预期。

`npm run release` 默认递增 patch，需要指定版本时用 `EVE_LAB_VERSION=2.1.0 npm run release`。**版本判定约定**：修复 / 文案 / 小调整 → patch；新增向后兼容功能 → minor；破坏性变更或产品级里程碑 → major。发布时按改动规模判定后用 `EVE_LAB_VERSION` 显式写入，且**发布完成后默认执行 `npm run publish:token` 推送 GitHub Release 与仓库文件，无需再向用户确认**（2026-12-24 起约定：有更新即直接发版）。自 2.0.0 起为公开稳定版里程碑；`v2.0.1` 仅在本机构建过、未对外发布；`v2.0.2` 为评分与考试历史版本，`v2.1.0` 起支持 11 种题型。

---

**发布信息**

- 版本：`v3.0.5`
- 发布时间：2026-12-23T20:38:20Z
- [查看 GitHub Release](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v3.0.5)

**下载附件**

- [EVE-NG-Lab-Exam-Web-3.0.5+20261224-0434.zip](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.5/EVE-NG-Lab-Exam-Web-3.0.5%2B20261224-0434.zip)
- [EVE-NG.Lab.Exam.3.0.5.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.5/EVE-NG.Lab.Exam.3.0.5.exe)
- [EVE-NG.Lab.Exam.Setup.3.0.5.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v3.0.5/EVE-NG.Lab.Exam.Setup.3.0.5.exe)
