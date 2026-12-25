---
title: BGP4+路由协议
description: 传统 BGP 4 的 Update 报文把下一跳固定写在 NEXT HOP 路径属性中，可达前缀直接放在 NLRI 字段里，这两处结构都隐含为 IPv4 地址，因此只能管理 IPv4 单播路由。
pubDate: 2026-12-25
category: 华为 Datacom
tags: [理论笔记, 华为, OSPF, BGP, IS-IS, MPLS, IPv6, 拓扑]
type: note
noteKind: theory
series: Huawei-Datacom/Theory
source: "https://github.com/NarakuEric/narakueric.github.io/blob/main/src/content/posts/obsidian/bgp4-路由协议.md"
---

### 1. 协议定位：MP-BGP 在 IPv6 单播上的应用

#### 1.1 从 BGP-4 到 MP-BGP 再到 BGP4+

传统 BGP-4 的 Update 报文把下一跳固定写在 `NEXT_HOP` 路径属性中，可达前缀直接放在 NLRI 字段里，这两处结构都隐含为 IPv4 地址，因此只能管理 IPv4 单播路由。IETF 在 RFC 4760 中定义了 BGP 多协议扩展（MP-BGP），通过新增路径属性与地址族机制，使 BGP 能够承载 IPv6、组播、VPNv4/VPNv6、EVPN 等多种网络层可达信息，而**不改变 BGP 原有的对等体建连、报文类型、状态机与选路规则**。

MP-BGP 对 IPv6 单播网络的支持特例称为 **BGP4+**。它为 IPv6 单播建立独立的拓扑视图与独立路由表，使 IPv4 与 IPv6 路由信息在控制面相互隔离，各自按相同的 BGP 决策流程优选。BGP4+ 并非新协议，而是同一 BGP 进程下的一个地址族能力；支持 MP-BGP 的设备仍可与仅支持 BGP-4 的设备交互 IPv4 路由，具备良好的后向兼容性。

#### 1.2 地址族与能力协商

MP-BGP 用 **AFI（Address Family Identifier，2 字节）+ SAFI（Subsequent Address Family Identifier，1 字节）** 区分不同网络层协议与路由类型：

| 地址族 | AFI | SAFI | 承载内容 |
|---|---:|---:|---|
| IPv4 单播 | 1 | 1 | 传统 IPv4  unicast 路由 |
| IPv6 单播 | 2 | 1 | BGP4+ 路由 |
| VPNv4 | 1 | 128 | MPLS L3VPN 的 IPv4 路由 |
| VPNv6 | 2 | 128 | MPLS L3VPN 的 IPv6 路由 |
| EVPN | 25 | 70 | 二层/三层 EVPN 路由 |

对等体之间在 Open 报文中通过多协议扩展能力（Multiprotocol Extensions Capability，Capability Code 1）协商支持的地址族；只有当双方都声明了 IPv6 单播能力，并在 `ipv6-family unicast` 视图下激活对等体后，才会交换 IPv6 路由。这一机制使同一对 BGP 邻居可以只跑 IPv4、只跑 IPv6，或同时跑双栈地址族，路由表彼此独立。

---

### 2. 报文扩展：MP_REACH_NLRI 与 MP_UNREACH_NLRI

#### 2.1 两个新增可选非传递属性

BGP Update 报文的结构保持不变，仍由 Withdrawn Routes Length、Withdrawn Routes、Total Path Attribute Length、Path Attributes 与 NLRI 组成。差异体现在 Path Attributes 中新增两类属性：

| 属性 | Type Code | 作用 |
|---|---:|---|
| `MP_REACH_NLRI` | 14 | 发布某地址族的可达路由及其下一跳 |
| `MP_UNREACH_NLRI` | 15 | 撤销某地址族的不可达路由 |

两者均标记为可选非传递（Optional, Non-transitive），不识别该属性的路由器可以忽略而不影响自身 IPv4 路由处理，这是 MP-BGP 后向兼容的关键。

#### 2.2 MP_REACH_NLRI 字段结构

| 字段 | 长度 | 说明 |
|---|---|---|
| Address Family Identifier | 2 字节 | IPv6 时为 2 |
| Subsequent Address Family Identifier | 1 字节 | 单播为 1 |
| Length of Next Hop Network Address | 1 字节 | 下一跳地址长度，通常为 16，携带链路本地地址时为 32 |
| Network Address of Next Hop | 变长 | 通常为对端全球单播地址；同一链路可附带链路本地地址 |
| Reserved | 1 字节 | 必须为 0 |
| Network Layer Reachability Information | 变长 | 若干 `<前缀长度, IPv6 前缀>` 二元组；长度为 0 表示缺省路由 |

MP_UNREACH_NLRI 由 AFI、SAFI 与撤销路由列表组成，每条撤销路由同样采用 `<掩码长度, 路由前缀>` 的格式，前缀长度为 0 时撤销缺省路由。

#### 2.3 与 BGP-4 Update 的对照

BGP-4 用 `NEXT_HOP` 属性与尾部 NLRI 表达 IPv4 路由；BGP4+ 把「下一跳 + 前缀集合」整体封装进 `MP_REACH_NLRI`，而 `ORIGIN`、`AS_PATH`、`MED`、`LOCAL_PREF`、`COMMUNITY` 等路径属性照常携带。因此 BGP4+ 的路由优选仍旧遵循与 BGP-4 完全一致的决策顺序：Preferred-Value → Local_Preference → 本地始发 → AS_Path 长度 → Origin 类型 → MED → EBGP 优于 IBGP → IGP 开销最小 → 等价负载分担等。

---

### 3. 对等体建立与双栈共存

#### 3.1 建连与邻居标识

BGP4+ 对等体同样基于 TCP 179 建立会话，状态机仍为 Idle → Connect → Active → OpenSent → OpenConfirm → Established 六态。Router ID 依旧是 32 位点分十进制格式，与 IPv6 地址无关，通常沿用设备的 IPv4 格式 Router ID；在纯 IPv6 网络中仍需手工或按规则产生一个 32 位 Router ID。

一个重要的双栈设计是：**可以在同一个 BGP 进程下同时建立 IPv4 对等体与 IPv6 对等体**。两者使用不同的对等体地址（如 `10.1.12.2` 与 `2001:DB8:12::2`），分别在 `ipv4-family unicast` 与 `ipv6-family unicast` 下使能，各自的会话与路由表完全独立；IPv6 对等体的可达性依赖底层 IPv6 路由或直连链路，与 IPv4 对等体是否建立无必然关系。

#### 3.2 下一跳可达性

BGP4+ 的 `MP_REACH_NLRI` 下一跳通常是全球单播地址；当同一链路上同时携带链路本地地址时，下一跳字段长度为 32 字节。对 IBGP 而言，从 EBGP 学来的路由在向 IBGP 对等体反射时默认不改变下一跳，若内部设备不具备该外部下一跳的 IPv6 可达性，需要在边界设备上配置 `peer <ipv6> next-hop-local`，与 IPv4 场景的处理逻辑一致。

#### 3.3 路由注入方式

IPv6 路由进入 BGP4+ 的方式与 IPv4 对应：

- `network <ipv6-prefix> <prefix-length>`：精确宣告路由表中已存在的 IPv6 网段，可挂载 `route-policy` 修改属性；
- `import-route <protocol>`：引入静态、OSPFv3、IS-IS(IPv6) 或直连路由，需注意引入环路与路由策略过滤；
- MP-BGP 从其他对等体学习后按通告原则继续传递，IBGP 全互联或路由反射器（RR）机制同样适用，RR 的 `Originator_ID` 与 `Cluster_List` 防环在 IPv6 地址族下照常工作。

---

### 4. 与 IPv4 BGP 的异同总览

| 对比维度 | BGP-4（IPv4 单播） | BGP4+（IPv6 单播） |
|---|---|---|
| 协议定位 | 基础 BGP | MP-BGP 的 IPv6 单播地址族，非新协议 |
| 会话承载 | TCP 179，IPv4 地址 | TCP 179，IPv6 地址 |
| Router ID | 32 位点分十进制 | 同为 32 位点分十进制，与 IPv6 无关 |
| 路由载体 | `NEXT_HOP` + NLRI | `MP_REACH_NLRI` / `MP_UNREACH_NLRI` |
| AFI / SAFI | 1 / 1 | 2 / 1 |
| 地址族激活 | `ipv4-family unicast` 下 `peer enable` | `ipv6-family unicast` 下 `peer enable` |
| 路由表 | IPv4 BGP 路由表 | 独立 IPv6 BGP 路由表 |
| 路由优选规则 | 完整 11 条决策链 | 完全相同 |
| 路由策略工具 | filter-policy / route-policy / 前缀列表 / ACL6 | 同套工具，匹配用 IPv6 前缀列表与 ACL6 |
| 与对端兼容性 | — | 与仅支持 BGP-4 的设备仍可交互 IPv4 路由 |

---

### 5. 华为 VRP 配置速查

```text
# 全局使能 IPv6
ipv6

# 同一进程下建立 IPv4 与 IPv6 对等体
bgp 65001
 router-id 10.1.1.1
 peer 10.1.12.2 as-number 65002
 peer 2001:DB8:12::2 as-number 65002

 # IPv4 单播地址族
 ipv4-family unicast
  peer 10.1.12.2 enable
  network 10.1.1.1 255.255.255.255

 # IPv6 单播地址族（BGP4+）
 ipv6-family unicast
  peer 2001:DB8:12::2 enable
  network 2001:DB8:1::1 128
  # IBGP 场景若外部下一跳不可达：
  # peer 2001:DB8:12::2 next-hop-local
  # import-route ospfv3 1

# 验证
display bgp peer
display bgp ipv6 peer
display bgp ipv6 peer 2001:DB8:12::2 verbose
display bgp ipv6 routing-table
display bgp ipv6 routing-table 2001:DB8:2::2 128
```

配置要点：在 BGP 进程视图下声明的 `peer` 只是全局对等体定义，**必须在对应地址族视图下执行 `peer <address> enable` 才会真正交换该地址族的路由**；这是双栈部署中最常见的遗漏。宣告 IPv6 网段时使用前缀长度（如 128）而非反掩码。

---

### 6. 分层排障

| 故障现象 | 常见原因 | 排查与处置 |
|---|---|---|
| IPv6 对等体无法 Established | 只在 BGP 进程下定义 peer，未在 `ipv6-family unicast` 下 `enable`；IPv6 底层不可达；TCP 179 被过滤 | `display bgp ipv6 peer verbose` 查看状态与错误码，先验证 IPv6 连通性 |
| 对等体 Established 但无 IPv6 路由 | 未 `network` 宣告或宣告前缀不在本地 IPv6 路由表中；未 `import-route`；策略过滤 | 核对 `display ipv6 routing-table` 与 `display bgp ipv6 routing-table` |
| IBGP 路由表有条目但非最优 | EBGP 下一跳未改为本地；下一跳 LLA 与出接口未正确关联 | 配置 `peer next-hop-local`，检查下一跳可达性 |
| 双栈路由相互串扰 | 误把 IPv4 peer 在 IPv6 地址族下使能，或路由策略前缀列表类型用错 | 分别检查 `display bgp peer` 与 `display bgp ipv6 peer`，IPv6 匹配用 `ipv6-prefix` |
| 抓包看不到 `NEXT_HOP` 属性 | 属正常现象，IPv6 路由下一跳封装在 `MP_REACH_NLRI`（Type 14）中 | 核对 Update 报文的 Path Attributes 中 Type 14 字段 |
| 路由反射器下 IPv6 路由丢失 | RR 客户端关系仅在 IPv4 地址族配置，IPv6 地址族未配置 `reflect-client` | 在 `ipv6-family unicast` 下单独配置 RR 客户端 |
