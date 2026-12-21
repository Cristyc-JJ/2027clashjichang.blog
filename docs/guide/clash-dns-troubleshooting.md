---
title: Clash DNS异常怎么排查？Fake-IP、缓存刷新与局域网绕过
description: 解决开启 Clash 后域名无法解析、国内站点跳错地区或局域网设备/NAS 无法访问的 DNS 常见故障。
date: 2026-12-21
---

# Clash DNS异常怎么排查？Fake-IP、缓存刷新与局域网绕过

在所有 Clash 疑难杂症里，DNS 故障是最“诡异”的一类：它既不像端口冲突那样直接弹窗拒绝，也不像订阅到期那样全红报错，而是表现为各种令人摸不着头脑的偏科症状——比如网页打开一半图片裂开、国内视频网站误判你在海外导致版权受限、微信语音偶尔断线、NAS 或公司内网域名突然打不开、甚至刚刚改过服务器 hosts 却死活不生效。

**Clash机场选择指南**（2027clashjichang.blog）在这篇文章里用最通俗的语言拆解 Clash/Mihomo 的 DNS 工作机制（特别是 `Fake-IP` 与 `Redir-Host` 的本质区别），并给出从缓存刷新、局域网绕过（`192.168.0.0/16`、`10.0.0.0/8`）到分平台排错与 DNS 泄漏自检的完整指南。

## 一、先对号入座：你的症状是不是 DNS 故障

开启 Clash 后遇到以下任何一种情况，都可以优先怀疑 DNS 配置或缓存问题：

| 故障症状 | 典型 DNS 根因 | 优先修复章节 |
| --- | --- | --- |
| 浏览器报 `ERR_NAME_NOT_RESOLVED` 或日志大量 `no such host` | 上游 DNS 无法直连，或开启 TUN 后 DNS 请求未正确放行 | 第三章 |
| ping 任意域名都返回 `198.18.0.x` 或 `198.18.x.x` | 处于 Fake-IP 模式（本身正常），但干扰了部分依赖真实 IP 的软件 | 第二章、第四章 |
| 家里 NAS、路由器后台、打印机或公司内网域名无法访问 | 内网域名/私网网段未被加入 `fake-ip-filter` 或绕过列表 | 第四章 |
| 国内网站（B 站/网易云/银行/购物）变慢或提示地区异常 | 国内域名错误走了境外 DNS 或远端解析，被分配到了海外 CDN | 第三章、第五章 |
| 已经修改了系统 `hosts` 文件，但浏览器始终连旧 IP | Clash Fake-IP 或浏览器 DoH 缓存绕过了本地 hosts | 第四章 |
| 微信/钉钉/飞书部分功能异常，或游戏联机/P2P 无法打洞 | `stun`、局域网广播或特定国内域名被返回了 Fake-IP | 第四章 |
| 节点全部超时，日志提示节点域名解析死锁 | `proxy-server-nameserver` / `default-nameserver` 误走代理 | 第三章 |

## 二、3 分钟看懂 Fake-IP：它为什么会引发“奇怪问题”

想要彻底治好 DNS 故障，只需要理解 **Fake-IP（假 IP 模式）** 到底干了什么。

传统 `Redir-Host` 模式下，浏览器请求一个域名，Clash 必须先向 DNS 服务器问出真实的公网 IP，再决定走直连还是走代理，容易产生 DNS 污染和额外延迟。而现代 Mihomo 内核默认的 **Fake-IP 模式** 更聪明：
1. 当你的浏览器询问 `google.com` 的 IP 时，Clash **不等远端 DNS 回复**，直接瞬间伪造一个专属保留地址段（默认 `198.18.0.1/16`）里的假 IP（比如 `198.18.0.23`）塞回给操作系统；
2. 同时 Clash 在自己的内存映射表里记下一笔：`198.18.0.23 = google.com`；
3. 当操作系统把数据包发往 `198.18.0.23` 并被 TUN 虚拟网卡截获时，Clash 一查表就知道真正的目标域名是 `google.com`，于是精准按域名规则分流——该直连的直连，该走代理的把域名交给远端节点去解析。

**这套机制速度极快、防污染能力极强，但它有两个天然副作用**：
- **副作用 A**：部分软件（如局域网发现、游戏反作弊、企业内网 VPN、某些开发调试工具、甚至 `ping` 检测脚本）不希望拿到 `198.18.0.x` 这种假 IP，拿到假 IP 就会直接罢工或判断错网络环境。
- **副作用 B**：如果你的 DNS 分流规则没写好，客户端在关闭 Fake-IP 后，操作系统或浏览器里可能还残留着刚才缓存下来的 `198.18.0.x` 记录，导致“关了 Clash 反而一瞬打不开刚才的网页”。

## 三、修复 DNS 死锁、污染与国内站点跳错地区

### 1. 理解 Mihomo DNS 的三个核心字段

排查 DNS 配置时，不需要背下整份文档，只需重点盯紧 `dns:` 区块里的三个关键角色：

| 字段名称 | 作用对象 | 应该填什么类型的 DNS | 常见翻车写法 |
| --- | --- | --- | --- |
| `default-nameserver` | 用于解析 DoH/DoT DNS 服务器本身的域名 | **必须是纯 IP** 的国内可直连 DNS（如 `223.5.5.5`、`119.29.29.29`） | 填入域名或境外被墙 IP，导致启动即死锁 |
| `proxy-server-nameserver` | 专门用于解析机场**节点服务器域名** | 国内稳定直连 DNS（如 `223.5.5.5`、`https://doh.pub/dns-query`） | 留空且 `nameserver` 全部设成了境外 DNS |
| `nameserver` / `fallback` | 解析普通日常访问域名 | 国内走阿里/腾讯 DoH，境外走规则匹配或 DoH/DoT 分流 | 全部填境外 DNS 且无国内分流，导致国内 CDN 绕远 |

很多用户在网上抄了一份“终极防泄漏 DNS 配置”，结果抄完之后节点全部超时，就是因为把 `proxy-server-nameserver` 和 `default-nameserver` 搞成了纯境外 DNS——客户端想连节点却解析不出节点地址，想问境外 DNS 又必须先连上节点，当场陷入死锁。

### 2. 国内网站跳错地区 / 加载极慢怎么修

如果你发现打开淘宝、B 站或国内视频网站特别慢，或者 CDN 把你分配到了香港/美国节点，通常是 DNS 的 `nameserver-policy` 或 `fallback` 分流把国内域名误交给了境外 DNS 解析。

修复思路非常简单：
1. 在客户端配置检查中，确保 `nameserver-policy` 对 `geosite:cn,private` 明确指定使用国内公共 DNS（如 `https://dns.alidns.com/dns-query` 或 `https://doh.pub/dns-query`）；
2. 确认客户端的 **GeoSite / GeoIP 数据库** 是最新且完整的，没有因为下载失败而变成空文件；
3. 如果你只是普通用户，**不要轻易手动覆写机场已经调试好的 DNS 区块**。在 [Clash Verge Rev](/clients/clash-verge-rev) 或 [Mihomo Party](/clients/mihomo-party) 里，把 DNS 覆写开关关掉、恢复机场默认 DNS，往往比自己拼凑一大段规则更稳定。

### 3. 开启 `respect-rules` 的注意事项

在 Mihomo 内核中，如果配置了 `respect-rules: true`，DNS 查询会严格按照你的分流规则决定是否走代理。这能显著减少 DNS 泄漏，但前提是你**必须同时配置好 `proxy-server-nameserver`**，否则解析节点域名自身时同样容易引发循环依赖。对于不熟悉 YAML 细节的用户，建议先了解 [Mihomo 内核指南](/guide/mihomo-core-guide) 与 [Clash 配置文件解析排错](/guide/clash-yaml-parse-error)。

## 四、局域网绕过（`192.168.0.0/16`、`10.0.0.0/8`）与 `fake-ip-filter`

这是办公族、NAS 玩家和开发者遇到频率最高的 DNS 痛点：开了 Clash 之后，家里群晖/威联通 NAS 的域名、路由器后台 `192.168.1.1`、公司 GitLab 内网域名、Windows 共享文件夹或打印机突然全失联了。

### 1. 标准局域网/私网绕过网段

无论是系统代理的“绕过列表（Bypass / ProxyOverride）”，还是 TUN 模式的 `route-exclude-address`，建议完整包含以下常见私网与保留地址段：

- `127.0.0.0/8`（本地回环）
- `10.0.0.0/8`（常见企业大型内网、Docker/K8s 部分网段）
- `172.16.0.0/12`（Docker 默认桥接网段、部分公司 VPN 网段）
- `192.168.0.0/16`（绝大多数家用路由器与办公局域网）
- `100.64.0.0/10`（Tailscale、运营商 CGNAT 内网地址段）
- `169.254.0.0/16`（链路本地地址）
- `::1/128` 与 `fe80::/10`（IPv6 本地与链路本地地址）

### 2. 配置 `fake-ip-filter` 放行关键域名

当某些域名必须拿到**真实 IP**（而不是 `198.18.0.x`）才能正常工作时，应当把它们加入 `dns.fake-ip-filter` 列表。典型的必须放行项包括：
- 局域网后缀：`*.lan`、`*.local`、`*.home.arpa`、`*.localdomain`
- 路由器与本地服务：`localhost.ptlogin2.qq.com`、`router.asus.com`、`miwifi.com`
- NTP 时间同步域名：`time.*.com`、`pool.ntp.org`、`time.*.gov`、`ntp.*.com`（防止系统校时也拿到假 IP 导致 TLS 全面崩溃！）
- 微软联网检测域名：`*.msftconnecttest.com`、`*.msftncsi.com`（否则 Windows 任务栏网络图标会一直显示“无 Internet 地球图标”）
- 游戏与音视频 STUN 域名：`stun.*.*`、`*.xboxlive.com`、`*.srv.nintendo.net`
- 公司私有内网域名：例如 `*.internal.company.com`

下面是一段规范的精简 YAML 参考片段（可放进客户端覆写中按需合并，注意缩进必须使用空格而非 Tab）：

```yaml
dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "*.msftconnecttest.com"
    - "*.msftncsi.com"
    - "pool.ntp.org"
    - "time.*.com"
    - "localhost.ptlogin2.qq.com"
```

如果你需要把公司内网域名彻底绕过代理，别忘了同时在 `rules:` 顶部加入对应的 `DOMAIN-SUFFIX,company.com,DIRECT` 与 `IP-CIDR,10.0.0.0/8,DIRECT,no-resolve`。

## 五、分平台刷新 DNS 缓存与排查命令

很多时候你已经改对了配置，但因为操作系统或浏览器把旧的错误解析（比如残留的 `198.18.0.x`）死死缓存了 10 到 30 分钟，症状看起来就像“怎么改都没用”。修改 DNS 设置后，务必按对应平台强制刷新一次缓存。

### Windows 10 / 11

```powershell
# 1. 刷新 Windows 系统 DNS 缓存
ipconfig /flushdns

# 2. 对比指定国内 DNS 解析结果 vs 系统当前默认解析结果
Resolve-DnsName www.baidu.com
Resolve-DnsName www.baidu.com -Server 223.5.5.5
```

**Windows 额外暗坑**：如果 Chrome/Edge 依然解析异常，在地址栏打开 `chrome://net-internals/#dns`（或 Edge 对应地址），点击 **Clear host cache** 按钮清理浏览器内置 DNS 缓存。另外，如果你的电脑装有 Docker Desktop、VMware、VirtualBox 或 WSL2，多张虚拟网卡的 DNS 优先级可能会互相干扰。

### macOS

```bash
# macOS 刷新 DNS 缓存（适用较新 macOS 版本）
sudo dscacheutil -flushcache
sudo killall -HUP mDNSResponder

# 查看系统当前正在生效的所有 DNS 解析器配置
scutil --dns | head -n 40
```

**macOS 额外暗坑**：部分用户曾在“系统设置 → 网络 → DNS”里手动写死了海外 DNS 或老旧软路由地址，结果在切换不同 Wi-Fi 时经常忘记删掉。建议把本地物理网卡的 DNS 改回“自动（由路由器 DHCP 分配）”或常规国内公共 DNS，避免与 Clash 冲突。

### Android

- 最简单有效的刷新 DNS 缓存方式：开关一次**飞行模式**（保持 5 到 10 秒）。
- 检查系统设置里的 **“私人 DNS（Private DNS）”**：如果手动填了第三方 DoT 地址而该地址被当前网络屏蔽，会导致开关 Clash 时域名解析极度不稳定。建议设为“关闭”或“自动”，把 DNS 分流全权交给 [FlClash](/clients/flclash) 或 [Clash Meta Android](/clients/clash-meta-android)。

### iOS / iPadOS

- 同样可以通过开关一次飞行模式快速清空 DNS 缓存。
- 在 [Shadowrocket](/clients/shadowrocket)、[Stash](/clients/stash) 或 [ClashMi](/clients/clashmi) 中，留意是否开启了与当前网络冲突的 DNS-over-HTTPS；如果在公司或校园 Wi-Fi 下 DoH 端口受阻，可尝试切回传统 UDP 53 公共 DNS 对比。

## 六、如何检测 DNS 泄漏与双重代理 DNS 冲突

如果你非常在意隐私或经常访问对区域敏感的 AI/流媒体服务，可以按以下方式排查：
1. 开启 Clash 规则模式后，检查海外目标域名（如 `openai.com`、`claude.ai`）在“连接”面板里是否确实通过域名匹配到了代理节点，而非被本地解析成错误 IP。
2. 警惕 **软路由（OpenClash）+ 电脑客户端双重 Fake-IP** 的套娃结构：如果你的主/旁路由已经在跑 [OpenClash](/clients/openclash)，那么电脑端如果又同时开启 TUN Fake-IP，就很容易出现“你返回我一个 `198.18.0.x`，我再把你的节点域名解析成 `198.18.0.y`”的灾难。建议二选一，或将其中一层设为固定白名单/直连。
3. 开启系统 **IPv6** 时的 DNS 漏出：部分宽带会自动给设备下发运营商的 IPv6 DNS 服务器，即使 Clash 接管了 IPv4 DNS，某些应用依然可能悄悄顺着 IPv6 DNS 问到被污染的记录。若不需要原生 IPv6，可在 Clash 客户端里关闭 IPv6 或确保 DNS 接管同时覆盖 IPv6 流量。

## 七、常见问答（FAQ）

**问：我在终端里 `ping www.google.com` 显示 IP 是 `198.18.0.4`，是不是中病毒或被劫持了？**
答：完全不是！`198.18.0.0/16` 是国际标准专门划给基准测试的保留网段，Mihomo/Clash 的 **Fake-IP 模式** 正是借用了这段地址作为域名映射占位符。这恰恰说明 Clash 的 Fake-IP 正在正常工作。

**问：每次关闭 Clash 之后，微信或某些软件要过几分钟才能恢复联网，怎么办？**
答：这就是操作系统或软件里缓存了未过期的 `198.18.0.x` 记录所致。正常退出客户端后等待几秒，或者执行一次 `ipconfig /flushdns`（macOS 用 `killall -HUP mDNSResponder`）即可瞬间恢复。

**问：只开“系统代理”不打开“TUN 模式”，DNS 还会受 Clash 影响吗？**
答：普通浏览器在系统代理模式下通常会直接把“域名”发给 `127.0.0.1:7890`（由 Clash 内核远程处理），一般不走本机 Fake-IP；但如果你的浏览器开了 DoH 或软件不走系统代理，就会绕过 Clash 直接用本地 DNS 解析。

**问：我把 `fake-ip-filter` 改了，为什么还是访问不了家里的 NAS 域名？**
答：加完 `fake-ip-filter` 只是让 DNS 返回真实内网 IP，你还需要确保：第一，系统代理绕过列表或 TUN `route-exclude-address` 包含了 `192.168.0.0/16`；第二，规则里包含了内网直连；第三，修改配置后已经刷新了 DNS 缓存并重启了对应软件。

**问：如果不想自己折腾 DNS 配置，哪种方案最省心？**
答：直接使用主流持续维护的客户端（如 [Clash Verge Rev](/clients/clash-verge-rev) 或 [FlClash](/clients/flclash)），保留机场默认下发的配置（如 [极连云](/airports/jilianyun) 或 [EdgeNova](/airports/edgenova) 等维护规范的服务商），不要随便套用网上来源不明的“魔改 DNS 覆写”。遇到其他联动故障可继续查阅 [Clash 常见问题中心](/faq/) 与 [Clash TUN无法启动怎么办？](/guide/clash-tun-failed)。

## 八、DNS 进阶故障对照：特定业务为什么“偏科”失效

在实际使用中，很多人以为 DNS 故障要么“全部打不开”，要么“完全正常”。其实因为现代应用各自拥有不同的解析策略，DNS 异常经常只表现在某一个具体场景里：

| 具体业务现象 | 背后的 DNS 技术原因 | 推荐修复方向 |
| --- | --- | --- |
| 修改了系统 `hosts` 绑定测试服务器，浏览器却依然访问公网旧地址 | Clash Fake-IP 直接截获域名返回了 `198.18.0.x`，或浏览器 DoH 跳过了本地 hosts | 在客户端配置中开启 `use-hosts: true` 或将测试域名加入 `fake-ip-filter`，同时关闭浏览器内置安全 DNS |
| 家里群晖 NAS / 打印机用 IP 能打开，用 `.local` 或主机名却打不开 | mDNS / 局域网主机名被 Clash 误当作普通公网域名送去远端解析 | 把 `*.local`、`*.lan`、`*.home.arpa` 加入 `fake-ip-filter`，并确保 `192.168.0.0/16` 在绕过网段内 |
| 手机连接公司 Wi-Fi 后，企业内部 OA / GitLab 无法解析 | 企业内网域名只能由公司内网 DNS 服务器解析，公共 DNS 返回不存在 | 将企业内网 DNS 加入 `nameserver-policy`，或在公司网络下切回系统代理模式并放行内网后缀 |
| Windows 右下角网络图标一直显示“小地球（无 Internet）” | 微软联网探测域名被 Fake-IP 或错误规则拦截，导致系统误判断网 | 把 `*.msftconnecttest.com`、`*.msftncsi.com` 放进 `fake-ip-filter` 并走 `DIRECT` |
| 联机游戏语音、远程桌面或 BT/PT 无法直连打洞 | `STUN` 探测域名返回了假 IP，导致对端无法获取真实公网映射 | 将常见 `stun.*.*`、`+.stun.*.*` 域名加入 `fake-ip-filter` 并确认 UDP 转发策略正常 |

## 九、DNS 修改与回滚的安全操作规范

每次调整 `dns:` 相关配置前，遵循下面五条操作习惯，可以有效防止“越改越乱、彻底断网”：

1. **先备份再覆写**：在客户端复制一份当前可用的配置快照（参考 [Clash配置文件怎么备份？](/guide/clash-config-backup)），确保一旦 YAML 缩进错误或 DNS 死锁，能够 3 秒切换回上一版。
2. **每次只改一个变量**：不要同时改 `enhanced-mode`、`nameserver`、`respect-rules` 和 `fake-ip-filter`。每次改完一个字段，保存、重启内核、执行 `ipconfig /flushdns` 或 `dscacheutil -flushcache` 后立即测试效果。
3. **警惕纯 IPv6 上游与国内直连冲突**：大多数家庭宽带的 IPv6 稳定性不如 IPv4，若没有明确需求，优先使用 IPv4 的 `223.5.5.5`、`119.29.29.29` 作为 `default-nameserver`，避免因 IPv6 路由抖动拖慢所有域名解析。
4. **验证时结合“连接面板”看解析结果**：在 Clash 的“连接”界面观察某个目标域名是否带着正确的规则标签和目标地址；如果看到纯 IP 请求大量走错通道，说明 DNS 嗅探（Sniffer）或域名映射可能未生效。
5. **分享配置前做好脱敏**：如果你需要请教他人帮你排查 DNS 配置，贴出 `dns:` 片段即可，**务必删除或隐藏 `proxies:` 里的节点地址、端口、UUID 以及你的公司私有内网域名**，保护自身账号与内网安全。

