---
title: Huawei ICT 大赛 2025 中国区实验记录
description: Huawei ICT 大赛 2025 中国区实验记录：网络技术笔记，来自 Huawei-Datacom/Experiment/Huawei-ICT大赛。
pubDate: 2026-04-06
category: Huawei ICT 大赛
tags: [实验笔记, 华为, Huawei ICT 大赛, OSPF, BGP, VLAN, MSTP, MPLS]
type: note
noteKind: experiment
series: Huawei-Datacom/Experiment/Huawei-ICT大赛
source: "https://github.com/NarakuEric/narakueric.github.io/blob/main/src/content/posts/obsidian/huawei-ict-china-2025.md"
---

### 任务手册

2025-2026 Huawei ICT Competition China

### 4.1 任务1：VLAN及IP地址部署

#### 4.1.1 VLAN部署

LSW1

```
vlan batch 10 to 11 200 210 220

interface Ethernet0/0/1
	port link-type access
	port default vlan 10

interface Ethernet0/0/2
	port link-type access
	port default vlan 11

interface Ethernet0/0/3
	port link-type trunk
	port trunk allow-pass vlan 10 to 11 200 210 220

interface Ethernet0/0/4
	port link-type trunk
	port trunk allow-pass vlan 10 to 11 200 210 220

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk pvid vlan 200
	port trunk allow-pass vlan 200 210 220

interface GigabitEthernet0/0/2
	port link-type trunk
	port trunk pvid vlan 200
	port trunk allow-pass vlan 200 210 220
```

LSW2

```
vlan batch 10 to 11 58 78 87 to 89 200 210 220

interface Ethernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 200

interface Ethernet0/0/2
	port link-type trunk
	port trunk pvid vlan 88
	port trunk allow-pass vlan 78 87 to 88

interface Ethernet0/0/3
	port link-type trunk
	port trunk allow-pass vlan 10 to 11 200 210 220

interface GigabitEthernet0/0/1
	port link-type access
	port default vlan 58

interface GigabitEthernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan 11 89
```

LSW3

```
vlan batch 10 to 11 69 79 89 97 99 200 210 220

interface Ethernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 200

interface Ethernet0/0/2
	port link-type trunk
	port trunk pvid vlan 99
	port trunk allow-pass vlan 79 97 99

interface Ethernet0/0/4
	port link-type trunk
	port trunk allow-pass vlan 10 to 11 200 210 220

interface GigabitEthernet0/0/1
	port link-type access
	port default vlan 69

interface GigabitEthernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan 11 89
```

LSW4

```
vlan batch 20 1213

interface Ethernet0/0/1
	port link-type access
	port default vlan 20

interface GigabitEthernet0/0/2
	port link-type access port
	default vlan 1213
```

AC1

```
vlan 200

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 200

interface GigabitEthernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan 200
```

FW1

```
interface GigabitEthernet1/0/1.78
	vlan-type dot1q 78

interface GigabitEthernet1/0/1.87
	vlan-type dot1q 87

interface GigabitEthernet1/0/2.79
	vlan-type dot1q 79

interface GigabitEthernet1/0/2.97
	vlan-type dot1q 97
```

R1~R4

```
interface Ethernet0/0/0.20
	dot1q termination vid 20
	arp broadcast enable
```

AR1

```
interface Ethernet4/0/0.20
	dot1q termination vid 20
	arp broadcast enable
```

AR2

```
interface Ethernet4/0/0.20
	dot1q termination vid 20
	arp broadcast enable
```

AR3

```
interface GigabitEthernet0/0/0.20
	dot1q termination vid 20
	arp broadcast enable

interface GigabitEthernet0/0/1.20
	dot1q termination vid 20
	arp broadcast enable
```

#### 4.1.2 IP地址部署

（需要先创建vpn-instance和vsys）

LSW2

```
ipv6

interface Vlanif10
	ip binding vpn-instance OA
	ip address 192.168.10.252 255.255.255.0

interface Vlanif11
	ipv6 enable
	ipv6 address 192:168:11::252/64

interface Vlanif58
	ipv6 enable
	ip address 10.5.8.2 255.255.255.252
	ipv6 address 2026:5:8::/127

interface Vlanif78
	ip binding vpn-instance OA
	ip address 10.7.8.2 255.255.255.252

interface Vlanif87
	ip binding vpn-instance Guest
	ip address 10.8.7.2 255.255.255.252

interface Vlanif88
	ip address 10.8.8.1 255.255.255.252

interface Vlanif89
	ipv6 enable
	ip address 10.8.9.1 255.255.255.252
	ipv6 address 2026:8:9::1/127

interface Vlanif200
	ip binding vpn-instance OA
	ip address 172.16.200.252 255.255.255.0

interface Vlanif210
	ip binding vpn-instance Guest
	ip address 192.168.210.252 255.255.255.0

interface Vlanif220
	ip binding vpn-instance OA
	ip address 192.168.220.252 255.255.255.0

interface LoopBack0
	ip address 1.1.1.8 255.255.255.255
```

LSW3

```
ipv6

interface Vlanif10
	ip binding vpn-instance OA
	ip address 192.168.10.253 255.255.255.0

interface Vlanif11
	ipv6 enable
	ipv6 address 192:168:11::253/64

interface Vlanif69
	ipv6 enable
	ip address 10.6.9.2 255.255.255.252
	ipv6 address 2026:6:9::/127

interface Vlanif79
	ip binding vpn-instance OA
	ip address 10.7.9.2 255.255.255.252

interface Vlanif89
	ipv6 enable
	ip address 10.8.9.2 255.255.255.252
	ipv6 address 2026:8:9::/127

interface Vlanif97
	ip binding vpn-instance Guest
	ip address 10.9.7.2 255.255.255.252

interface Vlanif99
	ip address 10.9.9.1 255.255.255.252

interface Vlanif200
	ip binding vpn-instance OA
	ip address 172.16.200.253 255.255.255.0

interface Vlanif210
	ip binding vpn-instance Guest
	ip address 192.168.210.253 255.255.255.0

interface Vlanif220
	ip binding vpn-instance OA
	ip address 192.168.220.253 255.255.255.0

interface LoopBack0
	ip address 1.1.1.9 255.255.255.255
```

LSW4

```
ipv6

interface Vlanif20 
	ipv6 enable 
	ip address 192.168.20.254 255.255.255.0 
	ipv6 address 192:168:20::254/64 

interface Vlanif1213 
	ipv6 enable 
	ip address 10.12.13.1 255.255.255.252 
	ipv6 address 2026:12:13::1/127 

interface LoopBack0 
	ip address 1.1.1.13 255.255.255.255
```

AC1

```
interface Vlanif200
	ip address 172.16.200.251 255.255.255.0
```

FW1

```
interface GigabitEthernet1/0/1
	undo shutdown
	ip address 10.8.8.2 255.255.255.252

interface GigabitEthernet1/0/1.78
	ip binding vpn-instance OA_vSYS
	ip address 10.7.8.1 255.255.255.252

interface GigabitEthernet1/0/1.87
	ip binding vpn-instance Guest_vSYS
	ip address 10.8.7.1 255.255.255.252

interface GigabitEthernet1/0/2
	undo shutdown
	ip address 10.9.9.2 255.255.255.252

interface GigabitEthernet1/0/2.79
	ip binding vpn-instance OA_vSYS
	ip address 10.7.9.1 255.255.255.252

interface GigabitEthernet1/0/2.97
	ip binding vpn-instance Guest_vSYS
	ip address 10.9.7.1 255.255.255.252

interface Virtual-if0
	ip address 172.16.0.1 255.255.255.0

interface Virtual-if1
	ip address 172.16.1.1 255.255.255.0

interface Virtual-if2
	ip address 172.16.2.1 255.255.255.0

interface LoopBack0
	ip address 1.1.1.7 255.255.255.255
```

R1

```
ipv6

interface Ethernet0/0/0
	ip binding vpn-instance oa
	ip address 10.1.12.2 255.255.255.252

interface Ethernet0/0/0.20
	ipv6 enable
	ipv6 address 2026:1:12::/127
	ipv6 nd ns multicast-enable

interface GigabitEthernet0/0/0
	ipv6 enable
	ip address 100.1.2.1 255.255.255.252
	ipv6 address 2026:1:2::1/127

interface GigabitEthernet0/0/1
	ipv6 enable
	ip address 100.1.3.1 255.255.255.252
	ipv6 address 2026:1:3::1/127
```

R2

```
ipv6

interface Ethernet0/0/0
	ip address 10.2.12.2 255.255.255.252

interface Ethernet0/0/0.20
	ipv6 enable
	ipv6 address 2026:2:12::/127
	ipv6 nd ns multicast-enable

interface GigabitEthernet0/0/0
	ipv6 enable
	ip address 100.1.2.2 255.255.255.252
	ipv6 address 2026:1:2::/127

interface GigabitEthernet0/0/1
	ipv6 enable
	ip address 100.2.4.1 255.255.255.252
	ipv6 address 2026:2:4::1/127

interface LoopBack0
	ipv6 enable
	ip address 1.1.1.2 255.255.255.255
	ipv6 address 2025::2/128

interface LoopBack66
	ipv6 enable
	ip address 66.66.66.66 255.255.255.255
	ipv6 address 66::66/128
```

R3

```
ipv6

interface Ethernet0/0/0
	ip binding vpn-instance oa
	ip address 10.3.5.1 255.255.255.252

interface Ethernet0/0/0.20
	ipv6 enable
	ipv6 address 2026:3:5::1/127
	ipv6 nd ns multicast-enable

interface GigabitEthernet0/0/0
	ipv6 enable
	ip address 100.3.4.1 255.255.255.252
	ipv6 address 2026:3:4::1/127

interface GigabitEthernet0/0/1
	ipv6 enable
	ip address 100.1.3.2 255.255.255.252
	ipv6 address 2026:1:3::/127

interface LoopBack0
	ipv6 enable
	ip address 1.1.1.3 255.255.255.255
	ipv6 address 2025::3/128
```

R4

```
ipv6

interface Ethernet0/0/0
	ip address 10.4.6.1 255.255.255.252

interface Ethernet0/0/0.20
	ipv6 enable
	ipv6 address 2026:4:6::1/127
	ipv6 nd ns multicast-enable

interface GigabitEthernet0/0/0
	ipv6 enable
	ip address 100.3.4.2 255.255.255.252
	ipv6 address 2026:3:4::/127

interface GigabitEthernet0/0/1
	ipv6 enable
	ip address 100.2.4.2 255.255.255.252
	ipv6 address 2026:2:4::/127

interface LoopBack0
	ipv6 enable
	ip address 1.1.1.4 255.255.255.255
	ipv6 address 2025::4/128
```

AR1

```
ipv6

interface Ethernet4/0/0
	ip address 10.3.5.2 255.255.255.252

interface Ethernet4/0/0.20
	ipv6 enable
	ipv6 address 2026:3:5::/127
	ipv6 nd ns multicast-enable

interface GigabitEthernet0/0/0
	ipv6 enable
	ip address 10.5.6.1 255.255.255.252
	ipv6 address 2026:5:6::1/127

interface GigabitEthernet0/0/1
	ipv6 enable
	ip address 10.5.8.1 255.255.255.252
	ipv6 address 2026:5:8::1/127

interface LoopBack0
	ip address 1.1.1.5 255.255.255.255
```

AR2

```
ipv6

interface Ethernet4/0/0
	ip address 10.4.6.2 255.255.255.252

interface Ethernet4/0/0.20
	ipv6 enable
	ipv6 address 2026:4:6::/127
	ipv6 nd ns multicast-enable

interface GigabitEthernet0/0/0
	ipv6 enable
	ip address 10.5.6.2 255.255.255.252
	ipv6 address 2026:5:6::/127

interface GigabitEthernet0/0/1
	ipv6 enable
	ip address 10.6.9.1 255.255.255.252
	ipv6 address 2026:6:9::1/127

interface LoopBack0
	ip address 1.1.1.6 255.255.255.255

interface Tunnel0/0/1
	ipv6 enable
	ipv6 address 192:168:50::2/64
```

AR3

```
ipv6

interface GigabitEthernet0/0/0
	ip address 10.1.12.1 255.255.255.252

interface GigabitEthernet0/0/0.20
	ipv6 enable
	ipv6 address 2026:1:12::1/127
	ipv6 nd ns multicast-enable

interface GigabitEthernet0/0/1
	ip address 10.2.12.1 255.255.255.252

interface GigabitEthernet0/0/1.20
	ipv6 enable
	ipv6 address 2026:2:12::1/127
	ipv6 nd ns multicast-enable

interface GigabitEthernet0/0/2
	ipv6 enable
	ip address 10.12.13.2 255.255.255.252
	ipv6 address 2026:12:13::/127

interface LoopBack0
	ip address 1.1.1.12 255.255.255.255

interface LoopBack100
	ip address 100.100.100.100 255.255.255.255

interface Tunnel0/0/1
	ipv6 enable
	ipv6 address 192:168:50::3/64
```

### 4.2 任务2：企业广域网IGP路由部署

#### 4.2.1 IGP部署

R1

```
bfd 

isis 1
	is-level level-2
	cost-style wide
	network-entity 49.2026.0010.0100.1001.00
	is-name R1
	ipv6 enable topology ipv6

interface GigabitEthernet0/0/0
	isis enable 1
	isis ipv6 enable 1
	isis ipv6 cost 100
	isis cost 100

interface GigabitEthernet0/0/1
	isis enable 1
	isis ipv6 enable 1
	isis ipv6 cost 100
	isis cost 100

```
R2

```
bfd

isis 1
	is-level level-2
	cost-style wide
	network-entity 49.2026.0010.0100.1002.00
	is-name R2
	ipv6 enable topology ipv6

interface GigabitEthernet0/0/0
	isis enable 1
	isis ipv6 enable 1
	isis ipv6 cost 100
	isis cost 100

interface GigabitEthernet0/0/1
	isis enable 1
	isis ipv6 enable 1
	isis ipv6 cost 100
	isis cost 100
```

R3

```
bfd

isis 1
	is-level level-2
	cost-style wide
	network-entity 49.2026.0010.0100.1003.00
	is-name R3
	ipv6 enable topology ipv6

interface GigabitEthernet0/0/0
	isis enable 1
	isis ipv6 enable 1
	isis ipv6 cost 100
	isis cost 100

interface GigabitEthernet0/0/1
	isis enable 1
	isis ipv6 enable 1
	isis ipv6 cost 100
	isis cost 100
```

R4

```
bfd

isis 1
	is-level level-2
	cost-style wide
	network-entity 49.2026.0010.0100.1004.00
	is-name R4
	ipv6 enable topology ipv6

interface GigabitEthernet0/0/0
	isis enable 1
	isis ipv6 enable 1
	isis ipv6 cost 100
	isis cost 100

interface GigabitEthernet0/0/1
	isis enable 1
	isis ipv6 enable 1
	isis ipv6 cost 100
	isis cost 100
```

#### 4.2.2 IGP快速收敛&安全特性部署

R1

```
isis 1
	timer lsp-generation 1 500 500 level-2
	flash-flood level-2
	bfd all-interfaces enable
	bfd all-interfaces min-tx-interval 500 min-rx-interval 500 detect-multiplier 3
	domain-authentication-mode md5 ict@2026
	timer spf 1 500 500
	ipv6 bfd all-interfaces enable
	ipv6 bfd all-interfaces min-tx-interval 500 min-rx-interval 500 detect-multiplier 3


interface GigabitEthernet0/0/0
	isis circuit-type p2p

interface GigabitEthernet0/0/1
	isis circuit-type p2p
```

R2

```
isis 1
	timer lsp-generation 1 500 500 level-2
	flash-flood level-2
	bfd all-interfaces enable
	bfd all-interfaces min-tx-interval 500 min-rx-interval 500 detect-multiplier 3
	domain-authentication-mode md5 ict@2026
	timer spf 1 500 500
	ipv6 bfd all-interfaces enable
	ipv6 bfd all-interfaces min-tx-interval 500 min-rx-interval 500 detect-multiplier 3

interface GigabitEthernet0/0/0
	isis circuit-type p2p

interface GigabitEthernet0/0/1
	isis circuit-type p2p
```

R3

```
isis 1
	timer lsp-generation 1 500 500 level-2
	flash-flood level-2
	bfd all-interfaces enable
	bfd all-interfaces min-tx-interval 500 min-rx-interval 500 detect-multiplier 3
	domain-authentication-mode md5 ict@2026
	timer spf 1 500 500
	ipv6 bfd all-interfaces enable
	ipv6 bfd all-interfaces min-tx-interval 500 min-rx-interval 500 detect-multiplier 3

interface GigabitEthernet0/0/0
	isis circuit-type p2p

interface GigabitEthernet0/0/1
	isis circuit-type p2p
```

R4

```
isis 1
	timer lsp-generation 1 500 500 level-2
	flash-flood level-2
	bfd all-interfaces enable
	bfd all-interfaces min-tx-interval 500 min-rx-interval 500 detect-multiplier 3
	domain-authentication-mode md5 ict@2026
	timer spf 1 500 500
	ipv6 bfd all-interfaces enable
	ipv6 bfd all-interfaces min-tx-interval 500 min-rx-interval 500 detect-multiplier 3

interface GigabitEthernet0/0/0 
	isis circuit-type p2p

interface GigabitEthernet0/0/1
	isis circuit-type p2p
```

### 4.3 任务3：企业网络BGP路由部署

#### 4.3.1 广域网IGBP部署

R1

```
bgp 100
	router-id 1.1.1.1
	peer 1.1.1.2 as-number 100
	peer 1.1.1.2 connect-interface LoopBack0
	peer 1.1.1.2 reflect-client
	peer 1.1.1.2 next-hop-local
	peer 1.1.1.3 as-number 100
	peer 1.1.1.3 connect-interface LoopBack0
	peer 1.1.1.3 reflect-client
	peer 1.1.1.3 next-hop-local
	peer 1.1.1.4 as-number 100
	peer 1.1.1.4 connect-interface LoopBack0
	peer 1.1.1.4 reflect-client
	peer 1.1.1.4 next-hop-local
	peer 2025::2 as-number 100
	peer 2025::2 connect-interface LoopBack0
	peer 2025::3 as-number 100
	peer 2025::3 connect-interface LoopBack0
	peer 2025::4 as-number 100
	peer 2025::4 connect-interface LoopBack0
	
	ipv6-family unicast
		peer 2025::2 enable
		peer 2025::2 reflect-client
		peer 2025::2 next-hop-local
		peer 2025::3 enable
		peer 2025::3 reflect-client
		peer 2025::3 next-hop-local
		peer 2025::4 enable
		peer 2025::4 reflect-client
		peer 2025::4 next-hop-local
	
	ipv4-family vpnv4
		policy vpn-target
		peer 1.1.1.2 enable
		peer 1.1.1.2 reflect-client
		peer 1.1.1.2 next-hop-local
		peer 1.1.1.3 enable
		peer 1.1.1.3 reflect-client
		peer 1.1.1.3 next-hop-local
		peer 1.1.1.4 enable
		peer 1.1.1.4 reflect-client
		peer 1.1.1.4 next-hop-local
```

R2

```
ip ip-prefix Internet_IPv4 index 10 permit 66.66.66.66 32
ip ip-prefix Internet_IPv4 index 20 permit 10.2.12.0 30
ip ipv6-prefix Internet_IPv6 index 10 permit 66::66 128

route-policy Internet_IPv4 permit node 10
	if-match ip-prefix Internet_IPv4
	apply origin igp

route-policy Internet_IPv6 permit node 10
	if-match ipv6 address prefix-list Internet_IPv6
	apply origin igp

bgp 100
	router-id 1.1.1.2
	peer 1.1.1.1 as-number 100
	peer 1.1.1.1 connect-interface LoopBack0
	peer 1.1.1.1 next-hop-local
	peer 2025::1 as-number 100
	peer 2025::1 connect-interface LoopBack0
	import-route direct route-policy Internet_IPv4
	
	ipv6-family unicast
		import-route direct route-policy Internet_IPv6
		peer 2025::1 enable
		peer 2025::1 next-hop-local
		peer 2026:2:12::1 enable
	
	ipv4-family vpnv4
		policy vpn-target
		peer 1.1.1.1 enable
		peer 1.1.1.1 next-hop-local
```

R3

```
bgp 100
	router-id 1.1.1.3
	peer 1.1.1.1 as-number 100
	peer 1.1.1.1 connect-interface LoopBack0
	peer 1.1.1.1 next-hop-local
	peer 2025::1 as-number 100
	peer 2025::1 connect-interface LoopBack0
	
	ipv6-family unicast
		peer 2025::1 enable
		peer 2025::1 next-hop-local
	
	ipv4-family vpnv4
		policy vpn-target
		peer 1.1.1.1 enable
		peer 1.1.1.1 next-hop-local
```

R4

```
bgp 100
	router-id 1.1.1.4
	peer 1.1.1.1 as-number 100
	peer 1.1.1.1 connect-interface LoopBack0
	peer 1.1.1.1 next-hop-local
	peer 2025::1 as-number 100
	peer 2025::1 connect-interface LoopBack0
	import-route direct
	
	ipv6-family unicast
		peer 2025::1 enable
		peer 2025::1 next-hop-local
	
	ipv4-family vpnv4
		policy vpn-target
		peer 1.1.1.1 enable
		peer 1.1.1.1 next-hop-local
```

#### 4.3.2 广域网与总部EBGP部署

R3

```
bgp 100
	peer 2026:3:5:: as-number 200
	
	ipv6-family unicast
		peer 2026:3:5:: enable
	
	ipv4-family vpn-instance oa
		peer 10.3.5.2 as-number 200
```

R4

```
bgp 100
	peer 10.4.6.2 as-number 200
	peer 2026:4:6:: as-number 200
	
	ipv6-family unicast
		peer 2026:4:6:: enable
```

AR1

```
bgp 200
	router-id 1.1.1.5
	peer 10.3.5.1 as-number 100
	peer 2026:3:5::1 as-number 100
	
	ipv6-family unicast
		peer 2026:3:5::1 enable
```

AR2

```
bgp 200
	router-id 1.1.1.6
	peer 10.4.6.1 as-number 100
	peer 2026:4:6::1 as-number 100
	
	ipv6-family unicast
		peer 2026:4:6::1 enable
```

#### 4.3.3 广域网与分支EBGP部署

R1

```
bgp 100
	peer 2026:1:12::1 as-number 300
	
	ipv6-family unicast
		peer 2026:1:12::1 enable
		
	ipv4-family vpn-instance oa
		peer 10.1.12.1 as-number 300
```

R2

```
bgp 100
	peer 10.2.12.1 as-number 300
	peer 2026:2:12::1 as-number 300
	
	ipv6-family unicast
		peer 2026:2:12::1 enable
```

AR3

```
bgp 300
	router-id 1.1.1.12
	peer 10.1.12.2 as-number 100
	peer 10.2.12.2 as-number 100
	peer 2026:1:12:: as-number 100
	peer 2026:2:12:: as-number 100
	
	ipv6-family unicast peer
		2026:1:12:: enable peer 2026:2:12:: enable

```
### 4.4 任务4：企业总部IPv4网络部署

#### 4.4.1 基础业务部署

LSW1

```
stp mode mstp

stp region-configuration
	region-name ict2026
	instance 1 vlan 10 to 11 200 220
	instance 2 vlan 210
	active region-configuration
```

LSW2

```
stp mode mstp

stp region-configuration
	region-name ict2026
	instance 1 vlan 10 to 11 200 220
	instance 2 vlan 210
	active region-configuration

stp instance 0 root primary
stp instance 1 root primary
stp instance 2 root secondary
```

```
ip vpn-instance OA
	ipv4-family
		route-distinguisher 100:1
		vpn-target 111:1 export-extcommunity
		vpn-target 111:1 import-extcommunity

ip vpn-instance Guest
	ipv4-family
		route-distinguisher 100:2
		vpn-target 222:2 export-extcommunity
		vpn-target 222:2 import-extcommunity
```

```
interface Vlanif10
	vrrp vrid 10 virtual-ip 192.168.10.254
	vrrp vrid 10 priority 200

interface Vlanif200
	vrrp vrid 200 virtual-ip 172.16.200.254
	vrrp vrid 200 priority 200

interface Vlanif210
	vrrp vrid 210 virtual-ip 192.168.210.254

interface Vlanif220
	vrrp vrid 220 virtual-ip 192.168.220.254
	vrrp vrid 220 priority 200
```

LSW3

```
stp mode mstp

stp region-configuration
	region-name ict2026
	instance 1 vlan 10 to 11 200 220
	instance 2 vlan 210
	active region-configuration

stp instance 0 root secondary
stp instance 1 root secondary
stp instance 2 root primary

interface Ethernet0/0/1
	stp cost 400000
```

```
ip vpn-instance OA
	ipv4-family
		route-distinguisher 200:1
		vpn-target 111:1 export-extcommunity
		vpn-target 111:1 import-extcommunity

ip vpn-instance Guest
	ipv4-family
		route-distinguisher 200:2
		vpn-target 222:2 export-extcommunity
		vpn-target 222:2 import-extcommunity
```

```
interface Vlanif10
	vrrp vrid 10 virtual-ip 192.168.10.254

interface Vlanif200
	vrrp vrid 200 virtual-ip 172.16.200.254

interface Vlanif210
	vrrp vrid 210 virtual-ip 192.168.210.254
	vrrp vrid 210 priority 200

interface Vlanif220
	vrrp vrid 220 virtual-ip 192.168.220.254
```

AC1

```
stp mode mstp

stp region-configuration
	region-name ict2026
	instance 1 vlan 10 to 11 200 220
	instance 2 vlan 210
	active region-configuration

interface GigabitEthernet0/0/2
	stp cost 400000
```

#### 4.4.2 路由部署

AR1

```
ospf 1 router-id 1.1.1.5
	default-route-advertise always
	area 0.0.0.0
		network 1.1.1.5 0.0.0.0
		network 10.5.6.1 0.0.0.0
		network 10.5.8.1 0.0.0.0

interface GigabitEthernet0/0/0
	ospf cost 300
```

AR2

```
ospf 1 router-id 1.1.1.6
	default-route-advertise always
	area 0.0.0.0
		network 1.1.1.6 0.0.0.0
		network 10.5.6.2 0.0.0.0
		network 10.6.9.1 0.0.0.0

interface GigabitEthernet0/0/0
	ospf cost 300
```

LSW2

```
ospf 1 router-id 1.1.1.8
	area 0.0.0.0
		network 1.1.1.8 0.0.0.0
		network 10.5.8.2 0.0.0.0
		network 10.8.8.1 0.0.0.0
		network 10.8.9.1 0.0.0.0

ospf 2 router-id 10.7.8.2 vpn-instance OA
	silent-interface Vlanif10
	silent-interface Vlanif220
	vpn-instance-capability simple
	area 0.0.0.0
		network 192.168.10.252 0.0.0.0
		network 10.7.8.2 0.0.0.0
		network 172.16.200.252 0.0.0.0
		network 192.168.220.252 0.0.0.0

ospf 3 router-id 10.8.7.2 vpn-instance Guest
	silent-interface Vlanif210
	vpn-instance-capability simple
	area 0.0.0.0
		network 10.8.7.2 0.0.0.0
		network 192.168.210.252 0.0.0.0

interface Vlanif89
	ospf cost 200
```

LSW3

```
ospf 1 router-id 1.1.1.9
	area 0.0.0.0
		network 1.1.1.9 0.0.0.0
		network 10.6.9.2 0.0.0.0
		network 10.8.9.2 0.0.0.0
		network 10.9.9.1 0.0.0.0

ospf 2 router-id 10.7.9.2 vpn-instance OA
	silent-interface Vlanif10
	silent-interface Vlanif220
	vpn-instance-capability simple
	area 0.0.0.0
		network 10.7.9.2 0.0.0.0
		network 192.168.10.253 0.0.0.0
		network 192.168.220.253 0.0.0.0
		network 172.16.200.253 0.0.0.0

ospf 3 router-id 10.9.7.2 vpn-instance Guest
	silent-interface Vlanif210
	vpn-instance-capability simple
	area 0.0.0.0
		network 10.9.7.2 0.0.0.0
		network 192.168.210.253 0.0.0.0

interface Vlanif89
	ospf cost 200
```

FW1

```
ospf 1 router-id 1.1.1.7
	area 0.0.0.0
		network 1.1.1.7 0.0.0.0
		network 10.8.8.2 0.0.0.0
		network 10.9.9.2 0.0.0.0

ospf 2 router-id 10.7.8.1 vpn-instance OA_vSYS
	area 0.0.0.0
		network 10.7.8.1 0.0.0.0
		network 10.7.9.1 0.0.0.0

ospf 3 router-id 10.8.7.1 vpn-instance Guest_vSYS
	area 0.0.0.0
		network 10.8.7.1 0.0.0.0
		network 10.9.7.1 0.0.0.0
```

#### 4.4.3 防火墙部署

FW1

```
resource-class oa
	resource-item-limit session reserved-number 40 maximum 400
	resource-item-limit session-rate 800
	resource-item-limit bandwidth 6 entire
	resource-item-limit policy reserved-number 200

resource-class guest
	resource-item-limit session reserved-number 20 maximum 100
	resource-item-limit session-rate 200
	resource-item-limit bandwidth 3 entire
	resource-item-limit policy reserved-number 100
```

```
vsys enable vsys name OA_vSYS
	assign interface GigabitEthernet1/0/1.78
	assign interface GigabitEthernet1/0/2.79
	assign resource-class oa

vsys name Guest_vSYS
	assign interface GigabitEthernet1/0/1.87
	assign interface GigabitEthernet1/0/2.97
	assign resource-class guest
```

public：

```
firewall zone trust
	add interface GigabitEthernet0/0/0
	add interface Virtual-if0

firewall zone untrust
	add interface GigabitEthernet1/0/1
	add interface GigabitEthernet1/0/2
```

```
ip route-static 192.168.10.0 255.255.255.0 vpn-instance OA_vSYS
ip route-static 192.168.210.0 255.255.255.0 vpn-instance Guest_vSYS
ip route-static 192.168.220.0 255.255.255.0 vpn-instance OA_vSYS

ospf 1
	import-route static
```

```
security-policy
	rule name Wired_OA-1
		source-zone trust
		destination-zone untrust
		source-address 192.168.10.0 mask 255.255.255.0
		destination-address 66.66.66.66 mask 255.255.255.255
		action permit
	rule name Wired_OA-2
		source-zone trust
		source-zone untrust
		destination-zone trust
		destination-zone untrust
		source-address 192.168.10.0 mask 255.255.255.0
		source-address 192.168.20.0 mask 255.255.255.0
		destination-address 192.168.10.0 mask 255.255.255.0
		destination-address 192.168.20.0 mask 255.255.255.0
		action permit
	rule name Wireless_OA-1
		source-zone trust
		destination-zone untrust
		source-address 192.168.220.0 mask 255.255.255.0
		destination-address 66.66.66.66 mask 255.255.255.255
		action permit
	rule name Wireless_OA-2
		source-zone trust
		source-zone untrust
		destination-zone trust
		destination-zone untrust
		source-address 192.168.20.0 mask 255.255.255.0
		source-address 192.168.220.0 mask 255.255.255.0
		destination-address 192.168.20.0 mask 255.255.255.0
		destination-address 192.168.220.0 mask 255.255.255.0
		action permit
	rule name Wireless_Guest
		source-zone trust
		destination-zone untrust
		source-address 192.168.210.0 mask 255.255.255.0
		destination-address 66.66.66.66 mask 255.255.255.255
		action permit
```

```
traffic-policy
	profile bw
		bandwidth maximum-bandwidth whole both 1000000
		bandwidth guaranteed-bandwidth whole both 1000000
		bandwidth connection-limit whole both 2000
	rule name bw
		source-zone trust
		destination-zone untrust
		application app WhatsAPP 
		application software Youtube
		action qos profile bw
```

OA_vSYS

```
switch vsys OA_vSYS
	
	firewall zone trust
		add interface GigabitEthernet1/0/1.78
		add interface GigabitEthernet1/0/2.79
	
	firewall zone untrust
		add interface Virtual-if1

ip route-static 66.66.66.66 255.255.255.255 public
ip route-static 192.168.20.0 255.255.255.0 public
```

```
ospf 2
	import-route static
```

```
switch vsys OA_vSYS
	
	profile type url-filter name URL_Filter
		add blacklist url www.example.com
		security-policy 
	rule name Out_OA-1 
		source-zone trust 
		destination-zone untrust 
		source-address 192.168.10.0 mask 255.255.255.0 
		source-address 192.168.220.0 mask 255.255.255.0 
		destination-address 66.66.66.66 mask 255.255.255.255 
		profile url-filter URL_Filter 
		action permit
	rule name Out_OA-2
		source-zone trust
		source-zone untrust
		destination-zone trust
		destination-zone untrust
		source-address 192.168.10.0 mask 255.255.255.0
		source-address 192.168.20.0 mask 255.255.255.0
		source-address 192.168.220.0 mask 255.255.255.0
		destination-address 192.168.10.0 mask 255.255.255.0
		destination-address 192.168.20.0 mask 255.255.255.0
		destination-address 192.168.220.0 mask 255.255.255.0
		profile url-filter URL_Filter
		action permit
```

Guest_vSYS

```
switch vsys Guest_vSYS
	
	firewall zone trust
		add interface GigabitEthernet1/0/1.87
		add interface GigabitEthernet1/0/2.97
	firewall zone untrust
		add interface Virtual-if2
	
	ip route-static 66.66.66.66 255.255.255.255 public
```

```
ospf 3
	import-route static
```

```
switch vsys Guest_vSYS
	
	profile type ips name ICT_IPS
		signature-set name IPS2026
		target client
		severity high
		protocol HTTP
	exception ips-signature-id 74320 action allow
	
	security-policy
		rule name Out_Guest
			source-zone trust
			destination-zone untrust
			source-address 192.168.210.0 mask 255.255.255.0
			destination-address 66.66.66.66 mask 255.255.255.255
			profile ips ICT_IPS
			action permit
```

#### 4.4.4 无线网络部署

LSW2

```
dhcp enable
dhcp server database enable
dhcp server database recover
dhcp server database write-delay 8000

ip pool wlan-employee
	vpn-instance OA
	gateway-list 192.168.220.254
	network 192.168.220.0 mask 255.255.255.0

ip pool wlan-guest
	vpn-instance Guest
	gateway-list 192.168.210.254
	network 192.168.210.0 mask 255.255.255.0

ip pool wlan-mgmt
	vpn-instance OA
	gateway-list 172.16.200.254
	network 172.16.200.0 mask 255.255.255.0
	excluded-ip-address 172.16.200.251 172.16.200.25
	option 43 sub-option 2 ip-address 172.16.200.251

interface Vlanif200
	dhcp select global

interface Vlanif210
	dhcp select global

interface Vlanif220
	dhcp select global
```

LSW3

```
dhcp enable
dhcp server database enable
dhcp server database recover
dhcp server database write-delay 8000

ip pool wlan-employee
	vpn-instance OA
	gateway-list 192.168.220.254
	network 192.168.220.0 mask 255.255.255.0

ip pool wlan-guest
	vpn-instance Guest
	gateway-list 192.168.210.254
	network 192.168.210.0 mask 255.255.255.0

ip pool wlan-mgmt
	vpn-instance OA
	gateway-list 172.16.200.254
	network 172.16.200.0 mask 255.255.255.0
	excluded-ip-address 172.16.200.251 172.16.200.25
	option 43 sub-option 2 ip-address 172.16.200.251

interface Vlanif200
	dhcp select global

interface Vlanif210
	dhcp select global

interface Vlanif220
	dhcp select global
```

AC1

```
capwap source interface vlanif200
ip route-static 0.0.0.0 0.0.0.0 172.16.200.254

wlan
	regulatory-domain-profile name hq
		country-code CN
	ssid-profile name employee
		ssid wlan-employee
	ssid-profile name guest
		ssid wlan-guest
	
	security-profile name employee
		security wpa-wpa2 psk pass-phrase ict@2026
	security-profile name guest
		security open
		
	vap-profile name employee
		forward-mode direct-forward
		service-vlan vlan-id 220
		ssid-profile employee
		security-profile employee
	vap-profile name guest
		forward-mode direct-forward
		service-vlan vlan-id 210
		ssid-profile guest
		security-profile guest
	
	ap-group name hq
		regulatory-domain-profile hq
		vap-profile employee wlan 1 radio all
		vap-profile guest wlan 1 radio all
	
	ap auth-mode mac-auth
	
	ap-id 1 ap-mac 00e0-fccf-3950
		ap-name AP1
		ap-group hq
	ap-id 2 ap-mac 00e0-fcf0-0730
		ap-name AP2
		ap-group hq
```

```
wlan
	air-scan-profile name hq
		scan-period 90 scan-interval 80000
	
	regulatory-domain-profile name hq
		dca-channel 2.4g channel-set 1,5,9,13
		dca-channel 5g channel-set 149,153,157,161
		dca-channel 5g bandwidth 40mhz
	
	rrm-profile name hq
		smart-roam enable
		smart-roam roam-threshold check-rate
		smart-roam roam-threshold rate 50
	
	radio-2g-profile name 2g
		rrm-profile hq
		air-scan-profile hq
	
	radio-5g-profile name 5g
		rrm-profile hq
		air-scan-profile hq
	
	wids-spoof-profile name hq
		spoof-ssid fuzzy-match regex Rouge
		wids-whitelist-profile name hq
		permit-ap mac-address 00e0-fc9c-1220
	
	wids-profile name hq
		contain-mode spoof-ssid-ap
	
	ap-group name hq
		radio-2g-profile 2g radio all
		radio-5g-profile 5g radio all
		wids-profile hq
		radio 0
			work-mode normal
			wids device detect enable
		wids contain enable
	
		radio 1
			work-mode normal
			wids device detect enable
			wids contain enable
		radio 2
			work-mode normal
			wids device detect enable
			wids contain enable
	
	calibrate enable schedule time 01:00:00 calibrate manual startup
```

#### 4.4.5 出口网络部署

AR1

```
ip ip-prefix HQ_Internal index 10 permit 192.168.10.0 24
ip ip-prefix HQ_Internal index 20 permit 192.168.220.0 24
ip ip-prefix BR_Network index 10 permit 192.168.20.0 24

route-policy HQ_Internal permit node 10
	if-match ip-prefix HQ_Internal
	apply origin igp

route-policy BR_Network permit node 10
	if-match ip-prefix BR_Network

bgp 200
	import-route ospf 1 route-policy HQ_Internal

ospf 1
	import-route bgp route-policy BR_Network
```

AR2

```
nat address-group 1 77.77.77.1 77.77.77.10
nat address-group 2 88.88.88.1 88.88.88.10
nat address-group 3 99.99.99.1 99.99.99.10

acl number 2000
	rule 5 permit source 192.168.10.0 0.0.0.255
acl number 2001
	rule 5 permit source 192.168.220.0 0.0.0.255
acl number 2002
	rule 5 permit source 192.168.210.0 0.0.0.255

interface Ethernet4/0/0
	nat outbound 2000 address-group 1
	nat outbound 2001 address-group 2
	nat outbound 2002 address-group 3
```

```
ip ip-prefix Unr_Internet index 10 permit 77.77.77.0 24 greater-equal 32 less-equal 32
ip ip-prefix Unr_Internet index 20 permit 88.88.88.0 24 greater-equal 32 less-equal 32
ip ip-prefix Unr_Internet index 30 permit 99.99.99.0 24 greater-equal 32 less-equal 32
ip ip-prefix Internet index 10 permit 66.66.66.66 32

route-policy Unr_Internet permit node 10
	if-match ip-prefix Unr_Internet
	apply origin incomplete

route-policy Internet permit node 10
	if-match ip-prefix Internet

bgp 200
	import-route unr route-policy Unr_Internet
	aggregate 77.77.77.0 255.255.255.0 detail-suppressed
	aggregate 88.88.88.0 255.255.255.0 detail-suppressed
	aggregate 99.99.99.0 255.255.255.0 detail-suppressed

ospf 1
	import-route bgp route-policy Internet
```

### 4.5 任务5：企业总部IPv6网络部署

#### 4.5.1 基础业务部署

LSW1

```
stp region-configuration 
	instance 3 vlan 11
	active region-configuration
```

LSW2

```
stp region-configuration 
	instance 3 vlan 11 
		active region-configuration 

stp instance 3 root secondary
```

```
interface Vlanif11 
	vrrp6 vrid 11 virtual-ip FE80::FFFF link-local
	vrrp6 vrid 11 virtual-ip 192:168:11::254
```

LSW3

```
stp region-configuration
	instance 3 vlan 11
	active region-configuration

stp instance 3 root primary
```

```
interface Vlanif11 
	vrrp6 vrid 11 virtual-ip FE80::FFFF link-local
	vrrp6 vrid 11 virtual-ip 192:168:11::254
	vrrp6 vrid 11 priority 200
```

#### 4.5.2 路由部署

AR1

```
ospfv3 1 router-id 1.1.1.5
	default-route-advertise always
	cost 200
	area 0.0.0.0

interface GigabitEthernet0/0/0
	ospfv3 1 area 0.0.0.0
	ospfv3 cost 300

interface GigabitEthernet0/0/1
	ospfv3 1
	area 0.0.0.0
```

AR2

```
ospfv3 1 router-id 1.1.1.6
	default-route-advertise always
	area 0.0.0.0

interface GigabitEthernet0/0/0
	ospfv3 1 area 0.0.0.0
	ospfv3 cost 300

interface GigabitEthernet0/0/1
	ospfv3 1 area 0.0.0.0
```

LSW2

```
ospfv3 1 router-id 1.1.1.8
	silent-interface Vlanif11
	area 0.0.0.0

interface Vlanif11
	ospfv3 1 area 0.0.0.0

interface Vlanif58
	ospfv3 1 area 0.0.0.0

interface Vlanif89
	ospfv3 1 area 0.0.0.0
	ospfv3 cost 200
```

LSW3

```
ospfv3 1 router-id 1.1.1.9
	silent-interface Vlanif11
	area 0.0.0.0

interface Vlanif11
	ospfv3 1 area 0.0.0.0

interface Vlanif69
	ospfv3 1 area 0.0.0.0

interface Vlanif89
	ospfv3 1 area 0.0.0.0
	ospfv3 cost 200
```

#### 4.5.3 出口网络部署

AR1

```
ip ipv6-prefix IPv6_Internet index 10 permit 192:168:11:: 64

route-policy IPv6_Internet permit node 10
	if-match ipv6 address prefix-list IPv6_Internet
	apply origin igp

bgp 200
	ipv6-family unicast
	import-route ospfv3 1 route-policy IPv6_Internet
```

AR2

```
ip ipv6-prefix IPv6_Internet index 10 permit 192:168:11:: 64

route-policy IPv6_Internet permit node 10
	if-match ipv6 address prefix-list IPv6_Internet
	apply origin igp

bgp 200
	ipv6-family unicast
		import-route ospfv3 1 route-policy IPv6_Internet
```

### 4.6 任务6：企业分支网络部署

#### 4.6.1 分支IPv4 网络部署

AR3

```
ospf 4 router-id 1.1.1.12
	default-route-advertise always
	area 0.0.0.0
		authentication-mode simple plain ict@2026
		network 1.1.1.12 0.0.0.0
		network 10.12.13.2 0.0.0.0

interface GigabitEthernet0/0/2
	ospf network-type p2p
```

```
ip ip-prefix BR_Internal index 10 permit 192.168.20.0 24

route-policy BR_Internal permit node 10
	if-match ip-prefix BR_Internal
	apply origin igp

bgp 300
	import-route ospf 4 route-policy BR_Internal
```

LSW4

```
ospf 4 router-id 1.1.1.13
	silent-interface Vlanif20
	area 0.0.0.0
		authentication-mode simple plain ict@2026
		network 1.1.1.13 0.0.0.0
		network 192.168.20.254 0.0.0.0
		network 10.12.13.1 0.0.0.0

interface Vlanif1213
	ospf network-type p2p
```

#### 4.6.2 分支IPv6网络部署

AR3

```
ospfv3 4 router-id 1.1.1.12
	default-route-advertise always
	area 0.0.0.0

interface GigabitEthernet0/0/2
	ospfv3 4 area 0.0.0.0
	ospfv3 network-type p2p
```

```
ip ipv6-prefix IPv6_Internet index 10 permit 192:168:20:: 64

route-policy IPv6_Internet permit node 10
	if-match ipv6 address prefix-list IPv6_Internet
	apply origin igp

bgp 300
	ipv6-family unicast
		import-route ospfv3 4 route-policy IPv6_Internet
```

LSW4

```
ospfv3 4 router-id 1.1.1.13
	silent-interface Vlanif20
	area 0.0.0.0

interface Vlanif20
	ospfv3 4 area 0.0.0.0

interface Vlanif1213
	ospfv3 4 area 0.0.0.0
	ospfv3 network-type p2p
```

#### 4.6.3 分支网络安全特性部署

LSW4

```
interface Ethernet0/0/1
	unicast-suppression 50
	multicast-suppression 50
	broadcast-suppression 50
```

AR3

```
ip ip-prefix Unr_NAT-Server index 10 permit 100.168.20.1 32

route-policy Unr_NAT-Server permit node 10
	if-match ip-prefix Unr_NAT-Server
	apply origin incomplete

interface GigabitEthernet0/0/1
	nat server protocol icmp global 100.168.20.1 inside 192.168.20.1

bgp 300
	import-route unr route-policy Unr_NAT-Server
```

### 4.7 任务7：企业广域网MPLS部署

#### 4.7.1 MPLS LDP本地会话部署

R1

```
mpls lsr-id 1.1.1.1
mpls
mpls ldp

interface GigabitEthernet0/0/0
	mpls
	mpls ldp

interface GigabitEthernet0/0/1
	mpls
	mpls ldp
```

R2

```
mpls lsr-id 1.1.1.2
mpls
mpls ldp

interface GigabitEthernet0/0/0
	mpls
	mpls ldp

interface GigabitEthernet0/0/1
	mpls
	mpls ldp
```

R3

```
mpls lsr-id 1.1.1.3
	mpls
	mpls ldp

interface GigabitEthernet0/0/0
	mpls
	mpls ldp

interface GigabitEthernet0/0/1
	mpls
	mpls ldp
```

R4

```
mpls lsr-id 1.1.1.4
mpls
mpls ldp

interface GigabitEthernet0/0/0
	mpls
	mpls ldp

interface GigabitEthernet0/0/1
	mpls
	mpls ldp
```
#### 4.7.2 MPLS LDP快速收敛部署

R1

```
interface GigabitEthernet0/0/0
	isis ldp-sync
	mpls ldp timer igp-sync-delay 60

interface GigabitEthernet0/0/1
	isis ldp-sync
	mpls ldp timer igp-sync-delay 60
```

R2

```
interface GigabitEthernet0/0/0
	isis ldp-sync
	mpls ldp timer igp-sync-delay 60

interface GigabitEthernet0/0/1
	isis ldp-sync
	mpls ldp timer igp-sync-delay 60
```

R3

```
interface GigabitEthernet0/0/0
	isis ldp-sync
	mpls ldp timer igp-sync-delay 60

interface GigabitEthernet0/0/1
	isis ldp-sync
	mpls ldp timer igp-sync-delay 60
```

R4

```
interface GigabitEthernet0/0/0
	isis ldp-sync
	mpls ldp timer igp-sync-delay 60

interface GigabitEthernet0/0/1
	isis ldp-sync
	mpls ldp timer igp-sync-delay 60
```

### 4.8 任务8：企业总部与分支办公业务互访

#### 4.8.1 IPv4分支互访业务部署（BGP/MPLS IP VPN）

R1

```
ip vpn-instance oa
	ipv4-family
		route-distinguisher 100:2026
		vpn-target 100:2026 export-extcommunity
		vpn-target 100:2026 import-extcommunity
```

R3

```
ip vpn-instance oa
	ipv4-family
		route-distinguisher 100:2027
		vpn-target 100:2026 export-extcommunity
		vpn-target 100:2026 import-extcommunity
```

#### 4.8.2 IPv6分支互访业务部署（GRE Over IPsec）

AR2

```
interface Tunnel0/0/1
	tunnel-protocol gre
	source Ethernet4/0/0
	destination 10.2.12.1

ipv6 route-static 192:168:20:: 64 Tunnel0/0/1
```

```
ike proposal 10
	authentication-method pre-share
	encryption-algorithm aes-cbc-128
	dh group14
	authentication-algorithm md5

ike peer pub1 v1
	pre-shared-key cipher ict@2026
	ike-proposal 10
	local-address 10.2.12.1
	remote-address 10.4.6.2
```

```
acl number 3000
	rule 5 permit ip source 10.4.6.2 0 destination 10.2.12.1 0

ipsec proposal tran1
	encapsulation-mode tunnel
	esp authentication-algorithm sha2-256 esp
	encryption-algorithm aes-128

ipsec policy mymap 10 isakmp
	security acl 3000
	ike-peer pub1
	proposal tran1

interface Ethernet4/0/0
	ipsec policy mymap
```

AR3

```
interface Tunnel0/0/1
	tunnel-protocol gre
	source GigabitEthernet0/0/1
	destination 10.4.6.2

ipv6 route-static 192:168:11:: 64 Tunnel0/0/1
```

```
ike proposal 10
	authentication-method pre-share
	encryption-algorithm aes-cbc-128
	dh group14
	authentication-algorithm md5

ike peer pub1 v1
	pre-shared-key cipher ict@2026
	ike-proposal 10
	local-address 10.2.12.1
	remote-address 10.4.6.2
```

```
acl number 3000 
	rule 5 permit ip source 10.2.12.1 0 destination 10.4.6.2 0

ipsec proposal tran1
	encapsulation-mode tunnel
	esp authentication-algorithm sha2-256 esp
	encryption-algorithm aes-128 ipsec

policy mymap 10 isakmp
	security acl 3000
	ike-peer pub1
	proposal tran1

interface GigabitEthernet0/0/1
	ipsec policy mymap
```

### 4.9 任务9：企业视频会议业务部署

#### 4.9.1 域内组播部署

AR3

```
multicast routing-enable
pim static-rp 1.1.1.12 preferred

interface GigabitEthernet0/0/2
	pim sm

interface LoopBack0
	pim sm

ospf 4
	area 0.0.0.0
		network 100.100.100.100 0.0.0.0
```

LSW4

```
multicast routing-enable
pim static-rp 1.1.1.12
igmp
	version 2

interface Vlanif1213
	pim sm

interface LoopBack0
	pim sm

interface Vlanif20
	pim sm
	pim silent
	igmp enable
	igmp prompt-leave
	igmp static-group 225.1.1.1 source 100.100.100.100
	igmp static-group 225.1.1.2 source 100.100.100.100
	igmp static-group 225.1.1.3 source 100.100.100.100
	igmp static-group 225.1.1.4 source 100.100.100.100
	igmp static-group 225.1.1.5 source 100.100.100.100
	igmp static-group 225.1.1.6 source 100.100.100.100
	igmp static-group 225.1.1.7 source 100.100.100.100
	igmp static-group 225.1.1.8 source 100.100.100.100
	igmp static-group 225.1.1.9 source 100.100.100.100
	igmp static-group 225.1.1.10 source 100.100.100.100
```
