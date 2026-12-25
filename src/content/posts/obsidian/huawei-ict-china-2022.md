---
title: Huawei ICT 大赛 2022 中国区实验记录
description: 2 SW3 FW1 FW2 FW3 FW1 FW2 FW1 FW2 FW1 FW3 FW3 第二种方法 （如果使用第二种方法，那么就不需要写静态黑洞路由，路由表内会自动生成一条UNR路由，防止路由环路。
pubDate: 2026-05-06
category: Huawei ICT 大赛
tags: [实验笔记, 华为, Huawei ICT 大赛, OSPF, BGP, VLAN, MSTP, MPLS]
type: note
noteKind: experiment
series: Huawei-Datacom/Experiment/Huawei-ICT大赛
source: "https://github.com/NarakuEric/narakueric.github.io/blob/main/src/content/posts/obsidian/huawei-ict-china-2022.md"
---

### 实验手册

2022-2023 Huawei ICT Competition China

#### 任务1：VLAN

SW1

```
vlan batch 2 to 20

interface Ethernet0/0/1
	port link-type access
	port default vlan 10

interface Ethernet0/0/2
	port link-type access
	port default vlan 19

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 2 to 20

interface GigabitEthernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan 2 to 20
```

SW2

```
vlan batch 2 to 20

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 2 to 20

interface GigabitEthernet0/0/3
	port link-type trunk
	port trunk allow-pass vlan 2 to 20

interface GigabitEthernet0/0/5
	port link-type trunk
	port trunk allow-pass vlan 2 to 20
```

SW3

```
vlan batch 2 to 20

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 2 to 20

interface GigabitEthernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan 2 to 20

interface GigabitEthernet0/0/3
	port link-type trunk
	port trunk allow-pass vlan 2 to 20

interface GigabitEthernet0/0/5
	port link-type trunk
	port trunk allow-pass vlan 2 to 20
```

FW1

```
interface GigabitEthernet1/0/3.1
	vlan-type dot1q 1

interface GigabitEthernet1/0/5.1
	vlan-type dot1q 10

interface GigabitEthernet1/0/5.2
	vlan-type dot1q 20
```

FW2

```
interface GigabitEthernet1/0/3.1
	vlan-type dot1q 1

interface GigabitEthernet1/0/5.1
	vlan-type dot1q 10

interface GigabitEthernet1/0/5.2
	vlan-type dot1q 20
```

PE1

```
interface GigabitEthernet0/0/1.1
	dot1q termination vid 1
	arp broadcast enable

interface GigabitEthernet0/0/3.1
	dot1q termination vid 1
	arp broadcast enable
```

#### 任务2：IP地址

FW1
```
interface GigabitEthernet1/0/1
	ip address 15.1.1.1 255.255.255.0

interface GigabitEthernet1/0/3
	ip address 10.2.1.1 255.255.255.252

interface GigabitEthernet1/0/3.1
	ip address 10.2.2.1 255.255.255.252

interface GigabitEthernet1/0/5.1
	ip address 192.168.1.2 255.255.255.0

interface GigabitEthernet1/0/5.2
	ip address 192.168.2.2 255.255.255.0
```

FW2

```
interface GigabitEthernet1/0/1
	ip address 15.1.1.2 255.255.255.0

interface GigabitEthernet1/0/3
	ip address 10.3.1.1 255.255.255.252

interface GigabitEthernet1/0/3.1
	ip address 10.3.2.1 255.255.255.252

interface GigabitEthernet1/0/5.1
	ip address 192.168.1.3 255.255.255.0

interface GigabitEthernet1/0/5.2
	ip address 192.168.2.3 255.255.255.0
```

FW3

```
interface GigabitEthernet1/0/1
	ip address 30.1.1.1 255.255.255.252

interface GigabitEthernet1/0/2
	ip address 20.1.3.2 255.255.255.252
```

PE1

```
interface GigabitEthernet0/0/1
	ip address 10.2.1.2 255.255.255.252

interface GigabitEthernet0/0/1.1
	ip address 10.2.2.2 255.255.255.252

interface GigabitEthernet0/0/2
	ip address 20.1.1.1 255.255.255.252

interface GigabitEthernet0/0/3
	ip address 10.3.1.2 255.255.255.252

interface GigabitEthernet0/0/3.1
	ip address 10.3.2.2 255.255.255.252

interface LoopBack0
 ip address 1.1.1.1 255.255.255.255
```

P

```
interface GigabitEthernet0/0/1
	ip address 20.1.2.1 255.255.255.252

interface GigabitEthernet0/0/2
	ip address 20.1.1.2 255.255.255.252

interface LoopBack0
	ip address 2.2.2.2 255.255.255.255 
```

PE2

```
interface GigabitEthernet0/0/1
	ip address 20.1.2.2 255.255.255.252

interface GigabitEthernet0/0/2
	ip address 20.1.3.1 255.255.255.252

interface GigabitEthernet0/0/3
	ip address 20.1.4.1 255.255.255.252

interface LoopBack0
	ip address 3.3.3.3 255.255.255.255
```

Internet

```
interface GigabitEthernet0/0/3
	ip address 20.1.4.2 255.255.255.252

interface LoopBack0
	ip address 16.16.16.16 255.255.255.255
```

DC-GW

```
interface GigabitEthernet0/0/1
	ip address 30.1.1.2 255.255.255.252

interface GigabitEthernet0/0/2
	ip address 30.1.2.1 255.255.255.252

interface GigabitEthernet0/0/3
	ip address 30.1.3.1 255.255.255.252

interface LoopBack0
	 ip address 11.11.11.11 255.255.255.255
```

Leaf1

```
interface GigabitEthernet0/0/1
	ip address 172.16.3.254 255.255.255.0

interface GigabitEthernet0/0/2
	ip address 30.1.2.2 255.255.255.252

interface GigabitEthernet0/0/3
	ip address 172.16.1.254 255.255.255.0

interface LoopBack0
	ip address 12.12.12.12 255.255.255.255 
```

Leaf2

```
interface GigabitEthernet0/0/1
	ip address 172.16.2.254 255.255.255.0

 interface GigabitEthernet0/0/3
	ip address 30.1.3.2 255.255.255.252

interface LoopBack0
	 ip address 13.13.13.13 255.255.255.255
```

#### 任务3：MSTP配置

SW1
```
stp mode mstp
stp region-configuration
	region-name RG1
	instance 1 vlan 2 to 10
	instance 2 vlan 11 to 20
	active region-configuration

interface Ethernet0/0/1
	stp edged-port enable

interface Ethernet0/0/2
	stp edged-port enable
```

SW2
```
stp mode mstp
stp region-configuration
	region-name RG1
	instance 1 vlan 2 to 10
	instance 2 vlan 11 to 20
	active region-configuration

stp instance 1 root primary
stp instance 2 root secondary

interface GigabitEthernet0/0/1
	stp root-protection

interface GigabitEthernet0/0/5
	stp disable
```

SW3
```
stp mode mstp
stp region-configuration
	region-name RG1
	instance 1 vlan 2 to 10
	instance 2 vlan 11 to 20
	active region-configuration

stp instance 1 root secondary
stp instance 2 root primary

interface GigabitEthernet0/0/1
	stp edged-port enable

interface GigabitEthernet0/0/2
	stp root-protection

interface GigabitEthernet0/0/5
	stp disable
```

#### 任务4：防火墙安全域配置

FW1
```
firewall zone trust
	add interface GigabitEthernet1/0/5.1
	add interface GigabitEthernet1/0/5.2

firewall zone untrust
	add interface GigabitEthernet1/0/3
	add interface GigabitEthernet1/0/3.1

firewall zone dmz
	add interface GigabitEthernet1/0/1
```

FW2
```

firewall zone trust
	add interface GigabitEthernet1/0/5.1
	add interface GigabitEthernet1/0/5.2

firewall zone untrust
	add interface GigabitEthernet1/0/3
	add interface GigabitEthernet1/0/3.1

firewall zone dmz
	add interface GigabitEthernet1/0/1
```

FW3
```
firewall zone trust
	add interface GigabitEthernet1/0/1

firewall zone untrust
	add interface GigabitEthernet1/0/2
```

#### 任务5：防火墙VRRP、双机热备和安全策略配置

FW1

```
interface GigabitEthernet1/0/5.1
	vrrp vrid 1 virtual-ip 192.168.1.254 active

interface GigabitEthernet1/0/5.2
	vrrp vrid 2 virtual-ip 192.168.2.254 standby
```

FW2

```
interface GigabitEthernet1/0/5.1
	vrrp vrid 1 virtual-ip 192.168.1.254 standby

interface GigabitEthernet1/0/5.2
	vrrp vrid 2 virtual-ip 192.168.2.254 active
```

FW1

```
hrp interface GigabitEthernet 1/0/1 remote 15.1.1.2
hrp mirror session enable
hrp enable

hrp nat resource primary-group
```

```
security-policy
	rule name Hrp_Heart
		source-zone dmz
		source-zone local
		destination-zone dmz
		destination-zone local
		service protocol udp source-port 18514 destination-port 18514
		action permit
```

FW2

```
hrp interface GigabitEthernet 1/0/1 remote 15.1.1.1
hrp mirror session enable
hrp enable
```

FW1

```
security-policy
	rule name web
		source-zone trust
		destination-zone untrust
		source-address 192.168.1.0 mask 255.255.255.0
		destination-address 100.1.1.1 mask 255.255.255.255
		action permit
	rule name wireless
		source-zone trust
		destination-zone untrust
		source-address 192.168.2.0 mask 255.255.255.0
		action permit
```

FW3

```
security-policy
	rule name web
		source-zone untrust
		destination-zone trust
		destination-address 172.16.1.1 mask 255.255.255.255
		service http
		action permit
```

FW3

```
nat server policy_web protocol tcp global 100.1.1.1 8080 inside 172.16.1.1 www no-reverse
```

**第二种方法**

```
nat server policy_web protocol tcp global 100.1.1.1 8080 inside 172.16.1.1 www no-reverse unr-route
```

**（如果使用第二种方法，那么就不需要写静态黑洞路由，路由表内会自动生成一条UNR路由，防止路由环路。）**

#### 任务6：公网静态路由配置

FW1

```
ip route-static 0.0.0.0 0.0.0.0 10.2.1.2  
ip route-static 100.1.1.1 255.255.255.255 10.2.2.2
```

FW2

```
ip route-static 0.0.0.0 0.0.0.0 10.3.1.2  
ip route-static 100.1.1.1 255.255.255.255 10.3.2.2
```

PE1

```
ip route-static 192.168.2.0 255.255.255.0 10.2.1.1
ip route-static 192.168.2.0 255.255.255.0 10.3.1.1
```

FW3

```
ip route-static 100.1.1.1 255.255.255.255 NULL0
```

```
ip route-static 0.0.0.0 0.0.0.0 20.1.3.1
```

#### 任务7：公网动态路由配置

PE1

```
isis 1
	network-entity 01.0001.0010.0100.1001.00
	is-level level-2
	domain-authentication-mode md5 ICTEXAM

interface GigabitEthernet0/0/2
	isis  enable 1

interface LoopBack 0
	isis enable 1
```

p

```
isis 1
	network-entity 01.0001.0020.0200.2002.00
	is-level level-2
	domain-authentication-mode md5 ICTEXAM

interface GigabitEthernet0/0/1
	isis  enable 1

interface GigabitEthernet0/0/2
	isis  enable 1

interface LoopBack 0
	isis enable 1
```

PE2

```
isis 1
	network-entity 01.0001.0030.0300.3003.00
	is-level level-2
	domain-authentication-mode md5 ICTEXAM

interface GigabitEthernet0/0/1
	isis  enable 1

interface LoopBack 0
	isis enable 1
```

FW3

```
ospf 1 router-id 30.1.1.1
	default-route-advertise
	area 0.0.0.0

interface GigabitEthernet1/0/1
	ospf enable 1 area 0
```

```
bfd
bfd dc-isp bind peer-ip 20.1.3.1
	discriminator local 1
	discriminator remote 2
	commit

ip route-static 0.0.0.0 0.0.0.0 20.1.3.1 track bfd-session dc-isp
```

DC-GW

```
ospf 1 router-id 11.11.11.11
	area 0.0.0.0

interface GigabitEthernet0/0/1
	ospf enable 1 area 0

interface GigabitEthernet0/0/2
	ospf enable 1 area 0

interface GigabitEthernet0/0/3
	ospf enable 1 area 0

interface LoopBack0
	ospf enable 1 area 0
```

Leaf1

```
ospf 1 router-id 12.12.12.12
	area 0.0.0.0

interface GigabitEthernet0/0/2
	ospf enable 1 area 0

interface GigabitEthernet0/0/3
	ospf enable 1 area 0

interface LoopBack0
	ospf enable 1 area 0
```

Leaf2

```
ospf 1 router-id 13.13.13.13
	area 0.0.0.0

interface GigabitEthernet0/0/3
	ospf enable 1 area 0

interface LoopBack0
	ospf enable 1 area 0
```

PE2

```
bfd
bfd isp-dc bind peer-ip 20.1.3.2 vpn-instance ToDC
	discriminator local 2
	discriminator remote 1
	commit
```

PE1

```
bgp 100
	router-id 1.1.1.1
	peer 2.2.2.2 as-number 100
	peer 2.2.2.2 connect-interface LoopBack0
	import-route static
```

P

```
bgp 100
	router-id 2.2.2.2
	group iBGP internal
	peer iBGP connect-interface LoopBack0
	peer iBGP reflect-client
	peer 1.1.1.1 group iBGP
	peer 3.3.3.3 group iBGP
```

PE2

```
bgp 100
	router-id 3.3.3.3
	peer 2.2.2.2 as-number 100
	peer 2.2.2.2 connect-interface LoopBack0
	peer 2.2.2.2 next-hop-local
	peer 20.1.4.2 as-number 64512
```

Internet

```
bgp 64512
	router-id 16.16.16.16
	peer 20.1.4.1 as-number 100
	network 16.16.16.16 32
```

#### 任务8：MPLS VPN

PE1

```
ip vpn-instance ToDC
	ipv4-family
		route-distinguisher 100:1
		vpn-target 200:1 export-extcommunity
		vpn-target 200:1 import-extcommunity

interface GigabitEthernet0/0/1.1
	ip binding vpn-instance ToDC
	ip address 10.2.2.2 255.255.255.252

interface GigabitEthernet0/0/3.1
	ip binding vpn-instance ToDC
	ip address 10.3.2.2 255.255.255.252
```

```
mpls lsr-id 1.1.1.1
mpls
mpls ldp

interface GigabitEthernet0/0/2
	mpls
	mpls ldp
```

```
bgp 100
	ipv4-family vpnv4
		policy vpn-target
		peer 2.2.2.2 enable
```

P

```
mpls lsr-id 2.2.2.2
mpls
mpls ldp

interface GigabitEthernet0/0/1
	mpls
	mpls ldp

interface GigabitEthernet0/0/2
	mpls
	mpls ldp
```

```
bgp 100
	ipv4-family vpnv4
		undo policy vpn-target
		peer iBGP enable
		peer iBGP reflect-client
		peer 1.1.1.1 group iBGP
		peer 3.3.3.3 group iBGP
```

PE2

```
ip vpn-instance ToDC
	ipv4-family
		route-distinguisher 100:1
		vpn-target 200:1 export-extcommunity
		vpn-target 200:1 import-extcommunity

interface GigabitEthernet0/0/2
	ip binding vpn-instance ToDC
	ip address 20.1.3.1 255.255.255.252
```

```
mpls lsr-id 3.3.3.3
mpls
mpls ldp

interface GigabitEthernet0/0/1
	mpls
	mpls ldp
```

```
bgp 100
	ipv4-family vpnv4
		policy vpn-target
		peer 2.2.2.2 enable
```

#### 任务9：Gre

Leaf1

```
interface Tunnel0/0/0
	ip address 173.1.2.1 255.255.255.0
	tunnel-protocol gre
	source 12.12.12.12
	destination 13.13.13.13

ip route-static 172.16.2.0 255.255.255.0 Tunnel0/0/0
```

Leaf2

```
interface Tunnel0/0/0
	ip address 173.1.2.2 255.255.255.0
	tunnel-protocol gre
	source 13.13.13.13
	destination 12.12.12.12

ip route-static 172.16.3.0 255.255.255.0 Tunnel0/0/0
```

#### 任务10：WLAN

AC1

```
vlan batch 19 20

interface Vlanif19
	ip address 192.168.19.254 255.255.255.0

interface Vlanif20
	ip address 192.168.2.1 255.255.255.0

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 19 20
```

```
dhcp enable

interface Vlanif19
	dhcp select global

interface Vlanif20
	dhcp select global

ip pool For_AP
	gateway-list 192.168.2.254 
	network 192.168.2.0 mask 255.255.255.0 

ip pool AC
	gateway-list 192.168.19.254 
	network 192.168.19.0 mask 255.255.255.0 
```

```
capwap source interface Vlanif 19

wlan
	regulatory-domain-profile name default
	
	ssid-profile name s1
		ssid ICT
	
	security-profile name s1
		security wpa-wpa2 psk pass-phrase Huawei@123 aes
	
	vap-profile name p1
		forward-mode tunnel
		service-vlan vlan-id 20
		ssid-profile s1
		security-profile s1
	
	ap-group name huawei
		regulatory-domain-profile default
		vap-profile huawei wlan 1 radio all
	
	ap auth-mode mac-auth
	
	ap-id 0 ap-mac 00e0-fc4b-7cb0
		ap-name AP-1
		ap-group default
		provision-ap
```
