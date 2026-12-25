---
title: Huawei ICT 大赛 2024 中国区实验记录
description: Huawei ICT 大赛 2024 中国区实验记录：网络技术笔记，来自 Huawei-Datacom/Experiment/Huawei-ICT大赛。
pubDate: 2026-03-31
category: Huawei ICT 大赛
tags: [实验笔记, 华为, Huawei ICT 大赛, OSPF, BGP, VLAN, MSTP, MPLS]
type: note
noteKind: experiment
series: Huawei-Datacom/Experiment/Huawei-ICT大赛
source: "https://github.com/NarakuEric/narakueric.github.io/blob/main/src/content/posts/obsidian/huawei-ict-china-2024.md"
---

### 任务手册

2024-2025 Huawei ICT Competition China

### 4.1 任务一：基础数据部署

#### 4.1.1 VLAN部署

LSW1

```
vlan batch 10 20 30 57 78 710

interface Ethernet0/0/1
	port link-type access
	port default vlan 57

interface Ethernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan 10 20 30

interface Ethernet0/0/3
	port link-type trunk
	port trunk pvid vlan 78
	port trunk allow-pass vlan 10 20 30 78

interface Ethernet0/0/6
	port link-type trunk
	port trunk allow-pass vlan 710
```

LSW2

```
vlan batch 10 20 30 58 78

interface Ethernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 10 20 30

interface Ethernet0/0/2
	port link-type access
	port default vlan 58

interface Ethernet0/0/3
	port link-type trunk
	port trunk pvid vlan 78
	port trunk allow-pass vlan 10 20 30 78
```

LSW3

```
vlan batch 10 20 30

interface Ethernet0/0/1
	port link-type trunk
	port trunk pvid vlan 20
	port trunk allow-pass vlan 20 30

interface Ethernet0/0/2
	port link-type access
	port default vlan 10

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 10 20 30

interface GigabitEthernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan 10 20 30
```

AR1

```
interface GigabitEthernet0/0/0.1
	dot1q termination vid 10
	arp broadcast enable

interface GigabitEthernet0/0/0.2
	dot1q termination vid 20
	arp broadcast enable

interface GigabitEthernet0/0/1.1
	dot1q termination vid 10
	arp broadcast enable

interface GigabitEthernet0/0/1.2
	dot1q termination vid 20
	arp broadcast enable
```

FW1

```
interface GigabitEthernet1/0/0.1
	vlan-type dot1q 10

interface GigabitEthernet1/0/0.2
	vlan-type dot1q 20
```

AC1

```
vlan 710

interface GigabitEthernet0/0/6
	port link-type trunk
	port trunk allow-pass vlan 710
```

AR2

```
interface GigabitEthernet0/0/1.1
	dot1q termination vid 10
	arp broadcast enable

interface GigabitEthernet0/0/1.2
	dot1q termination vid 20
	arp broadcast enable
```

LSW4

```
vlan batch 20 1213

interface Ethernet0/0/1
	port link-type access
	port default vlan 20

interface GigabitEthernet0/0/2
	port link-type access
	port default vlan 1213
```

AR3

```
interface GigabitEthernet0/0/1.1
	dot1q termination vid 10
	arp broadcast enable

interface GigabitEthernet0/0/1.2
	dot1q termination vid 20
	arp broadcast enable
```

R1

```
interface GigabitEthernet0/0/1.1
	dot1q termination vid 10
	arp broadcast enable

interface GigabitEthernet0/0/1.2
	dot1q termination vid 20
	arp broadcast enable
```

R2

```
interface GigabitEthernet0/0/1.1
	dot1q termination vid 10
	arp broadcast enable

interface GigabitEthernet0/0/1.2
	dot1q termination vid 20
	arp broadcast enable
```

R3

```
interface GigabitEthernet0/0/1.1
	dot1q termination vid 10
	arp broadcast enable

interface GigabitEthernet0/0/1.2
	dot1q termination vid 20
	arp broadcast enable
```

#### 4.1.2 IP地址部署

R1

```
ipv6

interface GigabitEthernet0/0/0
	ipv6 enable
	ip address 10.1.2.1 255.255.255.252
	ipv6 address 2001:1:2::1/126

interface GigabitEthernet0/0/1.1
	ipv6 enable
	ip address 10.1.5.2 255.255.255.252
	ipv6 address 2001:1:5::2/126
	ipv6 nd ns multicast-enable

interface GigabitEthernet0/0/1.2
	ipv6 enable
	ip address 20.1.5.2 255.255.255.252
	ipv6 address 2002:1:5::2/126
	ipv6 nd ns multicast-enable

interface GigabitEthernet0/0/2
	ipv6 enable
	ip address 10.1.3.1 255.255.255.252
	ipv6 address 2001:1:3::1/126

interface LoopBack0
	ipv6 enable
	ip address 1.1.1.1 255.255.255.255
	ipv6 address 2001::1/128
```

R2

```
ipv6

interface GigabitEthernet0/0/0
	ipv6 enable
	ip address 10.1.2.2 255.255.255.252
	ipv6 address 2001:1:2::2/126
	ipv6 nd ns multicast-enable

interface GigabitEthernet0/0/1.1
	ipv6 enable
	ip address 10.2.16.1 255.255.255.252
	ipv6 address 2001:2:16::1/126
	ipv6 nd ns multicast-enable

interface GigabitEthernet0/0/1.2
	ipv6 enable
	ip address 20.2.16.1 255.255.255.252
	ipv6 address 2002:2:16::1/126
	ipv6 nd ns multicast-enable

interface GigabitEthernet0/0/3
	ipv6 enable
	ip address 10.2.3.1 255.255.255.252
	ipv6 address 2001:2:3::1/126

interface LoopBack0
	ipv6 enable
	ip address 1.1.1.2 255.255.255.255
	ipv6 address 2001::2/128

interface LoopBack8
	ipv6 enable
	ip address 8.8.8.8 255.255.255.255
	ipv6 address 8::8/128
```

R3

```
ipv6

interface GigabitEthernet0/0/1.1
	ipv6 enable
	ip address 10.3.12.1 255.255.255.252
	ipv6 address 2001:3:12::1/126
	ipv6 nd ns multicast-enable

interface GigabitEthernet0/0/1.2
	ipv6 enable
	ip address 20.3.12.1 255.255.255.252
	ipv6 address 2002:3:12::1/126
	ipv6 nd ns multicast-enable

interface GigabitEthernet0/0/2
	ipv6 enable
	ip address 10.1.3.2 255.255.255.252
	ipv6 address 2001:1:3::2/126

interface GigabitEthernet0/0/3
	ipv6 enable
	ip address 10.2.3.2 255.255.255.252
	ipv6 address 2001:2:3::2/126

interface LoopBack0
	ipv6 enable
	ip address 1.1.1.3 255.255.255.255
	ipv6 address 2001::3/128
```

AR1

```
ipv6

interface GigabitEthernet0/0/0.1
	ip address 10.5.6.1 255.255.255.252

interface GigabitEthernet0/0/0.2
	ip address 10.6.5.1 255.255.255.252

interface GigabitEthernet0/0/1.1
	ipv6 enable
	ip address 10.1.5.1 255.255.255.252
	ipv6 address 2001:1:5::1/126
	ipv6 nd ns multicast-enable

interface GigabitEthernet0/0/1.2
	ipv6 enable
	ip address 20.1.5.1 255.255.255.252
	ipv6 address 2002:1:5::1/126
	ipv6 nd ns multicast-enable

interface GigabitEthernet4/0/1
	ipv6 enable
	ip address 10.5.7.1 255.255.255.252
	ipv6 address 2001:5:7::1/126
	
interface GigabitEthernet4/0/2
	ipv6 enable
	ip address 10.5.8.1 255.255.255.252
	ipv6 address 2001:5:8::1/126

interface LoopBack0
	ipv6 enable
	ip address 1.1.1.5 255.255.255.255
	ipv6 address 2001::5/128
```

AR2

```
ipv6

interface GigabitEthernet0/0/1.1
	ipv6 enable
	ip address 10.3.12.2 255.255.255.252
	ipv6 address 2001:3:12::2/126
	ipv6 nd ns multicast-enable

interface GigabitEthernet0/0/1.2
	ipv6 enable
	ip address 20.3.12.2 255.255.255.252
	ipv6 address 2002:3:12::2/126
	ipv6 nd ns multicast-enable

interface GigabitEthernet0/0/2
	ipv6 enable
	ip address 10.12.13.1 255.255.255.252
	ipv6 address 2001:12:13::1/126
```

AR3

```
ipv6

interface GigabitEthernet0/0/0
	ipv6 enable
	ip address 192.168.30.254 255.255.255.0
	ipv6 address 192:168:30::254/64

interface GigabitEthernet0/0/1.1
	ipv6 enable
	ip address 10.2.16.2 255.255.255.252
	ipv6 address 2001:2:16::2/126
	ipv6 nd ns multicast-enable

interface GigabitEthernet0/0/1.2
	ipv6 enable
	ip address 20.2.16.2 255.255.255.252
	ipv6 address 2002:2:16::2/126
	ipv6 nd ns multicast-enable
```

LSW1

```
ipv6

interface Vlanif10
	ipv6 enable
	ip address 192.168.10.251 255.255.255.0
	ipv6 address 192:168:10::254/64

interface Vlanif20
	ip address 172.16.10.251 255.255.255.0

interface Vlanif30
	ip address 192.168.100.251 255.255.255.0

interface Vlanif57
	ipv6 enable
	ip address 10.5.7.2 255.255.255.252
	ipv6 address 2001:5:7::2/126

interface Vlanif78
	ipv6 enable
	ip address 10.7.8.1 255.255.255.252
	ipv6 address 2001:7:8::1/126

interface Vlanif710
	ip address 10.7.10.1 255.255.255.252

interface LoopBack0
	ipv6 enable
	ip address 1.1.1.7 255.255.255.255
	ipv6 address 2001::7/128
```

LSW2

```
ipv6

interface Vlanif10
	ip address 192.168.10.252 255.255.255.0

interface Vlanif20
	ip address 172.16.10.252 255.255.255.0

interface Vlanif30
	ip address 192.168.100.252 255.255.255.0

interface Vlanif58
	ipv6 enable
	ip address 10.5.8.2 255.255.255.252
	ipv6 address 2001:5:8::2/126

interface Vlanif78
	ipv6 enable
	ip address 10.7.8.2 255.255.255.252
	ipv6 address 2001:7:8::2/126

interface LoopBack0
	ipv6 enable
	ip address 1.1.1.8 255.255.255.255
	ipv6 address 2001::8/128
```

AC1

```
interface Vlanif710
	ip address 10.7.10.2 255.255.255.252

interface LoopBack0
	ip address 1.1.1.10 255.255.255.255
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
	ip address 10.12.13.2 255.255.255.252
	ipv6 address 2001:12:13::2/126
```

FW1

```
interface GigabitEthernet1/0/0.1
	ip address 10.5.6.2 255.255.255.252

interface GigabitEthernet1/0/0.2
	ip address 10.6.5.2 255.255.255.252
```

### 4.2 任务二：运营商城域网IGP&BGP部署

#### 4.2.1 IGP部署

R1

```
isis 100
	is-level level-2
	cost-style wide
	timer lsp-generation 1 50 50
	level-2 flash-flood level-2
	bfd all-interfaces enable
	bfd all-interfaces min-tx-interval 500 min-rx-interval 500 detect-multiplier 5
	network-entity 49.0100.0010.0100.1001.00
	is-name R1
	domain-authentication-mode md5 Huawei@123
	timer spf 1 50 50
	ipv6 enable topology ipv6
	ipv6 bfd all-interfaces enable
	ipv6 bfd all-interfaces min-tx-interval 500 min-rx-interval 500 detect-multiplier 5
```

```
interface GigabitEthernet0/0/0、
	isis enable 100
	isis ipv6 enable 100

interface GigabitEthernet0/0/2
	isis enable 100
	isis ipv6 enable 100

interface LoopBack0
	isis enable 100
	isis ipv6 enable 100
```

R2

```
isis 100
	is-level level-2
	cost-style wide
	timer lsp-generation 1 50 50 level-2
	flash-flood level-2
	bfd all-interfaces enable
	bfd all-interfaces min-tx-interval 500 min-rx-interval 500 detect-multiplier 5
	network-entity 49.0100.0010.0100.1002.00
	is-name R2
	domain-authentication-mode md5 Huawei@123
	timer spf 1 50 50
	ipv6 enable topology ipv6
	ipv6 bfd all-interfaces enable
	ipv6 bfd all-interfaces min-tx-interval 500 min-rx-interval 500 detect-multiplier 5
```

```
interface GigabitEthernet0/0/0
	isis enable 100
	isis ipv6 enable 100

interface GigabitEthernet0/0/3
	isis enable 100
	isis ipv6 enable 100

interface LoopBack0
	isis enable 100
	isis ipv6 enable 100
```

R3

```
isis 100
	is-level level-2
	cost-style wide
	timer lsp-generation 1 50 50
	level-2 flash-flood
	level-2 bfd all-interfaces enable
	bfd all-interfaces min-tx-interval 500 min-rx-interval 500 detect-multiplier 5
	network-entity 49.0100.0010.0100.1003.00
	is-name R3
	domain-authentication-mode md5 Huawei@123
	timer spf 1 50 50
	ipv6 enable topology ipv6
	ipv6 bfd all-interfaces enable
	ipv6 bfd all-interfaces min-tx-interval 500 min-rx-interval 500 detect-multiplier 5
```

```
interface GigabitEthernet0/0/2
	isis enable 100
	isis ipv6 enable 100

interface GigabitEthernet0/0/3
	isis enable 100
	isis ipv6 enable 100

interface LoopBack0
	isis enable 100
	isis ipv6 enable 100
```

#### 4.2.2 BGP部署

R1

```
bgp 100
	router-id 1.1.1.1
	peer 1.1.1.2 as-number 100
	peer 1.1.1.2 connect-interface LoopBack0
	peer 1.1.1.3 as-number 100
	peer 1.1.1.3 connect-interface LoopBack0
	peer 2001::2 as-number 100
	peer 2001::2 connect-interface LoopBack0
	peer 2001::3 as-number 100
	peer 2001::3 connect-interface LoopBack0
	
	ipv6-family unicast
		peer 2001::2 enable
		peer 2001::3 enable
	
	ipv4-family vpnv4
		peer 1.1.1.2 enable
		peer 1.1.1.3 enable
	
	ipv6-family vpnv6
		peer 1.1.1.2 enable
		peer 1.1.1.3 enable
```

R2

```
bgp 100
	router-id 1.1.1.2
	peer 1.1.1.1 as-number 100
	peer 1.1.1.1 connect-interface LoopBack0
	peer 1.1.1.3 as-number 100
	peer 1.1.1.3 connect-interface LoopBack0
	peer 2001::1 as-number 100
	peer 2001::1 connect-interface LoopBack0
	peer 2001::3 as-number 100
	peer 2001::3 connect-interface LoopBack0
	
	ipv6-family unicast
		peer 2001::1 enable
		peer 2001::3 enable
	
	ipv4-family vpnv4
		peer 1.1.1.1 enable
		peer 1.1.1.3 enable
	
	ipv6-family vpnv6
		peer 1.1.1.1 enable
		peer 1.1.1.3 enable
```

R3

```
bgp 100
	router-id 1.1.1.3
	peer 1.1.1.1 as-number 100
	peer 1.1.1.1 connect-interface LoopBack0
	peer 1.1.1.2 as-number 100
	peer 1.1.1.2 connect-interface LoopBack0
	peer 2001::1 as-number 100
	peer 2001::1 connect-interface LoopBack0
	peer 2001::2 as-number 100
	peer 2001::2 connect-interface LoopBack0
	
	ipv6-family unicast
		peer 2001::1 enable
		peer 2001::2 enable
	
	ipv4-family vpnv4
		peer 1.1.1.1 enable
		peer 1.1.1.2 enable
	
	ipv6-family vpnv6
		peer 1.1.1.1 enable
		peer 1.1.1.2 enable
```

### 4.3 任务三：企业A总部网络部署

#### 4.3.1 有线网络部署

AR1

```
dhcp enable

ip pool AP-Management
	network 172.16.10.0 mask 255.255.255.0
	gateway-list 172.16.10.254
	excluded-ip-address 172.16.10.200
	option 43 sub-option 2 ip-address 10.7.10.2

ip pool WLAN-Service network
	192.168.100.0 mask 255.255.255.0
	gateway-list 192.168.100.254

interface GigabitEthernet 4/0/1
	dhcp select global

interface GigabitEthernet 4/0/2
	dhcp select global
```

LSW1&LSW2

```
dhcp enable

interface Vlanif 20 
	dhcp select relay
	dhcp relay server-ip 10.5.7.1&10.5.8.1

interface Vlanif 30
	dhcp select relay
	dhcp relay server-ip 10.5.7.1&10.5.8.1
```

LSW1

```
stp mode mstp

stp region-configuration
	instance 1 vlan 10
	instance 2 vlan 20 30
	active region-configuration

stp instance 0 root primary
stp instance 1 root primary
stp instance 2 root secondary

interface Ethernet0/0/2
	stp root-protection
```

LSW2

```
stp mode mstp

stp region-configuration
	instance 1 vlan 10
	instance 2 vlan 20 30
	active region-configuration

stp instance 0 root secondary
stp instance 1 root secondary
stp instance 2 root primary

interface Ethernet0/0/2
	stp root-protection
```

LSW3

```
stp mode mstp
stp bpdu-protection

stp region-configuration
	instance 1 vlan 10
	instance 2 vlan 20 30
	active region-configuration

interface Ethernet0/0/2
	stp edged-port enable
```

LSW1

```
interface Vlanif10
	vrrp vrid 1 virtual-ip 192.168.10.254
	vrrp vrid 1 priority 120

interface Vlanif20
	vrrp vrid 2 virtual-ip 172.16.10.254

interface Vlanif30
	vrrp vrid 3 virtual-ip 192.168.100.254
```

LSW2

```
interface Vlanif10
	vrrp vrid 1 virtual-ip 192.168.10.254

interface Vlanif20
	vrrp vrid 2 virtual-ip 172.16.10.254
	vrrp vrid 2 priority 120

interface Vlanif30
	vrrp vrid 3 virtual-ip 192.168.100.254
	vrrp vrid 3 priority 120
```

AR1

```
ospf 1 router-id 1.1.1.5
	default-route-advertise
	area 0
		network 1.1.1.5 0.0.0.0
		network 10.5.7.1 0.0.0.0
		network 10.5.8.1 0.0.0.0

ip route-static 0.0.0.0 0.0.0.0 20.1.5.2
```

LSW1

```
ospf 1 router-id 1.1.1.7
	silent-interface Vlanif10
	silent-interface Vlanif20
	silent-interface Vlanif30
	area 0
		network 1.1.1.7 0.0.0.0
		network 192.168.10.251 0.0.0.0
		network 172.16.10.251 0.0.0.0
		network 192.168.100.251 0.0.0.0
		network 10.5.7.2 0.0.0.0
		network 10.7.8.1 0.0.0.0
		network 10.7.10.1 0.0.0.0
```

LSW2

```
ospf 1 router-id 1.1.1.8
	silent-interface Vlanif10
	silent-interface Vlanif20
	silent-interface Vlanif30
	area 0
		network 1.1.1.8 0.0.0.0
		network 192.168.10.252 0.0.0.0
		network 192.168.100.252 0.0.0.0
		network 172.16.10.252 0.0.0.0
		network 10.5.8.2 0.0.0.0
		network 10.7.8.2 0.0.0.0
```

AC1

```
ospf 1 router-id 1.1.1.10
	area 0
	network 1.1.1.10 0.0.0.0
	network 10.7.10.2 0.0.0.0
```

AR1

```
ospfv3 1 router-id 1.1.1.5
	default-route-advertise
	area 0

ipv6 route-static :: 0 2001:1:5::2

interface GigabitEthernet 4/0/1
	ospfv3 1 area 0

interface GigabitEthernet 4/0/2
	ospfv3 1 area 0

interface LoopBack 0
	ospfv3 1 area 0
```

LSW1

```
ospfv3 1 router-id 1.1.1.7
	silent-interface Vlanif10
	area 0

interface Vlanif10
	ospfv3 1 area 0

interface Vlanif57
	ospfv3 1 area 0

interface Vlanif78
	ospfv3 1 area 0

interface LoopBack0
	ospfv3 1 area 0
```

LSW2

```
ospfv3 1 router-id 1.1.1.8
	area 0

interface Vlanif58
	ospfv3 1 area 0

interface Vlanif78
	ospfv3 1 area 0

interface LoopBack0
	ospfv3 1 area 0
```

#### 4.3.2 防火墙安全部署

FW1

```
firewall zone trust
	add interface GigabitEthernet 1/0/0.1

firewall zone untrust
	add interface GigabitEthernet 1/0/0.2

ip route-static 0.0.0.0 0.0.0.0 10.6.5.1
ip route-static 192.168.10.0 255.255.255.0 10.5.6.1
ip route-static 192.168.100.0 255.255.255.0 10.5.6.1
```

```
ip address-set Wired_PC1 type object
	address 0 192.168.10.1 0

ip address-set Wired_PC type object
	address 0 192.168.10.0 mask 24

ip address-set HQ_Network type object
	address 0 192.168.10.0 mask 24
	address 1 192.168.100.0 mask 24

time-range Wired_PC-Internet period-range 09:00:00 to 17:00:00 daily

profile type url-filter name url_profile_Wired_PC add blacklist url www.example.net/*
```

```
security-policy
	rule name HQ_Network_Internet
		source-zone trust
		destination-zone untrust
		source-address address-set HQ_Network
		destination-address 8.8.8.8 mask 255.255.255.255
		action permit
	
	rule name Wired_Internet
		source-zone trust
		destination-zone untrust
		source-address address-set Wired_PC
		destination-address 8.8.8.8 mask 255.255.255.255
		time-range Wired_PC-Internet
		profile url-filter url_profile_Wired_PC
		action permit
	
	rule name Device_Manage
		source-zone trust
		destination-zone local
		source-address address-set Wired_PC1
		service ssh
		action permit
```

```
stelnet server enable

aaa
	manager-user PC1
	password cipher Huawei@123
	service-type ssh level 15

ssh user PC1
ssh user PC1 authentication-type password
ssh user PC1 service-type stelnet

interface Gigabitethernet1/0/0.1
	service-manage ssh permit

user-interface vty 0 4
	authentication-mode aaa
	protocol inbound ssh
	idle-timeout 2
```

```
nat address-group Add_Group 0
	mode pat
	route enable
	srcip-car-num 256
	section 0 100.1.1.10 100.1.1.20

nat-policy
	rule name Policy_nat
		source-zone trust
		destination-zone untrust
		source-address address-set HQ_Network
		action source-nat address-group Add_Group
```

#### 4.3.3 无线网络部署

AC1

```
capwap source interface Vlanif 710

wlan
	regulatory-domain-profile name default
		country-code CN
	
	ssid-profile name HQ-service
		ssid Internet
	
	security-profile name HQ-wlan
		security wpa-wpa2 psk pass-phrase 12345678 aes
	
	vap-profile name HQ-wlan-service
		forward-mode direct-forward
		service-vlan vlan-id 30
		ssid-profile HQ-service
		security-profile HQ-wlan
	
	ap-group name HQ-1
		regulatory-domain-profile default
		vap-profile HQ-wlan-service wlan 1 radio all
	
	ap auth-mode mac-auth
	ap-id 0 ap-mac 00e0-fce6-78f0
		ap-name HQ-AP1
		ap-group HQ-1
		radio 0
			channel 20mhz 1
			eirp 28
		radio 1
			channel 80mhz 36
			eirp 25
```

```
wlan 
	rrm-profile name wlan-radiomanage
		smart-roam enable
		smart-roam roam-threshold snr 15
		smart-roam roam-threshold check-snr
		uac client-number enable
		uac client-number threshold access 32 roam 32

	radio-2g-profile name wlan-radio2g
		rrm-profile wlan-radiomanage
	radio-5g-profile name wlan-radio5g
		rrm-profile wlan-radiomanage

	ap-group name HQ-1
		radio 0
			radio-2g-profile wlan-radio2g
			radio-5g-profile wlan-radio5g
		radio 1
			radio-5g-profile wlan-radio5g
		radio 2
			radio-2g-profile wlan-radio2g
			radio-5g-profile wlan-radio5g
```

LSW1

```
acl number 3000
	rule 5 permit ip source 192.168.100.0 0.0.0.255 destination 8.8.8.8 0
	rule 10 deny ip source 192.168.100.0 0.0.0.255 destination 192.168.10.0 0.0.0.255
	rule 15 permit ip

interface Ethernet0/0/2
	traffic-filter inbound acl 3000
```

LSW2

```
acl number 3000
	rule 5 permit ip source 192.168.100.0 0.0.0.255 destination 8.8.8.8 0
	rule 10 deny ip source 192.168.100.0 0.0.0.255 destination 192.168.10.0 0.0.0.255
	rule 15 permit ip

interface Ethernet0/0/1
	traffic-filter inbound acl 3000
```

#### 4.3.4 企业A总部访问互联网

AR1

```
acl number 3000
	rule 5 permit ip source 192.168.10.0 0.0.0.255 destination 192.168.20.0 0.0.0.255
	rule 10 permit ip source 192.168.20.0 0.0.0.255 destination 192.168.10.0 0.0.0.255
	rule 15 permit ip source 192.168.10.0 0.0.0.255 destination 192.168.30.0 0.0.0.255
	rule 20 permit ip source 192.168.30.0 0.0.0.255 destination 192.168.10.0 0.0.0.255

acl number 3001
	rule 5 permit ip source 192.168.10.0 0.0.0.255 destination 8.8.8.8 0
	rule 10 permit ip source 192.168.100.0 0.0.0.255 destination 8.8.8.8 0
	
acl number 3002
	rule 5 permit ip source 8.8.8.8 0
	
traffic classifier to-Internet-redirect operator or
	if-match acl 3000
	
traffic classifier to-Internet-redirect-1 operator or
	if-match acl 3001
	
traffic behavior to-Internet-redirect
traffic behavior to-Internet-redirect-1
	redirect ip-nexthop 10.5.6.2
	
traffic policy to-Internet-redirect
	classifier to-Internet-redirect behavior to-Internet-redirect
	classifier to-Internet-redirect-1 behavior to-Internet-redirect-1
	
interface GigabitEthernet 4/0/1
	traffic-policy to-Internet-redirect inbound
	
interface GigabitEthernet 4/0/2
	traffic-policy to-Internet-redirect inbound
	
traffic classifier from-Internet-redirect
	if-match acl 3002
traffic behavior from-Internet-redirect
	redirect ip-nexthop 10.6.5.2
	
traffic policy from-Internet-redirect
	classifier from-Internet-redirect behavior from-Internet-redirect
	
interface GigabitEthernet0/0/1.2
	traffic-policy from-Internet-redirect inbound
```

R1

```
ip route-static 100.1.1.0 24 20.1.5.1
ipv6 route-static 192:168:10:: 64 2002:1:5::1
、
bgp 100
	import-route direct
	import-route static
	ipv6-family unicast
		import-route static
```

R2

```
bgp 100
	ipv4-family unicast
		network 8.8.8.8 32
	ipv6-family unicast
		network 8::8 128
```

### 4.4 任务四：企业A分部网络部署

#### 4.4.1有线网络部署

AR2

```
ip route-static 0.0.0.0 0.0.0.0 20.3.12.1
ip route-static 192.168.20.0 255.255.255.0 10.12.13.2
ipv6 route-static 8::8 128 2002:3:12::1
ipv6 route-static 192:168:20:: 64 2001:12:13::2
```

LSW4

```
ip route-static 0.0.0.0 0.0.0.0 10.12.13.1
ipv6 route-static :: 0 2001:12:13::1
```

R3

```
ipv6 route-static 192:168:20:: 64 2002:3:12::2

bgp 100
	ipv6-family unicast
		import-route static
```

#### 4.4.2 企业A分部访问互联网

AR2

```
acl number 2000
	rule 5 permit source 192.168.20.0 0.0.0.255

interface GigabitEthernet 0/0/1.2
	nat outbound 2000
```

R3

```
ipv6 route-static 192:168:20:: 64 2002:3:12::2

bgp 100
	import-route direct
	ipv6-family unicast
		import-route static
```

### 4.5 任务五：企业B总部网络部署

#### 4.5.1企业B总部网络部署

AR3

```
ip route-static 0.0.0.0 0.0.0.0 20.2.16.1
ipv6 route-static 8::8 128 2002:2:16::1
```

```
acl number 2000
	rule 5 permit source 192.168.30.0 0.0.0.255

interface GigabitEthernet 0/0/1.2
	nat outbound 2000
```

R2

```
ipv6 route-static 192:168:30:: 64 2002:2:16::2

bgp 100
	ipv6-family unicast
		import-route static
```

### 4.6 任务六：企业A总部与企业A分部、企业A总部与企业B总部互通

#### 4.6.1 MPLS L3VPN部署

R1

```
mpls lsr-id 1.1.1.1
	mpls
	mpls ldp

interface GigabitEthernet0/0/0
	mpls
	mpls ldp

interface GigabitEthernet0/0/2
	mpls
	mpls ldp

ip vpn-instance VPNA
	ipv4-family
		route-distinguisher 100:1
		vpn-target 100:1 export-extcommunity
		vpn-target 100:1 100:2 100:3 import-extcommunity
	
	ipv6-family
		route-distinguisher 100:1
		vpn-target 100:1 export-extcommunity
		vpn-target 100:1 100:2 100:3 import-extcommunity

interface GigabitEthernet0/0/1.1
	ip binding vpn-instance VPNA
	ip address 10.1.5.2 255.255.255.252
	ipv6 address 2001:1:5::2/126
```

```
ip route-static vpn-instance VPNA 192.168.10.0 255.255.255.0 10.1.5.1
ipv6 route-static vpn-instance VPNA 192:168:10:: 64 2001:1:5::1

bgp 100
	ipv4-family vpn-instance VPNA
		import-route static
	
	ipv6-family vpn-instance VPNA
		import-route static
```

R2

```
mpls lsr-id 1.1.1.2
mpls
mpls ldp

interface GigabitEthernet0/0/0
	mpls
	mpls ldp

interface GigabitEthernet0/0/3
	mpls
	mpls ldp

ip vpn-instance VPNA
	ipv4-family
		route-distinguisher 100:2
		vpn-target 100:2 export-extcommunity
		vpn-target 100:1 100:2 import-extcommunity
	
	ipv6-family
		route-distinguisher 100:2
		vpn-target 100:2 export-extcommunity
		vpn-target 100:1 100:2 import-extcommunity

interface GigabitEthernet0/0/1.1
	ip binding vpn-instance VPNA
	ip address 10.2.16.1 255.255.255.252
	ipv6 address 2001:2:16::1/126
```

```
ip route-static vpn-instance VPNA 192.168.30.0 255.255.255.0 10.2.16.2
ipv6 route-static vpn-instance VPNA 192:168:30:: 64 2001:2:16::2

bgp 100
	ipv4-family vpn-instance VPNA
		import-route static
	
	ipv6-family vpn-instance VPNA
		import-route static
```

R3

```
mpls lsr-id 1.1.1.3
mpls
mpls ldp

interface GigabitEthernet0/0/2
	mpls
	mpls ldp

interface GigabitEthernet0/0/3
	mpls
	mpls ldp

ip vpn-instance VPNB
	ipv4-family
		route-distinguisher 100:3
		vpn-target 100:3 export-extcommunity
		vpn-target 100:1 100:3 import-extcommunity
	
	ipv6-family
		route-distinguisher 100:3
		vpn-target 100:3 export-extcommunity
		vpn-target 100:1 100:3 import-extcommunity

interface GigabitEthernet0/0/1.1
	ip binding vpn-instance VPNB
	ip address 10.3.12.1 255.255.255.252
	ipv6 address 2001:3:12::1/126
```

```
ip route-static vpn-instance VPNB 192.168.20.0 255.255.255.0 10.3.12.2
ipv6 route-static vpn-instance VPNB 192:168:20:: 64 2001:3:12::2

bgp 100
	ipv4-family vpn-instance VPNB
		import-route static
	
	ipv6-family vpn-instance VPNB
		import-route static
```

AR1

```
ip route-static 192.168.20.0 255.255.255.0 10.1.5.2
ip route-static 192.168.30.0 255.255.255.0 10.1.5.2
```

AR2

```
ip route-static 192.168.10.0 24 10.3.12.1

```
AR3

```
ip route-static 192.168.10.0 24 10.2.16.1
```

### 4.7 任务七：企业A总部与企业A分部通过IPsec互通

##### 4.7.1 IPsec部署

AR1

```
ip route-static 20.3.12.0 255.255.255.252 20.1.5.2
ip route-static 192.168.20.0 255.255.255.0 20.1.5.2 preference 70

acl number 3100
	rule 5 permit ip source 192.168.10.0 0.0.0.255 destination 192.168.20.0 0.0.0.255

ike proposal 5
	encryption-algorithm aes-cbc-128
	authentication-algorithm sha1
	dh group14

ike peer ike1 v1
	pre-shared-key cipher Huawei@123
	ike-proposal 5
	remote-address 20.3.12.2

ipsec proposal pro1
	esp authentication-algorithm sha2-256
	esp encryption-algorithm aes-192

ipsec policy policy1 10 isakmp
	security acl 3100
	ike-peer ike1
	proposal pro1

interface GigabitEthernet0/0/1.2
	ipsec policy policy1
```

AR2

```
ip route-static 20.1.5.0 255.255.255.252 20.3.12.1
ip route-static 192.168.10.0 255.255.255.0 20.3.12.1 preference 70

acl number 3100 rule 5
	permit ip source 192.168.20.0 0.0.0.255 destination 192.168.10.0 0.0.0.255

ike proposal 5
	encryption-algorithm aes-cbc-128
	authentication-algorithm sha1
	dh group14

ike peer ike1 v1
	pre-shared-key cipher Huawei@123
	ike-proposal 5
	remote-address 20.1.5.1

ipsec proposal pro1
	esp authentication-algorithm sha2-256
	esp encryption-algorithm aes-192

ipsec policy policy1 10 isakmp
	security acl 3100
	ike-peer ike1
	proposal pro1

interface GigabitEthernet0/0/1.2
	ipsec policy policy1
```
