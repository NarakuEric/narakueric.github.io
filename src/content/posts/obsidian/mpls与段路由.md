---
title: MPLS、MPLS TE 与 Segment Routing（SR-MPLS / SRv6）
pubDate: 2026-12-27
category: 华为 Datacom
tags: [理论笔记, 华为, OSPF, BGP, IS-IS, VLAN, MPLS, LDP]
type: note
noteKind: theory
series: Huawei-Datacom/Theory
source: "https://github.com/NarakuEric/narakueric.github.io/blob/main/src/content/posts/obsidian/mpls与段路由.md"
---

### MPLS 与 MPLS VPN

#### 1. 协议定位与演进背景

##### 1.1 出现动因

传统 IP 转发依赖每一跳对目的地址做最长前缀匹配，在路由表规模迅速膨胀的年代，查表性能成为瓶颈。MPLS（Multiprotocol Label Switching，多协议标签交换）在二层与三层之间插入一个短而定长的标签头部，让中间节点只需依据标签做精确匹配与交换，不需重复进行复杂的 IP 路由查找。所谓「多协议」，是指其标签转发机制可服务于 IPv4、IPv6、IPX、CLNP 等多种网络层协议，并位于数据链路层与网络层之间。

虽然硬件转发性能后来大幅提升，MPLS 在快速查表上的原始优势已不再突出，但它为无连接的 IP 网络引入了面向连接的控制平面，从而支持显式路径、流量工程与 VPN 隔离，在运营商骨干与企业广域承载网中长期占据核心地位。

##### 1.2 核心思想

MPLS 把「路由决策」与「数据转发」分离：控制平面利用 IP 路由协议与标签分发协议预先建立好标签交换路径（LSP），转发平面沿 LSP 按标签执行简单操作。这种「一次分类、沿途标签交换」的模型，使网络能够在不改动客户 IP 地址规划的前提下承载隔离的私网业务，也成为后来 MPLS VPN、MPLS TE 与 SR-MPLS 的基础。

---
#### 2. 体系结构与核心术语

##### 2.1 设备角色与域

| 术语 | 含义 |
|---|---|
| MPLS Domain | 一系列连续运行 MPLS 的设备构成的区域 |
| LSR（Label Switching Router） | 支持 MPLS 转发的路由器或交换机 |
| LER（Label Edge Router） | 位于 MPLS 域边缘、连接其他网络的 LSR |
| Core LSR | MPLS 域内部的 LSR |
| Ingress / Transit / Egress LSR | 按对报文的处理分工：入站压标签、中转交换标签、出站弹标签 |

##### 2.2 FEC 与 LSP

- **FEC（Forwarding Equivalence Class，转发等价类）**：一组在转发过程中被网络节点以相同方式处理的数据流集合。最常见划分依据是目的 IP 地址匹配同一条 IP 路由，也可基于 DSCP 等特征。同一 FEC 的报文在入站被归入同一条 LSP，**标签通常与 FEC 一一对应**；
- **LSP（Label Switched Path，标签交换路径）**：某 FEC 的报文穿越 MPLS 域所经过的路径，由入站、若干中转与出站 LSR 有序组成。LSP 是**单向**的，双向通信需建立两条方向相反的 LSP；必须在数据转发前建立完成。同一 FEC 从不同 Ingress 进入时对应不同 LSP。

##### 2.3 上游与下游

上、下游按**数据转发方向**定义：标签报文从上游发出、被下游接收处理。对于去往某目的网段的 LSP，离目的地更近、负责为该 FEC 分配并通告标签的一方是下游。标签绑定的决定权在下游，上游使用的出站标签必须等于下游通告的入站标签，这是 LSP 拼接一致性的基本原则。

##### 2.4 控制平面与转发平面

| 平面 | 核心表项 | 生成来源 | 职责 |
|---|---|---|---|
| 控制平面 | **RIB**（路由信息表） | IGP、静态、直连 | 选择最佳 IP 路由 |
| | **LIB**（标签信息表） | LDP、RSVP-TE、MP-BGP 或静态 | 管理 FEC 与标签的绑定关系 |
| 转发平面 | **FIB**（转发信息表） | 由 RIB 衍生 | 指导普通 IP 报文转发 |
| | **LFIB**（标签转发信息表） | 由 LIB 与路由/隧道信息生成 | 指导 MPLS 标签报文转发 |

两平面通过 **Tunnel ID** 关联：系统给每条隧道分配 32 位本地有效的 Tunnel ID，FIB、ILM、NHLFE 表项借它串联，使上层应用（如 VPN、路由管理）获得统一隧道接口。

---
#### 3. 标签格式与标签栈

##### 3.1 MPLS 标签头部（32 bit）

MPLS 头部插入在二层帧头与 IP 头部之间，封装 MPLS 时以太网 Type 字段为 `0x8847`，PPP 的 Protocol 字段为 `0x8281`。

| 字段 | 长度 | 作用 |
|---|---|---|
| Label | 20 bit | 标签值，标识 FEC，仅具本地意义 |
| EXP / TC | 3 bit | 早期称实验字段，RFC 5462 重定义为 Traffic Class，主要用于 CoS/QoS |
| S（Bottom of Stack） | 1 bit | 栈底标志：1 表示本标签为最后一层，0 表示后面还有标签 |
| TTL | 8 bit | 防止标签报文环路无限转发，语义同 IP TTL |

##### 3.2 标签空间划分

| 标签值范围 | 用途 |
|---|---|
| 0～15 | 特殊标签，如 0 = IPv4 显式空标签，3 = 隐式空标签 |
| 16～1023 | 静态 LSP、静态 CR-LSP 的共享标签空间 |
| 1024～1048575 | LDP、RSVP-TE、MP-BGP 等动态信令协议使用，各协议空间独立连续 |

标签只在相邻 LSR 之间有意义，因此每台设备都可使用完整的标签空间，不同设备为同一 FEC 分配的标签值可以相同也可以不同。

##### 3.3 标签栈

MPLS 支持嵌套多层标签，形成**标签栈**。靠近二层头部的为栈顶（S=0），靠近 IP 头部的为栈底（S=1）。在 BGP/MPLS IP VPN 中，内层（栈底）标签区分私网 VPN，外层（栈顶）标签承载公网隧道，P 设备只处理外层标签，PE 负责内层标签。

---
#### 4. 标签操作与完整转发流程

![MPLS-标签栈与LSP转发](/notes/images/MPLS-%E6%A0%87%E7%AD%BE%E6%A0%88%E4%B8%8ELSP%E8%BD%AC%E5%8F%91.png)

##### 4.1 三种标签操作

| 操作 | 发生位置 | 含义 |
|---|---|---|
| **Push** | Ingress LSR（或需嵌套隧道的中间节点） | 在二层与 IP 之间插入新标签，或在新标签栈顶再压一层 |
| **Swap** | Transit LSR | 按标签转发表用下游分配的标签替换栈顶标签 |
| **Pop** | Egress 或倒数第二跳 | 剥离栈顶标签；若 S=1 则按内层 IP 转发，若 S=0 则继续按下一层标签处理 |

##### 4.2 三类关键转发表项

- **FTN（FEC-to-NHLFE）**：仅存在于 Ingress，把 FEC 映射到 NHLFE，供进入 MPLS 域的 IP 报文使用；
- **NHLFE（Next Hop Label Forwarding Entry）**：存在于 Ingress 与 Transit，记录 Tunnel ID、出接口、下一跳、出标签及标签操作；
- **ILM（Incoming Label Map）**：存在于 Transit 与 Egress，按入标签映射到 Tunnel ID 与转发动作。

##### 4.3 逐跳转发流程

1. **Ingress**：查 FIB 表，若目的对应的 Tunnel ID 为 `0x0` 则按普通 IP 转发；若非 0，则通过 Tunnel ID 关联 FTN/NHLFE，执行 Push 压入出站标签并发出；
2. **Transit**：按报文栈顶标签查 ILM 得到 Tunnel ID，再关联 NHLFE，执行 Swap 替换栈顶标签并转发；
3. **Egress**：按入标签查 ILM 得到操作为 Pop，剥离标签后根据下一层头部（S=1 时为 IP 头）继续转发。

**LSP 建立原则**：FEC 对应路由必须存在于 LSR 的 IP 路由表中，否则标签转发表项不生效；上游出标签必须等于下游入标签，逐跳拼接形成完整 LSP。由于标签转发表决定了转发动作，建立标签转发表的过程本质上就是建立 LSP。

---
#### 5. LSP 的建立方式

| 方式 | 建立机制 | 特点与适用 |
|---|---|---|
| 静态 LSP | 手工为各节点指定入/出标签，前一节点出标签 = 下一节点入标签 | 不交互控制报文、资源消耗小，但无法随拓扑变化调整，仅适合简单稳定小型网络；各节点无法感知整条 LSP，属于本地概念 |
| 动态 LSP | 由标签分发协议自动分配标签并建立 | 可随拓扑变化动态调整；主要信令包括 **LDP**（标签分发协议，最常用）、**RSVP-TE**（支持带宽预留、链路颜色、显式路径的约束路由）、**MP-BGP**（为 VPN 私网路由与跨域标签路由分配标签） |

---
#### 6. LDP 协议基础

##### 6.1 定位与基本术语

LDP（Label Distribution Protocol）是 MPLS 的控制协议，负责 FEC 分类、标签分配以及 LSP 的建立与维护。其工作分为两步：LSR 之间建立 LDP 会话；在会话上交换 FEC 与标签的绑定信息。

- **LDP 邻接体（Adjacency）**：两台 LSR 交互 Hello 之后形成；
- **LDP 会话（Session）**：在邻接体基础上通过 TCP 建立，双方成为 LDP 对等体。直连设备间为**本地 LDP 会话**，非直连设备间可通过扩展发现建立**远程 LDP 会话**；
- **LDP ID**：48 bit，由 32 bit LSR ID + 16 bit 标签空间标识构成，写作 `LSR ID:Label Space ID`（如 `2.2.2.2:0`）；标识为 0 表示基于设备/平台的标签空间，非 0 表示基于接口的标签空间。华为设备采用基于平台的标签空间。

##### 6.2 消息类型与承载

| 消息类别 | 代表消息 | 传输层 | 功能 |
|---|---|---|---|
| Discovery（发现） | Hello | UDP 646 | 宣告本 LSR 存在、发现邻居，携带传输地址 |
| Session（会话） | Initialization、Keepalive | TCP 646 | 建立、维护、终止 LDP 会话 |
| Advertisement（通告） | Label Mapping、Label Request、Label Withdraw、Label Release | TCP 646 | 生成、变更与删除 FEC-标签绑定 |
| Notification（通知） | Notification | TCP 646 | 报告告警与错误 |

LDP 通用头部长 10 字节，含 Version（当前为 1）、PDU Length 与 LDP Identifier（6 字节，即 LDP ID）。消息头中的 U 位决定对未知消息的处理：U=0 时向发送方回送通知，U=1 时忽略。

---
#### 7. LDP 会话建立与状态机

##### 7.1 发现与传输地址

直连邻居通过 UDP 向 `224.0.0.2:646` 发送 Hello，报文中携带各自的**传输地址**（通常是 LSR ID/Loopback 地址）。双方必须拥有到对端传输地址的 IP 路由，才能基于该地址完成 TCP 三次握手。传输地址大的一方成为会话主动方。

##### 7.2 五个会话状态

| 状态 | 行为与迁移 |
|---|---|
| Non-Existent | 初始状态，互发 Hello 并选举主动方；TCP 建立成功后转 Initialized |
| Initialized | 主动方发送 Initialization 转 OpenSent；被动方等待对方 Initialization，接受后回送 Initialization + Keepalive 转 OpenRec |
| OpenSent | 主动方等待被动方的 Initialization；接受参数后发送 Keepalive 转 Operational |
| OpenRec | 等待对方 Keepalive；收到后转 Operational |
| Operational | 会话建立成功，可交换标签映射等通告消息 |

Initialization 协商的参数包括 LDP 版本、标签分发方式、Keepalive 保持定时器、最大 PDU 长度与标签空间。任何状态收到致命错误或 Keepalive 超时均回退 Non-Existent。可用 LDP 对等体信息 查看 PeerID、TransportAddress 与会话角色（Active/Passive），LDP 会话信息 查看 Status（Operational 为正常）、LAM（标签发布模式）等。

---
#### 8. LDP 标签发布与管理机制

LDP 通过三个维度决定标签如何分配与保存。**华为设备缺省组合为：DU + Ordered + Liberal**。

##### 8.1 标签发布方式（Advertisement Mode）

| 模式 | 含义 | 特点 |
|---|---|---|
| **DU（Downstream Unsolicited，下游自主，缺省）** | 下游无需上游请求即可主动为 FEC 分配并向上游通告标签映射 | 收敛快，LDP 缺省向所有对等体分发 |
| **DoD（Downstream on Demand，下游按需）** | 只有收到上游 Label Request 后下游才分配并通告 | 标签用量少，常与 Conservative 保持方式配合用于标签资源受限场景 |

##### 8.2 标签分配控制方式（Distribution Control Mode）

| 模式 | 含义 |
|---|---|
| **Ordered（有序，缺省）** | LSR 只有已经获得该 FEC 下一跳的标签映射，或自己就是 Egress 节点时，才向上游发布标签；LSP 从出口逐跳向入口建立，避免上游提前使用无效标签 |
| **Independent（独立）** | LSR 可自主为 FEC 分配并通告标签，无需等待下游标签；建立更快但可能形成局部黑洞 |

##### 8.3 标签保持方式（Retention Mode）

| 模式 | 含义 | 权衡 |
|---|---|---|
| **Liberal（自由，缺省）** | 无论邻居是否为去往该 FEC 的下一跳，都保留其标签映射 | 路由切换时可直接启用备用邻居标签、快速重建 LSP，代价是占用更多标签与内存 |
| **Conservative（保守）** | 只保留来自 IP 路由表下一跳邻居的标签映射，丢弃其余 | 节省标签资源，但下一跳变化时需重新请求与收敛，速度较慢 |

##### 8.4 标签分发触发与工作过程

缺省情况下，华为设备仅根据 **32 位主机路由**触发 LDP 建立 LSP，可通过 LSP 触发策略决定哪些路由建立 LSP（全部路由、主机路由、指定前缀或不触发）；若对全部路由建 LSP，会使 LSP 数量庞大、标签资源消耗与收敛变慢，一般不推荐。BGP 路由也可触发 LDP LSP（如 BGP 路由触发 LDP 的场景），但需另行配置。

完整工作逻辑可概括为：IGP 先建立路由表与 FIB → LDP 按策略为路由前缀分配标签 → 经会话把标签映射通告给邻居 → 设备把本地标签与邻居通告的标签关联出接口、下一跳形成标签转发表 → 转发标签报文时，**出站标签总取自路由表中到达该目的网络的下一跳（下游）邻居所通告的值**。

---
#### 9. PHP 与空标签机制

##### 9.1 次末跳弹出（PHP）

若 Egress 节点仍需先查标签表再查 IP 表，会做两次查找。PHP（Penultimate Hop Popping）让 Egress 为本地直连 FEC 分配特殊标签 **3（隐式空标签，Implicit NULL）** 并通告给倒数第二跳；倒数第二跳发现出标签为 3 时直接弹出栈顶标签，把报文交给 Egress，使 Egress 只需一次 IP 查表即可转发。

##### 9.2 隐式空、显式空与 QoS

PHP 弹出标签的同时会连带丢失标签中的 EXP/TC 优先级字段，在部署 MPLS QoS 时会影响服务质量。为此可调整标签发布方式以选择合适的空标签处理：

| 参数 | 分配给倒数第二跳的标签 | 效果 |
|---|---|---|
| `implicit-null`（缺省） | 3（隐式空） | 倒数第二跳弹出标签，Egress 直接 IP 转发；但丢失 QoS 信息 |
| `explicit-null` | 0（显式空） | 倒数第二跳不弹出标签，以标签 0 转发，保留 EXP/TC；Egress 收到后直接弹出标签，无需查 ILM |
| `non-null` | 正常标签（≥16） | Egress 按普通标签报文处理，需查 ILM 后再弹出 |

---
#### 10. MPLS VPN 总体架构

##### 10.1 定义与角色

BGP/MPLS IP VPN（简称 MPLS VPN）由运营商搭建，**用 BGP 在骨干网发布 VPN 路由、用 MPLS 在骨干网转发 VPN 报文**，属于典型的 L3VPN。

| 角色 | 职责 |
|---|---|
| **CE（Customer Edge）** | 用户网络边缘设备，与运营商直连；通常不感知 VPN、不需要支持 MPLS |
| **PE（Provider Edge）** | 运营商边缘路由器，与 CE 直连；**VPN 的所有处理都发生在 PE 上**，对性能要求最高 |
| **P（Provider）** | 运营商骨干路由器，不直连 CE；只具备基本 MPLS 转发能力，**不维护任何 VPN 路由** |
| **站点（Site）** | 相互之间具备 IP 连通性且无需经运营商网络的一组 IP 系统，按拓扑而非地理位置划分 |

##### 10.2 技术组合与价值

MPLS VPN 并非单一协议，而是多种技术的协同：**VRF** 负责在 PE 上隔离不同用户的路由表；**RD/RT** 负责在 PE 间区分与分发私网路由；**MP-BGP** 负责在 PE 之间传递 VPNv4 路由与私网标签；**LDP**（或 SR-MPLS）负责构建 PE 之间的公网隧道；**静态/IGP/BGP** 负责 PE 与 CE 之间的路由交换。

对客户而言，无需部署和维护 VPN，且专网具备一定安全性；对运营商而言，支持重叠地址空间、组网灵活、扩展性好，并可结合 MPLS TE 调配资源。

##### 10.3 典型组网模型

| 模型 | 访问关系 |
|---|---|
| **Intranet** | 同一 VPN 内站点全互通，不同 VPN 隔离，最常见 |
| **Extranet** | 一个 VPN 的部分站点资源开放给其他 VPN 访问，通过 RT 交叉控制 |
| **Hub&Spoke** | Spoke 站点互通必须经 Hub 站点集中管控；Hub-PE 通常使用两个 VPN 实例（VPN_in 接收 Spoke、VPN_out 发布给 Spoke）并配合不同 RT |

---
#### 11. VRF、RD、RT 与地址隔离

##### 11.1 VRF：本地隔离

VRF（Virtual Routing and Forwarding，VPN 实例）在 PE 上为每个 VPN 维护独立的路由转发表，使不同客户即使使用完全相同的私网地址段（如 `192.168.1.0/24`）也不会冲突。接口通过 接口绑定 VPN 实例 绑定到指定实例。但 VRF 只是**本地概念**，无法随路由传递到远端 PE。

##### 11.2 RD 与 VPNv4 地址

RD（Route Distinguisher，路由标识符）长 8 字节，常见格式为 `AS号:自定义编号`（如 `100:1`）或 `IPv4地址:自定义编号`（如 `172.1.1.1:1`），需全局唯一。PE 把 CE 学来的 IPv4 前缀加上 RD，构成 12 字节的 **VPN-IPv4（VPNv4）地址**，从而在 MP-BGP 中唯一区分不同客户的重叠地址。RD 只用于区分路由，不决定路由导入哪个 VPN 实例。

##### 11.3 RT：控制路由的发布与接收

RT（Route Target，又称 VPN Target）是 BGP 扩展团体属性，格式与 RD 一致，分两类：

- **Export Target（ERT）**：PE 把本地站点路由转为 VPNv4 发布时附带的标记；
- **Import Target（IRT）**：对端 PE 收到 VPNv4 路由后，用其 ERT 与本地各 VPN 实例的 IRT 匹配，匹配成功才把路由导入该实例。

通过 ERT/IRT 的组合可灵活实现 Intranet、Extranet 与 Hub&Spoke。路由导入后 PE 剥除 RD，还原为 IPv4 路由通告给 CE。

##### 11.4 私网路由交叉与隧道迭代

PE 收到 VPNv4 路由后，先按 RT 与本地 VPN 实例做**私网路由交叉**（此步不做优选、也不检查公网隧道是否存在）；随后进行**隧道迭代**，即检查该私网路由的下一跳（通常为对端 PE 的 Loopback/更新源）是否存在可用的公网 LSP，只有迭代成功的路由才能用于指导转发。

---
#### 12. MPLS VPN 控制平面路由交互

以 CE1 → PE1 → PE2 → CE2 为例，完整路由发布过程包含六个环节：

1. **CE1 → PE1**：通过静态路由、OSPF、IS-IS 或 EBGP 交换标准 IPv4 路由，PE1 将其存入对应 VPN 实例路由表；
2. **IPv4 → VPNv4**：PE1 把该 IPv4 前缀加上本实例 RD 构成 VPNv4 路由，并附带 ERT 与 MP-BGP 分配的私网标签；
3. **PE1 → PE2**：通过 MP-IBGP（通常基于双方 32 位 Loopback 建立邻居）的 Update 报文携带 `MP_REACH_NLRI`（含 VPNv4 前缀、下一跳与标签）及 RT 扩展团体属性传递；
4. **PE2 路由交叉**：按 RT 将 VPNv4 路由导入对应 VPN 实例；
5. **隧道迭代**：确认到 PE1 下一跳有公网 LSP；
6. **PE2 → CE2**：剥除 RD 还原为 IPv4 路由，通过 PE-CE 协议通告给 CE2。

**私网标签分配方式**有两种：

- **基于路由分配**（one label per route）：每条 VPN 路由分配一个标签，隔离精细但 ILM 表项多，对设备容量要求高；
- **基于 VPN 实例分配**：整个实例共享一个标签，节约标签与表项资源，华为设备常采用该方式（为去往对端 PE 的路由分配实例标签）。

---
#### 13. MPLS VPN 数据平面双层标签转发

![MPLS-VPN双层标签转发](/notes/images/MPLS-VPN%E5%8F%8C%E5%B1%82%E6%A0%87%E7%AD%BE%E8%BD%AC%E5%8F%91.png)

VPN 报文在公网中携带两层标签：**内层（私网）标签**由 MP-BGP 为 VPN 路由分配，供对端 PE 判定数据所属 VPN；**外层（公网）标签**由 LDP（或 SR-MPLS）为到对端 PE 的隧道分配，供 P 设备沿公网 LSP 转发。P 设备既无 VPN 路由，也只看外层标签。

转发步骤（以 Site2 访问 Site1 的 `192.168.1.0/24` 为例）：

1. CE3 发出普通 IPv4 报文；
2. PE2 根据入接口确定 VPN 实例，查该实例转发表匹配目的前缀，压入内层私网标签 I-L；
3. 按私网路由下一跳迭代到 Tunnel ID，再压入外层公网标签 O-L1，发往 P；
4. P 设备仅交换外层标签（O-L1 → O-L2），内层标签保持不变，直至到达 PE1；
5. PE1 剥离外层标签，按内层标签定位对应 VPN 实例与出接口，剥离内层标签后以纯 IPv4 报文发给 CE1；
6. CE1 按常规 IP 转发处理。

这一「控制面 MP-BGP 传路由与私网标签、LDP 建公网隧道；数据面双层标签」的分工，是 MPLS VPN 的核心范式。

---
#### 14. PE-CE 对接与 OSPF 扩展

##### 14.1 PE-CE 协议选择

PE 与 CE 之间可运行静态路由、OSPF、IS-IS 或 BGP，交互的都是标准 IPv4 路由。

- **EBGP 对接**：PE 上进入 VPN 实例 IPv4 地址族 把 CE 设为私网对等体；CE 侧为普通 BGP 配置，无需支持 VRF。若两个站点 CE 使用相同 AS 号，EBGP 会因 AS_Path 重复丢弃路由，可在 PE 上配置 AS 号替换 用本地 AS 替换站点 AS；但 CE 多归属时该操作可能引发环路，需配合 **SoO（Site of Origin）** 属性防护；
- **OSPF 对接**：PE 上必须创建与 VPN 实例绑定的 OSPF 进程，并在 OSPF 与 BGP 之间双向引入路由。

##### 14.2 OSPF VPN 扩展与防环

把 OSPF 引入 BGP 再在远端 PE 回引入 OSPF，会产生特殊环路与选路问题，OSPF 为此做了多项 VPN 扩展：

| 扩展 | 作用 |
|---|---|
| **Domain ID** | 标识 OSPF 域，区分引入的 VPN 路由是否来自同一 OSPF 域，用于路由类型判断 |
| **DN（Down）位** | 置于 Type 3 LSA 中，PE 收到 DN 位置位的 LSA 时不用于路由计算，防止 3 类 LSA 引发的环路 |
| **VPN Route Tag** | PE 由 BGP 私网路由生成 Type 5/7 LSA 时携带，基于 BGP AS 号计算（可 `route-tag` 手工设定）；PE 发现 LSA 中标记与本地一致则忽略，防止外部路由环路 |
| **BGP 扩展团体 Route Type** | 携带原 OSPF 路由的区域号与类型（1/2 区域内、3 区域间、5 外部、7 NSSA），便于对端 PE 还原正确的 LSA 类型 |
| **sham link** | 当同一站点通过两条路径（含骨干）与 PE 相连时，用于让 OSPF 正确选择域内路由而非经 BGP 的域间路径 |

典型环路成因：缺省 OSPF 路由优先级高于 IBGP，PE3 可能优选经 CE2 学来的 OSPF 路由并再发布给 PE1，导致路由回环与反复震荡。DN 位、VPN Route Tag 与 Domain ID 共同切断这类环路。

##### 14.3 Hub&Spoke 的路由震荡隐患

在 Hub&Spoke 中若 Hub-PE 经 IGP 把路由注入 VPN_out 再发布给 Spoke-PE，由于 IGP 路由不携带 AS_Path，Spoke-PE 可能认为从 Hub 回来的路由优于从 Spoke-CE 直连学到的路由，引发撤销与重新发布的持续震荡。工程上通常通过 PE-CE 协议组合选择（如全 EBGP 或合理 RT 规划）规避。

---
#### 15. 跨域 MPLS L3VPN：Option A/B/C

##### 15.1 跨域问题的本质

不同 AS 之间缺省不运行 LDP，无法建立跨越 AS 的外层公网隧道；PE 之间也没有共同 IGP，无法直接建立 MP-IBGP 邻居传递 VPNv4 路由。RFC 2547 给出三种解决思路，对应三种跨域方案。

##### 15.2 方案对比

| 维度 | Option A（VRF-to-VRF） | Option B（MP-EBGP 标签 VPNv4） | Option C（多跳 MP-EBGP） |
|---|---|---|---|
| 路由交换位置 | ASBR 之间交换 **IPv4** 路由，双方把对方视作 CE | ASBR 之间经 **MP-EBGP** 交换带标签的 **VPNv4** 路由 | **PE 之间（或 RR 之间）**经多跳 MP-EBGP 直接交换 VPNv4 路由 |
| ASBR 角色 | 同时是 PE，为每个 VPN 创建实例与专用接口（可为子接口） | 维护并扩散 VPNv4 路由，不维护每 VPN 实例与接口 | 不维护也不通告 VPNv4 路由，只发布带标签的 PE/Loopback 路由 |
| 数据面标签 | ASBR 间为纯 IP 转发；两侧各自两层标签 | ASBR 间只带一层私网标签，域内两层 | 可形成端到端 BGP LSP；方案一常用三层标签（VPN + BGP + LDP），方案二可减为两层 |
| RR 支持 | 不涉及 | 建议部署独立 RR，PE 与 ASBR 只与 RR 建 MP-BGP，RR 只反射路由不转发数据 | 本端 PE 与本端 RR 建 VPNv4 邻居、两端 RR 互联，RR 不转发数据 |
| 优点 | 配置最简单，ASBR 不需运行 MPLS | 不受互连链路数限制，流量经 ASBR 可控性较好 | ASBR 负担小，适合跨越多个 AS 的大型骨干 |
| 缺点 | 可扩展性差，每 VPN 需接口，ASBR VPNv4 路由量大，中间域受影响大 | VPN 路由集中在 ASBR，易成瓶颈，通常要求 ASBR 专职控制面 | 需维护端到端 BGP LSP，管理与排障复杂度高 |

**选型建议**：跨域 VPN 数量很少时优先考虑 Option A；中大型跨域且流量需经 ASBR 集中管控时选 Option B；跨越多个 AS、追求骨干可扩展性时选 Option C。HCIE 广域承载网材料中亦指出，Option A 适合小型跨域，Option B 适合中大型，Option C 适合多 AS 端到端场景。

---
#### 16. 分层排障与典型故障

遵循「IGP 可达 → MPLS/LDP 会话 → LSP 建立 → VPN 路由交叉与迭代 → 数据转发」的顺序排查。

| 现象 | 排查方向 |
|---|---|
| LDP 会话无法建立 | 未配置 LSR ID、接口未使能 MPLS/LDP、到对端传输地址无路由、Transport Address 不可达、认证或 Hello 参数不匹配 |
| LDP 会话 Operational 但无 LSP | LSP 触发策略未覆盖该前缀、路由非下一跳通告、Ordered 模式下下游未分配标签、LIB 中无有效绑定 |
| 路由表有私网路由但不可达 | **隧道迭代失败**（到对端 PE 的公网 LSP 缺失）、RT 导入/导出不匹配、RD 冲突、内层标签未分配 |
| 同一 VPN 不同站点无法互通 | PE-CE 协议配置错误、RT 交叉关系错误、PE 间 MP-IBGP 未建立、跨域方案参数不一致 |
| 重叠地址客户路由串扰 | VRF 绑定错误、RD 不唯一、RT 规划交叉过宽 |
| PE-CE 运行 EBGP 学不到路由 | 两端 CE 站点 AS 号相同导致 AS_Path 防环丢弃，需 AS 号替换；多归属时配合 SoO |
| PE-CE 运行 OSPF 出现路由震荡 | 检查 Domain ID、DN 位、VPN Route Tag 是否生效，以及 Hub&Spoke 中 IGP 引入导致的 AS_Path 为空问题 |
| MPLS QoS 优先级丢失 | 缺省 PHP 弹出标签丢失 EXP/TC，改为 显式空标签发布 |
| 跨域流量中断 | Option A 为每个 VPN 的接口/VRF 未对应；Option B 的 ASBR 未重分发标签 VPNv4；Option C 的端到端 BGP LSP 未建立或 RR 反射异常 |

辅助命令包括 LDP 会话信息、LDP 对等体信息、LSP 转发表、VPNv4 路由详情、相关状态与统计信息 与 相关状态与统计信息。

---

### MPLS TE

#### 17. 流量工程的产生与设计目标

##### 17.1 最短路径转发的局限

传统 IP 网络由 IGP 按链路开销计算最短路径，所有去往同一目的地的流量都沿同一条最短路转发，丝毫不在意链路实际带宽与负载。结果是热点路径拥塞而冗余链路长期空闲，语音、视频、金融专线等关键业务无法获得确定的带宽与路径保障。网络工程是「按需求新建网络」，而**流量工程（Traffic Engineering）**是在既有网络上通过动态监控流量、设备负载与资源约束，把不同业务合理分配到不同路径上，实现「缓堵保畅」。

##### 17.2 MPLS TE 的定位

MPLS TE（MPLS Traffic Engineering）在 MPLS 转发面上叠加约束计算与资源预留：建立**基于约束的 LSP（CR-LSP）**，把满足带宽、路径、亲和属性等条件的 LSP 捆绑为虚拟的 MPLS TE 隧道，再把特定流量引入隧道转发。1999 年 RFC 2702 奠定了其需求框架，主要价值包括：

| 能力 | 说明 |
|---|---|
| 路径规划 | 通过显式路径指定必须经过或避开的节点，摆脱纯最短路约束 |
| 带宽保证 | 沿路径逐跳预留带宽，为关键业务提供端到端 QoS 保障 |
| 流量调优 | 按业务特征把流量分担至空闲链路，提升全网资源利用率 |
| 故障保护 | 提供端到端备份路径与局部快速重路由（FRR），缩短中断时间 |
| 优先级与抢占 | 高优先级业务可抢占低优先级隧道的预留资源 |

主流实现为 **RSVP-TE**（RFC 3209 扩展），CR-LDP 虽较简单但基本未在现网部署。

---
#### 18. 四大功能组件与实现流程

MPLS TE 的运行由四个组件串联完成：

1. **信息发布组件**：扩展 OSPF-TE / IS-IS-TE 泛洪链路状态、TE Metric、带宽、管理组与 SRLG，在头节点生成独立的 **TEDB（流量工程数据库）**；
2. **路径计算组件**：头节点基于 TEDB 运行 **CSPF（约束最短路径优先）**，先裁剪不满足约束的链路，再计算满足约束的最短路径；
3. **路径建立组件**：通过 **RSVP-TE** 沿计算出的路径逐跳检查并预留资源、分发标签，建立 CR-LSP；
4. **报文转发组件**：采用静态路由、自动路由、策略路由或隧道策略把业务流量引入 TE 隧道，此后按 MPLS 标签转发。

**TEDB 与 LSDB 的区别**：两者来源相同（均为 IGP 泛洪产物），但内容上 TEDB 额外包含带宽、颜色、SRLG 等 TE 属性；功能上 LSDB 服务于 IGP 最短路径计算，TEDB 服务于 CR-LSP 约束路径计算，二者是相互独立的数据库。

---
#### 19. 信息发布：TE 属性与泛洪

| 属性 | 作用 |
|---|---|
| 链路状态信息 | 接口 IP、链路类型、IGP Cost 等基础信息 |
| TE Metric | 独立于 IGP Metric 的流量工程度量，缺省采用 IGP Metric；一旦使能 TE Metric，IGP Metric 在 TE 算路中失效；配置在隧道入口，仅影响本地选路 |
| 带宽信息 | 最大可预留带宽（Maximum Reservable Bandwidth）、BC（带宽约束）与 CT（Class Type）；DS-TE 将带宽划分为最多 8 个 CT0～CT7 与对应 BC0～BC7，非 DS-TE 场景使用 CT0 与 BC0 |
| 管理组（链路颜色） | 32 bit 属性向量，由管理员按需赋予链路含义（带宽等级、时延、业务类型等），随 IGP-TE 泛洪 |
| 亲和属性与掩码 | 隧道侧 32 bit 期望属性向量及掩码，掩码为 0 的位不限制链路管理组；掩码为 1 的位若亲和属性为 0 则链路管理组也须为 0，亲和属性为 1 则链路管理组至少有一位为 1 |
| SRLG | 共享风险链路组，共享同一物理资源（如同一光缆）的链路集合，组内链路同时失效，用于避免主备路径落在同一风险域 |

TE 信息的泛洪在 IGP 本身状态变化、链路生效/失效、链路属性（Cost、管理组等）变化，以及带宽变化超过阈值时触发；为避免大量隧道批量建立时频繁泛洪，链路带宽变化支持按**泛洪阈值**（如 10%）触发。IS-IS 使用 TE Metric 需要 Wide Metric（TLV 135，度量范围扩展至 24 bit），而 Narrow Metric 仅 6 bit（0～63）难以满足大型 TE 需求。

---
#### 20. 路径计算：CSPF 与显式路径

##### 20.1 CSPF 算法过程

CSPF 只在 **LSP 头节点**运行，与每台路由器都跑 SPF 的 IGP 不同：

1. 按隧道属性（带宽、亲和属性、SRLG 等）对 TEDB 中的链路进行**裁剪**，删除不满足约束的链路与节点；
2. 在裁剪后的拓扑上运行 SPF 算法，求出到目的节点的最短路径；
3. 若存在多条等价路径，进行**最高仲裁（tie-breaking）**：`Most-fill` 选已用带宽/最大可预留带宽比值最大的链路以收拢流量、`Least-fill` 选比值最小的链路以均衡负载、`Random` 随机选取使 LSP 分布均匀（缺省）；Most-fill/Least-fill 仅在两条链路利用率差超过 10% 时生效，否则退化为 Random。

##### 20.2 显式路径

显式路径（Explicit Path）由用户手工指定 LSP 必经或避开的节点，是 MPLS TE 可运营性的核心：

- **严格下一跳（strict）**：相邻两节点必须直连，路径完全固定，通过 ERO（Explicit Route Object）携带；
- **松散下一跳（loose）**：两节点之间允许经过其他路由器，只约束必经点；
- 两者可混合使用，并结合 Include/Exclude 控制经过或绕开特定节点。

---
#### 21. 路径建立：RSVP-TE 与 CR-LSP

##### 21.1 RSVP-TE 消息与软状态

RSVP-TE 是**软状态信令协议**，通过消息定时刷新维持节点上的资源预留状态（PSB 路径状态块与 RSB 预留状态块）：

| 消息 | 方向与用途 |
|---|---|
| Path | 由 Ingress 向下游发送，携带 ERO、带宽、优先级等，沿途创建 PSB 并记录路径信息 |
| Resv | 由 Egress 逆向返回，携带分配的标签与资源预留信息，沿途创建 RSB 完成资源预留 |
| PathErr / ResvErr | 分别向上游 / 下游通告处理错误 |
| PathTear / ResvTear | 拆除路径状态与预留资源 |

扩展对象包括 `Label_Request`、`Label`、`Explicit_Route (ERO)`、`Record_Route (RRO，记录实际途经 LSR 用于防环与诊断)`、`Session_Attribute`（建立/保持优先级、预留风格、亲和属性、FRR 请求等）、`Sender_Template`、`Filter_Spec`、`Session`、`Flowspec` 等。支持 DoD（下游按需）标签分配与 **Make Before Break**（先建新隧道、流量切换后再拆旧隧道），避免抢占或重优化时丢包。

##### 21.2 隧道会话与双向性

RSVP 会话由五元组 `{Sender Address, LSP ID, Endpoint Address, Tunnel ID, Extended Tunnel ID}` 唯一标识。资源预留风格中 **SE（Share Explicit）** 允许除 LSP ID 外五元组基本一致的多个 LSP 共享同一会话的带宽资源，这是 MBB 中重合链路不重复占带宽的基础；**FF（Fixed Filter）** 则为每条 LSP 独立预留。

MPLS TE Tunnel 是**单向的**，双向互访需建立两条方向相反的隧道。若两条独立隧道互不相干，一端倒换无法及时通知另一端，因此可部署**双向关联 LSP**（通过 Tunnel ID 与 Ingress LSR ID 将正反 LSP 首尾绑定，一端故障可通知另一端同步倒换）或**静态双向共路 LSP**（手工配置正反标签与带宽，两方向转发表互相感知，两个方向均满足才 Up，时延与抖动更一致）。

---
#### 22. 流量引入 TE 隧道

TE 隧道建立后不像 LDP LSP 那样自动承载流量，必须显式引流：

| 方式 | 机制 | 适用场景 |
|---|---|---|
| 静态路由 | 把静态路由出接口或下一跳指向 TE Tunnel 接口，支持递归静态路由 | 少量精确目的网段，配置简单但工作量大 |
| 自动路由（Auto Route） | 将 TE 隧道看作逻辑链路参与 IGP 计算 | 大规模自动化引流 |
| — 转发捷径（IGP Shortcut） | 不向邻居发布 TE 链路，**仅隧道首节点**可用，度量可设 absolute 或 relative | 只影响本地选路 |
| — 转发邻接（Forwarding Adjacency） | 将 TE 链路发布给邻居，**所有节点**均可用；要求隧道首尾在同一区域 | 全网共享隧道 |
| 策略路由（PBR） | 匹配 ACL 的报文直接从指定 Tunnel 接口转发，不改路由表 | 按业务精细化引流 |
| 隧道策略（Tunnel Policy） | L2/L3VPN over TE 中按隧道策略优先选择 CR-LSP 隧道并迭代 | VPN 业务承载 |

---
#### 23. 可靠性：路径保护、FRR 与故障检测

##### 23.1 端到端路径保护（CR-LSP 备份）

在同一隧道的首尾节点间建立主、备 CR-LSP：

- **热备份（Hot-standby）**：主 CR-LSP 建立成功后立即创建备份 CR-LSP，配合 BFD 最快可在 **50 ms** 内切换；主备均故障时还可触发自动计算的**逃生路径（best-effort）**；
- **普通备份（Ordinary Backup）**：主 CR-LSP 失败后才发起备份 CR-LSP 创建，创建成功再切换，不支持逃生路径，收敛较慢。

##### 23.2 局部保护（TE FRR）

路径保护需要等待首节点感知故障、IGP 重收敛、CSPF 重算与新 CR-LSP 建立，速度较慢。FRR 在故障点邻近处预先建立局部备份，实现 **50 ms 内**切换，再由首节点完成端到端重优化。

关键角色与概念：**PLR（Point of Local Repair）** 是备份 CR-LSP 的入节点，必须位于主 LSP 上且非出节点；**MP（Merge Point）** 是备份与主 LSP 的汇聚点；**NHop** 为 PLR 的下一跳、**NNHop** 为下下一跳。备份 LSP 终点为 NHop 形成**链路保护**，为 NNHop 形成**节点保护**。

| 保护模式 | 备份隧道 | 特点 |
|---|---|---|
| One-to-one Backup（Detour CR-LSP） | 每个 PLR 自动为每条主 LSP 创建专属 Detour，与主 LSP 同隧道 | 转发仅一层标签，配置简单灵活；但各节点均需维护备份状态、占带宽多、扩展性差 |
| Facility Backup（Bypass CR-LSP） | 一条旁路隧道可同时保护多条主 LSP，与主 LSP 属不同隧道 | 转发需两层标签嵌套（PLR 先压入 MP 分配的内层标签，再压入 Bypass 外层标签，PHP 弹出外层）；资源占用少、扩展性好，是业界主流 |

FRR 实现五步：主备 CR-LSP 建立 → 绑定旁路隧道（在 NHLFE 中记录 Bypass 信息）→ 故障检测 → 流量切换（清除 Local Protection Desired 标志、更新出接口/ERO/RRO）→ 回切。配置局部保护后，PLR 向上游发送携带 `Code=25 Notification / Subcode=3 Tunnel locally repaired` 的扩展 PathErr，通知主隧道已被局部修复、无需拆除而需重优化；同时 PLR 沿备份路径继续发送 Path、MP 周期向下游发送 Path 维持软状态。

##### 23.3 故障检测与隧道保护组

检测手段包括物理层 APS、PPP/HDLC Keepalive、**RSVP Hello**（RFC 3209，Hello Request/Ack，连续三次无回应判定邻居丢失）、**BFD for TE CR-LSP**（绑定 CR-LSP 端到端快速检测，常与 Hot-standby 配合）与 **BFD for RSVP**（RSVP 邻居间存在二层设备时触发 TE FRR 切换）、MPLS OAM。

**MPLS TE 隧道保护组**提供双向隧道的端到端保护：主隧道与保护隧道须同入节点、同目的地址，均为双向关联 LSP 或静态双向共路 LSP，通过 Tunnel ID 绑定，支持手动/自动倒换与 WTR 回切；保护隧道不能被其他保护隧道嵌套且不能使能 TE FRR，其带宽等属性可与主隧道不同，这是与 CR-LSP 备份的重要区别。

---
#### 24. 高级特性

| 特性 | 机制 |
|---|---|
| 隧道优先级与抢占 | 8 级优先级 0～7（值越小越高），分建立优先级与保持优先级；新建隧道建立优先级高于已有隧道保持优先级时触发抢占。硬抢占直接拆除低优先级隧道会丢包；软抢占置位 `Preemption pending`，低优先级隧道按 MBB 先建新路径、切换后再拆旧路径 |
| 隧道重优化 | 缺省关闭，按周期自动触发或手工触发 CSPF 发现更优路径后按 MBB 切换；FF 风格与显式路径隧道不支持重优化，需 SE 风格实现重合链路带宽共享 |
| 自动带宽调整 | 按采样频率统计每条 LSP 流量，取应用频率内的最大采样带宽作为新预留带宽建立新 LSP，成功后切流拆旧；变化未达调整阈值则不触发 |
| 负载分担 | 支持多条 TE 隧道间等价（逐流为主）或非等价（按带宽比例/负载分担值）分担；TE 隧道与 IGP 路由之间不支持负载分担 |

---
#### 25. 分层排障

| 现象 | 排查方向 |
|---|---|
| TE 隧道无法建立 | IGP-TE 未泛洪 TE 信息或 TEDB 不完整；IS-IS 未启用 Wide Metric；CSPF 因带宽、亲和属性或 SRLG 裁剪后无可用路径；RSVP-TE 未在接口使能；显式路径 strict 跳数不直连 |
| 隧道 Up 但无流量 | 未配置引流（静态/Auto Route/PBR/隧道策略）；递归静态路由下一跳不可达；转发邻接首尾不在同一区域 |
| 高优先级隧道抢占导致丢包 | 使用软抢占 + MBB 可避免；检查建立/保持优先级配置 |
| FRR 切换失败 | PLR/MP 绑定未成功、Bypass 隧道带宽不足或路径不满足保护类型、Hello/BFD 检测未使能 |
| 主备同时故障 | 未配置 Hot-standby 逃生路径，或主备路径落在同一 SRLG 内 |
| 频繁重优化/振荡 | 重优化周期过短、带宽泛洪阈值过低导致 TEDB 频繁刷新 |

---

### Segment Routing 总论

#### 26. 产生背景：从网络适配业务到业务驱动网络

##### 26.1 传统 MPLS 控制平面的负担

LDP 本身没有算路能力，只能依附 IGP 的最短路径建立 LSP，且需与 IGP 同步，否则容易出现转发黑洞；设备间还要交互大量 LDP 会话与标签消息维持状态。RSVP-TE 虽支持显式路径与带宽预留，但配置复杂、不支持负载分担，且每台中间节点都要维护每条 LSP 的软状态与资源预留，通过大量 RSVP 报文刷新，控制平面扩展性差。

##### 26.2 SR 的设计思想

Segment Routing（段路由，SR）以**源路由（Source Routing）**重构路径控制：把网络路径拆分为若干「段（Segment）」，为段与转发节点分配段标识 SID；头节点把有序的 **Segment List** 直接编码进报文头部，中间节点只需按栈顶段执行转发指令，无需逐跳信令维护隧道状态。它基于现有协议扩展实现，不更换硬件即可从 IP/MPLS 平滑演进，并同时支持分布式（IGP 算路）与集中式（控制器算路）控制，实现「应用提出 SLA 诉求（时延、带宽、丢包）→ 控制器收集全局拓扑与资源 → 计算显式路径 → 头端下发 SR Policy」的业务驱动网络闭环。

| 优势 | 体现 |
|---|---|
| 简化控制面 | 扩展 IGP/BGP 分发标签，去除 LDP 与 RSVP-TE，减少协议种类与状态维护 |
| 保留转发面 | SR-MPLS 直接复用现有 MPLS 标签转发，现网设备软件升级即可部署 |
| 高扩展性 | 中间节点不感知隧道、不维护路径状态，标签数量与全网节点/邻接数同量级而非 LSP 数 |
| 快速保护 | 结合 TI-LFA 可在任意拓扑下提供链路与节点保护，切换达毫秒级 |
| 业务可编程 | 头端按业务 SLA 编排段序列，天然适配 SDN 控制器与应用协同 |

---
#### 27. 核心概念：Segment、SID 与源路由

- **Segment**：节点收到报文后要执行的指令，例如「沿最短路径到达 R4（可 ECMP）」「从 R4 的 GE0/0/2 接口转发出去」；
- **SID（Segment ID）**：段的标识符，形式取决于数据平面——SR-MPLS 使用 MPLS 标签，SRv6 使用 128 bit IPv6 地址；
- **Segment List**：一个或多个 SID 构成的有序列表，代表一条完整转发路径；
- **源路由**：源节点把 Segment List 压入报文头部，沿途节点按栈顶段转发；栈顶 SID 是本节点标识时弹出并执行对应动作，否则按 ECMP 转发至下一跳。

| 段分类 | 标识对象 | 生成方式 | 可见性与有效性 |
|---|---|---|---|
| Prefix Segment | 网络中某个目的地址前缀 | 手工配置，经 IGP 扩散 | 全局可见、全局有效 |
| Node Segment | 特殊 Prefix Segment，标识特定节点（通常以 Loopback 前缀发布） | 同上 | 全局可见、全局有效，支持 ECMP |
| Adjacency Segment | 网络中某条邻接（出接口/下一跳） | 节点通过 IGP 动态分配 | 全局可见、**本地有效**（由分配该 SID 的节点执行），位于 SRGB 之外 |

##### 27.1 SRGB 与标签计算

SRGB（Segment Routing Global Block）是为 SR-MPLS 预留的全局标签集合，每台设备通过扩展 IGP 通告自身的 SRGB 与 Prefix SID **索引（Index）**。各接收节点按「本设备 SRGB 起始值 + Index」独立计算入站/出站标签，因此不同设备的 SRGB 可以不同，但**实际部署建议全网统一 SRGB** 以简化运维与故障定位。例如目的节点发布 Index=30，SRGB 分别为 16000～17000 与 20000～21000 的两台设备计算出入站标签 16030 与 20030，沿路径逐跳 Swap 即可抵达目的。

---
#### 28. IGP 扩展与 SID 分发

SR-MPLS 依赖扩展的 OSPF/IS-IS 泛洪拓扑、前缀、SRGB 与标签信息：

| 协议 | 关键扩展 |
|---|---|
| OSPF for SR-MPLS | 通过 Type 10 Opaque LSA 携带 SR-Algorithm TLV、SID/Label Range TLV、SID/Label Sub-TLV、SRMS Preference TLV，并在 Extended Prefix / Extended Link Opaque LSA 中携带前缀与邻接 SID |
| IS-IS for SR-MPLS | 在 TLV 135（Extended IPv4 Reachability）、TLV 235/236/237（多拓扑与 IPv6 可达性）中携带 Prefix-SID Sub-TLV；在 TLV 22/23/141 中携带 Adj-SID Sub-TLV |

邻接标签由使能 SR 的节点为每条 IGP 出接口分配本地动态标签，经 IGP 泛洪给全网；**只有分配该标签的节点生成对应的标签转发表**，其他节点仅学习其存在，这使标签转发表规模与链路数同量级。

---
#### 29. 数据平面：SR-MPLS 与 SRv6 的分野

SR 架构定义了两种数据平面：

| 维度 | SR-MPLS | SRv6 |
|---|---|---|
| 转发面 | 复用 MPLS 标签转发 | 基于 Native IPv6 转发，使用 SRH 扩展头 |
| SID 形式 | MPLS 标签（20 bit） | 128 bit IPv6 地址 |
| 段序列承载 | 标签栈，栈顶为待处理段，处理后弹出 | SRH 中的 Segment List，配合 Segments Left 与 IPv6 DA，段不弹出、支持路径回溯 |
| 部署方式 | 现有 IP/MPLS 网络增量部署 | 需 IPv6 承载，网络编程能力更强 |
| 可编程空间 | 标签栈深度有限，扩展元数据困难 | Segment List、128 bit SID 分段、可选 TLV 三层编程空间 |

**标签栈与粘连标签**：标签栈是有序标签集合，标识完整 LSP；当路径所需标签深度超过设备支持上限时，控制器在合适的**粘连节点**分配**粘连标签（Binding SID, BSID）**压入栈底，把长路径拆分为多段标签栈逐段转发，实现跨域与大规模显式路径。

---
#### 30. SR Policy 框架

RFC 8402 定义 **SR Policy** 为一段有序的段列表及其计算、生成、维护与引流的完整框架，是当前 SR 的主流实现方式，且**没有传统隧道接口概念**。

##### 30.1 标识模型

一个 SR Policy 由三元组 **`<headend, color, endpoint>`** 唯一标识；对指定头节点则由 `<color, endpoint>` 标识：

- **headend**：策略生成节点，通常全局唯一 IP；
- **color**：32 bit 扩展团体属性，表达业务意图（如低时延、大带宽、高可靠）；
- **endpoint**：策略目的地址，通常全局唯一 IP。

一个 SR Policy 可包含多个**候选路径（Candidate Path）**，每个候选路径由 `<Protocol-Origin, Originator, Discriminator>` 唯一确定并携带 **Preference（优先级）**，优先级最高的有效候选路径为主路径，次高为备份路径；候选路径下可挂一个或多个 **Segment List**，各带权重 W 实现按权重负载分担。每条候选路径还可定义 **BSID**（来源于 SRLB 或 SRGB，需预规划且不同 Policy 不共用），用于标签流量引流、路径粘连与不同隧道协议互通场景。

##### 30.2 生成与下发方式

| 方式 | 特点 |
|---|---|
| 转发器算路 | 基于 IGP 的 SPF（BE）或头节点 CSPF（TE） |
| 静态配置 | CLI / NETCONF 显式指定 Segment List |
| 控制器算路 | BGP-LS 收集拓扑与 TE 信息 → 控制器 PCE 集中算路 → **BGP SR Policy**（推荐，协议统一、扩展性好）或 PCEP 下发标签栈；NETCONF 侧重配置下发，性能最差不推荐用于隧道路径 |

**BGP SR Policy 典型业务流程**：① 控制器经 BGP-LS 收集拓扑、带宽、时延与标签信息；② 经 NETCONF 向 Egress 下发出口策略，给特定路由打 Color 扩展团体；③ Egress 通过 MP-BGP 把着色路由传给 Ingress；④ 控制器经 BGP IPv6 SR Policy 向头端下发 Policy（NLRI 为 `<Distinguisher, Policy-Color, Endpoint>`，携带 Tunnel Encapsulation Attribute）；⑤ 头端依据路由的 Color + 下一跳（Endpoint）迭代到对应 SR Policy，引流并封装报文转发。

---
#### 31. 路径类型与流量导入

按序组合 Prefix/Node SID 与 Adjacency SID 可构造任意路径：

| 组合方式 | 路径特性 |
|---|---|
| 仅 Prefix/Node SID | 由 IGP SPF 沿最短路径转发、支持 ECMP，路径非固定，头端无法控制逐跳 |
| 仅 Adjacency SID | 严格指定每一条邻接，形成严格显式路径（Strict Explicit），不支持负载分担 |
| Adjacency SID + Node SID | 强制经过指定邻接，其余段落按最短路径或 ECMP，形成松散显式路径（Loose Explicit） |

**SR-BE（Best Effort）** 使用单个 Node/Prefix SID 沿 IGP 最短路径转发，引流方式为隧道策略、静态路由下一跳迭代、BGP 公网路由下一跳迭代；**SR-TE / SR Policy** 使用多个 SID 组合满足约束，引流方式为隧道策略、静态路由指向 Tunnel 接口、自动路由、策略路由，以及 SR Policy 的 Color 与 DSCP 引流。

---
#### 32. 保护与检测体系

| 保护层次 | 技术 | 机制与边界 |
|---|---|---|
| 局部保护 | **TI-LFA FRR** | Topology-Independent LFA，基于收敛后路径预先计算无环备份路径，支持任意拓扑的链路与节点保护（优先计算节点保护，因节点保护必然覆盖链路保护）；但对显式路径中的必经节点（首尾与约束节点）故障无法生成保护 |
| 局部保护 | **Anycast FRR** | 两台设备发布相同 Anycast SID，构造虚拟节点并由 TI-LFA 计算虚拟节点备份下一跳，解决必经节点故障保护 |
| 端到端保护 | **Hot-Standby** | SR Policy 中主、备候选路径（优先级不同）形成端到端保护，配合 SBFD/BFD 检测；但无法保护隧道宿端 PE 故障 |
| 尾节点保护 | **VPN FRR** | 源端 PE 预置指向主备 PE 的私网备份路由并下发 FIB，结合远端 PE 故障快速探测，在 VPN 路由收敛前切换；Anycast FRR 与镜像保护也可用于尾节点，但配置复杂现网较少 |
| 瞬态防护 | **防微环** | IGP 各节点独立计算导致无序收敛时产生暂态微环，通过显式 SRH/Repair List 约束流量按收敛后路径转发 |
| 检测 | SBFD / BFD | 毫秒级检测 SR Policy 或隧道连通性，触发保护切换 |

SR-MPLS 故障保护通常分层组合：TI-LFA FRR 保护本地链路/节点、Hot-Standby 保护端到端路径、VPN FRR 保护尾节点 PE。

---
#### 33. 分层排障

| 现象 | 排查方向 |
|---|---|
| SID 无法泛洪或 LSP 未建立 | IGP 未使能 SR、SRGB 冲突或标签耗尽；IS-IS 未用 Wide Metric；Prefix SID Index 重复；邻接 SID 仅本地有效却跨节点引用 |
| SR-BE 不通 | IGP 最短路径不可达；SRGB 计算出的出站标签与下游入站标签不一致；引流未指向 SR-BE 目的地址 |
| SR-TE / Policy 不生效 | Color 扩展团体未正确下发或传递；Endpoint 与路由下一跳不匹配；候选路径优先级/有效性不合格；Segment List 中 Adjacency SID 方向错误 |
| 标签栈超深导致转发失败 | 超过设备标签栈深度上限，需配置粘连标签与粘连节点 |
| TI-LFA 未生成备份 | 拓扑不满足无环备份条件，或故障对象为必经节点（需 Anycast FRR 或端到端保护） |
| 业务切换慢 | 未启用 SBFD/BFD 或 Hot-Standby/VPN FRR 分层保护 |

---

### SR-BE

#### 34. 定位与设计目标

SR-BE（Segment Routing Best Effort）是 Segment Routing 的**尽力而为转发模式**：仅使用**单个 Prefix SID / Node SID** 指导报文沿 IGP 按最短路径转发，支持等价多路径（ECMP），不建立显式隧道、不携带多段 Segment List，也不做带宽预留。它在 SR-MPLS 体系中承担与 LDP 相同的角色——为全网提供基础标签连通性，是替代「LDP + IGP」的简化方案；在 SRv6 体系中则有对应的 **SRv6 BE**（仅用单个业务 SID，正常不含 SRH）。

SR-BE 的价值在于：只需在 IGP 上扩展 SID 分发即可建立基础 LSP，无需 LDP 会话与标签协商，也无需 RSVP-TE 逐跳信令与状态维护，协议面大幅简化；在 SRv6 演进早期，可基于 IPv6 路由可达性快速开通业务，后续再按需为高价值业务叠加 SR Policy。

---
#### 35. 建立原理：Prefix SID 与 SRGB 计算

SR-BE LSP 的建立只需两项动作：**标签分配/发布**与**路径计算**，且均由 IGP 完成（基于控制器创建时才额外需要拓扑上报）。

1. 目的节点通过扩展 IGP（OSPF Type 10 Opaque LSA 或 IS-IS TLV 135/236 的 Prefix-SID Sub-TLV）发布自身前缀的 **Prefix SID Index** 与 **SRGB**；
2. 全网每台设备解析该 Index，按「本设备 SRGB 起始值 + Index」计算本地入站标签与指向下一跳的出站标签；
3. 各节点依据 IGP SPF 计算到该前缀的最短路径，生成标签转发表项。

以目的节点 R4 发布 Prefix SID=100 为例，四台设备的 SRGB 分别为 20000～65535、30000～65535、40000～65535、50000～65535，则各节点入站标签依次为 20100、30100、40100、50100，上游的出站标签等于下游的入站标签，形成一条完整 LSP。由于 Prefix SID 全局有效而实际标签值由各节点本地 SRGB 决定，**全网建议统一 SRGB** 以简化排障与跨域互通。

---
#### 36. 数据转发流程

SR-MPLS BE 的标签操作与 LDP LSP 一致，遵循 Push / Swap / Pop 三步：

| 动作 | 执行节点 | 处理 |
|---|---|---|
| Push（压入） | 入节点（Ingress） | 在二层头与 IP 头之间插入下游分配的标签（栈顶） |
| Swap（置换） | 中间节点（Transit） | 按标签转发表用下一跳分配的标签替换栈顶标签 |
| Pop（弹出） | 出节点（Egress） | 查表确定出接口后剥离栈顶标签，还原原始 IP 报文移交上层 |

因为栈顶是 Node/Prefix SID，中间节点在转发时若存在多条等价最短路径，可以自然使用 **ECMP 负载分担**，这是相对 RSVP-TE 严格显式路径的一大优势。

---
#### 37. 流量引入方式

SR-BE 没有隧道接口，因此不同于 SR-TE 可通过 Tunnel 接口引流，其引流方式主要有三类：

| 方式 | 机制 |
|---|---|
| 隧道策略 | 按隧道优先级顺序选择 SR-BE 隧道承载业务 |
| 静态路由 | 将静态路由的**下一跳**指定为 SR-BE 隧道的目的地址，依据下一跳迭代到 SR-BE LSP |
| 路由下一跳迭代 | BGP 等公网路由根据路由下一跳自动迭代到对应的 SR-BE LSP（L3VPN over SR-BE 场景） |

在 L3VPN over SR-BE 中，转发过程与基于 LDP 的 BGP/MPLS IP VPN 类似：PE 间通过 MP-BGP 交换私网路由，公网隧道由 SR-BE 提供，数据面封装私网标签与 SR-BE 公网标签。SRv6 BE 中则由源 PE 依据 VPN 路由查到目的 VPN SID（如 End.DT4），直接把 IPv6 报文目的地址设为该 SID，依赖 IGP 发布的 Locator 路由尽力而为转发，**正常不添加 SRH**。

---
#### 38. 保护机制与能力边界

SR-BE 依赖 IGP 收敛与 **TI-LFA FRR** 提供本地链路/节点保护：IGP 使能 TI-LFA 后，节点基于收敛后拓扑预先计算无环备份路径，故障瞬间切换，再等待 IGP 重收敛。在 L3VPN over SR-BE 尾节点故障时，仍需结合 **VPN FRR**；在 SRv6 BE 中，Anycast FRR 也可通过双归 PE 部署相同 Locator 与 VPN SID 实现尾节点保护，但需静态指定 VPN SID 且受 IGP 优选限制。

| 能力 | SR-BE | SR-TE / SR Policy |
|---|---|---|
| 路径控制 | IGP 最短路径，头端不可强制指定 | 显式编排 Segment List，满足时延/带宽/SRLG 约束 |
| 负载分担 | 天然支持 ECMP | 支持候选路径与带权重 Segment List 分担 |
| 带宽预留 | 不支持 | 控制器可基于带宽与时延算路 |
| 报文开销 | 单层标签（SR-MPLS）或无 SRH（SRv6 BE），开销最低 | 多层标签或 SRH，开销较高 |
| 适用场景 | 全网基础连通、普通业务、Policy 逃生路径 | 高价值业务、SLA 差异化需求 |

---
#### 39. 排障

| 现象 | 排查方向 |
|---|---|
| 无 SR-BE LSP 生成 | IGP 未使能 SR；未配置 Prefix SID Index 或 Index 冲突；SRGB 未规划或标签空间不足；IS-IS 未启用 Wide Metric |
| 标签计算不一致 | 各节点 SRGB 不同且未按「本地 SRGB 起点 + Index」核对，确认上游出站标签等于下游入站标签 |
| 有 LSP 但业务不通 | 路由未迭代到 SR-BE（静态路由下一跳或 BGP 下一跳未指向隧道目的地址）；IGP 无到目的前缀的最短路径 |
| 未按预期 ECMP | 最短路径唯一或 ECMP 被策略/哈希限制 |
| 故障收敛慢 | 未使能 TI-LFA FRR 或 IGP 收敛参数过慢 |

---

### SR-TE

#### 40. 定位与架构演进

SR-TE（Segment Routing Traffic Engineering）利用多个 SID 的有序组合构造满足带宽、时延、SRLG、必须经过/避开节点等约束的显式路径，实现流量工程。与 MPLS TE 的分布式 RSVP-TE 不同，SR-TE 主流采用**集中式架构**：IGP 扩展泛洪拓扑与标签信息，BGP-LS 将带 SR 标签的拓扑和 TE 信息上报控制器，控制器基于全局 TE 数据库做 PCE 算路，再通过 **PCEP 下发标签栈、NETCONF 下发隧道配置**或 **BGP SR Policy 下发路径**，中间节点无需维护任何隧道状态。

| 对比维度 | SR-MPLS TE | RSVP-TE |
|---|---|---|
| 标签分配 | IGP 扩展分配，每条链路仅一个邻接标签，所有 LSP 共用 | RSVP 扩展逐条 LSP 分配标签，标签与转发表随 LSP 数增长 |
| 控制平面 | 复用 IGP + BGP-LS/PCEP/BGP SR Policy，协议精简 | 需独立 RSVP-TE 软状态信令，定期刷新 Path/Resv |
| 中间节点 | 不感知隧道，仅维护转发表，扩展性强 | 维护隧道状态与资源预留，扩展性差 |
| 路径调整 | 头节点改标签栈即可，无需逐节点下发配置 | 需逐跳信令与状态同步 |

---
#### 41. 标签分配、路径表达与转发

##### 41.1 拓扑与标签收集

- 转发器之间建立 IS-IS/OSPF 邻居，IGP 为所有使能 SR 的出接口分配本地动态**邻接标签**（如 R4 指向 R5 的邻接标签 1045），生成该标签对应的转发表；其他节点通过 IGP 泛洪学习该标签但不生成转发表；
- **BGP-LS** 将带 SR 标签信息的网络拓扑、带宽、时延与 SRLG 上报控制器（早期方案也可用 IGP 收集，但受域边界限制，当前主流用 BGP-LS）；
- 控制器也可根据业务 SLA 统一规划 Color 与算路约束。

##### 41.2 严格路径与松散路径

| 路径类型 | SID 组合 | 转发特性 |
|---|---|---|
| 严格显式路径（Strict Explicit） | 主要使用邻接 SID（Adjacency SID） | 标签栈逐跳固定，不支持负载分担，可精确控制每一段链路 |
| 松散显式路径（Loose Explicit） | 邻接 SID + 节点 SID 混合 | 邻接 SID 强制经过指定链路，节点 SID 段按 SPF 最短路并可 ECMP |

数据转发时，转发器根据隧道 LSP 对应的标签栈对报文执行标签操作，并按栈顶标签逐跳查找出接口。若标签栈深度超过设备能力，需由控制器指定**粘连节点**并分配**粘连标签（Binding SID）**把长路径拆为多段逐段转发。

---
#### 42. 隧道建立流程

SR-MPLS TE 支持手工显式路径、头节点 CSPF 算路与控制器算路三种方式，控制器算路流程为：

1. 转发器 IGP 建立邻居、分配并泛洪邻接/节点标签，BGP-LS 上报拓扑与 TE 信息至控制器；
2. 控制器基于隧道约束通过 PCE 计算路径，生成标签栈（Segment List）；
3. 控制器通过 **NETCONF** 下发隧道配置，通过 **PCEP** 下发标签栈，也可通过 **BGP SR Policy** 统一下发；
4. 转发器据此建立 SR-MPLS TE LSP（主路径与备路径可对应同一隧道 ID）。

隧道接口典型配置包含 `tunnel-protocol mpls te`、`mpls te signal-protocol segment-routing`、`mpls te pce delegate`（托管给 PCE Server）与 `mpls te path explicit-path`。流量引入方式包括隧道策略、静态路由指向 Tunnel 接口、自动路由（逻辑链路参与 IGP）与策略路由。

##### 42.1 从隧道接口到 SR Policy

早期 SR-MPLS TE 沿用 RSVP-TE 的「隧道接口」概念，存在三项不足：隧道接口与流量导入分离造成引流复杂、性能不高；隧道须预先配置且需明确终点，无法适应终点未知场景；基于隧道接口的 ECMP 受限。SR Policy 取消了隧道接口概念，以 `<headend, color, endpoint>` 标识路径、通过路由着色自动引流，成为当前主流实现。

---
#### 43. SR Policy 模型与引流

##### 43.1 层次模型

| 层级 | 标识 | 说明 |
|---|---|---|
| SR Policy | `<headend, color, endpoint>` | 对指定头节点由 `<color, endpoint>` 标识；color 为 32 bit 扩展团体属性，表达业务意图 |
| 候选路径 Candidate Path | `<Protocol-Origin, Originator, Discriminator>` | 携带 Preference，优先级最高且有效者为主路径，次高为热备份 |
| Segment List | 带权重 W | 一个候选路径可含多个 Segment List，按 W1/(W1+W2) 比例负载分担 |
| Binding SID（BSID） | 来源于 SRLB 或 SRGB | 代表某条候选路径，用于标签引流、路径粘连与协议互通；不同 Policy 的 BSID 必须不同 |

##### 43.2 下发方式选择

| 协议 | 定位 |
|---|---|
| BGP（BGP-LS + BGP SR Policy） | **推荐**：BGP-LS 收集拓扑与 Policy 状态、SRLB；BGP SR Policy 下发路径；客户自研控制器无需引入新接口协议，扩展性好 |
| PCEP | 在 SR-MPLS TE 场景较成熟，但厂家隧道模型不统一、互通困难，交互流程较复杂 |
| NETCONF/YANG | 本质是配置下发，性能最差，不推荐用于隧道路径；整体方案中用于下发其他配置 |

##### 43.3 引流方式

- **基于 Color 引流**：通过路由策略给 BGP 路由打 Color 扩展团体，头端依据路由的 Color 与下一跳（Endpoint）迭代到对应 SR Policy；
- **基于 DSCP 引流**：去往同一目的的不同业务（HTTP、FTP 等）若只用 Color 会进入同一路径，此时头端先按 Endpoint 匹配 Policy Group，再按报文 DSCP 迭代到不同 SR Policy，实现更精细的差异化保障；
- **BSID 引流**：头端收到带 BSID 的报文时直接绑定相应 Policy 转发，常用于粘连与跨域场景。

---
#### 44. 可靠性与路径保护

| 保护手段 | 作用 |
|---|---|
| TI-LFA FRR | 局部链路/节点保护，基于收敛后路径计算备份，切换快；对显式路径必经节点无效 |
| Anycast FRR | 两台节点发布相同 SID 构造虚拟节点，由 TI-LFA 保护必经节点 |
| Hot-Standby | SR Policy 中不同 Preference 的主/备候选路径形成端到端保护，配合 SBFD/BFD 检测；不能保护宿端 PE 故障 |
| VPN FRR | 源端 PE 预置指向主备 PE 的私网路由并下发 FIB，解决尾节点 PE 故障 |
| 防微环 | IGP 无序收敛产生暂态微环时，通过显式 Repair List/SRH 约束流量 |
| BE 逃生 | 主备 SR Policy 均失效时，VPN 业务可回落到 SR-BE 承载，推荐 Policy 优先、BE 兜底 |

---
#### 45. 排障

| 现象 | 排查方向 |
|---|---|
| 控制器算路失败 | BGP-LS 未上报完整拓扑/TE/标签信息；带宽、时延、SRLG 或亲和约束过严导致无可行路径 |
| 标签栈下发后不通 | 邻接 SID 方向或本地有效性错误；标签栈深度超设备上限（需粘连）；SRGB 计算不一致 |
| Policy 未被引流 | 路由未携带正确 Color；Endpoint 与路由下一跳不匹配；候选路径优先级合法性检查未通过 |
| 主备切换异常 | SBFD/BFD 未配置或检测过慢；备候选路径不合法；尾节点 PE 故障需 VPN FRR 而非 Hot-Standby |
| 隧道数量膨胀 | 端到端全互联 Policy 在大规模网络中可达 5～10K，应在路径控制力与可维护性之间平衡 |

---

### SRv6

#### 46. 产生背景与核心优势

Segment Routing 架构自设计之初就规划了两种数据平面：**SR-MPLS** 复用现有 MPLS 标签转发，可在 IP/MPLS 网络上增量部署；**SRv6（Segment Routing over IPv6）** 以 Native IPv6 为转发面，通过 IPv6 路由扩展头承载段列表。MPLS 虽实现了灵活承载，但带来跨域互通复杂（MPLS VPN Option A/B/C）、难以进入数据中心、封装可扩展性不足（难以承载 SFC 与 IOAM 所需元数据）等问题；IPv4 地址耗尽又加速了 IPv6 演进，SR 与 IPv6 的结合由此而生。

SRv6 的核心价值在于**网络编程**：把表达网络功能的指令嵌入 128 bit IPv6 地址中，使网络像计算机一样按「程序（Segment List）」执行转发与业务动作，将业务部署从月级降到天级、把跨域协同部门从 5+ 降到 1、业务配置点从 6+ 降到 2，且中间节点无需感知新业务。

| 优势 | 说明 |
|---|---|
| 协议极简 | 仅依赖 IPv6 与扩展 IGP（IS-IS/OSPFv3）+ BGP，去除 LDP、RSVP-TE 与 MPLS 跨域复杂性 |
| 端到端跨域 | 只需业务网络两端使能 SRv6，中间节点无需改造，自动化无缝连接 |
| 网络可编程 | 128 bit SID 可灵活分段，SRH 可选 TLV 可携带元数据，支持 SFC、IOAM、切片、APN6 |
| 兼容演进 | 先以 SRv6 BE 快速开通，再按需升级中间节点部署 SRv6 Policy |

---
#### 47. SRH：结构与三层编程空间

![SR-SRv6源路由与Policy](/notes/images/SR-SRv6%E6%BA%90%E8%B7%AF%E7%94%B1%E4%B8%8EPolicy.png)

RFC 8754 定义 **SRH（Segment Routing Header）** 为 IPv6 路由扩展头（基本报头 `Next Header = 43`，SRH 中 `Routing Type = 4`）。主要字段包括：

| 字段 | 含义 |
|---|---|
| Next Header / Hdr Ext Len | 下一个扩展头或上层协议 / SRH 长度 |
| Routing Type = 4 | 标识 SRH |
| Segments Left（SL） | 剩余待处理段数，类似程序计数器 PC，指向当前正在执行的 SID |
| Last Entry | Segment List 中最后一个有效元素的索引 |
| Flags / Tag | 标记位与标签，用于 PSP/USP/USD 等附加行为 |
| Segment List[0..n] | 128 bit IPv6 地址形式的有序 SID 列表 |
| Optional TLV objects | 变长可选 TLV，可承载业务元数据 |

SRH 提供三层可编程空间：**第一层** Segment List 组合多个 Segment 形成路径（类似 MPLS 标签栈）；**第二层** 128 bit SID 可灵活划分 Locator/Function/Arguments 且各段长度可变（远胜 MPLS 定长 20 bit 标签）；**第三层** 紧随 Segment List 的可选 TLV，可在转发面封装非规则类信息。

---
#### 48. SRv6 SID：Locator、Function 与 Arguments

SRv6 Segment 即 **SRv6 SID**，为 IPv6 地址形式，格式 `Locator:Function:Arguments`，总长满足 `L + F + A ≤ 128`，不足 128 bit 时以 0 补齐；无 Arguments 时简化为 `Locator:Function`。它类似计算机指令：Locator 对应寻址，Function 对应操作码（Opcode），Arguments 对应操作数。

| 组成 | 作用 |
|---|---|
| Locator | 标识网络节点的位置，具备**可路由、可聚合**属性；节点配置 Locator 后生成一条 Locator 网段路由并经 IGP 在 SR 域内扩散，本节点所有 SID 均可由该路由到达；一般要求在 SR 域内唯一（Anycast 等特殊场景除外） |
| Function | 标识节点要执行的转发动作，如 End、End.X、End.DT4 等；可静态配置 Opcode 或由 IGP 动态分配 |
| Arguments | 可选参数字段，供特定功能使用，配置 `args` 预留后静态/动态 SID 不占用该段 |

常见 SRv6 SID 类型：

| SID | 作用 | 类比 SR-MPLS / 用途 |
|---|---|---|
| End SID | 标识目的节点，把下一个 SID 复制到 IPv6 DA 并查表转发 | 类似 Node SID，全局可见、本地有效 |
| End.X SID | 三层交叉连接，按指定出接口与下一跳转发 | 类似 Adjacency SID，标识某条链路 |
| End.DT4 / End.DT6 | 解封装 IPv6 头，在指定 IPv4/IPv6 VPN 实例路由表转发 | L3VPNv4/v6 标识 VPN 实例，等价于 VPN 标签 |
| End.DX4 / End.DX6 | 解封装报文，从指定三层邻接转发到 CE | L3VPN 指定邻接转发 |
| End.DX2 | 解封装报文，从指定二层出接口转发 | L2VPN（EVPN VPWS） |

静态配置 SID 时 SID 只占用 Function 中的静态段（静态段取值从 1 开始），动态分配时占用动态段与静态段（动态段从 1 开始）；Locator 可通过 `static` 与 `args` 指定静态段与参数段长度，从而规划可用 Opcode 数量。

---
#### 49. 节点角色与 SRH 处理过程

RFC 8754 定义三类节点：

| 节点 | 行为 |
|---|---|
| **SR Source Node（源节点）** | 生成 SRv6 报文，把流量引导到 Segment List、封装 SRH；若列表只有单 SID 且无需 TLV，可直接把 IPv6 DA 设为该 SID |
| **Transit Node（中转节点）** | IPv6 DA 不是本地 SID 也不是本地接口地址，按普通 IPv6 路由表转发，**不处理 SRH**；可以是普通 IPv6 节点 |
| **SR Segment Endpoint Node（Endpoint 节点）** | IPv6 DA 是本地配置的 SID，查 My Local SID 表执行对应指令：将 SL 减 1，把 SL 指向的下一个 SID 复制到 IPv6 DA，继续执行 |

SRH 从下往上逆序操作：`Segment List[n]` 是第一个执行的 SID，`SL=n` 时 IPv6 DA = `Segment List[n]`；每经过一个 Endpoint 节点，SL 减 1、IPv6 DA 更新为 `Segment List[SL-1]`。与 SR-MPLS 标签逐跳弹出不同，**SRv6 SRH 中的 Segment 经过节点后不会被弹出，因此 SRv6 报文头可做路径回溯**，为随流检测与故障定位提供条件。

---
#### 50. SRv6 指令集与附加行为

##### 50.1 Endpoint 与源节点行为

Endpoint 指令命名遵循组合规则：`End` 表示终止当前指令、SL 减 1 并取下一 SID；`X` 指定三层接口转发；`T` 查指定路由表转发；`D` 解封装外层 IPv6 头；`V` 按 VLAN 查表；`U` 按单播 MAC 查表；`M` 查二层转发表组播；`B6` 应用指定 SRv6 Policy；`BM` 应用指定 SR-MPLS Policy。

源节点行为主要包括：

| 行为 | 说明 |
|---|---|
| H.Insert / H.Insert.Red | 在原生 IPv6 报文中插入 SRH / Reduced SRH 后查表转发 |
| H.Encaps / H.Encaps.Red | 为 IP 报文封装外层 IPv6 头与 SRH / Reduced SRH |
| H.Encaps.L2 / H.Encaps.L2.Red | 为二层帧封装 IPv6 头与 SRH / Reduced SRH |

Reduced SRH 与标准 SRH 的区别是 Segment List 不包含已经存在于 IPv6 目的地址中的第一个 Segment，可节省报文开销。

##### 50.2 Flavors 附加行为

| Flavor | 执行位置与动作 |
|---|---|
| PSP（Penultimate Segment Pop） | 倒数第二个 Endpoint 节点移除 SRH |
| USP（Ultimate Segment Pop） | 最后一个 Endpoint 节点移除 SRH |
| USD（Ultimate Segment Decapsulation） | 最后一个 Endpoint 节点解封装外层 IPv6 报文头 |

Flavors 可组合定义（如 End SID 同时带 PSP 与 USP），附着于 End、End.X、End.T 等指令。

---
#### 51. 两种转发模式：SRv6 BE 与 SRv6 Policy

| 模式 | 机制 | 特点 |
|---|---|---|
| **SRv6 BE** | 仅用单个业务 SID（如 End.DT4）作为 IPv6 目的地址，依赖 IGP 发布的 Locator 路由按最短路径尽力而为转发，正常不含 SRH | 部署最简单，适合早期快速开通与 Policy 逃生路径 |
| **SRv6 Policy** | 头端封装 SRH 与有序 SID 列表，显式指定路径与网络功能 | 支持 TE、SLA 保障、业务编程 |

**Locator 扩散**：两种模式都要求节点具备 Locator 路由，通常通过扩展 IGP（IS-IS 或 OSPFv3）在 SR 域内扩散；IS-IS 基于 TLV 扩展、对 SRv6 支持更全面，是大型承载网首选。

**L3VPNv4 over SRv6 BE 转发逻辑**：Egress PE 为 VPN 分配 End.DT4 VPN SID（如 `B8::D100`）并随 BGP VPN 路由发布；Ingress PE 查 VPN 路由得到该 SID，封装 IPv6 头（DA = VPN SID）后按 Locator 路由转发；中间节点仅做普通 IPv6 转发；Egress PE 命中 Local SID 表执行 End.DT4，解封装并在对应 VRF 中查表转发给 CE。

---
#### 52. SRv6 Policy 模型、下发与引流

##### 52.1 标识与层次

SRv6 Policy 由三元组 **`<headend, color, endpoint>`** 唯一标识（指定头节点时为 `<color, endpoint>`）；包含多个候选路径（Candidate Path），每个候选路径由 `<Protocol-Origin, Originator, Discriminator>` 标识并带 Preference，优先级最高有效者为主路径、次高为备份；候选路径下可挂一个或多个带权重的 Segment List 实现负载分担。BSID 用于代表某条策略路径，支撑粘连与引流。

##### 52.2 控制器下发流程

华为方案中依赖 **iMaster NCE-IP**：① 通过 **BGP-LS** 收集 IS-IS/OSPFv3 拓扑、前缀、Locator 与 SID 信息，并上报 SRv6 Policy 状态；② 控制器按业务 SLA 集中算路，经 **BGP IPv6 SR Policy** 邻居向头端下发策略（BGP 路由表呈现为 `[distinguisher][color][endpoint]`，携带 Tunnel Encapsulation Attribute，Tunnel Type=SR Policy）；③ 头端生成转发面策略并引流。BGP 扩展包含新 SAFI、隧道类型与 TLV、用于标识头节点的 Route-Target 扩展团体及用于引流的 Color 扩展团体。相比 PCEP（跨厂家模型不统一）与 NETCONF/YANG（配置下发性能最差），**BGP 扩展是推荐方式**。

##### 52.3 引流方式

- **基于 Color 引流**：路由策略给 BGP 路由打 Color 扩展团体，头端按目的地址与路由下一跳匹配 `<color, endpoint>` 迭代到对应 SRv6 Policy；
- **基于 DSCP 引流**：去往同一目的的不同业务（HTTP/FTP）先按 Endpoint 匹配 Policy Group，再按报文 DSCP 查映射策略迭代到不同 Policy，实现更精细的业务区分。

---
#### 53. 跨域、路径粘连与典型用例

**跨域 SID 传递**：AS 内通过扩展 IGP 获取 SID，跨域需借助 BGP 传递 SID，即 **BGP EPE（Egress Peer Engineering）**，并配合 IS-IS 与 BGP 双向引入，由 BGP 路由携带 SRv6 相关路由与 End.X SID。

**路径粘连**：SRH 栈深有限，大型网络需在粘连节点（通常为 ABR/ASBR）使用 **Binding SID** 代表一段 SRv6 Policy 路径；粘连节点处理 BSID 并压入后续 SRH。两种封装模式：**Insert 模式**在原始 IPv6 头后插入 SRH，**Encaps 模式**在原始 IPv6 头前封装外层 IPv6 头与 SRH。

| 典型用例 | 机制 |
|---|---|
| VPN 快速发放 | 仅在业务两端使能 SRv6，中间节点零改造，业务开通月级→天级 |
| 灵活路径编程 | 控制器基于 TWAMP/IFIT 感知拥塞与低时延路径，编排 Segment List 保障 SLA |
| 网络切片 | SRv6 SID 标识节点、Slice ID 逐跳传递标识分片，支持 K 级分片且无需为每个分片独立运行 IGP |
| 应用感知网络（APN6） | 边缘设备识别应用 ID 并经 IPv6 扩展头传递，PE 按应用 ID 差异化编排路径 |

---
#### 54. 高可靠性体系

| 层次 | 技术 | 说明 |
|---|---|---|
| 隧道检测 | SBFD / BFD | 毫秒级检测 SRv6 Policy 连通性，触发保护切换 |
| 端到端保护 | SRv6 Policy HSB | 配置两个不同 Preference 的候选路径，主路径 SBFD 故障切至备路径；适用于部分中间设备不支持 SRv6 而无法做本地保护的场景 |
| 负载分担 | SRv6 Policy ECMP | 同一候选路径下配置多个 Segment List，流量分担且单向失效仍可由另一路径承载 |
| 逃生路径 | SRv6 BE 逃生 | 主备 Policy 全失效时，VPN 业务回落到 SRv6 BE 最短路径转发 |
| 尾节点保护 | VPN FRR | 源端 PE 预置主备 PE 私网路由并下发 FIB，结合 BFD 快速探测远端 PE 故障；Anycast FRR 通过双归 PE 部署相同 Locator 与 VPN SID 实现，但需静态指定 VPN SID 且受 IGP 优选限制 |
| 接入保护 | Mixed FRR | CE 双归 PE 时，主下一跳为接入接口、备路径为 SRv6 隧道，PE-CE 链路故障时切至备份 PE |
| 瞬态防护 | 防微环 | 故障恢复回切时，已完成收敛的节点封装新 SRH 显式约束路径，避免与未收敛节点形成环路 |

---
#### 55. Locator 规划原则

Locator 在 IPv6 主机地址字段内分配，建议按层次化与预留原则规划：固定前缀 + 子网/站点 ID + 节点 ID + Function（含动/静位、End/End.X/End.DT 类型编码）+ Args。建议 End、End.X 及 OAM SID 静态分配，VPN 数量多或变化频繁时的 End.DT 等业务 SID 动态分配。IGP 优先 IS-IS（规模更大、原生 TLV 扩展、IPv6 无需另部署 OSPFv3、SRv6 标准化更成熟）。

---

#### 56. 分层排障

| 现象 | 排查方向 |
|---|---|
| Locator 路由不可达 | IGP 未使能 SRv6 或未发布 Locator；IS-IS 未启用 Wide Metric；IPv6 路由聚合/过滤阻断了 Locator 网段 |
| SID 转发失败 | My Local SID 表未生成；Function Opcode 与静态/动态段规划冲突；End.X 指定的出接口或下一跳错误 |
| SRv6 BE 不通 | VPN 路由未携带正确 End.DT4/DT6 SID；IPv6 DA 非本地 SID 时中转节点按普通 IPv6 查表不可达 |
| SRv6 Policy 不生效 | 控制器 BGP-LS 信息不全；Color 未正确下发或 Endpoint 不匹配；BGP IPv6 SR Policy 路由未优选；SRH 栈深超限需路径粘连 |
| 跨AS 不通 | 未部署 BGP EPE 传递 SID，或未配置 IS-IS 与 BGP 双向引入 |
| 保护切换失败 | SBFD 未绑定；尾节点 PE 故障需 VPN FRR/Anycast FRR，HSB 无法覆盖；接入链路故障需 Mixed FRR |
