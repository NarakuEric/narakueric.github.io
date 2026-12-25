---
title: 基于 LDP 的 VPLS 实验
description: 配置部署MPLS以及MPLS LDP，PE之间建立MPLS LDP； PE之间配置MPLS L2VPN，并创建VSI，指定信令为LDP； PE上将VSI域AC接口关联，并在PE上配置L2VPN业务接入。
pubDate: 2026-05-20
category: 华为 Datacom 实验
tags: [实验笔记, 华为, VLAN, MPLS, LDP, VPLS]
type: note
noteKind: experiment
series: Huawei-Datacom/Experiment
source: "https://github.com/NarakuEric/narakueric.github.io/blob/main/src/content/posts/obsidian/基于ldp的vpls.md"
---

在骨干网PE之间部署IGP协议实现互通；
在骨干网上配置部署MPLS以及MPLS LDP，PE之间建立MPLS LDP；
PE之间配置MPLS L2VPN，并创建VSI，指定信令为LDP；
PE上将VSI域AC接口关联，并在PE上配置L2VPN业务接入。
测试站点之间互访通信。

PE_NE1

```
interface GigabitEthernet0/7/0
	ip address 10.1.12.1 255.255.255.0

interface GigabitEthernet0/7/1.10
	vlan-type dot1q 10

interface LoopBack0
	ip address 1.1.1.1 255.255.255.255
```

```
isis 1
	is-level level-2
	cost-style wide
	network-entity 49.0001.0010.0100.1001.00
	is-name PE_NE-1

interface GigabitEthernet0/7/0
	isis enable 1

interface LoopBack0
	isis enable 1
```

```
mpls lsr-id 1.1.1.1
mpls
mpls ldp

interface GigabitEthernet0/7/0
	mpls
	mpls ldp

mpls ldp remote-peer PE3
	remote-ip 3.3.3.3
```

```
mpls l2vpn
vsi Site_1
	pwsignal ldp
		vsi-id 2
		peer 3.3.3.3

interface GigabitEthernet0/7/1.10
	vlan-type dot1q 10
	l2 binding vsi Site_1
```

P_NE2

```
interface GigabitEthernet0/7/0
	ip address 10.1.12.2 255.255.255.0

interface GigabitEthernet0/7/1
	ip address 10.1.23.2 255.255.255.0

interface LoopBack0
	ip address 2.2.2.2 255.255.255.255

```

```
isis 1
	is-level level-2
	cost-style wide
	network-entity 49.0001.0020.0200.2002.00
	is-name P_NE-2

interface GigabitEthernet0/7/0
	isis enable 1

interface GigabitEthernet0/7/1
	isis enable 1

interface LoopBack0
	isis enable 1
```

```
mpls lsr-id 2.2.2.2
mpls
mpls ldp

interface GigabitEthernet0/7/0
	mpls
	mpls ldp

interface GigabitEthernet0/7/1
	mpls
	mpls ldp
```

PE_NE3

```
interface GigabitEthernet0/7/0
	ip address 10.1.23.1 255.255.255.0

interface GigabitEthernet0/7/1.20
	vlan-type dot1q 20

interface LoopBack0
	ip address 3.3.3.3 255.255.255.255
```

```
isis 1
	is-level level-2
	cost-style wide
	network-entity 49.0001.0030.0300.3003.00
	is-name PE_NE-3

interface GigabitEthernet0/7/0
	isis enable 1

interface LoopBack0
	isis enable 1
```

```
mpls lsr-id 3.3.3.3
mpls
mpls ldp

interface GigabitEthernet0/7/0
	mpls
	mpls ldp

mpls ldp remote-peer PE1
 remote-ip 1.1.1.1
```

```
mpls l2vpn
vsi Site_2
	pwsignal ldp
		vsi-id 2
		peer 1.1.1.1

interface GigabitEthernet0/7/1.10
	vlan-type dot1q 10
	l2 binding vsi Site_2
```


Site1_SW1

```

```


Site2_SW1

```

```
