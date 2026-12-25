---
title: iStack 堆叠实验
description: "/images/Pasted%20image%2020260513144037.png) iStack SW1 iStack SW2 // 先配置堆叠命令，之后重启iStack SW1 2，再连接线缆。"
pubDate: 2026-05-26
category: 华为 Datacom 实验
tags: [实验笔记, 华为, iStack]
type: note
noteKind: experiment
series: Huawei-Datacom/Experiment
source: "https://github.com/NarakuEric/narakueric.github.io/blob/main/src/content/posts/obsidian/istack.md"
---

## Topology

![Pasted image 20260513144037](/notes/images/Pasted%20image%2020260513144037.png)

iStack-SW1

```
sysname iStack-SW1

stack
	stack member 1 domain 10
	stack member 1 priority 120

interface Stack-Port 1/1
	port member-group interface GE 1/0/9 to GE 1/0/10

save
```

iStack-SW2

```
sysname iStack-SW2

stack
	stack member 1 domain 10

interface Stack-Port 1/2
	port member-group interface GE 1/0/9 to GE 1/0/10

save
reboot
```

// 先配置堆叠命令，之后重启iStack-SW1~2，再连接线缆。
