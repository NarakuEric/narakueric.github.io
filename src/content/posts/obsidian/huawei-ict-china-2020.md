---
title: Huawei ICT 大赛 2020 中国区实验记录
description: Huawei ICT 大赛 2020 中国区实验记录：网络技术笔记，来自 Huawei-Datacom/Experiment/Huawei-ICT大赛。
pubDate: 2026-11-27
category: Huawei ICT 大赛
tags: [实验笔记, 华为, Huawei ICT 大赛, OSPF, BGP, IS-IS, VLAN, MSTP]
type: note
noteKind: experiment
series: Huawei-Datacom/Experiment/Huawei-ICT大赛
source: "https://github.com/NarakuEric/narakueric.github.io/blob/main/src/content/posts/obsidian/huawei-ict-china-2020.md"
---

### 任务手册

2020-2021 Huawei ICT Competition China

### 3.2 设备命名

SW1

```
sysname SW1
```

### 3.3 总部网络部署

#### 3.3.1 设备链路部署

##### 3.3.1.1 链路聚合部署

SW1

```
interface Eth-Trunk 12
	mode lacp-static
	trunkport GigabitEthernet 0/0/1 0/0/2 0/0/8
	port link-type trunk
	port trunk allow-pass vlan 12 100 200 to 202
	lacp priority 4096
```

SW2

```
interface Eth-Trunk 12
	mode lacp-static
	trunkport GigabitEthernet 0/0/1 0/0/2 0/0/8
	port link-type trunk
	port trunk allow-pass vlan 12 100 200 to 202
	lacp priority 8192
```

#### 3.3.2 二层网络部署

##### 3.3.2.1 VLAN规划与部署

SW1

```
vlan batch 12 100 200 to 203

interface GigabitEthernet0/0/3
	port link-type trunk
	port trunk allow-pass vlan 100 200 201

interface GigabitEthernet0/0/4
	port link-type trunk
	port trunk allow-pass vlan 200 201

interface GigabitEthernet0/0/5
	port link-type access
	port default vlan 203

interface GigabitEthernet0/0/6
	port link-type trunk
	port trunk allow-pass vlan 200 202
```

SW2

```
vlan batch 10 12 100 200 to 203

interface GigabitEthernet0/0/3
	port link-type trunk
	port trunk allow-pass vlan 100 200 201

interface GigabitEthernet0/0/4
	port link-type trunk
	port trunk allow-pass vlan 100 200 201

interface GigabitEthernet0/0/5
	port link-type access
	port default vlan 203

interface GigabitEthernet0/0/6
	port link-type trunk
	port trunk allow-pass vlan 200 to 202

interface GigabitEthernet0/0/7
	port link-type access
	port default vlan 10
```

SW3

```
vlan 100

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 100

interface GigabitEthernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan 100

interface GigabitEthernet0/0/3
	port link-type access
	port default vlan 100

interface GigabitEthernet0/0/4
	port link-type access
	port default vlan 100
```

SW4

```
vlan batch 200 201

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 200 201

interface GigabitEthernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan 200 201

interface GigabitEthernet0/0/3
	port link-type trunk
	port trunk pvid vlan 200
	port trunk allow-pass vlan 200 201
```

AC1

```
vlan batch 200 202

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 200 202
```

AC2

```
vlan batch 200 202

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 200 202
```

FW1

```
vlan 203

interface GigabitEthernet1/0/0
	portswitch
	port link-type access
	port default vlan 203

interface GigabitEthernet1/0/1
	portswitch
	port link-type access
	port default vlan 203
```

##### 3.3.2.2 MSTP部署

SW1

```
stp mode mstp

stp region-configuration
	region-name huawei
	revision-level 12
	instance 1 vlan 100
	instance 2 vlan 200 to 201
	active region-configuration

stp instance 0 root primary
stp instance 1 root primary
stp instance 2 root secondary
```

SW2

```
stp mode mstp

stp region-configuration
	region-name huawei
	revision-level 12
	instance 1 vlan 100
	instance 2 vlan 200 to 201
	active region-configuration

stp instance 0 root secondary
stp instance 1 root secondary
stp instance 2 root primary
```

SW3

```
stp mode mstp

stp region-configuration
	region-name huawei
	revision-level 12
	instance 1 vlan 100
	instance 2 vlan 200 to 201
	active region-configuration
```

SW4

```
stp mode mstp

stp region-configuration
	region-name huawei
	revision-level 12
	instance 1 vlan 100
	instance 2 vlan 200 to 201
	active region-configuration
```

#### 3.3.3 三层网络部署

##### 3.3.3.1 IP地址规划及配置

SW1

```
interface Vlanif12 
	ip address 192.168.12.1 255.255.255.0

interface Vlanif100
	ip address 192.168.100.1 255.255.255.0

interface Vlanif200
	ip address 192.168.200.1 255.255.255.0

interface Vlanif201
	ip address 192.168.201.1 255.255.255.0

interface Vlanif203
	ip address 192.168.203.1 255.255.255.0

interface LoopBack0
	ip address 11.11.11.11 255.255.255.255
```

SW2

```
interface Vlanif10
	ip address 192.168.10.1 255.255.255.0

interface Vlanif12
	ip address 192.168.12.2 255.255.255.0

interface Vlanif100
	ip address 192.168.100.2 255.255.255.0

interface Vlanif200
	ip address 192.168.200.2 255.255.255.0

interface Vlanif201
	ip address 192.168.201.2 255.255.255.0

interface Vlanif203
	ip address 192.168.203.2 255.255.255.0

interface LoopBack0
	ip address 12.12.12.12 255.255.255.255
```

FW1

```
interface GigabitEthernet1/0/2
	ip address 200.1.11.2 255.255.255.252

interface GigabitEthernet1/0/3
	ip address 192.168.20.1 255.255.255.0

interface Vlanif203
	ip address 192.168.203.3 255.255.255.0

interface LoopBack0
	ip address 10.10.10.10 255.255.255.255
```

AC1

```
interface Vlanif200
	ip address 192.168.200.11 255.255.255.0

interface Vlanif202
	ip address 192.168.202.1 255.255.255.0

interface LoopBack0
	ip address 21.21.21.21 255.255.255.255
```

AC2

```
interface Vlanif200
	ip address 192.168.200.12 255.255.255.0

interface Vlanif202
	ip address 192.168.202.2 255.255.255.0

interface LoopBack0
	ip address 22.22.22.22 255.255.255.255
```

FTP_Server

![Pasted image 20260331171832](/notes/images/Pasted%20image%2020260331171832.png)

DHCP_Server

```
interface GigabitEthernet0/0/0
	ip address 192.168.10.254 255.255.255.0
```

FTP客户端1

![Pasted image 20260331171821](/notes/images/Pasted%20image%2020260331171821.png)

##### 3.3.3.2 核心交换高可靠性规划与配置

SW1

```
bfd

bfd vrrp1 bind peer-ip 192.168.12.2 source-ip 192.168.12.1 auto
	min-tx-interval 100 min-rx-interval 100
	commit

bfd vrrp3 bind peer-ip 192.168.200.2 source-ip 192.168.200.1 auto
	min-tx-interval 100 min-rx-interval 100
	commit
```

```
interface Vlanif12
	vrrp vrid 1 virtual-ip 192.168.12.254
	admin-vrrp vrid 1
	vrrp vrid 1 priority 200
	vrrp vrid 1 preempt-mode timer delay 15
	vrrp vrid 1 track bfd-session session-name vrrp1 reduced 110
	vrrp vrid 1 authentication-mode md5 Huawei

interface Vlanif100
	vrrp vrid 2 virtual-ip 192.168.100.254
	vrrp vrid 2 priority 200
	vrrp vrid 2 preempt-mode timer delay 15
	vrrp vrid 2 track admin-vrrp interface Vlanif12 vrid 1 unflowdown

interface Vlanif200
	vrrp vrid 3 virtual-ip 192.168.200.254
	admin-vrrp vrid 3
	vrrp vrid 3 track bfd-session session-name vrrp3

interface Vlanif201
	vrrp vrid 4 virtual-ip 192.168.201.254
	vrrp vrid 4 track admin-vrrp interface Vlanif200 vrid 3 unflowdown
```

SW2

```
bfd

bfd vrrp1 bind peer-ip 192.168.12.1 source-ip 192.168.12.2 auto
	min-tx-interval 100 min-rx-interval 100
	commit

bfd vrrp3 bind peer-ip 192.168.200.1 source-ip 192.168.200.2 auto
	min-tx-interval 100 min-rx-interval 100
	commit
```

```
interface Vlanif12
	vrrp vrid 1 virtual-ip 192.168.12.254
	admin-vrrp vrid 1
	vrrp vrid 1 track bfd-session session-name vrrp1
	vrrp vrid 1 authentication-mode md5 Huawei

interface Vlanif100
	vrrp vrid 2 virtual-ip 192.168.100.254
	vrrp vrid 2 track admin-vrrp interface Vlanif12 vrid 1 unflowdown

interface Vlanif200
	vrrp vrid 3 virtual-ip 192.168.200.254
	admin-vrrp vrid 3
	vrrp vrid 3 priority 200
	vrrp vrid 3 preempt-mode timer delay 15
	vrrp vrid 3 track bfd-session session-name vrrp3 increased 110

interface Vlanif201
	vrrp vrid 4 virtual-ip 192.168.201.254
	vrrp vrid 4 priority 200
	vrrp vrid 4 preempt-mode timer delay 15
	vrrp vrid 4 track admin-vrrp interface Vlanif200 vrid 3 unflowdown
```

##### 3.3.3.3 IGP协议部署

FW1

```
ospf 64512 router-id 10.10.10.10
	area 0
		network 10.10.10.10 0.0.0.0
		network 192.168.20.1 0.0.0.0
		network 192.168.203.3 0.0.0.0
```

SW1

```
ospf 64512 router-id 11.11.11.11
	silent-interface Vlanif100
	silent-interface Vlanif201
	area 0
		network 11.11.11.11 0.0.0.0
		network 192.168.12.1 0.0.0.0
		network 192.168.100.1 0.0.0.0
		network 192.168.200.1 0.0.0.0
		network 192.168.201.1 0.0.0.0
		network 192.168.203.1 0.0.0.0
```

SW2

```
route-policy DHCP_Server permit node 10
	if-match interface Vlanif10

ospf 64512 router-id 12.12.12.12
	import-route direct route-policy DHCP_Server
	silent-interface Vlanif100
	silent-interface Vlanif201
	area 0
		network 12.12.12.12 0.0.0.0
		network 192.168.12.2 0.0.0.0
		network 192.168.100.2 0.0.0.0
		network 192.168.200.2 0.0.0.0
		network 192.168.201.2 0.0.0.0
		network 192.168.203.2 0.0.0.0

```
AC1

```
ospf 64512 router-id 21.21.21.21
	area 0
		network 21.21.21.21 0.0.0.0
		network 192.168.200.11 0.0.0.0
		network 192.168.202.1 0.0.0.0
```

AC2

```
ospf 64512 router-id 22.22.22.22
	area 0
		network 22.22.22.22 0.0.0.0
		network 192.168.200.12 0.0.0.0
		network 192.168.202.2 0.0.0.0
```

#### 3.3.4 服务器部署

##### 3.3.4.1 DHCP服务器部署

DHCP_Server

```
dhcp enable

interface GigabitEthernet0/0/0
	dhcp select global

ip pool Wired
	network 192.168.100.0 mask 255.255.255.0
	excluded-ip-address 192.168.100.1 192.168.100.2
	excluded-ip-address 192.168.100.50
	gateway-list 192.168.100.254
	static-bind ip-address 192.168.100.199 mac-address 5489-980b-6ecf
	lease day 1
	dns-list 114.114.114.114

ip pool AP
	network 192.168.200.0 mask 255.255.255.0
	excluded-ip-address 192.168.200.1 192.168.200.2
	excluded-ip-address 192.168.200.11 192.168.200.12
	gateway-list 192.168.200.254
	lease day 0 hour 12 minute 0
	dns-list 202.96.128.66
	option 43 sub-option 2 ip-address 192.168.200.11 192.168.200.12

ip pool Wireless
	network 192.168.201.0 mask 255.255.255.0
	excluded-ip-address 192.168.201.1 192.168.201.2
	gateway-list 192.168.201.254
	lease day 0 hour 8 minute 0
	dns-list 8.8.8.8
```

SW1&SW2

```
dhcp enable

interface Vlanif100
	dhcp select relay
	dhcp relay server-ip 192.168.10.254

interface Vlanif200
	dhcp select relay
	dhcp relay server-ip 192.168.10.254

interface Vlanif201
	dhcp select relay
	dhcp relay server-ip 192.168.10.254
```

##### 3.3.4.2 FTP服务器部署

![Pasted image 20260331165527](/notes/images/Pasted%20image%2020260331165527.png)

#### 3.3.5 WLAN网络部署

##### 3.3.5.1 WLAN基础参数规划

AC1

```
capwap source interface Vlanif 200

wlan
	regulatory-domain-profile name huawei
		country-code CN
	
	ssid-profile name huawei
		ssid Huawei-ICT2020
	
	security-profile name huawei
		security wpa-wpa2 psk pass-phrase Huawei-ICT2020 aes-tkip
	
	vap-profile name huawei
		forward-mode direct-forward
		service-vlan vlan-id 201
		ssid-profile huawei
		security-profile huawei
	
	ap-group name huawei
		vap-profile huawei wlan 1 radio all
	
	ap auth-mode mac-auth
	ap-id 0 ap-mac 00e0-fc6d-7460
		ap-name AP1
		ap-group huawei
```

AC2

```
capwap source interface Vlanif 200

wlan
	regulatory-domain-profile name huawei
		country-code CN
	
	ssid-profile name huawei
		ssid Huawei-ICT2020
	
	security-profile name huawei
		security wpa-wpa2 psk pass-phrase Huawei-ICT2020 aes-tkip
	
	vap-profile name huawei
		forward-mode direct-forward
		service-vlan vlan-id 201
		ssid-profile huawei
		security-profile huawei
	
	ap-group name huawei
		vap-profile huawei wlan 1 radio all
	
	ap auth-mode mac-auth
	ap-id 0 ap-mac 00e0-fc6d-7460
		ap-name AP1
		ap-group huawei
```

##### 3.3.5.2 无线射频规划

AC1

```
wlan
	ap-group name huawei
		radio 0
			channel 40mhz-plus 1
		radio 1
			channel 80mhz 36
		radio 2
			channel 80mhz 149
```

AC2

```
wlan
	ap-group name huawei
		radio 0
			channel 40mhz-plus 1
		radio 1
			channel 80mhz 36
		radio 2
			channel 80mhz 149
```

##### 3.3.5.3 AC双机热备

AC1

```
wlan 
	ap-system-profile name wlan-backup
		primary-access ip-address 192.168.200.11 backup-access ip-address 192.168.200.12
	ap-group name huawei
		ap-system-profile wlan-backup

hsb-service 0
	service-ip-port local-ip 192.168.202.1 peer-ip 192.168.202.2 local-data-port 10241 peer-data-port 10241

hsb-service-type ap hsb-service 0
hsb-service-type access-user hsb-service 0

wlan
	ac protect priority 0 protect-ac 192.168.200.12 enable
	ap-reset all（AC2做完热备后敲）
```

AC2

```
wlan
	ap-system-profile name wlan-backup
	primary-access ip-address 192.168.200.11 backup-access ip-address 192.168.200.12
	
	ap-group name huawei
	ap-system-profile wlan-backup	

hsb-service 0 
	service-ip-port local-ip 192.168.202.2 peer-ip 192.168.202.1 local-data-port 10241 peer-data-port 10241

hsb-service-type ap hsb-service 0
hsb-service-type access-user hsb-service 0

wlan
	ac protect priority 1 protect-ac 192.168.200.11 enable
```

#### 3.3.6 安全策略部署

##### 3.3.6.1 总部内互访安全策略部署

FW1

```
security-policy
	rule name Internal_to_FTP
		source-zone trust
		destination-zone dmz
		source-address 192.168.100.50 mask 255.255.255.255
		destination-address 192.168.20.254 mask 255.255.255.255
		service ftp
		action permit
```

##### 3.3.6.2 总部与分公司互通安全策略部署

```
security-policy
	rule name Branch_1
		source-zone trust
		source-zone untrust
		destination-zone dmz
		destination-zone trust
		destination-zone untrust
		source-address 10.1.37.0 mask 255.255.255.0
		source-address 192.168.100.0 mask 255.255.255.0
		destination-address 10.1.37.0 mask 255.255.255.0
		destination-address 192.168.100.0 mask 255.255.255.0
		destination-address 192.168.20.254 mask 255.255.255.255
		service ftp
		service icmp
		action permit
```

### 3.4 ISP网络部署

#### 3.4.1 VLAN规划部署

#### 3.4.2 IP地址规划及配置

AR1

```
interface GigabitEthernet0/0/0
	ip address 200.1.11.1 255.255.255.252

interface GigabitEthernet0/0/1
	ip address 200.1.12.1 255.255.255.252

interface LoopBack0
	ip address 1.1.1.1 255.255.255.255
```

AR2

```
interface GigabitEthernet0/0/0
	ip address 200.1.12.2 255.255.255.252

interface GigabitEthernet0/0/1
	ip address 200.1.23.1 255.255.255.252

interface LoopBack0
	ip address 2.2.2.2 255.255.255.255
```

AR3

```
interface GigabitEthernet0/0/0
	ip address 200.1.23.2 255.255.255.252

interface GigabitEthernet0/0/1
	ip address 200.1.34.1 255.255.255.252

interface LoopBack0
	ip address 3.3.3.3 255.255.255.255
```

AR4

```
interface GigabitEthernet0/0/0
	ip address 200.1.34.2 255.255.255.252

interface GigabitEthernet0/0/1
	ip address 200.1.45.1 255.255.255.252

interface LoopBack0
	ip address 4.4.4.4 255.255.255.255
```

AR5

```
interface GigabitEthernet0/0/0
	ip address 200.1.45.2 255.255.255.252

interface GigabitEthernet0/0/1
	ip address 200.1.25.1 255.255.255.252

interface LoopBack0
	ip address 5.5.5.5 255.255.255.255
```

#### 3.4.3 ISP1网络IS-IS部署

AR1

```
bfd

isis 10
	network-entity 49.0001.0000.0000.0001.00
	is-name AR1
	is-level level-2
	bfd all-interfaces enable
	bfd all-interfaces min-tx-interval 100 min-rx-interval 100 detect-multiplier 4

interface GigabitEthernet0/0/1
	isis enable 10

interface LoopBack0
	isis enable 10
```

AR2

```
bfd

isis 10
	network-entity 49.0001.0000.0000.0002.00
	is-name AR2
	is-level level-2
	bfd all-interfaces enable
	bfd all-interfaces min-tx-interval 100 min-rx-interval 100 detect-multiplier 4

interface GigabitEthernet0/0/0
	isis enable 10

interface GigabitEthernet0/0/1
	isis enable 10

interface LoopBack0
	isis enable 10
```

AR3

```
bfd

isis 10
	network-entity 49.0001.0000.0000.0003.00
	is-name AR3
	is-level level-2
	bfd all-interfaces enable
	bfd all-interfaces min-tx-interval 100 min-rx-interval 100 detect-multiplier 4 

interface GigabitEthernet0/0/0
	isis enable 10

interface LoopBack0
	isis enable 10
```

#### 3.4.4 ISP2网络IS-IS部署

AR4

```
bfd

isis 20
	network-entity 49.0002.0000.0000.0004.00
	is-name AR4
	is-level level-2
	bfd all-interfaces enable
	bfd all-interfaces min-tx-interval 100 min-rx-interval 100 detect-multiplier 4

interface GigabitEthernet0/0/1
	isis enable 20

interface LoopBack0
	isis enable 20
```

AR5

```
bfd

isis 20
	network-entity 49.0002.0000.0000.0005.00
	is-name AR5
	is-level level-2
	bfd all-interfaces enable
	bfd all-interfaces min-tx-interval 100 min-rx-interval 100 detect-multiplier 4

interface GigabitEthernet0/0/0
	isis enable 20

interface LoopBack0
	isis enable 20
```

#### 3.4.5 总部、ISP1、ISP2 BGP部署

AR1

```
bgp 100
	router-id 1.1.1.1
	peer 2.2.2.2 as-number 100
	peer 2.2.2.2 connect-interface LoopBack0
	peer 3.3.3.3 as-number 100
	peer 3.3.3.3 connect-interface LoopBack0
```

AR2

```
bgp 100
	router-id 2.2.2.2
	peer 1.1.1.1 as-number 100
	peer 1.1.1.1 connect-interface LoopBack0
	peer 3.3.3.3 as-number 100
	peer 3.3.3.3 connect-interface LoopBack0
```

AR3

```
bgp 100
	router-id 3.3.3.3
	peer 1.1.1.1 as-number 100
	peer 1.1.1.1 connect-interface LoopBack0
	peer 2.2.2.2 as-number 100
	peer 2.2.2.2 connect-interface LoopBack0
	peer 200.1.34.2 as-number 200
```

AR4

```
bgp 200
	router-id 4.4.4.4
	peer 5.5.5.5 as-number 200
	peer 5.5.5.5 connect-interface LoopBack0
	peer 200.1.34.1 as-number 100
```

AR5

```
bgp 200
	router-id 5.5.5.5
	peer 4.4.4.4 as-number 200
	peer 4.4.4.4 connect-interface LoopBack0
```

FW1

```
bgp 64512
	router-id 10.10.10.10
	peer 200.1.11.1 as-number 100
```

FW2

```
bgp 64513
	peer 200.1.25.1 as-number 200
```

#### 3.4.6 ISP1、ISP2 MPLS BGP VPN部署

AR1

```
mpls lsr-id 1.1.1.1
mpls
mpls ldp

interface GigabitEthernet0/0/1
mpls
mpls ldp

ip vpn-instance ict2020
	ipv4-family
		route-distinguisher 100:1
		vpn-target 100:1 export-extcommunity
		vpn-target 100:1 import-extcommunity

interface GigabitEthernet0/0/0
	ip binding vpn-instance ict2020
	ip address 200.1.11.1 255.255.255.252

bgp 100
	ipv4-family vpnv4
	policy vpn-target
	peer 2.2.2.2 enable
	peer 3.3.3.3 enable
	
	ipv4-family vpn-instance ict2020
		peer 200.1.11.2 as-number 64512
```

AR2

```
mpls lsr-id 2.2.2.2
mpls
mpls ldp

interface GigabitEthernet0/0/0
	mpls
	mpls ldp

interface GigabitEthernet0/0/1
	mpls
	mpls ldp

bgp 100
	ipv4-family vpnv4
		policy vpn-target
		peer 1.1.1.1 enable
		peer 3.3.3.3 enable
```

AR3

```
mpls lsr-id 3.3.3.3
mpls
mpls ldp

interface GigabitEthernet0/0/0
	mpls
	mpls ldp

interface GigabitEthernet0/0/1
	mpls

bgp 100
	ipv4-family vpnv4
		undo policy vpn-target
		peer 1.1.1.1 enable
		peer 2.2.2.2 enable
		peer 200.1.34.2 enable
		apply-label per-nexthop
```

AR4

```
mpls lsr-id 4.4.4.4
mpls
mpls ldp

interface GigabitEthernet0/0/0
	mpls

interface GigabitEthernet0/0/1
	mpls
	mpls ldp

bgp 200
	ipv4-family vpnv4
		undo policy vpn-target
		peer 5.5.5.5 enable
		peer 200.1.34.1 enable
		apply-label per-nexthop
```

AR5

```
mpls lsr-id 5.5.5.5
mpls
mpls ldp

interface GigabitEthernet 0/0/0
	mpls
	mpls ldp

ip vpn-instance ict2020
	ipv4-family
		route-distinguisher 100:1
		vpn-target 100:1 export-extcommunity
		vpn-target 100:1 import-extcommunity

interface GigabitEthernet0/0/1
	ip binding vpn-instance ict2020
	ip address 200.1.25.1 255.255.255.252

bgp 200
	ipv4-family vpnv4
		policy vpn-target
		peer 4.4.4.4 enable
	
	ipv4-family vpn-instance ict2020
		peer 200.1.25.2 as-number 64513
```

FW1

```
ip ip-prefix FTP_Server index 10 permit 192.168.20.254 32
ip ip-prefix Internal index 10 permit 192.168.100.0 24
ip ip-prefix Branch index 10 permit 10.1.37.0 24

route-policy Internal_FTP permit node 10
	if-match ip-prefix FTP_Server

route-policy Internal_HQ permit node 10
	if-match ip-prefix Internal

route-policy Branch permit node 10
	if-match ip-prefix Branch

bgp 64512
	import-route direct route-policy Internal_FTP
	import-route ospf 64512 route-policy Internal_HQ

ospf 64512
	import-route bgp route-policy Branch
```

FW2

```
ip ip-prefix Internal index 10 permit 10.1.37.0 24

route-policy Internal_Branch permit node 10
	if-match ip-prefix Internal

bgp 64513
	import-route static route-policy Internal_Branch
```

### 3.5 分公司1网络部署

#### 3.5.1 VLAN规划与部署

SW5

```
vlan batch 27 37

interface GigabitEthernet0/0/1
	port link-type access
	port default vlan 27

interface GigabitEthernet0/0/2
	port link-type access 
	port default vlan 37

interface GigabitEthernet0/0/3
	port link-type access
	port default vlan 37
```

#### 3.5.2 IP地址规划及配置

FW2

```
interface GigabitEthernet1/0/0
	ip address 200.1.25.2 255.255.255.252

interface GigabitEthernet1/0/1
	ip address 10.1.27.1 255.255.255.252
```

SW5

```
interface Vlanif27
	ip address 10.1.27.2 255.255.255.252

interface Vlanif37
	ip address 10.1.37.1 255.255.255.0
```

#### 3.5.3 DHCP地址池部署

SW5

```
dhcp enable

interface Vlanif37
	dhcp select interface
	dhcp server excluded-ip-address 10.1.37.2
```

#### 3.5.4 静态路由部署

FW2

```
ip route-static 10.1.37.0 24 10.1.27.2
```

SW5

```
ip route-static 0.0.0.0 0 10.1.27.1
```

#### 3.5.5 安全策略部署

##### 3.5.5.1 分公司与总部网络互通安全策略部署

FW2

```
firewall zone trust
	add interface GigabitEthernet1/0/1

firewall zone untrust
	add interface GigabitEthernet1/0/0
```

```
security-policy
	rule name Branch_1
		source-zone trust
		source-zone untrust
		destination-zone trust
		destination-zone untrust
		source-address 10.1.37.0 mask 255.255.255.0
		source-address 192.168.100.0 mask 255.255.255.0
		destination-address 10.1.37.0 mask 255.255.255.0
		destination-address 192.168.100.0 mask 255.255.255.0
		destination-address 192.168.20.254 mask 255.255.255.255
		service ftp
		service icmp
		action permit
```
