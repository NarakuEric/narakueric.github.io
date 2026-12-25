---
title: VRRP协议
description: 局域网终端通常把默认网关指向单一出口路由器。
pubDate: 2026-12-25
category: 华为 Datacom
tags: [理论笔记, 华为, VLAN, MSTP, IPv6, Eth-Trunk, VRRP]
type: note
noteKind: theory
series: Huawei-Datacom/Theory
source: "https://github.com/NarakuEric/narakueric.github.io/blob/main/src/content/posts/obsidian/vrrp协议.md"
---

### 1. 产生背景与协议定位

局域网终端通常把默认网关指向单一出口路由器。该网关一旦故障，本网段所有主机访问外部网络的流量立即中断。部署多台网关虽可解决单点故障，但终端只能配置一个默认网关地址，若多台设备各自使用不同 IP，终端无法在故障后自动切换；若多台设备共用同一网关 IP，又会引发地址冲突与 ARP 混乱。

VRRP（Virtual Router Redundancy Protocol，虚拟路由器冗余协议）把多台运行 VRRP 的路由器接口联合抽象为**一台虚拟路由器**：对外提供一个统一的虚拟 IP 与虚拟 MAC，终端只需把虚拟 IP 设为默认网关；正常时由其中一台 Master 设备承担转发，Master 故障时由 Backup 设备接替，终端无需修改任何配置，从而实现网关冗余与业务连续性。

---

### 2. 基本概念

| 概念 | 含义 |
|---|---|
| VRRP 路由器 | 在接口上启用 VRRP 的路由器，协议基于接口工作 |
| VRID | 虚拟路由器标识符，同一个 VRRP 备份组的路由器接口配置相同 VRID |
| 虚拟路由器 | 每个 VRRP 组抽象出的逻辑设备，一个组只产生一台虚拟路由器 |
| 虚拟 IP 地址 | 管理员指定的一个或多个 IP，通常作为终端默认网关 |
| 虚拟 MAC 地址 | 格式固定为 `0000-5e00-01xx`，其中 `xx` 为 VRID 的十六进制值；Master 以该 MAC 响应虚拟 IP 的 ARP |
| Master | 组内唯一负责转发目的为虚拟 MAC 的报文、响应虚拟 IP 的 ARP 请求并周期性发送通告的设备 |
| Backup | 监听 Master 通告、随时准备接管转发的设备；不响应虚拟 IP 的 ARP、不转发目的为虚拟 MAC 的报文 |
| Priority | 主备选举依据，取值 0～255，值大者优先；相等时比较接口 IP 地址，大者优先 |

一个 VRRP 组中只能有一台 Master。VRRP 有两种版本：**VRRPv2 仅支持 IPv4**，**VRRPv3 同时支持 IPv4 与 IPv6**。

---

### 3. 报文与定时器

VRRP 只有一种报文：**Advertisement（通告）报文**，以组播方式发送到 `224.0.0.18`，因此只能在同一个广播域内传递。源 IP 为 Master 设备接口 IP（而非虚拟 IP）。关键字段包括：

| 字段 | 含义 |
|---|---|
| Ver / Type | 版本号（2 或 3）与报文类型 |
| Virtual Rtr ID | 关联的虚拟路由器标识 VRID |
| Priority | 发送设备的 VRRP 优先级 |
| Count IP Addrs | 报文中携带的虚拟 IP 地址个数 |
| Auth Type | 认证类型：0 不认证、1 明文密码、2 MD5（VRRPv2） |
| Adver Int | 通告发送间隔，缺省 1 秒，同组设备必须一致 |
| IP Address | 一个或多个虚拟 IP 地址 |
| Authentication Data | 认证密码信息 |

两个核心定时器：

- **ADVER_INTERVAL**：Master 周期发送通告的间隔，缺省 1 秒；
- **MASTER_DOWN**：Backup 等待多久未收到 Master 通告即切换为 Master，计算公式为 `MASTER_DOWN = 3 × ADVER_INTERVAL + Skew_Time`，其中 `Skew_Time = (256 − Priority) / 256`。优先级越高，Skew_Time 越小，接管越快。

---

### 4. 状态机与 Master 选举

VRRP 定义三种状态：**Initialize（初始）**、**Master（活动）**、**Backup（备份）**，另有管理 Down 状态。

#### 4.1 状态行为

| 状态 | 行为 |
|---|---|
| Master | 按 ADVER_INTERVAL 周期发送通告；以虚拟 MAC 响应虚拟 IP 的 ARP 请求；转发目的 MAC 为虚拟 MAC 的报文；默认允许 ping 通虚拟 IP；收到同优先级通告时比较源接口 IP，对端更大则切回 Backup |
| Backup | 接收 Master 通告以判断其存活；不响应虚拟 IP 的 ARP；丢弃目的 MAC 为虚拟 MAC 或目的 IP 为虚拟 IP 的报文；收到优先级相同或更高的通告时重置 MASTER_DOWN 定时器且不比较 IP |

#### 4.2 选举过程

设备创建 VRRP 后处于 Initialize，接口 Up 且优先级小于 255 时先进入 Backup，等待 MASTER_DOWN 超时后再转为 Master。若高优先级设备先启动，低优先级设备收到高优先级通告后稳定保持 Backup；若低优先级设备先启动，它会先成为 Master，高优先级设备加入后收到较低优先级通告，立即重新选举并抢占为 Master。

**优先级相等时**，双方 MASTER_DOWN 定时器同时超时并同时切为 Master，随后交换通告按接口 IP 大小决胜，IP 大者胜出，胜出者立即发送**免费 ARP** 通告虚拟 MAC，刷新上游与终端的 ARP 缓存。

**IP 地址拥有者**：若某设备接口 IP 与虚拟 IP 相同，则无条件直接成为 Master，其优先级自动视为 255（且 255 不能手工配置），无需等待定时器。

---

### 5. 主备切换与抢占

#### 5.1 两种故障切换路径

- **Master 主动退出**（如删除 VRRP 配置）：发送优先级为 0 的通告报文，Backup 收到后无需等待 MASTER_DOWN，仅经过 `Skew_Time` 即可快速切换为 Master；
- **Master 或链路故障**（无法发送通告）：Backup 等待 `3 × ADVER_INTERVAL + Skew_Time` 超时后切换为 Master，切换期间可能丢失少量流量。

#### 5.2 抢占模式与回切

抢占模式缺省开启：Backup 发现 Master 优先级低于自己时立即切换为 Master。非抢占模式下，即使发现更低优先级 Master 也维持 Backup，直到 Master 完全失效。

抢占有利于高优先级设备恢复后承载业务，但若主设备状态不稳定或网络抖动，会引发频繁主备切换与终端 ARP 表反复刷新。工程上通常配置**抢占延时定时器**，待状态稳定后再回切；开启抢占时的总切换时长约为 `3 × Adver_Interval + Skew_Time + Delay_Time`。

---

### 6. 典型组网与联动机制

#### 6.1 负载分担（多备份组）

单备份组只有一台 Master，另一台备份设备闲置。通过创建多个 VRRP 组，让同一设备在组 1 为 Master、在组 2 为 Backup，并把不同组虚拟 IP 分配给不同网段终端作网关，即可实现网关级负载分担与互为备份。

#### 6.2 监视上行接口（Track）

若 Master 的上行接口或链路故障而 VRRP 组所在下行链路正常，Master 仍会继续发送通告，Backup 不会接管，流量进入 Master 后无法外出，形成**流量黑洞**。配置 `track interface` 后，设备检测到上行故障即按设定值降低自身优先级（如 120 减 30 变为 90，低于 Backup），保证上行正常的 Backup 通过选举成为 Master。IP 地址拥有者与 Eth-Trunk 成员口不允许配置 VRRP 监视。

#### 6.3 与 BFD 联动

VRRP 组间链路故障时，VRRP 报文无法交互，Backup 需等 MASTER_DOWN 超时（约 3 秒以上）才切换，期间流量丢失。将 VRRP 与 BFD 会话绑定后，由 BFD 毫秒级检测组间通信故障并立即通知 VRRP 调整优先级或切换状态，可实现毫秒级主备切换。常见做法：Master 配置延时抢占，Backup 配置立即抢占，Backup 检测到 BFD Down 后提高优先级超过 Master 立即接管；故障恢复后 BFD Up，新 Master 降低优先级并发送通告，经延时后回切。

#### 6.4 与 MSTP 结合

园区网中 VRRP + MSTP 是经典组合：MSTP 把不同 VLAN 映射到不同实例并阻塞相应链路，防止二层环路；VRRP 为 VLAN 网关创建对应备份组，使不同 VLAN 的 Master 分布在不同物理设备上，既实现负载分担又保证网关冗余，并确保 VLAN 网关与生成树根桥位置一致，避免次优转发路径。

---

### 7. 华为 VRP 配置参考

```text
interface GigabitEthernet0/0/0
 ip address 192.168.1.253 24
 vrrp vrid 1 virtual-ip 192.168.1.254
 vrrp vrid 1 priority 120
 vrrp vrid 1 preempt-mode timer delay 10
 vrrp vrid 1 track interface GigabitEthernet0/0/1 reduced 30
 vrrp vrid 1 track bfd-session 1 increased 40
```

对端设备配置相同 VRID 与虚拟 IP，优先级保持缺省 100 或设为更低值。多备份组负载分担时，在两台设备上分别配置 `vrid 1` 和 `vrid 2`，交叉设置优先级并给不同 VLAN 终端分配对应虚拟 IP 作网关。

验证命令：`display vrrp`、`display vrrp statistics`、`display vrrp bfd-session`；重点关注 State、PriorityRun、Preempt/Delay Time、Virtual MAC、Track IF 状态。

---

### 8. 分层排障

| 现象 | 排查方向 |
|---|---|
| 双 Master 冲突 | 两端通告间隔不一致、不在同一广播域或组播 `224.0.0.18` 被阻断；认证类型或密码不一致；VRID/虚拟 IP 配置不一致 |
| 主备频繁切换 | 通告间隔内链路抖动或 CPU 过载导致通告丢失；未配置抢占延时；上行 Track 阈值设置过于敏感 |
| Master 上行断了但流量不通 | 未配置 `track interface` 或优先级降低后仍高于 Backup，导致未触发切换 |
| 终端无法访问网关 | 虚拟 IP 与接口 IP 冲突或掩码不一致；终端网关指向错误；Master 未以虚拟 MAC 响应 ARP |
| 切换时间过长 | 未联动 BFD，只能等待 MASTER_DOWN 超时；抢占延时设置过大 |
| 负载分担不生效 | 只创建了一个 VRRP 组；不同 VLAN 终端网关未分别指向不同虚拟 IP；VRRP 与 MSTP 根桥位置错配 |
