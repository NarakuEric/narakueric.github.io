---
title: eNSP Pro 设备 Web 页面与 SSH 登录手册
description: eNSP Pro 设备 Web 页面与 SSH 登录手册：网络技术笔记，来自 Huawei-Datacom/Experiment。
pubDate: 2026-10-06
category: 华为 Datacom 实验
tags: [实验笔记, 华为, VLAN, SSH]
type: note
noteKind: experiment
series: Huawei-Datacom/Experiment
source: "https://github.com/NarakuEric/narakueric.github.io/blob/main/src/content/posts/obsidian/ensp-pro设备web页面-ssh登录手册.md"
---

## Topology

![Pasted image 20260513183644](/notes/images/Pasted%20image%2020260513183644.png)

VMware workstation

![Pasted image 20260513183725](/notes/images/Pasted%20image%2020260513183725.png)

![Pasted image 20260513193404](/notes/images/Pasted%20image%2020260513193404.png)

CLOUD-1

![Pasted image 20260513170847](/notes/images/Pasted%20image%2020260513170847.png)

SW1

```
return
	install feature-software WEAKEA

stelnet server enable
web-manager enable port 8443
web-manager http forward enable
web-manager server-source all-interface

interface MEth 0/0/0
	ip address 192.168.199.10 24

aaa
	local-user admin@123 password irreversible-cipher Huawei@123
	local-user admin@123 service-type ssh http
	local-user admin@123 privilege level 3
	local-aaa-user password policy administrator
		undo password alert original

ssh user admin@123
ssh user admin@123 authentication-type password
ssh user admin@123 service-type all
ssh server-source (all-interface) -i MEth0/0/0

ssh client first-time enable

user-interface vty 0 4
	authentication-mode aaa
	user privilege level 3
	idle-timeout 5 0
	protocol inbound ssh
```

CE1

```
stelnet server enable

interface MEth 0/0/0
	undo ip binding vpn-instance _management_vpn_
	ip address 192.168.199.11 24

aaa
	local-user admin@123 password irreversible-cipher Huawei@123
	local-user admin@123 service-type ssh
	local-user admin@123 privilege level 3
	local-aaa-user password policy administrator
		undo password alert original

ssh user admin@123
ssh user admin@123 authentication-type password
ssh user admin@123 service-type all
ssh server-source (all-interface) -i MEth0/0/0

ssh client first-time enable

user-interface vty 0 4
	authentication-mode aaa
	user privilege level 3
	idle-timeout 5 0
	protocol inbound ssh
```

AR1

```
return
	install feature-software WEAKEA

stelnet server enable
web-manager enable port 8443
web-manager http forward enable
web-manager server-source all-interface

interface MEth 0/0/0
	undo ip binding vpn-instance _management_vpn_ 
	ip address 192.168.199.12 24

aaa
	local-user admin@123 password irreversible-cipher Huawei@123
	local-user admin@123 service-type ssh http
	local-user admin@123 privilege level 3
	local-aaa-user password policy administrator
		undo password alert original

ssh user admin@123
ssh user admin@123 authentication-type password
ssh user admin@123 service-type all
ssh server-source (all-interface) -i MEth0/0/0

ssh client first-time enable

user-interface vty 0 20
	authentication-mode aaa
	user privilege level 3
	idle-timeout 5 0
	protocol inbound ssh
```

NE1

```
undo dcn
undo user-security-policy enable
stelnet server enable

interface Ethernet0/0/0
	undo ip binding vpn-instance __LOCAL_OAM_VPN__
	ip address 192.168.199.13 255.255.255.0

aaa
	local-user admin@123 password irreversible-cipher Huawei@123
	local-user admin@123 service-type ssh
	local-user admin@123 level 3

ssh user admin@123
ssh user admin@123 authentication-type password
ssh user admin@123 service-type all
ssh server-source (all-interface) -i Ethernet0/0/0

user-interface vty 0 4
	authentication-mode aaa
	user privilege level 3
	idle-timeout 5 0
	protocol inbound ssh
```

FW1

```
return
	install feature-software WEAKEA

stelnet server enable
web-manager enable port 8443
web-manager http forward enable
web-manager server-source all-interface

interface MEth 0/0/0
	undo ip binding vpn-instance _management_vpn_ 
	ip address 192.168.199.14 24

aaa
	local-user admin@123 password irreversible-cipher Huawei@123
	local-user admin@123 service-type ssh http
	local-user admin@123 privilege level 3
	local-aaa-user password policy administrator
		undo password alert original

ssh user admin@123
ssh user admin@123 authentication-type password
ssh user admin@123 service-type all
ssh server-source (all-interface) -i MEth0/0/0

ssh client first-time enable

user-interface vty 0 14
	authentication-mode aaa
	user privilege level 3
	idle-timeout 5 0
	protocol inbound ssh
```

AC1

```
return
	install feature-software WEAKEA

vlan 199
stelnet server enable
web-manager enable port 8443
web-manager http forward enable
web-manager server-source all-interface

interface Vlanif199
	ip address 192.168.199.15 255.255.255.0

interface GE0/0/10
	port link-type access
	port default vlan 199

aaa
	local-user admin@123 password irreversible-cipher Huawei@123
	local-user admin@123 service-type ssh http
	local-user admin@123 privilege level 3
	local-aaa-user password policy administrator
		undo password alert original

ssh user admin@123
ssh user admin@123 authentication-type password
ssh user admin@123 service-type all
ssh user admin@123 source -i Vlanif 199

ssh client first-time enable

user-interface vty 0 4
	authentication-mode aaa
	user privilege level 3
	idle-timeout 5 0
	protocol inbound ssh
```
