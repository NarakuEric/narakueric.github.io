---
title: Huawei ICT 大赛 2023 中国区实验记录
description: Huawei ICT 大赛 2023 中国区实验记录：网络技术笔记，来自 Huawei-Datacom/Experiment/Huawei-ICT大赛。
pubDate: 2026-05-15
category: Huawei ICT 大赛
tags: [实验笔记, 华为, Huawei ICT 大赛, OSPF, BGP, VLAN, MSTP, MPLS]
type: note
noteKind: experiment
series: Huawei-Datacom/Experiment/Huawei-ICT大赛
source: "https://github.com/NarakuEric/narakueric.github.io/blob/main/src/content/posts/obsidian/huawei-ict-china-2023.md"
---

### 任务手册

2023-2024 Huawei ICT Competition China

### 4.1 任务一：基础数据部署

#### 4.1.1 VLAN部署

SW1

```
vlan batch 7 10 20 30 40 50 70 80 100

interface GigabitEthernet0/0/1
	port link-type access
	port default vlan 80
 
interface GigabitEthernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan 10 20 30 40

interface GigabitEthernet0/0/5
	port link-type trunk
	port trunk allow-pass vlan 10 20 30 40

interface GigabitEthernet0/0/6
	port link-type trunk
	port trunk allow-pass vlan 50
 
interface GigabitEthernet0/0/8
	port link-type trunk
	port trunk allow-pass vlan 7 70
```

SW2

```
vlan batch 7 10 20 30 40 60 70 90 100

interface GigabitEthernet0/0/1
	port link-type access
	port default vlan 90

interface GigabitEthernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan 10 20 30 40

interface GigabitEthernet0/0/5
	port link-type trunk
	port trunk allow-pass vlan 10 20 30 40

interface GigabitEthernet0/0/6
	port link-type trunk
	port trunk allow-pass vlan 60

interface GigabitEthernet0/0/9
	port link-type trunk
	port trunk allow-pass vlan 7 70 
```

SW3

```
vlan batch 10 20 30 40

interface Ethernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan 10 20 30 40

interface Ethernet0/0/3
	port link-type trunk
	port trunk pvid vlan 20
	port trunk allow-pass vlan 20 30 40

interface Ethernet0/0/4
	port link-type access
	port default vlan 10

interface Ethernet0/0/5
	port link-type trunk
	port trunk allow-pass vlan 10 20 30 40
```

SW4

```
vlan batch 10 20 30 40

interface Ethernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan 10 20 30 40

interface Ethernet0/0/3
	port link-type trunk
	port trunk pvid vlan 20
	port trunk allow-pass vlan 20 30 40

interface Ethernet0/0/4
	port link-type access
	port default vlan 10

interface Ethernet0/0/5
	port link-type trunk
	port trunk allow-pass vlan 10 20 30 40
```

AC1

```
vlan batch 50 110

interface GigabitEthernet0/0/1
	port link-type access
	port default vlan 110

interface GigabitEthernet0/0/6
	port link-type trunk
	port trunk allow-pass vlan 50
```

AC2

```
vlan batch 60 110

interface GigabitEthernet0/0/1
	port link-type access
	port default vlan 110

interface GigabitEthernet0/0/6
	port link-type trunk
	port trunk allow-pass vlan 60
```

DCSW1

```
vlan batch 7 70 1000 1516 1619 1916 2000

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 1619 1916

interface GigabitEthernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan 1516

interface GigabitEthernet0/0/3
	port link-type trunk
	port trunk allow-pass vlan 1000 2000

interface GigabitEthernet0/0/8
	port link-type trunk
	port trunk allow-pass vlan 7 70

interface GigabitEthernet0/0/9
	port link-type trunk
	port trunk allow-pass vlan 7 70 
```

DCSW2

```
vlan batch 1000 2000

interface Ethernet0/0/1
	port link-type access
	port default vlan 1000

interface Ethernet0/0/2
	port link-type access
	port default vlan 2000

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 1000 2000
```

DCFW

```
interface GigabitEthernet1/0/1.1619
	vlan-type dot1q 1619

interface GigabitEthernet1/0/1.1916
	vlan-type dot1q 1916
```

DCGW

```
interface GigabitEthernet0/0/1.315
	dot1q termination vid 315
	arp broadcast enable

interface GigabitEthernet0/0/2.1516
	dot1q termination vid 1516
	arp broadcast enable
```

AR1

```
interface GigabitEthernet0/0/0.25
	dot1q termination vid 25
	arp broadcast enable
```

AR2

```
interface GigabitEthernet0/0/0.36
	dot1q termination vid 36
	arp broadcast enable
```

AR3

```
interface GigabitEthernet0/0/2.200
	dot1q termination vid 200
	arp broadcast enable
```

PE1

```
undo dcn

interface Ethernet1/0/0.200 mode l2
	encapsulation dot1q vid 200
```

PE2

```
undo dcn

interface Ethernet1/0/9.200 mode l2
	encapsulation dot1q vid 200
```

PE3

```
undo dcn
```

#### 4.1.2 IP地址部署

PE1

```
interface Ethernet1/0/0
	ip address 200.1.20.1 255.255.255.252

interface Ethernet1/0/1
	ipv6 enable
	ip address 10.1.2.1 255.255.255.252
	ipv6 address 2001:1:2::/127

interface Ethernet1/0/2
	ipv6 enable
	ip address 10.1.3.1 255.255.255.252
	ipv6 address 2001:1:3::/127

interface Ethernet1/0/3
	ip address 200.1.1.254 255.255.255.0

interface LoopBack0
	ipv6 enable
	ip address 1.1.1.1 255.255.255.255
	ipv6 address 2000::1/128

interface LoopBack88
	ip address 88.88.88.88 255.255.255.0
```

PE2

```
interface Ethernet1/0/0
	ip address 200.2.5.1 255.255.255.252

interface Ethernet1/0/0.25
	vlan-type dot1q 25
	ip address 10.2.5.1 255.255.255.252

interface Ethernet1/0/1
	ipv6 enable
	ip address 10.1.2.2 255.255.255.252
	ipv6 address 2001:1:2::1/127

interface Ethernet1/0/3
	ipv6 enable
	ip address 10.2.3.1 255.255.255.252
	ipv6 address 2001:2:3::/127

interface Ethernet1/0/9
	ip address 10.2.4.2 255.255.255.252

interface LoopBack0
	ipv6 enable
	ip address 2.2.2.2 255.255.255.255
	ipv6 address 2000::2/128
```

PE3

```
interface Ethernet1/0/0
	ip address 200.3.6.1 255.255.255.252

interface Ethernet1/0/0.36
	vlan-type dot1q 36
	ip address 10.3.6.1 255.255.255.252

interface Ethernet1/0/1
	ip address 200.3.15.1 255.255.255.252

interface Ethernet1/0/1.315
	vlan-type dot1q 315
	ip address 10.3.15.1 255.255.255.252

interface Ethernet1/0/2
	ipv6 enable
	ip address 10.1.3.2 255.255.255.252
	ipv6 address 2001:1:3::1/127
	undo dcn mode vlan

interface Ethernet1/0/3
	ipv6 enable
	ip address 10.2.3.2 255.255.255.252
	ipv6 address 2001:2:3::1/127

interface LoopBack0
	ipv6 enable
	ip address 3.3.3.3 255.255.255.255
	ipv6 address 2000::3/128
```

BRAS

```
interface GigabitEthernet0/0/0
	ip address 10.2.4.1 255.255.255.252

interface Virtual-Template1
	ip address 192.168.171.251 255.255.255.0 
```

AR1

```
interface GigabitEthernet0/0/0
	ip address 200.2.5.2 255.255.255.252

interface GigabitEthernet0/0/0.25
	dot1q termination vid 25
	ip address 10.2.5.2 255.255.255.252
	arp broadcast enable

interface GigabitEthernet0/0/1
	ip address 10.5.6.1 255.255.255.252 

interface GigabitEthernet0/0/2
	ip address 10.5.22.1 255.255.255.252

interface LoopBack0
	ip address 5.5.5.5 255.255.255.255
```

AR2

```
interface GigabitEthernet0/0/0
	ip address 200.3.6.2 255.255.255.252

interface GigabitEthernet0/0/0.36
	dot1q termination vid 36
	ip address 10.3.6.2 255.255.255.252
	arp broadcast enable

interface GigabitEthernet0/0/1
	ip address 10.5.6.2 255.255.255.252

interface GigabitEthernet0/0/2
	ip address 10.6.23.1 255.255.255.252

interface LoopBack0
	ip address 6.6.6.6 255.255.255.255
```

SW1

```
interface Vlanif7
	ip address 10.78.16.251 255.255.255.0

interface Vlanif10
	ip address 192.170.1.251 255.255.255.0

interface Vlanif20
	ip address 10.11.12.251 255.255.255.0

interface Vlanif30
	ip address 192.169.1.251 255.255.255.0

interface Vlanif40
	ip address 193.169.1.251 255.255.255.0

interface Vlanif50
	ip address 10.7.13.1 255.255.255.252

interface Vlanif70
	ip address 10.16.78.251 255.255.255.0

interface Vlanif80                        
	ip address 10.7.22.1 255.255.255.252     

interface Vlanif100                       
	ip address 10.7.8.1 255.255.255.252  

interface LoopBack0
	ip address 7.7.7.7 255.255.255.255
```

SW2

```
interface Vlanif7
	ip address 10.78.16.252 255.255.255.0

interface Vlanif10
	ip address 192.170.1.252 255.255.255.0

interface Vlanif20
	ip address 10.11.12.252 255.255.255.0

interface Vlanif30
	ip address 192.169.1.252 255.255.255.0

interface Vlanif40
	ip address 193.169.1.252 255.255.255.0

interface Vlanif60
	ip address 10.8.14.1 255.255.255.252

interface Vlanif70
	ip address 10.16.78.252 255.255.255.0

interface Vlanif90                        
	ip address 10.8.23.1 255.255.255.252

interface Vlanif100                       
	ip address 10.7.8.2 255.255.255.252 

interface LoopBack0
	ip address 8.8.8.8 255.255.255.255
```

AC1

```
interface Vlanif50
	ip address 10.7.13.2 255.255.255.252

interface Vlanif110
	ip address 10.13.14.1 255.255.255.252
```

AC2

```
interface Vlanif60
	ip address 10.8.14.2 255.255.255.252

interface Vlanif110
	ip address 10.13.14.2 255.255.255.252
```

FW1

```
interface GigabitEthernet1/0/1
	ip address 10.7.22.2 255.255.255.252

interface GigabitEthernet1/0/2
	ip address 10.5.22.2 255.255.255.252

interface GigabitEthernet1/0/3
	ip address 10.22.23.1 255.255.255.252

interface LoopBack0
	ip address 22.22.22.22 255.255.255.255
```

FW2

```
interface GigabitEthernet1/0/1
	ip address 10.8.23.2 255.255.255.252

interface GigabitEthernet1/0/2
	ip address 10.6.23.2 255.255.255.252

interface GigabitEthernet1/0/3
	ip address 10.22.23.2 255.255.255.252

interface LoopBack0
	ip address 23.23.23.23 255.255.255.255
```

DCGW

```
interface GigabitEthernet0/0/1
	ip address 200.3.15.2 255.255.255.252

interface GigabitEthernet0/0/1.315
	ip address 10.3.15.2 255.255.255.252 

interface GigabitEthernet0/0/2.1516
	ip address 10.15.16.1 255.255.255.252

interface LoopBack0
	ip address 15.15.15.15 255.255.255.255
```

DCSW1

```
interface Vlanif7
	ip address 10.78.16.1 255.255.255.0
 
interface Vlanif70
	ip address 10.16.78.1 255.255.255.0

interface Vlanif1000
	ip address 172.16.1.254 255.255.255.0

interface Vlanif1516
	ip address 10.15.16.2 255.255.255.252

interface Vlanif1619
	ip address 10.16.19.1 255.255.255.252

interface Vlanif1916
	ip address 10.19.16.1 255.255.255.252

interface Vlanif2000
	ip address 173.16.1.254 255.255.255.0

interface LoopBack0
	ip address 16.16.16.16 255.255.255.255
```

DCFW

```
interface GigabitEthernet1/0/1.1619
	ip address 10.16.19.2 255.255.255.252

interface GigabitEthernet1/0/1.1916
	ip address 10.19.16.2 255.255.255.252
```

AR3

```
interface GigabitEthernet0/0/0
	ip address 192.168.172.254 255.255.255.0 

interface GigabitEthernet0/0/2
	ip address 200.1.20.2 255.255.255.252 
```

### 4.2 任务二：运营商城域网IGP&BGP部署

#### 4.2.1 IGP&Segment Routing部署

PE1

```
bfd

isis 20
	is-level level-2
	cost-style wide
	network-entity 49.0001.0010.0100.1001.00
	is-name PE1
	timer lsp-generation 1 50 50 level-2
	timer spf 1 50 50
	flash-flood level-2
	domain-authentication-mode md5 cipher Huawei@123
	ipv6 enable topology ipv6

interface Ethernet1/0/1
	isis enable 20
	isis cost 100
	isis circuit-type p2p
	isis ipv6 enable 20
	isis ipv6 cost 100

interface Ethernet1/0/2
	isis enable 20
	isis cost 100
	isis circuit-type p2p
	isis ipv6 enable 20
	isis ipv6 cost 100

interface Loopback0
	isis enable 20
	isis ipv6 enable 20
```

```
segment-routing

isis 20
	segment-routing mpls
	segment-routing global-block 20000 30000

interface LoopBack0
	isis prefix-sid index 111

segment-routing ipv6
	encapsulation source-address 2000::1
	locator srbe ipv6-prefix 2024:1111:: 64 static 32
		opcode ::1 end-otp
		opcode ::2 end-dt4 vpn-instance Enterprise

isis 20
	segment-routing ipv6 locator srbe
```

```
isis 20
	avoid-microloop segment-routing
	avoid-microloop segment-routing rib-update-delay 4000
	frr
		loop-free-alternate level-2
		ti-lfa level-2
	ipv6 avoid-microloop segment-routing
	ipv6 avoid-microloop segment-routing rib-update-delay 4000
	ipv6 frr
		loop-free-alternate level-2
		ti-lfa level-2
```

PE2

```
bfd

isis 20
	is-level level-2
	cost-style wide
	network-entity 49.0001.0020.0200.2002.00
	is-name PE2
	timer lsp-generation 1 50 50 level-2
	timer spf 1 50 50
	flash-flood level-2
	domain-authentication-mode md5 cipher Huawei@123
	ipv6 enable topology ipv6

interface Ethernet1/0/1
	isis enable 20
	isis cost 100
	isis circuit-type p2p
	isis ipv6 enable 20
	isis ipv6 cost 100

interface Ethernet1/0/3
	isis enable 20
	isis cost 100
	isis circuit-type p2p
	isis ipv6 enable 20
	isis ipv6 cost 100

interface Loopback0
	isis enable 20
	isis ipv6 enable 20
```

```
segment-routing

isis 20
	segment-routing mpls
	segment-routing global-block 20000 30000

interface LoopBack0
	isis prefix-sid index 222

segment-routing ipv6
	encapsulation source-address 2000::2
	locator srbe ipv6-prefix 2024:2222:: 64 static 32
		opcode ::1 end-otp
		opcode ::2 end-dt4 vpn-instance Enterprise

isis 20
	segment-routing ipv6 locator srbe
```

```
isis 20
	avoid-microloop segment-routing
	avoid-microloop segment-routing rib-update-delay 4000
	frr
		loop-free-alternate level-2
		ti-lfa level-2
	ipv6 avoid-microloop segment-routing
	ipv6 avoid-microloop segment-routing rib-update-delay 4000
	ipv6 frr
		loop-free-alternate level-2
		ti-lfa level-2
```

PE3

```
bfd

isis 20
	is-level level-2
	cost-style wide
	network-entity 49.0001.0030.0300.3003.00
	is-name PE3
	timer lsp-generation 1 50 50 level-2
	timer spf 1 50 50
	flash-flood level-2
	domain-authentication-mode md5 cipher Huawei@123
	ipv6 enable topology ipv6

interface Ethernet1/0/2
	isis enable 20
	isis cost 100
	isis circuit-type p2p
	isis ipv6 enable 20
	isis ipv6 cost 100

interface Ethernet1/0/3
	isis enable 20
	isis cost 100
	isis circuit-type p2p
	isis ipv6 enable 20
	isis ipv6 cost 100

interface Loopback0
	isis enable 20
	isis ipv6 enable 20
```

```
segment-routing

isis 20
	segment-routing mpls
	segment-routing global-block 20000 30000

interface LoopBack0
	isis prefix-sid index 333

segment-routing ipv6
	encapsulation source-address 2000::3
	locator srbe ipv6-prefix 2024:3333:: 64 static 32
		opcode ::1 end-otp
		opcode ::2 end-dt4 vpn-instance Enterprise

isis 20
	segment-routing ipv6 locator srbe
```

```
isis 20
	avoid-microloop segment-routing
	avoid-microloop segment-routing rib-update-delay 4000
	frr
		loop-free-alternate level-2
		ti-lfa level-2
	ipv6 avoid-microloop segment-routing
	ipv6 avoid-microloop segment-routing rib-update-delay 4000
	ipv6 frr
		loop-free-alternate level-2
		ti-lfa level-2
```

#### 4.2.2 BGP部署

PE1

```
bgp 1000
	router-id 1.1.1.1
	peer 2.2.2.2 as-number 1000
	peer 2.2.2.2 connect-interface LoopBack0
	peer 3.3.3.3 as-number 1000
	peer 3.3.3.3 connect-interface LoopBack0
	network 88.88.88.0 255.255.255.0

bgp 1000
	ipv4-family vpn-instance Enterprise
		segment-routing ipv6 locator srbe
		segment-routing ipv6 best-effort
```

PE2

```
bgp 1000
	router-id 2.2.2.2
	peer 1.1.1.1 as-number 1000
	peer 1.1.1.1 connect-interface LoopBack0
	peer 3.3.3.3 as-number 1000
	peer 3.3.3.3 connect-interface LoopBack0
	peer 2000::3 as-number 1000
	peer 2000::3 connect-interface LoopBack0
	peer 200.2.5.2 as-number 2000
	undo ipv6-family unicast

	ipv4-family vpnv4
		policy vpn-target
		peer 2000::3 enable
		peer 2000::3 prefix-sid
```

```
interface Ethernet1/0/0.25
	ip binding vpn-instance Enterprise
	ip address 10.2.5.1 255.255.255.252

bgp 1000
	ipv4-family vpn-instance Enterprise
		peer 10.2.5.2 as-number 2000
		segment-routing ipv6 locator srbe
		segment-routing ipv6 best-effort
```

PE3

```
bgp 1000
	router-id 3.3.3.3
	peer 1.1.1.1 as-number 1000
	peer 1.1.1.1 connect-interface LoopBack0
	peer 2.2.2.2 as-number 1000
	peer 2.2.2.2 connect-interface LoopBack0
	peer 2000::2 as-number 1000
	peer 2000::2 connect-interface LoopBack0
	peer 200.3.6.2 as-number 2000
	undo ipv6-family unicast

	ipv4-family vpnv4
		policy vpn-target
		peer 2000::2 enable
		peer 2000::2 prefix-sid
```

```
interface Ethernet1/0/0.36
	ip binding vpn-instance Enterprise
	ip address 10.3.6.1 255.255.255.252

interface Ethernet1/0/1.315
	ip binding vpn-instance Enterprise
	ip address 10.3.15.1 255.255.255.252

bgp 1000
	ipv4-family vpn-instance Enterprise
		peer 10.3.6.2 as-number 2000
		peer 10.3.15.2 as-number 3000
		segment-routing ipv6 locator srbe
		segment-routing ipv6 best-effort
```

AR1

```
bgp 2000
	router-id 5.5.5.5
	peer 10.2.5.1 as-number 1000
	peer 200.2.5.1 as-number 1000
	peer 6.6.6.6 as-number 2000 
	peer 6.6.6.6 connect-interface LoopBack0
```

AR2

```
bgp 2000
	router-id 6.6.6.6
	peer 10.3.6.1 as-number 1000
	peer 200.3.6.1 as-number 1000
	peer 5.5.5.5 as-number 2000
	peer 5.5.5.5 connect-interface LoopBack0
```

DCGW

```
bgp 3000
	router-id 15.15.15.15
	peer 10.3.15.1 as-number 1000
```

### 4.3 任务三：企业总部网络部署

#### 4.3.1 有线网络部署

SW1

```
dhcp enable

interface Vlanif10
	dhcp select global

interface Vlanif30
	dhcp select global

interface Vlanif40
	dhcp select global

ip pool wired_pc
	gateway-list 192.170.1.254
	network 192.170.1.0 mask 255.255.255.0
	static-bind ip-address 192.170.1.100 mac-address 5489-98c9-7f4b
	excluded-ip-address 192.170.1.251 192.170.1.253

ip pool wlan_employee
	gateway-list 192.169.1.254
	network 192.169.1.0 mask 255.255.255.0
	excluded-ip-address 192.169.1.251 192.169.1.253

ip pool wlan_guest
	gateway-list 193.169.1.254
	network 193.169.1.0 mask 255.255.255.0
	excluded-ip-address 193.169.1.251 193.169.1.253
```

```
dhcp server group ap_relay
	dhcp-server 10.7.13.2 0
	dhcp-server 10.7.14.2 1

interface Vlanif20
	dhcp select relay
	dhcp relay server-select ap_relay
```

```
interface Vlanif7
	vrrp vrid 7 virtual-ip 10.78.16.254
	vrrp vrid 7 priority 120
	vrrp vrid 7 track interface Vlanif20 reduced 30
	vrrp vrid 7 track interface Vlanif30 reduced 30
	vrrp vrid 7 track interface Vlanif40 reduced 30

interface Vlanif70
	vrrp vrid 70 virtual-ip 10.16.78.254

interface Vlanif10
	 vrrp vrid 10 virtual-ip 192.170.1.254

interface Vlanif20
	 vrrp vrid 20 virtual-ip 10.11.12.254
	 vrrp vrid 20 priority 120
	 vrrp vrid 20 track interface Vlanif7 reduced 30

interface Vlanif30
	 vrrp vrid 30 virtual-ip 192.169.1.254    
	 vrrp vrid 30 priority 120                
	 vrrp vrid 30 track interface Vlanif7 reduced 30

interface Vlanif40
	 vrrp vrid 40 virtual-ip 193.169.1.254
	 vrrp vrid 40 priority 120
	 vrrp vrid 40 track interface Vlanif7 reduced 30
```

```
interface Eth-Trunk1
	port link-type trunk
	port trunk allow-pass vlan 7 10 20 30 40 70 100
	mode lacp-static
	trunkport GigabitEthernet 0/0/3 0/0/4
```

SW2

```
dhcp enable

interface Vlanif10
	dhcp select global

interface Vlanif30
	dhcp select global

interface Vlanif40
	dhcp select global

ip pool wired_pc
	gateway-list 192.170.1.254
	network 192.170.1.0 mask 255.255.255.0
	static-bind ip-address 192.170.1.100 mac-address 5489-98c9-7f4b
	excluded-ip-address 192.170.1.251 192.170.1.253

ip pool wlan_employee
	gateway-list 192.169.1.254
	network 192.169.1.0 mask 255.255.255.0
	excluded-ip-address 192.169.1.251 192.169.1.253

ip pool wlan_guest
	gateway-list 193.169.1.254
	network 193.169.1.0 mask 255.255.255.0
	excluded-ip-address 193.169.1.251 193.169.1.253
```

```
dhcp server group ap_relay
	dhcp-server 10.7.13.2 0
	dhcp-server 10.7.14.2 1

interface Vlanif20
	dhcp select relay
	dhcp relay server-select ap_relay
```

```
interface Vlanif7
	vrrp vrid 7 virtual-ip 10.78.16.254

interface Vlanif70
	vrrp vrid 70 virtual-ip 10.16.78.254
	vrrp vrid 70 priority 120
	vrrp vrid 70 track interface Vlanif10 reduced 30

interface Vlanif10
	vrrp vrid 10 virtual-ip 192.170.1.254
	vrrp vrid 10 priority 120
	vrrp vrid 10 track interface Vlanif70 reduced 30

interface Vlanif20
	vrrp vrid 20 virtual-ip 10.11.12.254

interface Vlanif30
	vrrp vrid 30 virtual-ip 192.169.1.254

interface Vlanif40
	vrrp vrid 40 virtual-ip 193.169.1.254
```

```
interface Eth-Trunk1
	port link-type trunk
	port trunk allow-pass vlan 7 10 20 30 40 70 100
	mode lacp-static
	trunkport GigabitEthernet 0/0/3 0/0/4
```

SW1

```
stp mode mstp
stp region-configuration
	instance 1 vlan 10
	instance 2 vlan 20 30 40
	active region-configuration

stp instance 1 root secondary
stp instance 2 root primary
```

SW2

```
stp mode mstp
stp region-configuration
	instance 1 vlan 10
	instance 2 vlan 20 30 40
	active region-configuration

stp instance 1 root primary
stp instance 2 root secondary
```

SW3

```
stp mode mstp
stp region-configuration
	instance 1 vlan 10
	instance 2 vlan 20 30 40
	active region-configuration
```

SW4

```
stp mode mstp
stp region-configuration
	instance 1 vlan 10
	instance 2 vlan 20 30 40
	active region-configuration

interface Ethernet0/0/1
	stp edged-port enable

stp bpdu-protection
```

AR1

```
ip route-static 0.0.0.0 0 200.2.5.1

ospf 10 router-id 5.5.5.5
	default-route-advertise
	area 0.0.0.0
		network 5.5.5.5 0.0.0.0
		network 10.5.6.1 0.0.0.0
		network 10.5.22.1 0.0.0.0
```

AR2

```
ip route-static 0.0.0.0 0.0.0.0 200.3.6.1

ospf 10 router-id 6.6.6.6
	default-route-advertise
	area 0.0.0.0
		network 6.6.6.6 0.0.0.0
		network 10.5.6.2 0.0.0.0
		network 10.6.23.1 0.0.0.0
```

FW1

```
ospf 10 router-id 22.22.22.22
	area 0.0.0.0
		network 10.5.22.2 0.0.0.0
		network 10.7.22.2 0.0.0.0
		network 22.22.22.22 0.0.0.0
```

FW2

```
ospf 10 router-id 23.23.23.23
	area 0.0.0.0
		network 10.6.23.2 0.0.0.0
		network 10.8.23.2 0.0.0.0
		network 23.23.23.23 0.0.0.0
```

SW1

```
ospf 10 router-id 7.7.7.7
	silent-interface Vlanif10
	silent-interface Vlanif30
	silent-interface Vlanif40
	area 0.0.0.0
		network 7.7.7.7 0.0.0.0
		network 192.170.1.251 0.0.0.0
		network 192.169.1.251 0.0.0.0
		network 193.169.1.251 0.0.0.0
		network 10.7.8.1 0.0.0.0
		network 10.7.22.1 0.0.0.0
```

SW2

```
ospf 10 router-id 8.8.8.8
	silent-interface Vlanif10
	silent-interface Vlanif30
	silent-interface Vlanif40
	area 0.0.0.0
		network 8.8.8.8 0.0.0.0
		network 10.7.8.2 0.0.0.0
		network 10.8.23.1 0.0.0.0
		network 192.170.1.252 0.0.0.0
		network 192.169.1.252 0.0.0.0
		network 193.169.1.252 0.0.0.0
```

SW1

```
bfd

bfd to-dcsw-1 bind peer-ip 10.78.16.1 interface Vlanif7 source-ip 10.78.16.254  one-arm-echo
	discriminator local 1
	min-echo-rx-interval 100
	commit

bfd to-dcsw-2 bind peer-ip 10.16.78.1 interface Vlanif70 source-ip 10.16.78.254  one-arm-echo
	discriminator local 2
	min-echo-rx-interval 100
	commit

ip route-static 172.16.1.0 255.255.255.0 10.78.16.1 track bfd-session to-dcsw-1
ip route-static 172.16.1.0 255.255.255.0 10.16.78.1 preference 70 track bfd-session to-dcsw-2
ip route-static 173.16.1.0 255.255.255.0 10.78.16.1 track bfd-session to-dcsw-1
ip route-static 173.16.1.0 255.255.255.0 10.16.78.1 preference 70 track bfd-session to-dcsw-2

ospf 10
	import-route static
```

```
acl number 3000
	rule 5 permit ip source 192.170.1.100 0 destination 172.16.1.1 0
	rule 10 deny ip source any destination 172.16.1.1 0

interface GigabitEthernet0/0/2
	traffic-filter inbound acl 3000
```

SW2

```
bfd

bfd to-dcsw-1 bind peer-ip 10.78.16.1 interface Vlanif7 source-ip 10.78.16.254  one-arm-echo
	discriminator local 1
	min-echo-rx-interval 100
	commit

bfd to-dcsw-2 bind peer-ip 10.16.78.1 interface Vlanif70 source-ip 10.16.78.254  one-arm-echo
	discriminator local 2
	min-echo-rx-interval 100
	commit

ip route-static 172.16.1.0 255.255.255.0 10.16.78.1 track bfd-session to-dcsw-2
ip route-static 172.16.1.0 255.255.255.0 10.78.16.1 preference 70 track bfd-session to-dcsw-1
ip route-static 173.16.1.0 255.255.255.0 10.16.78.1 track bfd-session to-dcsw-2
ip route-static 173.16.1.0 255.255.255.0 10.78.16.1 preference 70 track bfd-session to-dcsw-1

ospf 10
	import-route static
```

```
acl number 3000
	rule 5 permit ip source 192.170.1.100 0 destination 172.16.1.1 0
	rule 10 deny ip source any destination 172.16.1.1 0

interface GigabitEthernet0/0/2
	traffic-filter inbound acl 3000
```
// SW4: undo stp enable

#### 4.2.2 防火墙安全部署

FW1

```
firewall zone trust
	add interface GigabitEthernet1/0/1

firewall zone untrust
	add interface GigabitEthernet1/0/2

firewall zone dmz
	add interface GigabitEthernet1/0/3
```

```
hrp interface GigabitEthernet1/0/3 remote 10.22.23.2
hrp mirror session enable
hrp standby config enable
hrp adjust ospf-cost enable
hrp track interface GigabitEthernet1/0/1
hrp track interface GigabitEthernet1/0/2
hrp enable
```

FW2

```
firewall zone trust
	add interface GigabitEthernet1/0/1

firewall zone untrust
	add interface GigabitEthernet1/0/2

firewall zone dmz
	add interface GigabitEthernet1/0/3
```

```
hrp standby-device
hrp interface GigabitEthernet1/0/3 remote 10.22.23.1
hrp mirror session enable
hrp standby config enable
hrp adjust ospf-cost enable
hrp track interface GigabitEthernet1/0/1
hrp track interface GigabitEthernet1/0/2
hrp enable
```

HRP_FW

```
ip address-set Wire_PC2 type object
	address 192.170.1.100 0

ip address-set Wire_PC type object
	address 192.170.1.0 mask 24

ip address-set Wireless_Internal type object
	address 192.169.1.0 mask 24

ip address-set Wireless_Internet type object
	address 193.169.1.0 mask 24

ip address-set OA_Server type object
	address 173.16.1.0 mask 24

ip address-set Video_Server type object
	address 172.16.1.0 mask 24

ip address-set Branch_PC type object
	address 192.168.172.0 mask 24

time-range Wire_PC-Internet
	period-range 09:00:00 to 17:00:00 daily

profile type url-filter name url_profile_Wire_PC
	default action allow
	category pre-defined action allow
	add blacklist url www.example.net*
```

```
security-policy
	rule name PC-Internal
		source-zone trust
		destination-zone untrust
		source-address address-set Wire_PC2
		destination-address address-set Video_Server
		action permit
	
	rule name PC-Internal-2
		source-zone trust
		destination-zone untrust
		source-address address-set Wire_PC
		destination-address address-set OA_Server
		action permit
	 
	rule name PC-Internet
		source-zone trust
		destination-zone untrust
		source-address address-set Wire_PC
		destination-address 88.88.88.88 mask 255.255.255.255
		time-range Wire_PC-Internet
		profile url-filter url_profile_Wire_PC
		action permit
	
	rule name WLAN-Internal
		source-zone trust
		destination-zone untrust
		source-address address-set Wireless_Internal
		destination-address 88.88.88.88 mask 255.255.255.255
		destination-address address-set OA_Server
		action permit
	
	rule name WLAN-Internet
		source-zone trust
		destination-zone untrust
		source-address address-set Wireless_Internet
		destination-address 88.88.88.88 mask 255.255.255.255
		profile av default
		profile ips default
		action permit
	
	rule name WLAN-Internet-2
		source-zone trust
		destination-zone untrust
		source-address address-set Wireless_Internet
		destination-address address-set OA_Server
		destination-address address-set Video_Server
		action deny
	
	rule name Branch-HQ-DC
		source-zone trust
		source-zone untrust
		destination-zone trust
		destination-zone untrust
		source-address address-set Branch_PC
		source-address address-set OA_Server
		source-address address-set Wireless_Internal
		destination-address address-set Branch_PC
		destination-address address-set OA_Server
		destination-address address-set Wireless_Internal
		profile av default
		profile ips default
		action permit
	
	rule name Hot-Stanbdy
		source-zone dmz
		source-zone local
		destination-zone dmz
		destination-zone local
		service protocol udp destination-port 18514
		action permit
	
	rule name Manage
		source-zone trust
		destination-zone local
		source-address address-set Wire_PC2
		service ssh
		action permit
```

```
stelnet server enable

aaa
	manager-user Manage_PC2
		password cipher Huawei@123
		service-type ssh
		level 15

ssh user Manage_PC2
ssh user Manage_PC2 authentication-type password
ssh user Manage_PC2 service-type stelnet

interface Gigabitethernet1/0/1
	service-manage ssh permit

user-interface vty 0 4
	authentication-mode aaa
	protocol inbound ssh
	idle-timeout 2
```

#### 4.3.3 无线网络部署

AC1

```
dhcp enable

interface Vlanif50
	dhcp select global

ip pool pool1
	gateway-list 10.11.12.254
	network 10.11.12.0 mask 255.255.255.0
	excluded-ip-address 10.11.12.251 10.11.12.252
	option 43 sub-option 2 ip-address 10.7.13.2 10.8.14.2
```

```
ip route-static 0.0.0.0 0 10.7.13.1

capwap source interface vlanif50

wlan
	regulatory-domain-profile name HQ
		country-code CN
	
	 ssid-profile name HQ-Internal
		ssid Internal
	
	 ssid-profile name HQ-Internet
		ssid Internet
	
	security-profile name HQ-wlan-net
		security wpa-wpa2 psk pass-phrase Huawei@123 aes
	
	vap-profile name HQ-wlan-internal
		forward-mode direct-forward
		service-vlan vlan-id 30
		ssid-profile HQ-Internal
		security-profile HQ-wlan-net
	
	vap-profile name HQ-wlan-internet
		forward-mode direct-forward
		service-vlan vlan-id 40
		ssid-profile HQ-Internet
		security-profile HQ-wlan-net
	
	ap-group name HQ-AP
		regulatory-domain-profile HQ
		vap-profile HQ-wlan-internal wlan 1 radio all
		vap-profile HQ-wlan-internet wlan 2 radio all
	
	ap-id 0 ap-mac 00e0-fc7a-15c0
		ap-name HQ-AP1
		ap-group HQ-AP
	
	ap-id 1 ap-mac 00e0-fc9e-4db0
		ap-name HQ-AP2
		ap-group HQ-AP
```

AC2

```
dhcp enable

interface Vlanif60
	dhcp select global

ip pool pool1
	gateway-list 10.11.12.254
	network 10.11.12.0 mask 255.255.255.0
	excluded-ip-address 10.11.12.251 10.11.12.252
	option 43 sub-option 2 ip-address 10.7.13.2 10.8.14.2
```

```
ip route-static 0.0.0.0 0 10.8.14.1

capwap source interface vlanif60

wlan
	regulatory-domain-profile name HQ
		country-code CN
	
	 ssid-profile name HQ-Internal
		ssid Internal
	
	 ssid-profile name HQ-Internet
		ssid Internet
	
	security-profile name HQ-wlan-net
		security wpa-wpa2 psk pass-phrase Huawei@123 aes
	
	vap-profile name HQ-wlan-internal
		forward-mode direct-forward
		service-vlan vlan-id 30
		ssid-profile HQ-Internal
		security-profile HQ-wlan-net
	
	vap-profile name HQ-wlan-internet
		forward-mode direct-forward
		service-vlan vlan-id 40
		ssid-profile HQ-Internet
		security-profile HQ-wlan-net
	
	ap-group name HQ-AP
		regulatory-domain-profile HQ
		vap-profile HQ-wlan-internal wlan 1 radio all
		vap-profile HQ-wlan-internet wlan 2 radio all
	
	ap-id 0 ap-mac 00e0-fc7a-15c0
		ap-name HQ-AP1
		ap-group HQ-AP
	
	ap-id 1 ap-mac 00e0-fc9e-4db0
		ap-name HQ-AP2
		ap-group HQ-AP
```

AC1

```
wlan
	ap-system-profile name HQ-cold-backup
		primary-access ip-address 10.7.13.2
		backup-access ip-address 10.8.14.2
	
	ap-group name HQ-AP
		ap-system-profile HQ-cold-backup
	
	ac protect enable
	ap-reset all
```

AC2

```
wlan
	ap-system-profile name HQ-cold-backup
		primary-access ip-address 10.7.13.2
		backup-access ip-address 10.8.14.2
	
	ap-group name HQ-AP
		ap-system-profile HQ-cold-backup
	
	ac protect enable
```

AC1

```
wlan
	ap-id 0
		radio 0
			channel 20mhz 1
			eirp 28
		radio 1
			channel 80mhz 36
			eirp 25
	ap-id 1
		radio 0
			channel 20mhz 11
			eirp 25
		radio 1
			channel 80mhz 149
			eirp 25
```

```
wlan
	rrm-profile name wlan-radiomanage
		smart-roam enable
		smart-roam roam-threshold snr 15
	
	radio-2g-profile name wlan-radio2g
		rrm-profile wlan-radiomanage
	
	radio-5g-profile name wlan-radio5g
		rrm-profile wlan-radiomanage
	
	ap-group name HQ-AP
		radio 0
			radio-2g-profile wlan-radio2g
			radio-5g-profile wlan-radio5g
	
		radio 1
			radio-5g-profile wlan-radio5g
	
		radio 2
			radio-2g-profile wlan-radio2g
			radio-5g-profile wlan-radio5g
```

```
wlan
	rrm-profile name wlan-radiomanage
		uac client-number enable
		uac client-number threshold access 32 roam 32
```

AC2

```
wlan
	ap-id 0
		radio 0
			channel 20mhz 1
			eirp 28
		radio 1
			channel 80mhz 36
			eirp 25
	ap-id 1
		radio 0
			channel 20mhz 11
			eirp 25
		radio 1
			channel 80mhz 149
			eirp 25
```

```
wlan
	rrm-profile name wlan-radiomanage
		smart-roam enable
		smart-roam roam-threshold snr 15
	
	radio-2g-profile name wlan-radio2g
		rrm-profile wlan-radiomanage
	
	radio-5g-profile name wlan-radio5g
		rrm-profile wlan-radiomanage
	
	ap-group name HQ-AP
		radio 0
			radio-2g-profile wlan-radio2g
			radio-5g-profile wlan-radio5g
	
		radio 1
			radio-5g-profile wlan-radio5g
	
		radio 2
			radio-2g-profile wlan-radio2g
			radio-5g-profile wlan-radio5g
```

```
wlan
	rrm-profile name wlan-radiomanage
		uac client-number enable
		uac client-number threshold access 32 roam 32
```

SW1

```
acl number 3001
	rule 5 permit ip source 193.169.1.0 0.0.0.255 destination 88.88.88.88 0
	rule 10 deny ip source 193.169.1.0 0.0.0.255 destination any
	rule 15 permit ip source any destination any

interface GigabitEthernet0/0/2
	traffic-filter inbound acl 3001

interface GigabitEthernet0/0/5
	traffic-filter inbound acl 3001
```

SW2

```
acl number 3001
	rule 5 permit ip source 193.169.1.0 0.0.0.255 destination 88.88.88.88 0
	rule 10 deny ip source 193.169.1.0 0.0.0.255 destination any
	rule 15 permit ip source any destination any

interface GigabitEthernet0/0/2
	traffic-filter inbound acl 3001

interface GigabitEthernet0/0/5
	traffic-filter inbound acl 3001
```

#### 4.3.4 总部访问Internet

PE2

```
bgp 1000
	network 200.2.5.0 255.255.255.252
```

PE3

```
bgp 1000
	network 200.3.6.1 255.255.255.252
	network 200.3.15.0 255.255.255.252
```

AR1

```
ip ip-prefix HQ_Network index 10 permit 192.169.1.0 24
ip ip-prefix HQ_Network index 20 permit 192.170.1.0 24

route-policy HQ_Network permit node 10 
	if-match ip-prefix HQ_Network

bgp 2000
	import-route ospf 10 route-policy HQ-Network
```

```
acl number 3000
	rule 5 deny ip destination 192.168.172.0 0.0.0.255
	rule 10 permit ip source any destination any
	
	interface GigabitEthernet0/0/0
	 nat outbound 3000
```

AR2

```
ip ip-prefix HQ_Network index 10 permit 192.169.1.0 24
ip ip-prefix HQ_Network index 20 permit 192.170.1.0 24

route-policy HQ_Network permit node 10 
	if-match ip-prefix HQ_Network

bgp 2000
	import-route ospf 10 route-policy HQ-Network
```

```
acl number 3000
	rule 5 deny ip destination 192.168.172.0 0.0.0.255
	rule 10 permit ip source any destination any
	
	interface GigabitEthernet0/0/0
	 nat outbound 3000
```

### 4.4 任务四：企业分部网络部署

#### 4.4.1 有线网络部署

PC3

![Pasted image 20260515224817](/notes/images/Pasted%20image%2020260515224817.png)

#### 4.4.2 企业分部访问Internet

AR3

```
acl number 2000
	rule 5 permit source 192.168.172.0 0.0.0.255

interface Dialer 1
	nat outbound 2000
```

```
interface Dialer1
	link-protocol ppp
	ppp chap user user1@isp1
	ppp chap password cipher Huawei@123
	ip address ppp-negotiate
	dialer user user1@isp1
	dialer bundle 1

interface GigabitEthernet0/0/2.200
	pppoe-client dial-bundle-number 1

ip route-static 0.0.0.0 0.0.0.0 Dialer 1
```

BRAS

```
acl number 2000
	rule 5 permit source 192.168.171.0 0.0.0.255

ip pool pppoe
	gateway-list 192.168.171.251
	network 192.168.171.0 mask 255.255.255.0

aaa
	local-user user1@isp1 password cipher Huawei@123
	local-user user1@isp1 service-type ppp

interface Virtual-Template1
	ppp authentication-mode chap domain isp1
	remote address pool pppoe

interface GigabitEthernet0/0/0.200
	pppoe-server bind Virtual-Template 1

nat address-group 1 100.11.11.1 100.11.11.5

interface GigabitEthernet0/0/0
	nat outbound 2000 address-group 1
```

PE1

```
tunnel-policy sr-mpls
	tunnel select-seq sr-lsp load-balance-number 1

evpn vpn-instance hsi vpws
	route-distinguisher 1000:1
	tnl-policy sr-mpls
	vpn-target 100:2 export-extcommunity
	vpn-target 100:2 import-extcommunity

evpl instance 200 mpls-mode
	evpn binding vpn-instance hsi
	local-service-id 200 remote-service-id 200

mpls
mpls lsr-id 1.1.1.1

interface Ethernet1/0/1
	mpls

interface Ethernet1/0/0.200 mode l2
	rewrite pop single
	evpl instance 200

bgp 1000
	l2vpn-family evpn
		undo policy vpn-target
		peer 2.2.2.2 enable
```

PE2

```
tunnel-policy sr-mpls
	tunnel select-seq sr-lsp load-balance-number 1

evpn vpn-instance hsi vpws
	route-distinguisher 1000:2
	tnl-policy sr-mpls
	vpn-target 100:2 export-extcommunity
	vpn-target 100:2 import-extcommunity

evpl instance 200 mpls-mode
	evpn binding vpn-instance hsi
	local-service-id 200 remote-service-id 200

mpls
mpls lsr-id 2.2.2.2

interface Ethernet1/0/1
	mpls

interface Ethernet1/0/9.200 mode l2
	evpl instance 200

bgp 1000
	l2vpn-family evpn
		undo policy vpn-target
		peer 1.1.1.1 enable
```

BRAS

```
ip route-static 88.88.88.0 24 10.2.4.2
```

PE2

```
ip route-static 100.11.11.0 255.255.255.0 10.2.4.1

bgp 1000
	import-route static
```

### 4.5 任务五：数据中心网络部署

#### 4.5.1 数据中心网络部署

DCGW

```
ospf 100 router-id 15.15.15.15
	default-route-advertise always
	area 0.0.0.0
		network 10.15.16.0 0.0.0.3
		network 15.15.15.15 0.0.0.0

interface GigabitEthernet0/0/2.1516
	ospf authentication-mode md5 1 cipher HUAwei@123
	ospf network-type p2p
```

DCSW1

```
ospf 100 router-id 16.16.16.16
	area 0.0.0.0
		network 16.16.16.16 0.0.0.0
		network 10.15.16.0 0.0.0.3
		network 10.16.19.0 0.0.0.3

interface Vlanif1516
	ospf authentication-mode md5 1 cipher HUAwei@123
	ospf network-type p2p
```

```
ip vpn-instance DC
	ipv4-family
		route-distinguisher 3000:1
		vpn-target 3000:1 export-extcommunity
		vpn-target 3000:1 import-extcommunity

interface Vlanif7
	ip binding vpn-instance DC
	ip address 10.78.16.1 255.255.255.0

interface Vlanif70
	ip binding vpn-instance DC
	ip address 10.16.78.1 255.255.255.0

interface Vlanif1000
	ip binding vpn-instance DC
	ip address 172.16.1.254 255.255.255.0

interface Vlanif1916
	ip binding vpn-instance DC
	ip address 10.19.16.1 255.255.255.252

interface Vlanif2000
	ip binding vpn-instance DC
	ip address 173.16.1.254 255.255.255.0
```

#### 4.5.2 数据中心外部网络部署

DCGW

```
ip ip-prefix HQ_Network index 10 permit 192.169.1.0 24
ip ip-prefix HQ_Network index 20 permit 192.170.1.0 24

route-policy HQ_Network permit node 10 
	if-match ip-prefix HQ_Network

ip route-static 172.16.1.0 24 10.15.16.2
ip route-static 173.16.1.0 24 10.15.16.2

bgp 3000
	network 172.16.1.0 255.255.255.0
	network 173.16.1.0 255.255.255.0

ospf 100
	import-route bgp route-policy HQ-Network
```

```
ip route-static 200.1.1.0 255.255.255.0 200.3.15.1
```

#### 4.5.3 数据中心防火墙部署

DCFW

```
firewall zone trust
	add interface GigabitEthernet 1/0/1.1916

firewall zone untrust 
	add interface GigabitEthernet 1/0/1.1619
```

```
security-policy
	rule name SSLVPN
		source-zone untrust
		destination-zone local
		action permit
	rule name untrust-trust
		source-zone untrust
		destination-zone trust
		source-address 173.16.1.0 mask 255.255.255.0
		source-address 192.168.172.0 mask 255.255.255.0
		source-address 192.169.1.0 mask 255.255.255.0
		source-address 192.170.1.0 mask 255.255.255.0
		action permit
	rule name trust-untrust
		source-zone trust
		destination-zone untrust
		action permit
```

```
ip route-static 0.0.0.0 0.0.0.0 10.16.19.1
ip route-static 172.16.1.0 255.255.255.0 10.19.16.1
ip route-static 173.16.1.0 255.255.255.0 10.19.16.1
```

DCSW1

```
ip route-static 172.16.1.0 255.255.255.0 10.16.19.2
ip route-static 173.16.1.0 255.255.255.0 10.16.19.2
ip route-static vpn-instance DC 0.0.0.0 0.0.0.0 10.19.16.2
ip route-static vpn-instance DC 192.169.1.0 255.255.255.0 10.78.16.254
ip route-static vpn-instance DC 192.170.1.0 255.255.255.0 10.16.78.254
ip route-static vpn-instance DC 193.169.1.0 255.255.255.0 10.78.16.254

ospf 100
	import-route static
```

### 4.6 任务六：企业总部与企业数据中心互通

#### 4.6.1 L3VPN部署

PE1

```
ip vpn-instance Enterprise
	ipv4-family
		route-distinguisher 1000:1
		vpn-target 100:1 export-extcommunity
		vpn-target 100:1 import-extcommunity
```

PE2

```
ip vpn-instance Enterprise
	ipv4-family
		route-distinguisher 1000:2
		vpn-target 100:1 export-extcommunity
		vpn-target 100:1 import-extcommunity
```

PE3

```
ip vpn-instance Enterprise
	ipv4-family
		route-distinguisher 1000:3
		vpn-target 100:1 export-extcommunity
		vpn-target 100:1 import-extcommunity
```

PE2

```
ip as-path-filter AS2000 index 1 deny .*2000$
ip as-path-filter AS2000 index 2 permit .*

bgp 1000
	peer 1.1.1.1 as-path-filter AS2000 export
	peer 3.3.3.3 as-path-filter AS2000 export
```

PE3

```
ip as-path-filter AS2000 index 1 deny .*2000$
ip as-path-filter AS2000 index 2 permit .*

bgp 1000
	peer 1.1.1.1 as-path-filter AS2000 export
	peer 2.2.2.2 as-path-filter AS2000 export
```

### 4.7 任务七：企业分部通过IPSec访问企业内部资源

#### 4.7.1 IPSec部署

AR1

```
acl number 3001
	rule 5 permit ip source 192.169.1.0 0.0.0.255 destination 192.168.172.0 0.0.0.255
	rule 10 permit ip source 173.16.1.0 0.0.0.255 destination 192.168.172.0 0.0.0.255
```

```
ike proposal 1
	authentication-algorithm sha1
	encryption-algorithm aes-cbc-128
	dh group14

ike peer pub1 v1
	pre-shared-key cipher Huawei@123
	ike-proposal 1
	remote-address 200.1.20.2

ipsec proposal tran1
	esp authentication-algorithm sha2-256 
	esp encryption-algorithm aes-128

ipsec policy HQ1 10 isakmp
	security acl 3001
	ike-peer pub1
	proposal tran1

interface GigabitEthernet0/0/0
	ipsec policy HQ1
```

AR2

```
acl number 3001
	rule 5 permit ip source 192.169.1.0 0.0.0.255 destination 192.168.172.0 0.0.0.255
	rule 10 permit ip source 173.16.1.0 0.0.0.255 destination 192.168.172.0 0.0.0.255
```

```
ike proposal 1
	authentication-algorithm sha1
	encryption-algorithm aes-cbc-128
	dh group14

ike peer pub2 v1
	pre-shared-key cipher Huawei@123
	ike-proposal 1
	remote-address 200.1.20.2

ipsec proposal tran1
	esp authentication-algorithm sha2-256 
	esp encryption-algorithm aes-128

ipsec policy HQ2 10 isakmp
	security acl 3001
	ike-peer pub2
	proposal tran1

interface GigabitEthernet0/0/0
	ipsec policy HQ2
```

AR3

```
acl number 3001
	rule 5 permit ip source 192.168.172.0 0.0.0.255 destination 192.169.1.0 0.0.0.255
	rule 10 permit ip source 192.168.172.0 0.0.0.255 destination 173.16.1.0 0.0.0.255
```

```
ike proposal 1
	authentication-algorithm sha1
	encryption-algorithm aes-cbc-128
	dh group14

ike peer pub1 v1
	pre-shared-key cipher Huawei@123
	ike-proposal 1
	remote-address 200.2.5.2

ike peer pub2 v1
	pre-shared-key cipher Huawei@123
	ike-proposal 1
	remote-address 200.3.6.2

ipsec proposal tran1
	esp authentication-algorithm sha2-256 
	esp encryption-algorithm aes-128

ipsec policy Branch 10 isakmp
	security acl 3001
	ike-peer pub1
	proposal tran1

ipsec policy Branch 20 isakmp
	security acl 3001
	ike-peer pub2
	proposal tran1

interface GigabitEthernet0/0/2
	 ipsec policy Branch

ip route-static 173.16.1.0 255.255.255.0 200.1.20.1
ip route-static 192.169.1.0 255.255.255.0 200.1.20.1
ip route-static 200.2.5.0 255.255.255.252 200.1.20.1
ip route-static 200.3.6.0 255.255.255.252 200.1.20.1
```

DCSW1

```
ip route-static vpn-instance DC 192.168.172.0 255.255.255.0 10.78.16.254
ip route-static vpn-instance DC 192.168.172.0 255.255.255.0 10.16.78.254
```


### 4.8 任务八：移动办公用户通过SSL VPN访问企业OA Server

#### 4.8.1 SSL VPN部署

PE1

```
bgp 1000
	network 200.1.1.0 255.255.255.0
```

PC

```
route add 200.3.16.2 mask 255.255.255.255 200.1.1.254
```

DCGW

```
interface GigabitEthernet0/0/1
	 nat server global 200.3.16.2 inside 10.16.19.2
```

PE1

```
ip route-static 200.3.16.2 255.255.255.255 10.1.3.2
```

PE3

```
ip route-static 200.3.16.2 255.255.255.255 200.3.15.2
```

DCFW

```
interface GigabitEthernet1/0/1.1619
	service-manage all permit

v-gateway dcsslvpn interface GigabitEthernet 1/0/1.1619 port 2048 private
```

![Pasted image 20260516021549](/notes/images/Pasted%20image%2020260516021549.png)

![Pasted image 20260516021615](/notes/images/Pasted%20image%2020260516021615.png)

![Pasted image 20260516021725](/notes/images/Pasted%20image%2020260516021725.png)
