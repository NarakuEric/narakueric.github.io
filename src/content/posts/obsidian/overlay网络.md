---
title: Overlay 网络：VXLAN 与 EVPN
pubDate: 2026-12-27
category: 华为 Datacom
tags: [理论笔记, 华为, OSPF, BGP, VLAN, MPLS, VPLS]
type: note
noteKind: theory
series: Huawei-Datacom/Theory
source: "https://github.com/NarakuEric/narakueric.github.io/blob/main/src/content/posts/obsidian/overlay网络.md"
---

### VXLAN

#### 1. 产生背景与 Overlay 架构

##### 1.1 虚拟化数据中心对网络的三项挑战

服务器虚拟化使业务以虚拟机（VM）形式部署，VM 可在集群内任意主机间热迁移，且迁移时 IP 与网络状态必须保持不变，要求底层提供**跨三层物理网络的二层互通（大二层）**。同时多租户共享物理资源，要求租户间隔离而租户内同网段二层互通。传统网络在此暴露三个瓶颈：

| 瓶颈 | 表现 |
|---|---|
| MAC 表规格不足 | VM 数量激增，接入层二层交换机 MAC 表难以承载海量虚拟机 MAC |
| VLAN 数量不足 | 802.1Q 的 VID 仅 12 bit（最多 4094 个可用），远不能满足大型云的租户规模 |
| 迁移范围受限 | 传统二层VLAN 无法跨越三层边界，VM 热迁移只能局限在小范围二层域内 |

##### 1.2 VXLAN 的定位

VXLAN（Virtual eXtensible Local Area Network，RFC 7348）是一种 **MAC-in-UDP 的 Overlay 隧道技术**：把原始二层以太帧封装在 UDP 报文中，借助物理网络的三层路由传输，在三层 Underlay 之上构建逻辑上的虚拟大二层 Overlay。

| 挑战 | VXLAN 应对 |
|---|---|
| MAC 表规格 | 除 VXLAN 边缘设备外，Underlay 中间设备只按外层 IP/MAC 转发，不学习 VM 的 MAC |
| 隔离能力 | 引入 24 bit 的 **VNI**，支持约 1600 万个逻辑网段 |
| 迁移范围 | 同一 VNI 的 VM 即使物理位置跨三层网络，逻辑上仍位于同一二层域 |

**Underlay 与 Overlay**：Underlay 是由物理交换机组成的承载网，通常运行 OSPF 或 EBGP 提供 VTEP 之间的三层可达性，不感知 Overlay 内主机与路由；Overlay 是借助隧道在 Underlay 上搭建的逻辑二/三层网络，拥有独立的转发平面与控制协议。按 VTEP 所在位置，Overlay 分为 **Network Overlay**（隧道端点均为物理交换机，分集中式与分布式网关）、**Host Overlay**（隧道端点为服务器内 vSwitch，Spine/Leaf 仅做高速 IP 转发）与 **Hybrid Overlay**（虚拟与物理交换机混合作为端点）。

---
#### 2. VXLAN 报文格式

![Overlay-VXLAN封装与转发](/notes/images/Overlay-VXLAN%E5%B0%81%E8%A3%85%E4%B8%8E%E8%BD%AC%E5%8F%91.png)

VXLAN 封装自外向内为：外层以太帧头 → 外层 IP 头 → UDP 头 → VXLAN 头 → 原始二层以太帧（含内层 IP 与载荷）。

| 字段 | 位置 | 含义 |
|---|---|---|
| 外层源/目的 IP | 外层 IP 头 | 源为源端 VTEP IP，目的为对端 VTEP IP |
| 源 UDP 端口 | UDP 头 | 由内层报文特征哈希计算，用于在 Underlay 中实现 ECMP 负载分担 |
| 目的 UDP 端口 | UDP 头 | 固定 **4789**（IANA 为 VXLAN 分配） |
| Flags | VXLAN 头 | 8 bit，标准取值 `00001000`（I 位为 1 表示 VNI 有效） |
| VNI | VXLAN 头 | 24 bit VXLAN 网络标识，区分 Overlay 二层/三层域 |
| 保留字段 | VXLAN 头 | 8 bit + 24 bit，华为 CloudEngine S 系列对保留字段有自定义 |

---
#### 3. 核心概念与业务接入

| 概念 | 说明 |
|---|---|
| NVE（Network Virtualization Edge） | 运行 VXLAN 的网络虚拟化边缘实体，可为硬件交换机或虚拟交换机；负责在三层网络上构建二层虚拟网络 |
| VTEP（VXLAN Tunnel Endpoint） | 位于 NVE 中的隧道端点，执行 VXLAN 封装与解封装；一对 VTEP 地址确定一条 VXLAN 隧道，通常使用 Loopback 接口地址 |
| VNI | **L2 VNI** 类似 VLAN ID，标识二层广播域；**L3 VNI** 关联 VPN 实例，用于跨子网的三层转发 |
| BD（Bridge Domain） | 广播域，类似传统 VLAN；一个 BD 绑定一个 L2 VNI，VXLAN 网络内广播仅在 BD 内泛洪 |
| VBDIF | 基于 BD 创建的三层逻辑接口，类似 VLANIF，作为 VXLAN 内终端的网关，实现不同 BD 间及 VXLAN 与非 VXLAN 网络间通信 |

**业务接入点（VAP）** 把传统二层流量注入 BD，主要有两种方式：

- **二层子接口方式**：在物理口上创建二层子接口，按流封装类型（`dot1q`、`untag`、`default`、`qinq`）匹配不同 VLAN/标签的帧并绑定到指定 BD；
- **VLAN 绑定方式**：在 BD 视图下执行 二层子接口绑定 VLAN，把全局 VLAN 的流量整体注入 BD。

---
#### 4. 隧道建立与 MAC 地址学习

##### 4.1 静态 VXLAN 隧道

只要两端 VTEP 三层路由可达，手工配置本端 `source`、远端 头端复制对等体列表 与 VNI 即可建立隧道。N 台设备全互联需手工配置 `N(N-1)/2` 条头端复制列表，配置工作量大且无控制平面，故适合小规模或实验验证。

##### 4.2 数据平面「泛洪与学习」

静态 VXLAN 通过数据平面流量泛洪完成 VTEP 发现与主机信息（MAC、IP、VNI、网关 VTEP）学习：

1. PC1 发送 ARP 请求广播帧，SW1 根据子接口/VLAN 绑定判断所属 BD 与 VNI，同时把 PC1 源 MAC 记录到该 BD 的 MAC 表（出接口为本地接入端口）；
2. SW1 对 ARP 请求做 VXLAN 封装，按头端复制列表向所有远端 VTEP 复制发送（BUM 转发）；
3. SW2 解封装后，把 PC1 的 MAC 记录到 BD 的 MAC 表，出接口指向 SW1 的 VTEP 地址，并在本地 BD 内广播 ARP；
4. PC2 单播回复 ARP 应答，SW2 学习 PC2 的本地 MAC，并封装 VXLAN 发往 VTEP 1.1.1.1；SW1 解封装后记录 PC2 的 MAC 与远端 VTEP 对应关系，转发给 PC1。

此后同子网已知单播即按 BD 内 MAC 表直接封装为单播 VXLAN 报文，不再泛洪。**BUM（Broadcast / Unknown unicast / Multicast）流量**则始终按头端复制列表在 VTEP 间复制多份。泛洪学习带来大量广播开销，这是引入 BGP EVPN 作为控制平面的核心动因。

---
#### 5. 同子网与跨子网转发流程

##### 5.1 同子网二层转发

PC1 与 PC2 属同一 VNI 且 MAC 表项已知：PC1 发出单播帧 → 源 VTEP 查 BD 的 MAC 表得到出接口为远端 VTEP → 封装 VXLAN 头（VNI=L2 VNI）与外层 IP 头（目的为对端 VTEP）→ 经 Underlay 路由转发 → 对端 VTEP 解封装，查本地 BD 的 MAC 表从对应端口发给 PC2。

##### 5.2 跨子网三层转发（集中式网关示例）

PC1（192.168.1.10/24，BD 100 / VNI 10000）访问 PC2（192.168.2.10/24，BD 200 / VNI 20000），网关集中在 SW3：

1. PC1 判断目的跨网段，把报文发往网关 MAC（VBDIF100）；
2. SW1 执行 L2 查表，发现目的 MAC 对应远端 VTEP（SW3），封装 VNI 10000 发往 SW3；
3. SW3 解封装发现目的 MAC 为自身 VBDIF100 的 MAC，转交路由模块做 L3 查表，匹配 VBDIF200 的直连路由；
4. 查 ARP 得到 PC2 的 MAC，再查 MAC 表得知出接口为远端 VTEP（SW2），封装 VNI 20000 发往 SW2；
5. SW2 解封装，目的 MAC 非自身接口 MAC，执行 L2 查表转发给 PC2。

---
#### 6. 集中式网关与分布式网关

| 维度 | 集中式网关 | 分布式网关 |
|---|---|---|
| L3 网关位置 | 集中部署在一台（或一对）设备上 | 每个 VTEP 节点同时承担 L2 与 L3 网关 |
| 跨子网流量路径 | 所有跨子网流量均绕行集中网关，可能次优 | 本地网关直接转发，路径最优 |
| ARP 表项压力 | 集中网关需维护全网终端 ARP，易成规格瓶颈 | 每个 VTEP 只学习本地下挂终端 ARP，扩展性强 |
| 配置复杂度 | 简单，便于集中管理 | 相对复杂，通常需配合 BGP EVPN 同步主机路由 |

数据中心推荐 **Spine-Leaf + 分布式网关**架构：Spine 执行高速三层路由转发且不感知 VXLAN，Leaf 负责资源接入与 VXLAN 封装/解封装；Leaf 与 Spine 全连接形成 ECMP 路径。当 Leaf 组成 M-LAG 双活接入网关时，两台设备的 NVE 接口 IP 与 MAC 必须相同，且需配置 Monitor-link（Server Leaf）或逃生路由（Border Leaf）应对故障场景。

---
#### 7. VXLAN QoS 与广播优化

VXLAN 封装会改变报文的优先级字段位置，需要在原始报文 QoS 优先级、设备内部本地优先级与封装后外层优先级之间做映射：

- 缺省情况下，加封装报文的**外层 802.1p** 由内部优先级映射，内层 802.1p 保持不变；配置 `qos phb marking 8021p disable` 后外层 802.1p 置 0；
- 缺省情况下，加封装报文的**外层 DSCP 为 0**，内层 DSCP 保持不变；配置 使能 DSCP 标记 后外层 DSCP 由内部优先级映射；
- 对端 VTEP 解封装前依据外层 DSCP/802.1p 映射回内部优先级，保证 Underlay 中按业务等级调度。

在 BD 内为减少 BUM 泛洪，可在接入侧配置端口隔离使用户间无法二层互通，再在 VBDIF 上开启本地 ARP 代理实现同网段隔离用户互通。更彻底的方案是由 BGP EVPN 控制面同步主机信息做 ARP 广播抑制与 MAC 通告。

---
#### 8. 分层排障

| 现象          | 排查方向                                                                                                             |
| ----------- | ---------------------------------------------------------------------------------------------------------------- |
| VXLAN 隧道未建立 | 两端 VTEP IP 之间 Underlay 三层不可达（IGP/BGP 未发布 Loopback）；静态 头端复制对等体列表 遗漏或错误；动态隧道需检查 BGP EVPN 对等体与 Type 3 路由 |
| 同子网不通       | BD 与 VNI 映射两端不一致；业务接入点封装类型（untag/dot1q/qinq）与终端实际 VLAN 不匹配；BD 内 MAC 表未学到或指向错误 VTEP                               |
| 跨子网不通       | 网关 VBDIF 未配置或 IP 错误；集中式网关到两端 VTEP 隧道不完整；L3 网关上 ARP 或路由缺失；分布式网关需检查 L3 VNI 与 VPN 实例 RT                             |
| BUM 泛洪过大    | 静态泛洪学习场景下 ARP 广播多，建议引入 BGP EVPN、开启 ARP 广播抑制与本地 ARP 代理                                                            |
| ECMP 不分担    | Underlay 链路哈希未包含 UDP 源端口，或 VXLAN 源 UDP 端口未基于内层流特征哈希                                                              |
| MTU 丢包      | VXLAN 封装增加约 50 字节，Underlay 接口 MTU 需相应调大或调整 TCP MSS                                                               |

---

### EVPN（BGP EVPN / VXLAN EVPN）

#### 9. 产生背景：从 VPLS 到 EVPN

##### 9.1 VPLS 的固有缺陷

VPLS（Virtual Private LAN Service）在 MPLS 网络上模拟二层交换：创建承载隧道与 PW（伪线）、创建 VSI、把 PW 与 AC 绑定到 VSI，通过**数据平面广播泛洪**学习 MAC 地址。它在 CE 双归接入时暴露三个问题：

1. **单活接入与负载不均**：为避免环路，CE 双归中一条链路被阻塞，PE 间也无法形成多路径，链路利用率低；
2. **故障收敛慢**：链路故障后需发送 MAC-Withdraw 通知远端清除大量 MAC 并重新学习，收敛时间与 MAC 数量强相关（可达十秒级）；
3. **部署复杂**：缺少控制平面统一分发 MAC 与隧道端点信息。

##### 9.2 EVPN 的定位

EVPN（Ethernet Virtual Private Network，RFC 7432）引入 **MP-BGP 控制平面**统一传递 MAC 与 IP 地址，实现**转控分离**：控制面由 BGP EVPN 路由负责主机信息通告、隧道端点发现与多归属协同；数据面可承载于 MPLS、VXLAN、GRE、SRv6 等多种隧道。由此带来 CE 多活接入、全路径负载分担、快速收敛、PE 成员自动发现、环路避免与广播优化等价值，并随 Type 5 等路由扩展同时支持 L2VPN 与 L3VPN，广泛应用于数据中心（RFC 8365 NVO）、园区网、广域网与 SD-WAN。

---
#### 10. 基本术语与三张转发表

| 术语 | 含义 |
|---|---|
| ES / ESI | Ethernet Segment，用户站点连接到 PE 的一组以太链路；ESI 为 10 字节全局唯一标识，同一 ES 双归的两个 PE 必须配置相同 ESI（手工 Type 0，或由 LACP System MAC + Port Key 生成 Type 1 等） |
| EVI | EVPN 实例，标识一个 EVPN 客户 |
| MAC-VRF | PE 上属于某个 EVI 的 MAC 地址表，不同 EVI 拥有独立 MAC 表 |
| RD / RT | RD 唯一标识 EVI 以区分不同实例路由；RT 扩展团体属性控制 EVPN 路由的引入与发布 |
| DF（Designated Forwarder） | CE 多归属场景下，被选举为唯一向 CE 转发 BUM 流量的 PE |
| ESI Label | Type 1 路由携带的扩展团体属性，用于多归水平分割与快速收敛 |
| BUM | 广播、未知单播、组播流量 |

EVPN 维护三张表指导转发：**MAC-VRF 表**（已知单播）、**BUM 流量转发表**（广播/未知单播/组播）、**ES 成员信息表**（记录各 ESI 对应的 PE 成员及 ESI 标签）。

---
#### 11. BGP EVPN 协议框架与五类路由

EVPN 在 MP-BGP 中定义新 NLRI（EVPN NLRI），由 `MP_REACH_NLRI` 属性携带，**AFI = 25（L2VPN）、SAFI = 70（EVPN）**；下一跳为 VTEP/PE 地址，RD/RT 及 MAC Mobility、ESI Label、ES-Import RT、EVPN Router's MAC 等扩展团体属性承载控制信息。

| 路由类型 | 名称 | 核心作用 | 携带标签 |
|---|---|---|---|
| Type 1 | Ethernet A-D Route | 分 per ES 与 per EVI 两种：快速收敛（批量撤销 MAC）、别名（多归路径分担）、多活指示、通告 ESI 标签实现水平分割 | ESI Label |
| Type 2 | MAC/IP Advertisement Route | 主机 MAC 通告、MAC/IP 绑定、ARP 通告、主机 IP 路由通告与 MAC 迁移；含 MAC/IP、二层 VNI、三层 VNI 等 | 单播标签 / L2 VNI、L3 VNI |
| Type 3 | Inclusive Multicast Route | 组播隧道端点自动发现、VXLAN 隧道动态建立与 BUM 转发表生成；PMSI 属性中 Tunnel Type=6（Ingress Replication） | BUM 标签 / L2 VNI |
| Type 4 | Ethernet Segment Route | ES 成员自动发现、DF 选举；携带 ESI 与 ES-Import RT | 无标签 |
| Type 5 | IP Prefix Route | 传播主机或网段 IP 前缀，支持 L3VPN 与访问外部网络 | L3 VNI |

##### 11.1 两阶段工作流程

- **启动阶段**：建立 EVPN 实例与空 MAC-VRF → 交互 **Type 3** 建立 BUM 流量转发表 → 多归场景交互 **Type 4** 完成 ES 发现与 DF 选举 → 交互 **Type 1** 分发 ESI 标签，形成 ES 成员信息表；
- **流量转发阶段**：CE 侧流量触发 PE 本地学习 MAC，并通过 **Type 2** 向远端通告 MAC/IP，后续按标签执行单播转发。

---
#### 12. 多归属关键机制

| 机制 | 实现 | 价值 |
|---|---|---|
| DF 选举 | Type 4 路由携带 ESI 与 ES-Import RT；PE 启动定时器（缺省 3 秒）收集同 ES 的 PE 列表并按序选出 DF；缺省基于接口选举，可改为基于 VLAN 选举以均衡 BUM 流量 | 同一 ES 只由一台 PE 向 CE 转发 BUM，避免发送多份 |
| 水平分割 | Type 1（per ES）携带 ESI Label；PE 向同 ES 的另一 PE 发 BUM 时打上该 ESI 标签，接收方识别是自己分配的标签即丢弃 | 防止 BUM 流量从 CE 绕回同一 ES 形成环路 |
| 别名（Aliasing） | 结合 Type 1（per EVI）与 Type 1（per ES），即使某多归 PE 未学习到某 MAC，远端仍可把流量分担到该 PE | 实现多归全路径负载分担 |
| 批量撤销与快速收敛 | PE 检测到 CE 链路故障，撤销本地 MAC 并发送 Ethernet A-D per ES 路由，通知所有远端一次性撤销该 ES 的全部 MAC | 收敛时间不再与 MAC 数量线性相关 |
| 负载分担 | 远端 PE 的 MAC-VRF 中为同一 MAC 形成指向多个归属 PE 的下一跳与标签，按负载分担算法选路 | 全路径 ECMP |

---
#### 13. EVPN 与 VXLAN 结合（VXLAN EVPN / NVO）

![Overlay-EVPN分布式网关对称IRB](/notes/images/Overlay-EVPN%E5%88%86%E5%B8%83%E5%BC%8F%E7%BD%91%E5%85%B3%E5%AF%B9%E7%A7%B0IRB.png)

静态 VXLAN 无控制面，N 节点需 N(N−1)/2 条头端列表且泛洪学习 MAC。BGP EVPN 作为 VXLAN 控制面后，把 VTEP 发现与主机信息学习**从数据平面转移到控制平面**：

1. **隧道自动建立**：VTEP 间互发 **Type 3** 路由传递二层 VNI 与 Originating Router's IP（VTEP IP），若 VTEP 三层可达即建立动态 VXLAN 隧道，并对相同 VNI 生成头端复制列表用于 BUM 转发；
2. **主机 MAC / ARP / IP 通告**：**Type 2** 路由在不同场景携带不同内容——MAC 路由仅含 MAC + 二层 VNI；ARP 类型路由含 MAC + IP + 二层 VNI，用于 ARP 广播抑制与虚拟机迁移；IRB 类型路由含 MAC + IP + 二层 VNI + 三层 VNI，用于分布式网关主机 IP 路由通告；
3. **外部路由通告**：**Type 5** 路由携带 IP 前缀与三层 VNI，把 VXLAN 外部网络路由注入 Fabric，指导内部主机访问外网。

在 VXLAN 场景中，Type 2/Type 5 路由通过 `EVPN Router's MAC Extended Community` 携带 VTEP 的 Router MAC，用于对称 IRB 转发时确认目的 VTEP 需执行三层查表。

##### 13.1 对称 IRB 与非对称 IRB

| 模式 | 转发行为 | 特点 |
|---|---|---|
| 非对称 IRB | Ingress VTEP 执行 L3 + L2 两次查表，Egress VTEP 仅执行 L2 查表；VTEP 间不传递 32 位主机 IP 路由，报文使用 L2 VNI | 控制面简单，但两端操作不对称 |
| 对称 IRB（华为实现） | Ingress 与 Egress VTEP 均执行 L3 查表；新增 IP VPN 实例与 L3 VNI，VBDIF 绑定 VPN 实例，VTEP 间通过 IRB 路由传递 32 位主机路由与 Router MAC | 两端操作对称、便于租户隔离与策略控制，是分布式网关主流实现 |

RT 匹配上，EVPN 实例的 RT 控制 MAC/IP 路由进入 BD 的 EVPN 路由表，IP VPN 实例的 `vpn-target evpn` 控制主机 IP 路由进入对应 IP VPN 实例路由表；只有路由 RT 与本地 EVPN IRT 及 IP VPN IRT（EVPN）均不匹配时才丢弃。

##### 13.2 关键增强特性

- **ARP 广播抑制**：三层网关使能主机信息收集后依据 ARP 生成 IRB/ARP 类型路由并同步到二层网关；二层网关收到 ARP 请求时若查到目的 IP 对应主机信息，直接把广播目的 MAC 替换为单播 MAC，实现「广播变单播」；
- **本地 ARP 代理 + Anycast Gateway**：在 VBDIF 开启本地 ARP 代理，由网关响应同网段 ARP 并以三层主机路由转发，ARP 报文被抑制在本地 VTEP 下；不同 VTEP 上相同编号 VBDIF 配置相同 IP 与 MAC，VM 迁移后无需重新解析网关 ARP，且不触发 ARP 冲突告警；
- **MAC Mobility**：Type 2 路由携带 MAC Mobility 扩展团体属性与递增序列号 Sequence Number，宣告 VM 从一台 VTEP 迁移到另一台 VTEP，其他 VTEP 收到更高序列号的路由后撤销旧路由并刷新表项（Sequence 由新网关递增后通告）；Sticky 位为 1 表示 MAC 固定不可迁移。

---
#### 14. 接入服务模式与跨域 EVPN

PE 上 EVPN 实例接入用户网络有三种常见服务模式：**Port Based**（物理接口直接绑定 EVI，仅二层）、**VLAN Based**（子接口分别绑定不同 EVI，支持二/三层）、**VLAN Bundle / VLAN-Aware Bundle**（不同 VLAN 映射至同一或不同 EVI，支持二/三层）。

跨域 EVPN 借鉴跨域 MPLS VPN，提供三种方案：

| 方案 | 邻居关系 | 标签层次 |
|---|---|---|
| Option A | PE 与 ASBR 建 EVPN 邻居，ASBR 间不跑 EVPN，通过子接口绑定 VPN 传 IP 路由 | 域内两层标签，域间无标签 |
| Option B | PE-ASBR 与 ASBR-ASBR 均建 EVPN 邻居，ASBR 收到 MAC/IP 路由后改下一跳为自己并重分配标签 | 域内两层，域间一层 EVPN 标签 |
| Option C | 两端 PE 间建立端到端 BGP LSP 与 EVPN 邻居，ASBR 不感知 MAC/IP 路由 | 域内三层，域间两层（EVPN + BGP 标签） |

---
#### 15. 典型应用场景

| 场景 | 数据面 / 控制面 | 价值 |
|---|---|---|
| 云数据中心（RFC 8365 NVO） | VXLAN + BGP EVPN，Spine 作 RR，Leaf 部署分布式网关 + M-LAG | 多租户大二层、VM 自由迁移、双活接入 |
| 虚拟化园区网 | VXLAN + BGP EVPN，Border/Edge 分层 | 终端策略统一、用户移动不改 IP |
| 广域 L2VPN / L3VPN | MPLS + EVPN，替代 VPLS | 多活、ECMP、快速收敛，支持 E-LINE/E-TREE/E-LAN |
| SD-WAN | IPsec VPN + EVPN（RR 与 CPE 间传递 Overlay VPN 路由） | 站点信息自动分发与智能选路 |

---

#### 16. 分层排障

| 现象 | 排查方向 |
|---|---|
| EVPN 对等体未建立 | EVPN Overlay 功能 未配置；Loopback 之间路由不可达；BGP L2VPN-EVPN 地址族未激活邻居 |
| 动态 VXLAN 隧道未建立 | Type 3 路由未收发或 VNI 不一致；VTEP IP 不可达；RT 匹配错误 |
| 主机 MAC 未同步 | Type 2 路由未生成或 RT 不匹配；EVPN 实例未绑定 BD；本地未学习到主机 MAC |
| 分布式网关跨子网不通 | L3 VNI 与 IP VPN 实例未绑定；IRB 路由未使能 IRB 路由发布；未开启 ARP 主机路由收集 导致无 32 位主机路由 |
| BUM 流量重复或成环 | 多归 ESI 配置不一致；DF 选举异常或 ES-Import RT 错误；ESI 标签水平分割未生效 |
| VM 迁移后流量不更新 | MAC Mobility 序列号未递增；Sticky 位误设为 1 禁止迁移 |
