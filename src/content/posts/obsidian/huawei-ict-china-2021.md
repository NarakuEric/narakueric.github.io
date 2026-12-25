---
title: Huawei ICT 大赛 2021 中国区实验记录
description: Huawei ICT 大赛 2021 中国区实验记录：网络技术笔记，来自 Huawei-Datacom/Experiment/Huawei-ICT大赛。
pubDate: 2026-04-06
category: Huawei ICT 大赛
tags: [实验笔记, 华为, Huawei ICT 大赛, OSPF, VLAN, MSTP, SSH, Eth-Trunk]
type: note
noteKind: experiment
series: Huawei-Datacom/Experiment/Huawei-ICT大赛
source: "https://github.com/NarakuEric/narakueric.github.io/blob/main/src/content/posts/obsidian/huawei-ict-china-2021.md"
---

### 任务手册

2021-2022 Huawei ICT Competition China

### 3.1 公司总部网络配置
#### 3.1.1 任务1：配置MSTP

SW1

```
vlan batch 101 102 103 104 105

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 104

interface GigabitEthernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan 101 102 103 105

interface GigabitEthernet0/0/3
	port link-type trunk
	port trunk allow-pass vlan 101 102 103

interface GigabitEthernet0/0/4
	port link-type trunk
	port trunk allow-pass vlan 103
```

```
stp mode mstp

stp region-configuration
	region-name huawei
	instance 1 vlan 101 102 103
	active region-configuration

stp instance 0 root primary
stp instance 1 root primary

interface GigabitEthernet0/0/1
	stp disable

interface GigabitEthernet0/0/2
	stp root-protection

interface GigabitEthernet0/0/3
	stp root-protection

interface GigabitEthernet0/0/2
	stp disable
```

SW2

```
vlan batch 101 102 103 105 106

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 106

interface GigabitEthernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan 101 102 103 105

interface GigabitEthernet0/0/3
	port link-type trunk
	port trunk allow-pass vlan 101 102 103

interface GigabitEthernet0/0/4
	port link-type trunk
	port trunk allow-pass vlan 103
```

```
stp mode mstp

stp region-configuration
	region-name huawei
	instance 1 vlan 101 102 103
	active region-configuration

stp instance 0 root secondary
stp instance 1 root secondary

interface GigabitEthernet0/0/1
	stp disable

interface GigabitEthernet0/0/2
	stp root-protection

interface GigabitEthernet0/0/3
	stp root-protection

interface GigabitEthernet0/0/2
	stp disable
```

SW3

```
vlan batch 101 102 103

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 101 102 103

interface GigabitEthernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan 101 102 103

interface Ethernet0/0/3
	port link-type trunk
	port trunk pvid vlan 101
	port trunk allow-pass vlan 101 102

interface Ethernet0/0/4
	port link-type access
	port default vlan 102
```

```
stp mode mstp

stp region-configuration
	region-name huawei
	instance 1 vlan 101 102 103
	active region-configuration
```

SW4

```
vlan batch 101 102 103

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 101 102 103

interface GigabitEthernet0/0/2
	port link-type trunk
	port trunk allow-pass vlan 101 102 103

interface Ethernet0/0/3
	port link-type trunk
	port trunk pvid vlan 101
	port trunk allow-pass vlan 101 to 102
```

```
stp mode mstp

stp region-configuration
	region-name huawei
	instance 1 vlan 101 102 103
	active region-configuration
```

AC1

```
vlan 103

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 103
```

AC2

```
vlan 103

interface GigabitEthernet0/0/1
	port link-type trunk
	port trunk allow-pass vlan 103
```

#### 3.1.2 任务2：IP地址

FW1

```
interface Eth-Trunk0
	ip address 192.168.100.1 255.255.255.252

interface GigabitEthernet1/0/2
	eth-trunk 0
interface GigabitEthernet1/0/3
	eth-trunk 0

interface GigabitEthernet1/0/0
	ip address 100.1.1.2 255.255.255.0

interface GigabitEthernet1/0/1.104
	vlan-type dot1q 104
	ip address 192.168.104.1 255.255.255.252
```

FW2

```
interface Eth-Trunk0
	ip address 192.168.100.2 255.255.255.252

interface GigabitEthernet1/0/2
	eth-trunk 0
interface GigabitEthernet1/0/3
	eth-trunk 0

interface GigabitEthernet1/0/0
	ip address 100.1.1.3 255.255.255.0

interface GigabitEthernet1/0/1.106
	vlan-type dot1q 106
	ip address 192.168.106.1 255.255.255.252
```

SW1

```
interface Vlanif101
	ip address 192.168.101.2 255.255.255.0

interface Vlanif102
	ip address 192.168.102.2 255.255.255.0

interface Vlanif103
	ip address 10.11.103.4 255.255.255.0

interface Vlanif104
	ip address 192.168.104.2 255.255.255.252

interface Vlanif105
	ip address 192.168.105.1 255.255.255.252
```

SW2

```
interface Vlanif105
	ip address 192.168.105.2 255.255.255.252

interface Vlanif106
	ip address 192.168.106.2 255.255.255.252
```

AC1

```
interface Vlanif103
	ip address 10.11.103.2 255.255.255.0
```

AC2

```
interface Vlanif103
	ip address 10.11.103.3 255.255.255.0
```

CE6800

```
port-group group-member GE 1/0/0 to GE 1/0/3
	undo shutdown

interface Vlanif1
	ip address 192.168.56.100 255.255.255.0
```

#### 3.1.3 任务3：配置DHCP

SW1

```
dhcp enable

interface Vlanif101
dhcp select interface
dhcp server option 43 sub-option 2 ip-address 10.11.103.2 10.11.103.3

interface Vlanif102
	dhcp select interface
	dhcp server dns-list 114.114.114.114
```

#### 3.1.4 任务4：配置OSPF

FW1

```
ip route-static 0.0.0.0 0 100.1.1.1

ospf 1
	default-route-advertise
	area 0.0.0.0

interface GigabitEthernet 1/0/1.104
	ospf enable 1 area 0.0.0.0
```

FW2

```
ip route-static 0.0.0.0 0 100.1.1.1

ospf 1
	default-route-advertise
	area 0.0.0.0

interface GigabitEthernet 1/0/1.106
	ospf enable 1 area 0.0.0.0
	ospf cost 10
```

SW1

```
ip ip-prefix internal index 10 permit 192.168.102.0 24

route-policy internal permit node 10
	if-match ip-prefix internal

ospf 1
	import-route direct route-policy internal
	area 0.0.0.0

interface Vlanif104
	ospf enable 1 area 0.0.0.0

interface Vlanif105
	ospf enable 1 area 0.0.0.0
```

SW2

```
ospf 1
	area 0

interface Vlanif105
	ospf enable 1 area 0.0.0.0

interface Vlanif106
	ospf enable 1 area 0.0.0.0
	ospf cost 10
```

#### 3.1.5 任务5：配置防火墙安全区域

FW1

```
firewall zone name ISP
	set priority 15
	add interface GigabitEthernet1/0/0

firewall zone name Heart
	set priority 75
	add interface Eth-Trunk0

firewall zone trust
	add interface GigabitEthernet1/0/1
	add interface GigabitEthernet1/0/1.104
```

FW2

```
firewall zone name ISP
	set priority 15
	add interface GigabitEthernet1/0/0

firewall zone name Heart
	set priority 75
	add interface Eth-Trunk0

firewall zone trust
	add interface GigabitEthernet1/0/1
	add interface GigabitEthernet1/0/1.106
```

#### 3.1.6 任务6：配置防火墙双机热备

FW1

```
security-policy
	rule name Hrp_Heart
		source-zone Heart
		source-zone local
		destination-zone Heart
		destination-zone local
		service protocol udp source-port 18514 destination-port 18514
		action permit
```

```
interface GigabitEthernet1/0/0
	vrrp vrid 1 virtual-ip 100.1.1.100 active

hrp interface Eth-Trunk 0 remote 192.168.100.2
hrp enable

interface GigabitEthernet1/0/0
	link-group 1

interface GigabitEthernet1/0/1
	link-group 1
```

FW2

```
security-policy
	rule name Hrp_Heart
		source-zone Heart
		source-zone local
		destination-zone Heart
		destination-zone local
		service protocol udp source-port 18514 destination-port 18514
		action permit
```

```
interface GigabitEthernet1/0/0
	vrrp vrid 1 virtual-ip 100.1.1.100 standby

hrp interface Eth-Trunk 0 remote 192.168.100.1
hrp enable

interface GigabitEthernet1/0/0
	link-group 1

interface GigabitEthernet1/0/1
	link-group 1
```

#### 3.1.7 任务7：配置防火墙NAT

FW1

```
security-policy
	rule name internal_nat
		source-zone trust
		destination-zone ISP
		source-address 192.168.102.0 mask 255.255.255.0
		action permit
```

```
nat address-group group1
	mode pat
	section 0 100.1.1.4 100.1.1.10

nat-policy
	rule name not_nat
		source-zone trust
		destination-zone ISP
		source-address 192.168.102.0 mask 255.255.255.0
		destination-address 10.10.0.0 mask 255.255.0.0
		action no-nat
	
	rule name internal_nat
		source-zone trust
		destination-zone ISP
		source-address 192.168.102.0 mask 255.255.255.0
		action source-nat address-group group1
```

#### 3.1.8 任务8：配置WLAN

AC1&AC2

```
ip route-static 0.0.0.0 0 10.11.103.4

capwap source interface Vlanif 103

wlan
	regulatory-domain-profile name huawei
		country-code CN
	
	ssid-profile name huawei
		ssid Huawei-ICT
	
	security-profile name huawei
		security wpa-wpa2 psk pass-phrase Huawei@123 aes-tkip
	
	vap-profile name huawei
		forward-mode direct-forward
		service-vlan vlan-id 102
		ssid-profile huawei
		security-profile huawei
	
	ap-group name huawei
		regulatory-domain-profile huawei
		vap-profile huawei wlan 1 radio all
	
	ap auth-mode mac-auth
	
	ap-id 0 ap-mac 00e0-fc04-4f90
		ap-name AP1
		ap-group huawei
	
	ap-id 1 ap-mac 00e0-fcbf-5230
		ap-name AP2
		ap-group huawei
```

```
wlan
	mobility-group name mobility
		member ip-address 10.11.103.2
		member ip-address 10.11.103.3
```

AC1

```
vrrp recover-delay 60

interface Vlanif103
	vrrp vrid 1 virtual-ip 10.11.103.1
	admin-vrrp vrid 1 
	vrrp vrid 1 priority 120
	vrrp vrid 1 preempt-mode timer delay 1800

hsb-service 0
	service-ip-port local-ip 10.11.103.2 peer-ip 10.11.103.3 local-data-port 10241 peer-data-port 10241
	service-keep-alive detect retransmit 3 interval 6

hsb-group 0
	track vrrp vrid 1 interface Vlanif103
	bind-service 0

hsb-service-type access-user hsb-group 0
hsb-service-type ap hsb-group 0

hsb-group 0
	hsb enable
```

AC2

```
vrrp recover-delay 60

interface Vlanif103
	vrrp vrid 1 virtual-ip 10.11.103.1
	admin-vrrp vrid 1

hsb-service 0
	service-ip-port local-ip 10.11.103.3 peer-ip 10.11.103.2 local-data-port 10241 peer-data-port 10241
	service-keep-alive detect retransmit 3 interval 6

hsb-group 0
	track vrrp vrid 1 interface Vlanif103
	bind-service 0

hsb-service-type access-user hsb-group 0
hsb-service-type ap hsb-group 0

hsb-group 0
	hsb enable
```

#### 3.1.9 任务9：配置QoS

SW1

```
time-range working_time 08:00 to 18:00 working-day

acl number 3000
	rule 5 permit tcp destination-port range 6881 6999 time-range working_time

interface GigabitEthernet0/0/1
	traffic-limit outbound acl 3000 cir 2048
```

```
acl number 2000                           
	rule 5 permit source 192.168.102.0 0.0.0.255

traffic classifier Internal
	if-match acl 2000

traffic behavior Internal
	remark dscp af43

traffic policy Internal
	classifier Internal behavior Internal

interface GigabitEthernet0/0/2
	traffic-policy Internal inbound

interface GigabitEthernet0/0/3
	traffic-policy Internal inbound
```

#### 3.1.10 任务10：配置网络自动化

CE6800

```
system-view immediately
	stelnet server enable

	aaa
		local-user python password irreversible-cipher Huawei@123
		local-user python level 3
		local-user python service-type ssh
		undo local-user policy security-enhance
	
	ssh user python authentication-type password
	ssh user python service-type stelnet
	
	user-interface vty 0 4
		authentication-mode aaa
		protocol inbound ssh
```

```python
import paramiko
import time

ip = "192.168.56.100"
username = "python"
password = "Huawei@123"

ssh_client = paramiko.SSHClient()
ssh_client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
ssh_client.connect(hostname=ip, username=username, password=password, look_for_keys=False)
command = ssh_client.invoke_shell()

print('successfully connected to ' + ip)

command.send("screen-length 0 temporary \n")
command.send("display current-configuration \n")
time.sleep(3)

output = command.recv(65535)
print(output.decode("ascii"))

command.close()
ssh_client.close()
```

### 3.2 分支机构网络配置
#### 3.2.1 任务1：配置IP地址

FW3

```
interface GigabitEthernet1/0/0
	ip address 200.1.1.2 255.255.255.252

interface GigabitEthernet1/0/1
	ip address 10.10.2.1 255.255.255.252

interface GigabitEthernet1/0/2
	ip address 10.10.1.1 255.255.255.252
```

AR3

```
interface GigabitEthernet0/0/0
	ip address 10.10.1.2 255.255.255.252

interface GigabitEthernet0/0/1
	ip address 10.10.3.1 255.255.255.252
```

AR4

```
interface GigabitEthernet0/0/0
	ip address 10.10.2.2 255.255.255.252

interface GigabitEthernet0/0/1
	ip address 10.10.4.1 255.255.255.252
```

SW5

```
vlan batch 3 4 5

interface GigabitEthernet0/0/1
	port link-type access
	port default vlan 3

interface GigabitEthernet0/0/2
	port link-type access
	port default vlan 4

interface GigabitEthernet0/0/3
	port link-type access
	port default vlan 5
```

```
interface Vlanif3
	ip address 10.10.3.2 255.255.255.252

interface Vlanif4
	ip address 10.10.4.2 255.255.255.252

interface Vlanif5
	ip address 10.10.5.1 255.255.255.0
```

#### 3.2.2 任务2：配置OSPF路由协议

FW3

```
ip route-static 0.0.0.0 0 200.1.1.1

ospf 1
	area 0.0.0.0
	default-route-advertise

interface GigabitEthernet1/0/1
	ospf enable 1 area 0

interface GigabitEthernet1/0/2
	ospf enable 1 area 0
```

AR3

```
ospf 1
	area 0.0.0.0

interface GigabitEthernet0/0/0
	ospf enable 1 area 0

interface GigabitEthernet0/0/1
	ospf enable 1 area 0
```

AR4

```
ospf 1
	area 0.0.0.0

interface GigabitEthernet0/0/0
	ospf enable 1 area 0

interface GigabitEthernet0/0/1
	ospf enable 1 area 0
```

SW5

```
ospf 1
	area 0.0.0.0
	silent-interface Vlanif5

interface Vlanif3
	ospf enable 1 area 0

interface Vlanif4
	ospf enable 1 area 0
	ospf cost 10

interface Vlanif5
	ospf enable 1 area 0
```

#### 3.2.3 任务3：防火墙配置

FW3

```
firewall zone trust
	add interface GigabitEthernet1/0/1
	add interface GigabitEthernet1/0/2

firewall zone untrust
	add interface GigabitEthernet1/0/0
```

```
security-policy
	rule name internal_nat
		source-zone trust
		destination-zone untrust
		source-address 10.10.5.0 mask 255.255.255.0
		action permit

nat-policy
	rule name not_nat
		source-zone trust
		destination-zone untrust
		source-address 10.10.0.0 mask 255.255.0.0
		destination-address 192.168.102.0 mask 255.255.255.0
		action no-nat
	
	rule name Easy_ip
		source-zone trust
		destination-zone untrust
		source-address 10.10.5.0 mask 255.255.255.0
		action source-nat easy-ip
```

### 3.3 ISP网络配置
#### 3.3.1 任务1：配置IP地址

AR1

```
ip ip-prefix HQ_Internet permit 100.1.1.0 24

route-policy HQ_Internet permit node 10
	if-match ip-prefix HQ_Internet

isis 1
	is-level level-2
	network-entity 10.0000.0000.0000.0001.00
	import-route direct route-policy HQ_Internet 

interface GigabitEthernet0/0/0
	isis enable 1
	isis authentication-mode simple cipher Huawei@123

interface LoopBack0
	isis enable 1
```

AR2

```
interface GigabitEthernet0/0/0
	ip address 12.1.1.2 255.255.255.252 

interface GigabitEthernet0/0/1
	ip address 200.1.1.1 255.255.255.0 

interface LoopBack0
	ip address 2.2.2.2 255.255.255.0 
```

#### 3.3.2 任务2：配置ISIS路由协议

AR1

```
ip ip-prefix HQ_Internet permit 100.1.1.0 24

route-policy HQ_Internet permit node 10
	if-match ip-prefix HQ_Internet

isis 1
	is-level level-2
	network-entity 10.0000.0000.0000.0001.00
	import-route direct route-policy HQ_Internet 

interface GigabitEthernet0/0/0
	isis enable 1
	isis authentication-mode simple cipher Huawei@123

interface LoopBack0
	isis enable 1
```

AR2

```
ip ip-prefix BR_Internet permit 200.1.1.0 24

route-policy BR_Internet permit node 10
	if-match ip-prefix HQ_Internet

isis 1
	is-level level-2
	network-entity 10.0000.0000.0000.0002.00
	import-route direct route-policy BR_Internet 

interface GigabitEthernet0/0/0
	isis enable 1
	isis authentication-mode simple cipher Huawei@123

interface LoopBack0
	isis enable 1
```

### 3.4总部与分支机构通信配置
#### 3.4.1 任务1：配置IPsec VPN

FW1

```
acl number 3000
	rule 5 permit ip source 192.168.102.0 0.0.0.255 destination 10.10.0.0 0.0.255.255

ike proposal 1
	 encryption-algorithm aes-256
	 dh group14
	 authentication-algorithm sha2-256
	 authentication-method pre-share

ike peer  pub1
	pre-shared-key Huawei@123
	ike-proposal 1

ipsec proposal tran1
	esp authentication-algorithm sha2-256
	esp encryption-algorithm aes-256

ipsec policy-template hq_temp 10
	security acl 3000
	ike-peer pub1
	proposal tran1

ipsec policy mymap 10 isakmp template hq_temp

interface GigabitEthernet1/0/0
	ipsec policy mymap
```

```
security-policy
	rule name IPsec
		source-zone local
		source-zone ISP
		destination-zone local
		destination-zone ISP
		source-address 100.1.1.0 mask 255.255.255.0
		source-address 200.1.1.2 mask 255.255.255.255
		destination-address 100.1.1.0 mask 255.255.255.0
		destination-address 200.1.1.2 mask 255.255.255.255
		service esp
		service protocol udp source-port 500 destination-port 500
		action permit
	
	rule name User_IPsec
		source-zone ISP
		source-zone trust
		destination-zone ISP
		destination-zone trust
		source-address 10.10.0.0 mask 255.255.0.0
		source-address 192.168.102.0 mask 255.255.255.0
		destination-address 10.10.0.0 mask 255.255.0.0
		destination-address 192.168.102.0 mask 255.255.255.0
		action permit 
```

FW3

```
acl number 3000
	rule 5 permit ip source 10.10.0.0 0.0.255.255 destination 192.168.102.0 0.0.0.255

ike proposal 1
	 encryption-algorithm aes-256
	 dh group14
	 authentication-algorithm sha2-256
	 authentication-method pre-share

ike peer pub1
	pre-shared-key Huawei@123
	ike-proposal 1
	remote-address 100.1.1.100

ipsec proposal tran1
	esp authentication-algorithm sha2-256
	esp encryption-algorithm aes-256

ipsec policy mymap 10 isakmp
	security acl 3000
	ike-peer pub1
	proposal tran1

interface GigabitEthernet 1/0/0
	ipsec policy mymap
```

```
security-policy
	rule name IPsec
		source-zone local
		source-zone untrust
		destination-zone local
		destination-zone untrust
		source-address 100.1.1.0 mask 255.255.255.0
		source-address 200.1.1.2 mask 255.255.255.255
		destination-address 100.1.1.0 mask 255.255.255.0
		destination-address 200.1.1.2 mask 255.255.255.255
		service esp
		service protocol udp source-port 500 destination-port 500
		action permit
	
	rule name User_IPsec
		source-zone trust
		source-zone untrust
		destination-zone trust                  
		destination-zone untrust                
		source-address 10.10.0.0 mask 255.255.0.0
		destination-address 192.168.102.0 mask 255.255.255.0
		action permit  
```
