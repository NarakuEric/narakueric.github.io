---
title: "HCIE R&S Lab1 综合实验"
description: "HCIE R&S Lab1 Topology 假设S1不支持LACP，S1和S2互联的接口需要捆绑成一个二层逻辑接口。"
pubDate: 2026-05-15
category: "HCIE R&S"
tags: [实验笔记, 华为, HCIE, OSPF, BGP, IS-IS, VLAN, MSTP]
type: note
noteKind: experiment
series: "Huawei-Datacom/Experiment/HCIE R&S-Lab"
source: "https://github.com/NarakuEric/narakueric.github.io/blob/main/src/content/posts/obsidian/hcie-r-s-lab1.md"
---

HCIE-R&S-Lab1-Topology
## 1. Layer 2

### 1.1 链路聚合

假设S1不支持LACP，S1和S2互联的接口需要捆绑成一个二层逻辑接口。逻辑接口的成员链路，根据源-目的MAC，进行负载分担。

S1

```
interface Eth-Trunk0
	mode manual load-balance
	load-balance src-dst-mac
	trunkport GigabitEthernet 0/0/23 0/0/24
```

S2

```
interface Eth-Trunk0
	mode manual load-balance
	load-balance src-dst-mac
	trunkport GigabitEthernet 0/0/23 0/0/24
```

### 1.2 Link-type

1. S1、S2、S3、S4互连接口的链路类型为Trunk，允许除VLAN1外的所有VLAN通过。
2. CE1、CE2的VRRP虚拟IP地址10.3.1.254，为PC1的网关。CE1会周期性发送Sender IP为10.3.1.254、源MAC为00-00-5E-00-01-01的免费ARP。PC1与网关之间的数据包封装在VLAN10中（PC1收发untag的帧）。
3. CE1、CE2的VRRP虚拟IP地址10.3.2.254，为Server1的网关。CE2会周期性发送Sender IP为10.3.2.254、源MAC为00-00-5E-00-01-02的免费ARP。Server1与网关之间的数据包封装在VLAN20中（Server1收发untag的帧）。
4. VRRP的master设备重启时，在G0/0/2变为up1分钟后，才能重新成为master。

S1

```
vlan batch 10 20

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan all
	undo port trunk allow-pass vlan 1

interface GigabitEthernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan 10 20

interface GigabitEthernet0/0/12
	port link-type trunk
	port trunk allow-pass vlan all
	undo port trunk allow-pass vlan 1

interface Eth-Trunk0
	port link-type trunk
	port trunk allow-pass vlan all
	undo port trunk allow-pass vlan 1
```

S2

```
vlan batch 10 20

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan all
	undo port trunk allow-pass vlan 1

interface GigabitEthernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan 10 20

interface GigabitEthernet0/0/12
	port link-type trunk
	port trunk allow-pass vlan all
	undo port trunk allow-pass vlan 1

interface Eth-Trunk0
	port link-type trunk
	port trunk allow-pass vlan all
	undo port trunk allow-pass vlan 1
```

S3

```
vlan batch 10 20

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan all
	undo port trunk allow-pass vlan 1

interface GigabitEthernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan all
	undo port trunk allow-pass vlan 1

interface Ethernet0/0/1
	port link-type access
	port default vlan 20
```

S4

```
vlan batch 10 20

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan all
	undo port trunk allow-pass vlan 1

interface GigabitEthernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan all
	undo port trunk allow-pass vlan 1

interface Ethernet0/0/1
	port link-type access
	port default vlan 20
```

CE1

```
interface GigabitEthernet0/0/2.10
	arp broadcast enable
	vrrp vrid 1 virtual-ip 10.3.1.254
	vrrp vrid 1 priority 120
	vrrp vrid 1 preempt-mode timer delay 60

interface GigabitEthernet0/0/2.20
	arp broadcast enable
	vrrp vrid 2 virtual-ip 10.3.2.254
```

CE2

```
interface GigabitEthernet0/0/2.10
	vrrp vrid 1 virtual-ip 10.3.1.254
	arp broadcast enable

interface GigabitEthernet0/0/2.20
	arp broadcast enable
	vrrp vrid 2 virtual-ip 10.3.2.254
	vrrp vrid 2 priority 120
	vrrp vrid 2 preempt-mode timer delay 60
```

### 1.3 MSTP

1. S1、S2、S3、S4都运行MSTP。VLAN10在Instance 10，S1作为Primary Root，S2作为Secondary Root。VLAN20在Instance 20，S2作为Primary Root，S1作为Secondary Root。MSTP的region name是HUAWEI，Revision-level为12。
2. 除了交换机互连的接口，其他接口要确保不参与MSTP计算，由Disabled会直接转到Forwarding状态。

S1

```
stp mode mstp
stp region-configuration
	region-name HUAWEI
	revision-level 12
	instance 10 vlan 10
	instance 20 vlan 20
	active region-configuration

stp instance 10 root primary
stp instance 20 root secondary

interface GigabitEthernet 0/0/2
	stp edged-port enable
```

S2

```
stp mode mstp
stp region-configuration
	region-name HUAWEI
	revision-level 12
	instance 10 vlan 10
	instance 20 vlan 20
	active region-configuration

stp instance 10 root secondary
stp instance 20 root primary

interface GigabitEthernet 0/0/2
	stp edged-port enable
```

S1

```
stp mode mstp
stp region-configuration
	region-name HUAWEI
	revision-level 12
	instance 10 vlan 10
	instance 20 vlan 20
	active region-configuration

interface Ethernet0/0/1
	stp edged-port enable
```

S4

```
stp mode mstp
stp region-configuration
	region-name HUAWEI
	revision-level 12
	instance 10 vlan 10
	instance 20 vlan 20
	active region-configuration

interface Ethernet0/0/1
	stp edged-port enable
```

### 1.4 WAN

1. PE1-RR1的互连Serial接口，绑定为一个逻辑接口，成员链路采用HDLC。逻辑接口的IPv4地址、IPv6地址，请按照HCIE-R&S Topology、IPv6 Topology配置。
2. PE3-CE3的互连POS接口，绑定为一个逻辑接口，成员链路采用PPP。逻辑接口的IPv4地址，请按照HCIE-R&S Topology配置。

PE1

```
ipv6

interface Ip-Trunk1
	ipv6 enable
	ip address 10.1.13.1 255.255.255.252
	ipv6 address 2000:EAD8:99EF:CC3E:B2AD:9EFF:32DD:1300/127

interface Serial0/0/0
	link-protocol hdlc
	ip-trunk 1

interface Serial0/0/1
	link-protocol hdlc
	ip-trunk 1
```

RR1

```
ipv6

interface Ip-Trunk1
	ipv6 enable
	ip address 10.1.13.2 255.255.255.252
	ipv6 address 2000:EAD8:99EF:CC3E:B2AD:9EFF:32DD:1301/127

interface Serial0/0/0
	link-protocol hdlc
	ip-trunk 1

interface Serial0/0/1
	link-protocol hdlc
	ip-trunk 1
```

PE3

```
interface Mp-group 0/0/1
	ip address 10.2.33.2 255.255.255.252

interface Pos4/0/0
	link-protocol ppp
	ppp mp Mp-group 0/0/1

interface Pos6/0/0
	link-protocol ppp
	ppp mp Mp-group 0/0/1
```

CE3

```
interface Mp-group 0/0/1
	ip address 10.2.33.1 255.255.255.252

interface Pos4/0/0
	link-protocol ppp
	ppp mp Mp-group 0/0/1

interface Pos6/0/0
	link-protocol ppp
	ppp mp Mp-group 0/0/1
```
## 2 IPv4 IGP

### 2.1 基本配置

1. 所有设备的接口IPv4地址，按照HCIE-R&S Topology配置。（除PE1-RR1的逻辑接口之外，已预配置）
2. Router-id与Loopback0的IPv4地址相同。MPLS域中各设备的Loopback0为172.16.0.0/16的32位主机地址。（已预配置）

### 2.2 OSPF

1. CE1和CE2之间的链路，及该两台设备的Loopback0，通告进OSPF区域。（预配，需检查）
2. CE1的G0/0/2.10和CE0/0/2.20，CE2的GE0/0/2.10和GE的0/0/2.20，直连网段宣告进OSPF区域0，但这些接口不能收发OSPF报文。
3. RR2、P2、PE3、PE4在OSPF区域0中，cost如 IGP Topology配置。（预配，需检查）
4. PE3-PE4的OSPF链路类型为P2P。
5. 在AS200中，在PE4上把Loopback0地址引入OSPF，各OSPF网元到PE4 Loopback0的路由要包含内部cost。

CE1

```
ospf 1
	silent-interface GigabitEthernet0/0/2.10
	silent-interface GigabitEthernet0/0/2.20
	area 0.0.0.0
		network 10.3.1.1 0.0.0.0
		network 10.3.2.1 0.0.0.0
```

CE2

```
ospf 1
	silent-interface GigabitEthernet0/0/2.10
	silent-interface GigabitEthernet0/0/2.20
	area 0.0.0.0
		network 10.3.1.2 0.0.0.0
		network 10.3.2.2 0.0.0.0
```

PE3

```
interface GigabitEthernet0/0/0
	ospf network-type p2p
```

PE4

```
interface GigabitEthernet0/0/0
	ospf network-type p2p

ip ip-prefix PE4_Loopback0 index 10 permit 172.16.1.2 32

route-policy PE4_Loopback0 permit node 10
	if-match ip-prefix PE4_Loopback0

ospf 1 
	import-route direct type 1 route-policy PE4_Loopback0
```

### 2.3 IS-IS

1. AS100内Loopback0和互连接口全部开启 IS-IS协议，其中PE1、PE2路由类型L1，区域号为49.0001；RR1、P1路由类型L12，区域号为49.0001；ASBR1、ASBR2路由类型L2，区域号为49.0002。各网元System-ID唯一，cost-style为wide cost值如IGP Topology配置。（除 PE1-RR1之间的逻辑口外，已预配置）
2. RR2-P2的IS-IS链路类型为P2P。
3. 在RR2、P2上，IS-IS和OSPF双向引入前缀为172.16.0.0/16的主机路由，被引入的协议的cost要继承到引入后的协议中，P2和PE4的Loopback0互访走最优路径。配置要求有最好的扩展性。
4. P1的IS-IS进程：产生LSP的最大延迟时间是1s，初始延迟为50ms递增时间为50ms；使能LSP的快速扩散特性； SPF计算最大延迟为1s，初始延迟为100ms，递增时间为100ms。

PE1

```
interface Ip-Trunk 1
	isis enable 1
	isis cost 1500
```

RR1

```
interface Ip-Trunk 1
	isis enable 1
	isis cost 1500
```

P1

```
isis 1
	timer lsp-generation 1 50 50 level-1
	timer lsp-generation 1 50 50 level-2
	flash-flood level-1
	flash-flood level-2
	timer spf 1 100 100
```

RR2

```
interface GigabitEthernet0/0/0
	isis circuit-type p2p
```

```
ip ip-prefix Loopback index 10 permit 172.16.0.0 16 greater-equal 32 less-equal 32

route-policy ospf_to_isis deny node 10
	if-match tag 200
route-policy ospf_to_isis permit node 20
	if-match ip-prefix Loopback
	apply tag 100

route-policy isis_to_ospf deny node 10
	if-match tag 400
route-policy isis_to_ospf permit node 20
	if-match ip-prefix Loopback
	apply tag 300

isis 1 //第一步
	import-route ospf 1 inherit-cost route-policy ospf_to_isis

ospf 1 //第三步
	default cost inherit-metric
	import-route isis 1 route-policy isis_to_ospf
```

```
route-policy RL&Sub_Path permit node 10 
	if-match tag 200
	apply preference 150

ospf 1 
	preference ase route-policy RL&Sub_Path 10
```

P2

```
interface GigabitEthernet0/0/0
	isis circuit-type p2p
```

```
ip ip-prefix Loopback index 10 permit 172.16.0.0 16 greater-equal 32 less-equal 32

route-policy ospf_to_isis deny node 10
	if-match tag 100
route-policy ospf_to_isis permit node 20
	if-match ip-prefix Loopback
	apply tag 200

route-policy isis_to_ospf deny node 10
	if-match tag 300
route-policy isis_to_ospf permit node 20
	if-match ip-prefix Loopback
	apply tag 400

ospf 1 //第二步
	default cost inherit-metric
	import-route isis 1 route-policy isis_to_ospf

isis 1 //第四步
	import-route ospf 1 inherit-cost route-policy ospf_to_isis
```

```
route-policy RL&Sub_Path permit node 10
	if-match tag 300
	apply preference 150

ospf 1 
	preference ase route-policy RL&Sub_Path 10
```

//双点双向重分发，先上后下，先逆后顺，先拒绝后标记。

## 3. MPLS VPN

### 3.1基础配置

1. CE1、CE2为VPN1的Hub-CE，PE1、PE2为Hub-PE；CE3、CE4为VPN的Spoke站点；PE3、PE4为Spoke-PE。
2. CE4为Multi-VPN-instance CE1，CE4的VPN实例VPN1，通过G0/0/1连接PE4。
3. 合理设置VPN1参数，使得Spoke站点互访的流量必须经过Hub-CE设备。当CE1-PE1链路断开的情况下，PE1仍然可以学习到CE1的业务路由。（PE3上的VPN1的RD为100:13，出RT为100:1，入RT为200:1）

CE4

```
ip vpn-instance VPN1
	ipv4-family
	route-distinguisher 100:14

interface GigabitEthernet0/0/1
	ip binding vpn-instance VPN1
	ip address 10.2.41.1 255.255.255.252

interface LoopBack0
	ip binding vpn-instance VPN1
	ip address 172.17.1.4 255.255.255.255

interface LoopBack1
	ip binding vpn-instance VPN1
	ip address 10.3.3.4 255.255.255.255
```

PE1

```
ip vpn-instance VPN1_IN
	ipv4-family
		route-distinguisher 100:10
		vpn-target 100:1 import-extcommunity
		vpn-target 400:1 import-extcommunity

ip vpn-instance VPN1_OUT
	ipv4-family
		route-distinguisher 100:12
		vpn-target 200:1 export-extcommunity
		vpn-target 300:1 import-extcommunity
```

```
interface GigabitEthernet0/0/1.1
	ip binding vpn-instance VPN1_IN
	ip address 10.2.11.2 255.255.255.252
	arp broadcast enable

interface GigabitEthernet0/0/1.2
	ip binding vpn-instance VPN1_OUT
	ip address 10.2.11.6 255.255.255.252
	arp broadcast enable
```

PE2

```
ip vpn-instance VPN1_IN
	ipv4-family
		route-distinguisher 100:11
		vpn-target 100:1 import-extcommunity
		vpn-target 400:1 export-extcommunity

ip vpn-instance VPN1_OUT
	ipv4-family
		route-distinguisher 100:15
		vpn-target 200:1 export-extcommunity
		vpn-target 300:1 export-extcommunity
```

```
interface GigabitEthernet0/0/1.1
	ip binding vpn-instance VPN1_IN
	ip address 10.2.22.2 255.255.255.252
	arp broadcast enable

interface GigabitEthernet0/0/1.2
	ip binding vpn-instance VPN1_OUT
	ip address 10.2.22.6 255.255.255.252
	arp broadcast enable
```

PE3

```
ip vpn-instance VPN1
	ipv4-family
		route-distinguisher 100:13
		vpn-target 100:1 export-extcommunity
		vpn-target 200:1 import-extcommunity

interface Mp-group0/0/1
	ip binding vpn-instance VPN1
	ip address 10.2.33.2 255.255.255.252
```

PE4

```
ip vpn-instance VPN1
	ipv4-family
		route-distinguisher 100:14
		vpn-target 100:1 export-extcommunity
		vpn-target 200:1 import-extcommunity

interface GigabitEthernet0/0/1
	ip binding vpn-instance VPN1
	ip address 10.2.41.2 255.255.255.252
```

### 3.2 MPLS路由传递

1. CE1通过G0/0/1.1和G0/0/1.2建立直接EBGP邻居，接入PE1。CE1通过G0/0/1.2向PE1通告BGP 路由，update中，某些路由信息的AS-path中有200。在CE1上，将OSPF 路由导入BGP。
2. CE2通过G0/0/1.1 和G0/0/1.2建立直接EBGP 邻居，接入PE2。CE2通过G0/0/1.2向PE1通告BGP路由，update中，某些路由信息的AS-path中有200。在CE2上，将OSPF路由导入BGP。
3. CE3 通过OSPF区域1接入PE3，通过PE3-CE3的逻辑接口互通，通告CE3的各环回口；CE4通过OSPF区域0接入PE4，通过PE4-CE4的G0/0/1接口互通，通告CE4的各环回口。
4. 在AS100、AS200内建立IBGP IPv4邻居关系，RR1是PE1、PE2、P1、ASBR1、ASBR2的反射器； RR2是PE3、PE4、P2、ASBR3、ASBR4的反射器。 ASBR1-ASBR3，ASBR2-ASBR4建立EBGP IPv4邻居关系。（已预配）
5. 在ASBR上，将IS-IS的Loopback0路由引入BGP。

PE1

```
bgp 100
	ipv4-family vpn-instance VPN1_IN
		peer 10.2.11.1 as-number 65000
	
	ipv4-family vpn-instance VPN1_OUT
		peer 10.2.11.5 as-number 65000
		peer 10.2.11.5 allow-as-loop
```

CE1

```
interface GigabitEthernet 0/0/1.1
	arp broadcast enable

interface GigabitEthernet 0/0/1.2
	arp broadcast enable

bgp 65000
	peer 10.2.11.2 as-number 100 
	peer 10.2.11.6 as-number 100
	import-route ospf 1 med 0
```

PE2

```
bgp 100
	ipv4-family vpn-instance VPN1_IN
		peer 10.2.22.1 as-number 65000

	ipv4-family vpn-instance VPN1_OUT
		peer 10.2.22.5 as-number 65000
		peer 10.2.22.5 allow-as-loop
```

CE2

```
interface GigabitEthernet 0/0/1.1
	arp broadcast enable

interface GigabitEthernet 0/0/1.2
	arp broadcast enable

bgp 65000
	peer 10.2.22.2 as-number 100 
	peer 10.2.22.6 as-number 100
	import-route ospf 1 med 0
```

PE3

```
ospf 2 vpn-instance VPN1
	area 0.0.0.1 
	network 10.2.33.2 0.0.0.0
```

CE3

```
ospf 2
	area 0.0.0.1
		network 10.2.33.1 0.0.0.0
		network 10.3.3.3 0.0.0.0
		network 172.17.1.3 0.0.0.0
```

PE4

```
ospf 2 vpn-instance VPN1
	area 0.0.0.0 
		network 10.2.41.2 0.0.0.0 
```

CE4

```
ospf 2 vpn-instance VPN1
	vpn-instance-capability simple
	area 0.0.0.0 
		network 10.2.41.1 0.0.0.0 
		network 10.3.3.4 0.0.0.0 
		network 172.17.1.4 0.0.0.0
```

ASBR1~2

```
ip ip-prefix Loopback index 10 permit 172.16.0.0 16 greater-equal 32 less-equal 32

route-policy Loopback permit node 10
	if-match ip-prefix Loopback

bgp 100
	import-route isis 1 route-policy Loopback
```

ASBR3~4

```
ip ip-prefix Loopback index 10 permit 172.16.0.0 16 greater-equal 32 less-equal 32

route-policy Loopback permit node 10
	if-match ip-prefix Loopback

bgp 200
	import-route isis 1 route-policy Loopback
```

### 3.3 Option C1

1. AS100、AS200内各网元配置MPLS LSR-ID，全局使能MPLS、MPLS LDP。AS100、AS200内各有直连链路建立LDP邻居。（除PE1-RR1 之间，其余已配）
2. 各站点通过MPLS BGP VPN跨域Option C方案一，能够相互学习路由，MPLS域不能出现次优路径。
3. CE-PE1之间链路断开，CE1设备仍跨域学习到spoke业务网段；CE-PE2之间链路断开，CE2设备仍可以学习到spoke业务网段。配置保障有最好的扩展性。

RR1

```
interface Ip-Trunk1
	mpls
	mpls ldp
```

```
bgp 100
	peer 172.16.1.1 label-route-capability
	peer 172.16.1.4 label-route-capability
	peer 172.16.1.5 label-route-capability
	peer 172.16.1.6 label-route-capability
	peer 172.16.1.20 label-route-capability
	
	ipv4-family vpnv4
		undo policy vpn-target
		peer 172.16.1.1 enable
		peer 172.16.1.1 reflect-client
		peer 172.16.1.1 next-hop-invariable
		peer 172.16.1.4 enable
		peer 172.16.1.4 reflect-client
		peer 172.16.1.5 enable
		peer 172.16.1.5 reflect-client
		peer 172.16.1.6 enable
		peer 172.16.1.6 reflect-client
		peer 172.16.1.20 enable
		peer 172.16.1.20 reflect-client
		peer 172.16.1.20 next-hop-invariable
```

```
bgp 100
	peer 172.16.1.9 as-number 200
	peer 172.16.1.9 ebgp-max-hop 10
	peer 172.16.1.9 connect-interface LoopBack0
	
	ipv4-family unicast
		undo peer 172.16.1.9 enable
	
	ipv4-family vpnv4
		peer 172.16.1.9 enable
		peer 172.16.1.9 next-hop-invariable
```

PE1

```
interface Ip-Trunk1
	mpls
	mpls ldp
```

```
bgp 100
	peer 172.16.1.3 label-route-capability
	
	ipv4-family vpnv4
		policy vpn-target
		peer 172.16.1.3 enable 
```

PE2

```
bgp 100
	peer 172.16.1.3 label-route-capability
	
	ipv4-family vpnv4
		policy vpn-target
		peer 172.16.1.3 enable 
```

ASBR1

```
bgp 100
	peer 172.16.1.3 label-route-capability
	
	ipv4-family vpnv4
		policy vpn-target
		peer 172.16.1.3 enable 
```

```
route-policy Label permit node 10
	apply mpls-label

route-policy New_Label permit node 10
	if-match mpls-label
	apply mpls-label

interface GigabitEthernet0/0/2
	mpls

bgp 100
	peer 10.1.57.2 label-route-capability
	peer 10.1.57.2 route-policy Label export
	peer 172.16.1.3 route-policy New_Label export
```

ASBR2

```
bgp 100
	peer 172.16.1.3 label-route-capability
	
	ipv4-family vpnv4
		policy vpn-target
		peer 172.16.1.3 enable 
```

```
route-policy Label permit node 10
	apply mpls-label

route-policy New_Label permit node 10
	if-match mpls-label
	apply mpls-label

interface GigabitEthernet0/0/2
	mpls

bgp 100
	peer 10.1.68.2 label-route-capability
	peer 10.1.68.2 route-policy Label export
	peer 172.16.1.3 route-policy New_Label export
```

RR2

```
bgp 200
	peer 172.16.1.2 label-route-capability
	peer 172.16.1.7 label-route-capability
	peer 172.16.1.8 label-route-capability
	peer 172.16.1.10 label-route-capability
	peer 172.16.1.11 label-route-capability
	
	ipv4-family vpnv4
		undo policy vpn-target
		peer 172.16.1.2 enable
		peer 172.16.1.2 reflect-client
		peer 172.16.1.2 next-hop-invariable
		peer 172.16.1.7 enable
		peer 172.16.1.7 reflect-client
		peer 172.16.1.8 enable
		peer 172.16.1.8 reflect-client
		peer 172.16.1.10 enable
		peer 172.16.1.10 reflect-client
		peer 172.16.1.11 enable
		peer 172.16.1.11 reflect-client
		peer 172.16.1.11 next-hop-invariable
```

```
bgp 200
	peer 172.16.1.3 as-number 100
	peer 172.16.1.3 ebgp-max-hop 10
	peer 172.16.1.3 connect-interface LoopBack0
	
	ipv4-family unicast
		undo peer 172.16.1.3 enable
	
	ipv4-family vpnv4
		peer 172.16.1.3 enable
		peer 172.16.1.3 next-hop-invariable
		peer 172.16.1.3 allow-as-loop 2
```

PE3

```
bgp 200
	peer 172.16.1.9 label-route-capability
	
	ipv4-family vpnv4
		policy vpn-target
		peer 172.16.1.9 enable
```

```
ospf 2 vpn-instance VPN1
	import-route bgp

bgp 200
	ipv4-family vpn-instance VPN1
		import-route ospf 2
```

PE4

```
bgp 200
	peer 172.16.1.9 label-route-capability
	
	ipv4-family vpnv4
		policy vpn-target
		peer 172.16.1.9 enable
```

```
ospf 2 vpn-instance VPN1
	import-route bgp

bgp 200
	ipv4-family vpn-instance VPN1
		import-route ospf 2
```

P2

```
bgp 200
	peer 172.16.1.9 label-route-capability
	
	ipv4-family vpnv4
		policy vpn-target
		peer 172.16.1.9 enable
```

ASBR3

```
bgp 200
	peer 172.16.1.9 label-route-capability
	
	ipv4-family vpnv4
		policy vpn-target
		peer 172.16.1.9 enable
```

```
route-policy Label permit node 10
	apply mpls-label

route-policy New_Label permit node 10
	if-match mpls-label
	apply mpls-label

interface GigabitEthernet0/0/2
	mpls

bgp 200
	peer 10.1.57.1 label-route-capability
	peer 10.1.57.1 route-policy Label export
	peer 172.16.1.9 route-policy New_Label export
```

ASBR4

```
bgp 200
	peer 172.16.1.9 label-route-capability
	
	ipv4-family vpnv4
		policy vpn-target
		peer 172.16.1.9 enable
```

```
route-policy Label permit node 10
	apply mpls-label

route-policy New_Label permit node 10
	if-match mpls-label
	apply mpls-label

interface GigabitEthernet0/0/2
	mpls

bgp 200
	peer 10.1.68.1 label-route-capability
	peer 10.1.68.1 route-policy Label export
	peer 172.16.1.9 route-policy New_Label export
```

CE1

```
route-policy bgp_to_ospf permit node 10
	apply tag 100

route-policy ospf_to_bgp deny node 10
	if-match tag 200
route-policy ospf_to_bgp permit node 20


ospf 1 //第一步
	import-route bgp route-policy bgp_to_ospf

bgp 65000 //第三步
	import-route ospf 1 med 0 route-policy ospf_to_bgp
```

CE2

```
route-policy ospf_to_bgp deny node 10
	if-match tag 100
route-policy ospf_to_bgp permit node 20

route-policy bgp_to_ospf permit node 10
	if-match tag 200

bgp 65000 //第二步
	import-route ospf 1 med 0 route-policy ospf_to_bgp

ospf 1 //第四步
	import-route bgp route-policy bgp_to_ospf
```

### 3.4 特性扩展

1. 在拓扑正常情况下，要求CE1、CE2访问spoke 网段时，不从本AS内绕行，EBGP优先级为120。
2. 在PE3、PE4上修改BGP local-preference属性，实现CE3、CE4访问非直接的10.3.x.0/24网段时，若x为奇数，PE3、PE4优选的下一跳为PE1；若x为偶数，PE3、PE4优选的下一跳PE2，不用考虑来回路径是否一致。

CE1

```
bgp 65000
	preference 120 255 255
```

CE2

```
bgp 65000
	preference 120 255 255
```

PE3

```
acl number 2000
	rule 5 permit source 10.3.0.0 0.0.254.0
acl number 2001
	rule 5 permit source 10.3.1.0 0.0.254.0

ip ip-prefix To_PE1 index 10 permit 172.16.1.1 32
ip ip-prefix To_PE2 index 10 permit 172.16.1.20 32

route-policy Local_Pref permit node 10
	if-match acl 2001
	if-match ip next-hop ip-prefix To_PE1
	apply local-preference 1000

route-policy Local_Pref permit node 20
	if-match acl 2000
	if-match ip next-hop ip-prefix To_PE2
	apply local-preference 1000

route-policy Local_Pref permit node 30

bgp 200
	ipv4-family vpnv4
		peer 172.16.1.9 route-policy Local_Pref import
```

PE4

```
acl number 2000
	rule 5 permit source 10.3.0.0 0.0.254.0
acl number 2001
	rule 5 permit source 10.3.1.0 0.0.254.0

ip ip-prefix To_PE1 index 10 permit 172.16.1.1 32
ip ip-prefix To_PE2 index 10 permit 172.16.1.20 32

route-policy Local_Pref permit node 10
	if-match acl 2001
	if-match ip next-hop ip-prefix To_PE1
	apply local-preference 1000

route-policy Local_Pref permit node 20
	if-match acl 2000
	if-match ip next-hop ip-prefix To_PE2
	apply local-preference 1000

route-policy Local_Pref permit node 30

bgp 200
	ipv4-family vpnv4
		peer 172.16.1.9 route-policy Local_Pref import
```

## 4 Feature

### 4.1 HA

1. CE1 配置静态的默认路由访问ISP，下一跳IP 为100.0.1.2，该默认路由要与CE1-ISP链路的BFD 状态绑定（CE1 的对端设备不支持BFD），感受故障时间要小于150ms。
2. CE2 配置静态的默认路由访问ISP，下一跳为200.0.2.2，该默认路由要与CE2-ISP的NQA ICMP 测试绑定，每隔3s 测试执行一次。
3. CE3，CE4 能够通过默认路由访问ISP。CE1-ISP 链路断开时，CE1 仍能访问ISP；CE2-ISP 链路断开时，CE2 仍能访问ISP。

CE1

```
bfd
bfd isp bind peer-ip 100.0.1.2 interface GigabitEthernet2/0/1 one-arm-echo
	discriminator local 1
	min-echo-rx-interval 50
	commit

ip route-static 0.0.0.0 0.0.0.0 100.0.1.2 track bfd-session isp
```

```
ospf 1
	default-route-advertise

bgp 65000
	peer 10.2.11.6 default-route-advertise
```

CE2

```
nqa test-instance administrator icmp
	test-type icmp
	destination-address ipv4 200.0.2.2
	frequency 3
	start now

ip route-static 0.0.0.0 0.0.0.0 200.0.2.2 track nqa administrator icmp
```

```
ospf 1
	default-route-advertise

bgp 65000
	peer 10.2.22.6 default-route-advertise
```

PE3&4

```
ospf 2 vpn-instance VPN1
	default-route-advertise
```

### 4.2 NAT

1. 在CE1上，10.3.0.0/16（不含10.3.2.10）的内网地址转换为102.0.1.2-102.0.1.6，通过G2/0/1 访问ISP；
2. 在CE2上，10.3.0.0/16（不含10.3.2.10）的内网地址转换为102.0.1.2-102.0.1.6，通过G2/0/2 访问ISP；
3. Server1拥有单独的公网地址102.0.1.1，对ISP提供FTP和HTTP。

CE1

```
nat address-group 1 102.0.1.2 102.0.1.6
acl number 2000  
	rule 5 deny source 10.3.2.10 0
	rule 10 permit source 10.3.0.0 0.0.255.255

interface GigabitEthernet 2/0/1
	nat outbound 2000 address-group 1

interface GigabitEthernet 2/0/1
	nat server protocol tcp global 102.0.1.1 www inside 10.3.2.10 www
	nat server protocol tcp global 102.0.1.1 ftp inside 10.3.2.10 ftp
```

CE2

```
nat address-group 1 102.0.1.2 102.0.1.6
acl number 2000  
	rule 5 deny source 10.3.2.10 0
	rule 10 permit source 10.3.0.0 0.0.255.255

interface GigabitEthernet 2/0/2
	nat outbound 2000 address-group 1

interface GigabitEthernet 2/0/2
	nat server protocol tcp global 102.0.1.1 www inside 10.3.2.10 www
	nat server protocol tcp global 102.0.1.1 ftp inside 10.3.2.10 ftp
```

### 4.3 QoS

1. 在CE1的G2/0/1，CE2的G2/0/2出方向，周一至周五的8:00~18:00点对TCP目的端口号6881~6999流量，承诺平均速率为1Mbps。
2. CE4-PE4的QoS规划如下表所示：
	![Pasted image 20260511210559](/notes/images/Pasted%20image%2020260511210559.png)
	在CE4的G0/0/1出方向对流量进行802.1p标记。
	在PE4的G0/0/1入方向，继承CE4的802.1p值，并将802.1p映射为DSCP。
3. PE4 的G0/0/0 和G0/0/2 匹配DSCP 值，根据表配置拥塞管理和拥塞避免。

CE1

```
time-range work 8:00 to 18:00 working-day

acl number 3000
	rule 5 permit tcp destination-port range 6881 6999 time-range work

interface GigabitEthernet2/0/1
	qos car outbound acl 3000 cir 1000
```

CE2

```
time-range work 8:00 to 18:00 working-day

acl number 3000
	rule 5 permit tcp destination-port range 6881 6999 time-range work

interface GigabitEthernet2/0/2
	qos car outbound acl 3000 cir 1000
```

CE4

```
acl name RealTime 3001
	rule 5 permit ip destination 10.3.1.0 0.0.0.255
acl name Signal 3002
	rule 5 permit ip destination 10.3.2.0 0.0.0.255
acl name Monitor 3003
	rule 5 permit ip destination 10.3.3.0 0.0.0.255
acl name Office 3004
	rule 5 permit ip destination 10.3.4.0 0.0.0.255

traffic classifier Signal operator or
	if-match acl Signal
traffic classifier Office operator or
	if-match acl Office
traffic classifier Monitor operator or
	if-match acl Monitor
traffic classifier RealTime operator or
	if-match acl RealTime

traffic behavior RealTime
	remark 8021p 5
traffic behavior Signal
	remark 8021p 4
traffic behavior Monitor
	remark 8021p 3
traffic behavior Office
	remark 8021p 2
traffic behavior other
	remark 8021p 0

traffic policy Qos_Policy
	classifier RealTime behavior RealTime
	classifier Signal behavior Signal
	classifier Monitor behavior Monitor
	classifier Office behavior Office
	classifier default-class behavior other
```

PE4

```
qos map-table dscp-dscp
  input 2 output 16
  input 3 output 24
  input 4 output 32
  input 5 output 46
  input 0 output 0

interface GigabitEthernet 0/0/1
	trust 8021p override
```

```
drop-profile cs4
	wred dscp
		dscp cs4 low-limit 70 high-limit 100 discard-percentage 50
drop-profile cs3
	wred dscp
		dscp cs3 low-limit 50 high-limit 90 discard-percentage 50
drop-profile cs2
	wred dscp
		dscp cs2 low-limit 50 high-limit 80 discard-percentage 50
drop-profile default
	wred dscp
		dscp default low-limit 50 high-limit 80 discard-percentage 50

qos queue-profile QoS_Profile
	queue 0 weight 1
	queue 2 weight 9
	queue 3 weight 21
	queue 4 weight 63
	schedule wfq 0 to 4 pq 5
	queue 0 drop-profile default
	queue 2 drop-profile cs2
	queue 3 drop-profile cs3
	queue 4 drop-profile cs4

interface GigabitEthernet 0/0/0
	qos queue-profile QoS_Profile

interface GigabitEthernet 0/0/2
	qos queue-profile QoS_Profile
```

## 5 IPv6

### 5.1 基本配置

配置所有设备的接口IPv6地址。（除PE1--RR1的逻辑接口之外，已预配置）

### 5.2 IPv6 IS-IS

PE1、PE2、RR1、P1、ASBR1、ASBR2运行IS-IS协议，各直连网段通告入IS-IS，配置各链路cost。

PE1

```
isis 1
	ipv6 enable topology ipv6

interface GigabitEthernet 0/0/0
	isis ipv6 enable 1
	isis ipv6 cost 20

interface Ip-Trunk 1
	isis ipv6 enable 1
	isis ipv6 cost 1550

interface Loopback 0
	isis ipv6 enable 1
```

PE2

```
isis 1
	ipv6 enable topology ipv6

interface GigabitEthernet 0/0/0
	isis ipv6 enable 1
	isis ipv6 cost 20

interface GigabitEthernet 0/0/2
	isis ipv6 enable 1
	isis ipv6 cost 1500

interface Loopback 0
	isis ipv6 enable 1
```

RR1

```
isis 1
	ipv6 enable topology ipv6
	ipv6 import-route isis level-2 info level-1

interface GigabitEthernet 0/0/0
	isis ipv6 enable 1
	isis ipv6 cost 80

interface GigabitEthernet 0/0/1
	isis ipv6 enable 1
	isis ipv6 cost 860

interface Ip-Trunk 1
	isis ipv6 enable 1
	isis ipv6 cost 1550

interface Loopback 0
	isis ipv6 enable 1
```

P1

```
isis 1
	ipv6 enable topology ipv6
	ipv6 import-route isis level-2 info level-1

interface GigabitEthernet 0/0/0
	isis ipv6 enable 1
	isis ipv6 cost 80

interface GigabitEthernet 0/0/1
	isis ipv6 enable 1
	isis ipv6 cost 1000

interface GigabitEthernet 0/0/1
	isis ipv6 enable 1
	isis ipv6 cost 1500

interface Loopback 0
	isis ipv6 enable 1
```

ASBR1

```
isis 1
	ipv6 enable topology ipv6

interface GigabitEthernet 0/0/0
	isis ipv6 enable 1
	isis ipv6 cost 100

interface GigabitEthernet 0/0/1
	isis ipv6 enable 1
	isis ipv6 cost 860

interface Loopback 0
	isis ipv6 enable 1
```

ASBR2

```
isis 1
	ipv6 enable topology ipv6

interface GigabitEthernet 0/0/0
	isis ipv6 enable 1
	isis ipv6 cost 100

interface GigabitEthernet 0/0/1
	isis ipv6 enable 1
	isis ipv6 cost 1000

interface Loopback 0
	isis ipv6 enable 1
```

### 5.3 IPv6 BGP

1. ASBR-ASBR3通过直连链路建立EBGP4+邻居。PE1、PE2、P1是RR1的IBGP+客户端。
2. 在ASBR1将IS-IS IPv6的路由引入BGP4+，只向ASBR3通告前缀为2000:EAD8:99EF:CC3E:9EFF:32DD:DC00/120的路由（不能使用Route-policy）。将ASBR3的Loopback0通告如BGP4+。
3. PE1、PE2学习到ASBR3 Loopback0的BGP4+明细路由。

RR1

```
bgp 100
	ipv6-family unicast
		peer 2000:EAD8:99EF:CC3E:B2AD:9EFF:32DD:DCA5 reflect-client
		peer 2000:EAD8:99EF:CC3E:B2AD:9EFF:32DD:DCA6 reflect-client
```

ASBR1

```
bgp 100
	ipv6-family unicast
		peer 2000:EAD8:99EF:CC3E:B2AD:9EFF:32DD:5701 enable
		peer 2000:EAD8:99EF:CC3E:B2AD:9EFF:32DD:DCA3 enable
```

```
ip ipv6-prefix IPv6 index 10 permit 2000:EAD8:99EF:CC3E:B2AD:9EFF:32DD:DC00 120 greater-equal 120 less-equal 120

bgp 100
	ipv6-family unicast
		import-route isis 1
		aggregate 2000:EAD8:99EF:CC3E:B2AD:9EFF:32DD:DC00 120
		peer 2000:EAD8:99EF:CC3E:B2AD:9EFF:32DD:5701 ipv6-prefix IPv6 export
```

```
ip ipv6-prefix Agg_Loopback permit 2000:EAD8:99EF:CC3E:B2AD:9EFF:32DD:DCA7 128 greater-equal 128 less-equal 128

route-policy Agg_Loopback deny node 10
	if-match ipv6 address prefix-list Agg_Loopback
route-policy Agg_Loopback deny node 20

bgp 100
	ipv6-family unicast
		peer 2000:EAD8:99EF:CC3E:B2AD:9EFF:32DD:DCA3 next-hop-local
		aggregate 2000:EAD8:99EF:CC3E:B2AD:9EFF:32DD:DC00 120 suppress-policy Agg-Loopback
```

PE1、PE2、P1、ASBR2

```
bgp 100
	ipv6-family unicast
		peer 2000:EAD8:99EF:CC3E:B2AD:9EFF:32DD:DCA3 enable
```

ASBR3

```
bgp 200
	ipv6-family unicast
		network 2000:EAD8:99EF:CC3E:B2AD:9EFF:32DD:DCA7 128

//如果要求引入128的前缀路由方法：

ip ipv6-prefix IPv6_Loopback index 10 permit 2000:EAD8:99EF:CC3E:B2AD:9EFF:32DD:DC00 120 greater-equal 128 less-equal 128

route-policy IPv6_Loopback permit node 10
	if-match ipv6 address prefix-list IPv6_Loopback

bgp 100
	ipv6-family unicast
		import-route isis 1 route-policy IPv6_Loopback
```

### 5.4 GR

请在PE1使能某特性，以确保PE1在启动过程（从物理接口UP，到各协议邻居建立）中，PE2-ASBR3的IPv6 ping无丢包。

PE1

```
isis 1
	set-overload on-startup wait-for-bgp
```
