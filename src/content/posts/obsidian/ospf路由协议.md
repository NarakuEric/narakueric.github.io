---
title: OSPF 路由协议：报文类型与头部字段
description: OSPF定义了5种报文格式，不同类型的OSPF报文都拥有相同的头部格式； OSPF采用IP封装，协议号为89，在报文的IP头部中。
pubDate: 2026-04-08
category: 华为 Datacom
tags: [实验笔记, 华为, OSPF, IPv6]
type: note
noteKind: experiment
series: Huawei-Datacom
source: "https://github.com/NarakuEric/narakueric.github.io/blob/main/src/content/posts/obsidian/ospf路由协议.md"
---

### OSPF报文类型

- OSPF定义了5种报文格式，不同类型的OSPF报文都拥有相同的头部格式；
- OSPF采用IP封装，协议号为89，在报文的IP头部中。

| 报文类型（Type） | 报文名称                        | 报文功能                              |
| :--------: | :-------------------------- | :-------------------------------- |
|     1      | Hello （Hello报文）             | 周期性发送，用于发现和维护邻居关系                 |
|     2      | Database Description （DD报文） | 选举主从；描述本地LSDB的摘要信息，用于两台设备进行LSDB同步 |
|     3      | Link State Request （LSR报文）  | 根据邻居的DD报文摘要信息，向邻居请求所需的LSA         |
|     4      | Link State Update （LSU报文）   | 发送邻居所需要的LSA                       |
|     5      | Link State Ack （LSAck报文）    | 对接收到的LSA进行确认                      |
![Pasted image 20260408164921](/notes/images/Pasted%20image%2020260408164921.png)

1. Version：OSPF版本信息，2为OSPFv2；3为OSPFv3（IPv6）；
2. Type：OSPF报文类型；
3. Packet Lenght：OSPF报文的总长度，包括报文头部在内，单位为字节；
4. Router ID：发送该报文的路由器Router ID；
5. Area ID：发送该报文的所属区域；
6. Checksum：校验和，校验的范围是整个OSPF报文，包括OSPF报文头部；
7. Auth Type：验证类型，0为不认证、1为明文验证、2为MD5认证；
8. Authentication：验证字段，其数值根据验证类型决定，验证字段为0时该数值为空、为1时该数值为密码信息、为2时该数值为Key ID、MD5验证数据长度和序列号信息。
