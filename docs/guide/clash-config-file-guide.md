---
title: Clash配置文件怎么使用？本地 YAML 导入与结构入门
description: 拆解 Clash YAML 配置文件的 proxies、proxy-groups 与 rules 三大核心区块，讲解安全导入与本地修改注意事项。
date: 2026-12-21
---

# Clash配置文件怎么使用？本地 YAML 导入与结构入门

绝大多数用户刚开始接触 Clash 时，只是机械地复制一条订阅链接贴进客户端，只要绿灯亮了就不敢再碰里面任何一行文字。但当你遇到“某个小众开发网站不走代理”、“公司内网域名被误判走了海外节点”、“想单独把 ChatGPT 固定到美国节点”或者“YAML 报错提示第 42 行缩进不对”时，如果看不懂配置文件的基本结构，就只能反复重装软件或到处求人。

其实 Clash 和 Mihomo 使用的 YAML 配置文件远没有想象中神秘。只要花十分钟理解 `proxies`、`proxy-groups`、`rules` 以及基础的 `dns`、`tun`、`mixed-port` 字段含义，再掌握正确的 **Merge / Script 覆写思路**，你就能在不破坏机场自动更新的前提下，把网络分流打理得既稳定又干净。本文由 **Clash机场选择指南**（2027clashjichang.blog）撰写，带你从零拆解一份标准配置文件。

## 一、YAML 语法的三条铁律

在看具体字段之前，先记住 YAML 格式最容易踩坑的三条语法规则。很多时候客户端报 `yaml parse error`，并不是你的规则逻辑写错了，而是不小心触碰了缩进或标点陷阱。

1. **严禁使用 Tab 键缩进，必须统一用空格**：YAML 依靠每行开头的空格数量来表达层级关系，通常每一级使用 **2 个空格**。如果在某一行混入了一个 Tab 制表符，哪怕肉眼看起来对齐了，内核也会直接拒绝解析。
2. **冒号后面必须留一个空格**：在键值对写法中，比如 `mode: rule`、`port: 7890`，英文冒号 `:` 与后面的值之间必须有一个半角空格。如果写成了 `mode:rule`，解析器会把它当成一整个普通字符串。
3. **包含特殊字符的节点名务必加引号**：节点名称里如果出现冒号、井号、方括号、百分号或竖线等符号（不少机场喜欢用 `[香港]`、`1.5x | IEPL` 之类命名），在手工编写引用时必须用英文双引号或单引号包裹起来，否则会被 YAML 误认作注释或数组边界。

此外，YAML 中以 `#` 开头的内容是注释，内核会直接忽略；中划线加空格 `- ` 代表列表中的一项。如果你打算手动编辑本地文件，强烈建议使用 VS Code、Notepad++ 等专业编辑器，并开启“显示空白字符”和 YAML 语法高亮。

## 二、一份完整配置的核心区块拆解

打开任意一份标准的 Mihomo / Clash 配置文件，你会发现它通常由顶层运行参数和四个功能区块构成：网络监听与运行参数、`dns` 解析段、`proxies` 节点段、`proxy-groups` 策略组段以及 `rules` 分流规则段。

```yaml
mixed-port: 7890
allow-lan: false
bind-address: 127.0.0.1
mode: rule
log-level: info
external-controller: 127.0.0.1:9090
ipv6: false

tun:
  enable: false
  stack: system
  auto-route: true
  auto-detect-interface: true
  dns-hijack:
    - any:53

dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "localhost.ptlogin2.qq.com"

proxies:
  - name: "HK-示例-01"
    type: vless
    server: hk.example.com
    port: 443
    uuid: 11111111-1111-1111-1111-111111111111
    network: tcp
    tls: true
    servername: example.com
    client-fingerprint: chrome

  - name: "US-示例-01"
    type: hysteria2
    server: us.example.com
    port: 443
    password: example-password
    sni: us.example.com

proxy-groups:
  - name: "PROXY"
    type: select
    proxies:
      - "Auto"
      - "HK-示例-01"
      - "US-示例-01"
      - "DIRECT"

  - name: "AI"
    type: select
    proxies:
      - "US-示例-01"

  - name: "Auto"
    type: url-test
    url: http://www.gstatic.com/generate_204
    interval: 300
    tolerance: 50
    proxies:
      - "HK-示例-01"
      - "US-示例-01"

rules:
  - DOMAIN-SUFFIX,openai.com,AI
  - DOMAIN-SUFFIX,claude.ai,AI
  - DOMAIN-SUFFIX,local,DIRECT
  - GEOSITE,cn,DIRECT
  - GEOIP,CN,DIRECT,no-resolve
  - MATCH,PROXY
```

### 1. 顶层参数与 `mixed-port`

`mixed-port: 7890` 是最关键的本地监听端口，它意味着客户端同时在 `127.0.0.1:7890` 上接受 HTTP 代理与 SOCKS5 代理请求。当你在终端里设置 `http_proxy` 或 `all_proxy` 环境变量时，填的就是这个端口。早期配置里会分开写 `port: 7890` 和 `socks-port: 7891`，现代 Mihomo 客户端普遍统一使用 `mixed-port`，简化了端口占用排查。

`allow-lan: false` 表示只允许本机访问代理端口。如果你在办公室或咖啡厅等公共 Wi-Fi 环境下，强烈建议保持 `false`，防止同局域网的其他设备蹭用你的代理端口消耗流量。只有当你确实需要让手机或另一台电脑通过局域网借用当前电脑的代理时，才临时开启为 `true` 并配合防火墙规则使用。

`mode` 控制默认运行模式，可选值为 `rule`（规则）、`global`（全局）与 `direct`（直连），日常使用几乎都应保持为 `rule`。如果你想深入了解三种模式的差异，可以阅读 [Clash规则模式怎么设置？](/guide/rule-mode-guide)。

### 2. `proxies`：节点连接清单

`proxies` 下面列出了所有可用的远端代理服务器。每个节点都是一个列表项，必须包含唯一不重复的 `name`、协议类型 `type`（常见有 `ss`、`vmess`、`vless`、`trojan`、`hysteria2`、`tuic` 等）、服务器地址 `server`、端口 `port` 以及该协议对应的认证与传输参数（如 `uuid`、`password`、`tls`、`network`、`reality-opts` 等）。

需要特别提醒：**如果你手头使用的是老旧原版 Clash 内核，它根本不认识 `vless`、`hysteria2` 或 `tuic` 这些字段**，遇到就会在启动阶段直接报错退出。关于新旧内核差异，可查看 [Clash机场订阅兼容性问题](/guide/clash-sub-compatibility)。

### 3. `proxy-groups`：策略组调度中枢

如果说 `proxies` 是“具体有哪些车”，那 `proxy-groups` 就是“怎么派车”。常见的策略组类型有四种：

- **`select`（手动选择）**：由用户在客户端界面手动指定某一个出口，最适合对 IP 地区敏感或忌讳频繁切换地区的平台（如 ChatGPT、Claude、银行与流媒体账号）。
- **`url-test`（自动测速）**：客户端每隔 `interval` 秒向指定 `url` 发起轻量探测，并自动切换到延迟最低的节点。设置 `tolerance`（容差毫秒数，例如 `50`）可以防止延迟只差 5ms 就来回抖动切换。
- **`fallback`（故障转移）**：严格按列表顺序使用第一个可用节点；只有当它连续超时不可用时，才自动顺延切换下一个。
- **`load-balance`（负载均衡）**：按一致性哈希或轮询将连接分散到多个节点，适合多连接下载场景，但一般不建议用于需要保持登录态的 AI 或网银站点。

### 4. `rules`：自上而下的分流裁判

`rules` 决定每一条网络请求到底走哪一个策略组，或者直接 `DIRECT`（直连）/`REJECT`（拦截）。**最核心的执行原则是：从第一行开始逐行匹配，一旦命中就立刻停止，绝不会继续往下看**。

因此，写规则时一定要遵循 **“精准优先、例外在前、兜底在后”** 的顺序。把具体域名规则（如 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`）放在前面，把大范围的地理数据库规则（如 `GEOSITE,cn`、`GEOIP,CN`）放在中间，最后一行永远必须是 `MATCH,PROXY`（或你的主策略组名），用于接住前面所有未命中的请求。

| 常见规则类型 | 匹配对象 | 典型写法示例 | 常见用途 |
| --- | --- | --- | --- |
| `DOMAIN` | 完全精确的域名 | `DOMAIN,api.example.com,PROXY` | 精准分流单个子域名 |
| `DOMAIN-SUFFIX` | 域名及其全部子域名 | `DOMAIN-SUFFIX,openai.com,AI` | 整站及 API 统一分流 |
| `DOMAIN-KEYWORD` | 域名中包含的关键词 | `DOMAIN-KEYWORD,github,PROXY` | 覆盖多后缀相关域名 |
| `IP-CIDR` | 目标 IPv4 网段 | `IP-CIDR,192.168.0.0/16,DIRECT,no-resolve` | 局域网与内网直连 |
| `GEOIP` | 目标 IP 所属国家/地区 | `GEOIP,CN,DIRECT,no-resolve` | 国内 IP 直连 |
| `PROCESS-NAME` | 发起请求的本地进程名 | `PROCESS-NAME,Code.exe,PROXY` | 按应用精准分流 |
| `MATCH` | 兜底规则 | `MATCH,PROXY` | 接管剩余全部未命中流量 |

细心的你可能注意到了 `GEOIP,CN,DIRECT,no-resolve` 末尾的 `no-resolve` 参数。它的作用非常实用：如果当前请求只有域名还没有解析出 IP，加上 `no-resolve` 就不会为了判断是不是国内 IP 而强行提前做一次本地 DNS 查询，既加快了海外域名响应速度，也减少了 DNS 泄露风险。

## 三、`dns` 与 `tun` 区块的进阶作用

很多用户遇到“网页能打开但特别慢”或者“微信/企业内网突然登不上”，问题往往藏在 `dns` 和 `tun` 这两个区块里。

### 1. Fake-IP 与 Redir-Host 的差异

现代 Mihomo 配置普遍采用 `enhanced-mode: fake-ip`。简单理解，当你访问一个域名时，内核不会干等远端 DNS 返回真实 IP，而是立刻先返回一个虚拟保留地址（通常是 `198.18.0.0/16` 网段内的 IP），让浏览器马上传出数据包；同时内核把“域名 ↔ 虚拟 IP”映射记在内存里，等代理节点连接目标时直接把域名交给远端服务器去解析。这样做的好处是响应极快、几乎不受本地 DNS 污染影响。

不过 Fake-IP 也有少量副作用：部分局域网设备发现服务、校园网认证页面或内网软件不喜欢拿到 `198.18.x.x` 这样的假 IP。解决方法就是把对应域名写进 `fake-ip-filter` 列表中，让它们返回真实解析结果。

### 2. `tun` 虚拟网卡关键字段

如果你需要接管命令行工具、Docker、Git 或某些不走系统代理的桌面软件，可以在客户端界面开启 TUN 模式，其对应的 YAML 配置就是 `tun:` 段落。其中 `stack` 字段常见有 `system`、`gvisor` 和 `mixed` 三种：通常 `system` 性能开销较低，`gvisor` 在部分复杂网络或杀软环境下兼容性更好，而 `mixed` 会自动混合 TCP 使用 `system`、UDP 使用 `gvisor`。更多排错细节可参考 [Clash TUN模式是什么？](/guide/tun-mode-explained)。

## 四、本地 YAML 文件如何安全导入

当你从朋友或自己的备份里拿到一份离线 `.yaml` 文件时，在 [Clash Verge Rev](/clients/clash-verge-rev) 或 [Mihomo Party](/clients/mihomo-party) 中可以直接选择“新建本地配置”或“拖入文件导入”。导入前建议检查两件事：

第一，如果文件里带有 `external-controller: 0.0.0.0:9090` 却没有设置 `secret` 密码，赶紧改成 `127.0.0.1:9090` 并加上随机密码，避免局域网他人直接接管你的客户端 API。第二，检查文件里是否夹带了来源不明的 `proxy-providers` 或 `rule-providers` 外部链接，不要盲目运行陌生人发来的完整配置，更不要使用来历不明的 `script` 覆写脚本。

## 五、为什么绝对不要直接修改远程订阅缓存文件

这是无数新手都会犯的一个错误：在资源管理器里翻出客户端缓存文件夹，直接用记事本打开远程订阅对应的 YAML 文件，辛辛苦苦加了几十条自己的规则，结果第二天订阅自动一更新，**刚才写的所有内容被彻底覆盖清空**。

正确的工程化做法是使用客户端提供的 **Merge（合并覆写）** 或 **Script（扩展脚本）** 功能。以 Clash Verge Rev 的“全局扩展覆写配置”为例，你只需要单独维护几行增量配置，客户端每次拉取新订阅后都会自动把你的规则“垫”在机场规则前面，既享受了节点自动更新，又永远不会丢失自定义设置。

下面是一段非常实用的“前置规则覆写”示例（将特定 AI 域名与内网域名强行置顶）：

```yaml
prepend-rules:
  - DOMAIN-SUFFIX,internal.company.local,DIRECT
  - DOMAIN-SUFFIX,openai.com,PROXY
  - DOMAIN-SUFFIX,chatgpt.com,PROXY
  - DOMAIN-SUFFIX,claude.ai,PROXY
  - DOMAIN-SUFFIX,gemini.google.com,PROXY

append-rules:
  - DOMAIN-SUFFIX,example-fallback.org,DIRECT
```

使用 `prepend-rules` 时要留意一个常见陷阱：目标策略组名（如上面写的 `PROXY` 或 `AI`）**必须与机场订阅里实际存在的策略组名称大小写完全一致**。如果某家机场的主策略组叫 `节点选择` 而不是 `PROXY`，写成 `PROXY` 就会直接报错 `proxy group not found`。导入新机场（例如查阅 [EdgeNova 等支持说明](/airports/edgenova)）时，最好先看一眼代理页面顶部的策略组真实名称再写覆写。

## 六、Script 扩展脚本与 Merge 合并覆写的进阶取舍

当你已经熟悉了 `prepend-rules` 这类简单的 Merge 覆写之后，很快会遇到它的能力边界：例如机场里有两个名字不固定的策略组（有的叫 `节点选择`，有的叫 `PROXY`），或者你想按正则表达式自动把所有包含 `美国|US|新加坡|SG` 的节点归到一个自建 `AI` 分组里。这时就轮到客户端的 **Script（扩展脚本，通常为 JavaScript `main(config)` 函数）** 登场。

两者的核心差异可以这样理解：

| 对比维度 | Merge（YAML 合并覆写） | Script（JS 扩展脚本） |
| --- | --- | --- |
| **学习门槛** | 低，只需懂 YAML 缩进与列表语法 | 中，需了解基础 JS 对象与数组操作 |
| **适用场景** | 改端口、加几条置顶规则、补 `fake-ip-filter` | 动态正则筛选节点、跨机场通用自动建组、条件判断 |
| **排错难度** | 极低，报错直接指向行号 | 中等，需查看客户端脚本日志 |
| **维护成本** | 几乎为零，适合大多数日常用户 | 换机场时复用率极高，但需自己维护脚本逻辑 |

在使用 Script 覆写时，请严守一条安全铁律：**绝不直接复制来历不明的第三方“一键神级脚本”运行**。虽然客户端通常在受限环境中执行配置脚本，但恶意脚本完全可以悄悄往你的 `rules` 里塞入指向不明代理或钓鱼 DNS 的规则，或者篡改 `external-controller` 监听范围。自己写或只用极简可读的几十行脚本，才是最稳妥的做法。

另外，当 Merge 和 Script 同时启用时，要注意它们在客户端里的 **执行先后顺序**（不同客户端如 Clash Verge Rev 与 Mihomo Party 的流水线顺序略有差异，通常在界面中有明确标签提示）。如果发现改了 Merge 没生效，检查是不是后面的 Script 把同一个键重新覆盖掉了。

## 七、典型场景配置文件改写演练

下面结合三个最常见的真实办公场景，说明应该在配置文件的哪一处动手、以及改完怎么验证：

### 场景一：办公电脑既要访问公司内网域名，又要正常使用海外 AI 工具

假设公司内网域名是 `git.internal.corp` 与 `wiki.internal.corp`，网段是 `10.20.0.0/16`，同时你在日常使用 ChatGPT 和 Claude。此时只需要在 Merge 中做三件事：第一，在 `prepend-rules` 顶部写入内网域名与网段直连；第二，把 AI 相关域名写入并指向独立的 `AI`（手动固定美/日/新/台）策略组；第三，在 `dns.fake-ip-filter` 里补充 `*.internal.corp`，防止内网认证软件拿到 `198.18.x.x` 虚拟地址后报错。

### 场景二：笔记本电脑在家里用 7890 端口，想同时开两个不同配置测试

偶尔排查某个机场节点质量时，你可能会临时打开第二个测试工具，结果立刻报错端口冲突。此时只需在备用配置或客户端设置里把 `mixed-port` 改成 `7897`，把 `external-controller` 改成 `127.0.0.1:9097`，两套内核就能在同一台机器上和平共存（测试完记得关闭多余的一个，避免争抢系统代理设置）。

### 场景三：发现 `proxy-providers` 远程节点集一直加载为空

部分大型或定制化配置不在主 YAML 里直接写死 `proxies`，而是使用 `proxy-providers` 引用外部链接。如果你在日志里看到 `provider XXX update failed`，说明客户端无法从那个子链接拉取节点。排查顺序是：先确认 `path` 路径有读写权限、没有包含非法字符；再检查 `health-check.url` 是否可达；最后确认 `interval` 间隔不要设得过短，避免被托管站限流返回 `429`。

## 八、排查配置文件故障的实用思路

当你修改完 Merge 或导入本地 YAML 后发现客户端启动失败，可以按以下三步快速定位：

1. **打开客户端日志（Logs）**：把日志级别临时切换到 `info` 或 `debug`，点击应用配置，看最后几行红字报错。报错信息通常会精准给出问题所在的行号和字段名（比如 `cannot unmarshal string into Go value of type []string` 说明该用列表的地方写成了单行字符串）。
2. **二分法屏蔽自定义覆写**：先暂时关闭所有 Merge 和扩展脚本，只留原始机场订阅看能不能正常启动。如果原始订阅一切正常，问题就百分之百出在你自己写的覆写片段里。
3. **核对端口冲突**：如果日志提示 `bind: address already in use`，说明 `7890` 或 `9090` 端口正被另一个后台进程（例如残留的旧 Clash 或其他代理工具）占用。只需重启电脑结束残留进程，或在设置里把 `mixed-port` 改为 `7897` 之类空闲端口即可。

## 七、常见疑问（FAQ）

**问：我自己写的 `rules` 为什么一直不生效，好像被机场规则抢先了？**
检查你是不是把自定义规则写进了 `append-rules`（追加到末尾）。因为机场规则最后一行通常有 `MATCH,PROXY` 兜底，写在 `MATCH` 后面的任何规则永远不可能被执行到！自定义优先规则必须放在 `prepend-rules` 里。

**问：本地配置导入后，还需要定期手动更新吗？**
如果你导入的是纯离线静态 YAML，节点 IP 一旦变化就必须重新获取新文件；因此对大多数机场用户来说，仍然推荐优先使用远程订阅 URL + 本地 Merge 覆写的组合，兼顾动态更新与个性化分流。

**问：可以在一个 YAML 文件里写多个 `rules:` 段落吗？**
不可以。YAML 中同一个层级如果出现两个重名的键（例如两个 `rules:`），后面的键会直接覆盖前面的键，甚至触发解析器报错。所有规则必须统一合并到同一个 `rules:` 列表下。

**问：`geosite` 和 `geoip` 数据库更新失败会影响配置文件解析吗？**
如果配置文件引用了 `GEOSITE,cn` 但本地缺失对应的 `geosite.dat` 文件，客户端在启动时可能会尝试自动下载；若下载失败则会报错或回退。日常遇到此类问题可在客户端设置中检查 Geo 数据库更新源，或参阅 [Clash配置文件解析失败怎么办？](/guide/clash-yaml-parse-error)。

## 八、延伸阅读

- [Clash订阅链接怎么导入？](/guide/import-subscription)
- [Clash配置文件解析失败怎么办？](/guide/clash-yaml-parse-error)
- [Clash节点怎么切换？](/guide/clash-switch-nodes)
- [Clash机场订阅兼容性问题](/guide/clash-sub-compatibility)
- [Clash配置文件如何备份？](/guide/clash-config-backup)
