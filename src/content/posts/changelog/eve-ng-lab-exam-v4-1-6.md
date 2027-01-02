---
title: EVE-NG Lab Exam v4.1.6
pubDate: 2027-01-02
category: "EVE-NG Lab Exam"
tags: [EVE-NG-Lab-Exam, 更新日志]
type: changelog
source: "https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v4.1.6"
---

## v4.1.6

**变更**
- 重新实现安装前的旧版本处理：安装器启动时直接结束仍在运行的旧版本，再以覆盖方式安装程序文件并重写卸载信息，不再调用旧版本的卸载程序。
- 修复旧版本安装在任意盘符、旧版本已被手动卸载但进程或文件仍有残留时，升级/重装被「Failed to uninstall old application files」或「无法关闭」阻塞的问题。

**兼容性**
- 用户数据（题库、站点、试卷、答题与考试记录）全部保存在用户数据目录，不受安装与卸载方式影响。
- 已安装或曾尝试安装 4.1.3～4.1.5 的用户均可直接用 4.1.6 安装包覆盖安装。

---

**发布信息**

- 版本：`v4.1.6`
- 发布时间：2027-01-02T01:54:48Z
- [查看 GitHub Release](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/tag/v4.1.6)

**下载附件**

- [EVE-NG.Lab.Exam.Setup.4.1.6.exe](https://github.com/NarakuEric/EVE-NG-Lab-Exam/releases/download/v4.1.6/EVE-NG.Lab.Exam.Setup.4.1.6.exe)
