---
title: Clash显示已连接却无法访问怎么办？代理开关与策略组检查
description: 排查 Clash 节点测速有绿灯但浏览器依然打不开网页的 5 个常见原因与修复步骤。
date: 2026-12-21
---

# Clash显示已连接却无法访问怎么办？代理开关与策略组检查

比“节点全红 Timeout”更让人困惑的故障，是 Clash 界面一片岁月静好：状态显示“已连接”，节点测速也亮着漂亮的绿色 `65ms`，可你一打开浏览器却还是 `ERR_CONNECTION_REFUSED`、`ERR_PROXY_CONNECTION_FAILED` 或者无限转圈打不开任何海外网页。

这背后的核心逻辑其实非常简单：**测速绿灯只证明“Clash 内核本身”能够连上远端节点，并不证明“你的浏览器和系统软件”真的把流量交给了 Clash 内核！** 在 **Clash机场选择指南**（2027clashjichang.blog）整理的排查工单里，这类“假连通”故障几乎都能归结为系统代理开关、端口错位、策略组误选、浏览器插件抢占以及 DNS/TUN 分流异常这 5 个环节。

## 一、快速分流表：看懂浏览器报错代码

浏览器已经非常诚实地告诉你流量卡在了哪一段。先对照下面这张表，瞬间缩小范围：

| 浏览器报错信息 | 流量卡住的位置 | 最可能原因 | 优先排查动作 |
| --- | --- | --- | --- |
| `ERR_PROXY_CONNECTION_FAILED` | 浏览器 → 本地 Clash 端口 | 系统代理指向了错误的端口，或 Clash 核心已退出 | 核对 7890/7897 端口与系统代理开关 |
| `ERR_CONNECTION_TIMED_OUT` | 流量绕过了 Clash 直接出网 | 系统代理根本没开启、浏览器扩展覆盖了代理、走成了直连 | 检查系统代理与浏览器代理插件 |
| `ERR_NAME_NOT_RESOLVED` | DNS 域名解析环节 | DNS 异常、Fake-IP 缓存错乱、开启 TUN 但 DNS 未接管 | 跳转到 [Clash DNS 异常排查](/guide/clash-dns-troubleshooting) |
| `ERR_CONNECTION_RESET` | 规则分流或策略组环节 | 策略组选成了 `DIRECT`，或规则将该网站判为直连 | 检查策略组与分流模式 |
| `ERR_SSL_PROTOCOL_ERROR` | TLS 握手或证书校验环节 | 系统时间不准、杀软 HTTPS 扫描、公司网关劫持 | 校时并检查安全软件拦截 |
| 网页能打开，但微信/Git/终端/游戏不通 | 应用层未遵循系统代理 | 这些软件只认 TUN 虚拟网卡或环境变量代理 | 开启 TUN 模式或手动配终端代理 |

## 二、逐项修复 5 个最常见原因

### 原因 1：只选中了节点，但没打开“系统代理”或端口不一致

很多新手（以及刚从旧版迁移到 [Clash Verge Rev](/clients/clash-verge-rev) 或 [FlClash](/clients/flclash) 的用户）最容易犯的错误是：点亮了节点延迟，却忘记打开主界面上的 **“系统代理（System Proxy）”** 总开关。此时流量压根不会进入 Clash。

另一种隐蔽情况是“端口错位”。比如 Clash Verge Rev 默认使用的混合端口是 `7897`，而你之前在 Windows 设置、浏览器插件（如 SwitchyOmega / ZeroOmega）或系统环境变量里写死的是旧版习惯的 `7890`。两边端口对不上，结果浏览器把所有请求都发向了空端口，自然报错 `ERR_PROXY_CONNECTION_FAILED`。

**检查与修复步骤**：
- **Windows**：打开“设置 → 网络和 Internet → 代理 → 手动设置代理”，确认开关为“开”，地址为 `127.0.0.1`，且**端口数值与 Clash 设置界面显示的混合端口（Mixed Port）一字不差**。
- **macOS**：打开“系统设置 → 网络 → 当前 Wi-Fi/以太网 → 详细信息 → 代理”，确认网页代理（HTTP）、安全网页代理（HTTPS）与 SOCKS 代理的端口均与客户端一致。
- **快捷验证法**：在 Clash 里把“系统代理”关闭再重新打开一次，让客户端重新向系统写入正确的端口和绕过列表。

### 原因 2：策略组误选了 `DIRECT`、`REJECT` 或失效子组

现代机场的订阅配置往往不止一个策略组。除了顶层的 `🚀 节点选择` 或 `Proxy` 之外，通常还包含 `🤖 AI 服务`、`🎬 流媒体`、`🐟 漏网之鱼（Final）`、`🌏 全球直连` 等细分策略组。

常见翻车场景有三种：
1. 你在主界面测速时只点了某个单节点（例如 `香港 01`），结果上面真正生效的策略组依然停留在 `DIRECT`（直连）或 `REJECT`（拦截）；
2. 某个海外小众网站没有命中常规代理规则，最终掉进了 `🐟 漏网之鱼` 策略组，而你恰好把漏网之鱼设成了 `DIRECT`；
3. 你访问的是 ChatGPT、Claude 或某海外流媒体，但对应的专用策略组里选中了一个不支持该服务或已经失联的子节点。

**检查与修复步骤**：
1. 打开客户端的 **“连接（Connections）”** 实时面板（这是定位“已连接却打不开”的神器）。
2. 在浏览器里重新刷新一次打不开的网页。
3. 立刻回到“连接”面板搜索该域名，看它的 **链路（Chains）** 列显示的是什么：如果显示 `DIRECT`，说明它根本没走代理；如果显示 `REJECT`，说明被某条去广告或拦截规则误杀了；如果显示了节点名但持续没有下载流量（Download 为 `0 B`），则说明该节点本身对该目标站点不可达。
4. 先把对应策略组切换到一个明确的可用节点，并把 `🐟 漏网之鱼` 改为跟随主策略组。关于规则与全局的差异，建议进一步阅读 [全局模式和规则模式有什么区别？](/guide/global-vs-rule-mode) 和 [规则模式详解](/guide/rule-mode-guide)。

### 原因 3：浏览器代理扩展、内置安全 DNS 或“无痕/访客模式”抢占

即使你的 Windows/macOS 系统代理完全正确，浏览器本身也可能“不听话”。

- **代理管理插件接管**：如果你在 Chrome/Edge 里装过 SwitchyOmega、ZeroOmega、某些免费 VPN 插件或广告拦截扩展，它们的优先级**高于**操作系统代理设置。即便插件已经停用部分功能，只要它还设为“直接连接”或指向了旧的 `7890` 端口，浏览器就会完全无视 Clash。
- **浏览器安全 DNS（DoH）绕过**：新版 Chrome/Edge 默认可能开启“使用安全 DNS”，这有时会绕开 Clash 的 Fake-IP 域名识别，导致基于域名的分流规则无法命中，最终直接走直连超时。
- **Quic (HTTP/3) 兼容性干扰**：部分网络环境对浏览器默认的 QUIC 协议支持极差，在经过代理或 TUN 时容易出现“能连上但网页长期白屏”。

**检查与修复步骤**：
1. 打开浏览器的无痕窗口，或临时禁用所有 VPN/代理类扩展后复测；若无痕模式正常，说明就是某个浏览器插件捣鬼。
2. 在 Chrome/Edge 设置中搜索 `安全 DNS`，临时将其关闭或设为“使用您当前的服务提供商”，再重启浏览器测试。
3. 如怀疑 QUIC 干扰，可在浏览器地址栏输入 `chrome://flags/#enable-quic`（Edge 为 `edge://flags/#enable-quic`），临时将其设为 `Disabled` 后重启验证。

### 原因 4：旧的 PAC 自动配置脚本或系统环境变量残留

如果你以前用过其他代理工具、公司 VPN 或某些抓包软件（如 Fiddler、Charles、Proxifier），它们退出后可能没有清理干净系统里的 **PAC 自动配置脚本 URL**，或者在操作系统里留下了 `HTTP_PROXY` / `HTTPS_PROXY` 环境变量。当“自动配置脚本”与“手动系统代理”同时存在时，不同程序的选择逻辑会变得非常混乱。

```powershell
# Windows PowerShell：检查系统代理注册表与代理环境变量
Get-ItemProperty -Path 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings' |
  Select-Object ProxyEnable, ProxyServer, AutoConfigURL, ProxyOverride

Get-ChildItem Env: | Where-Object { $_.Name -match 'proxy' }
```

```bash
# macOS 终端：检查当前 Wi-Fi 的代理、PAC 与 shell 环境变量
scutil --proxy
env | grep -i proxy
```

如果输出里发现 `AutoConfigURL` 不为空且指向了一个已经失效的本地端口或旧公司地址，请到系统网络设置里关闭“使用设置脚本 / 自动代理配置”。如果环境变量里还挂着旧的 `127.0.0.1:7890`（而你新客户端用的是 `7897`），修改或删除对应环境变量并重启终端/应用即可。

### 原因 5：客户端与终端/桌面 App 的代理接管范围差异

不少用户反馈：“测速绿灯，浏览器也能正常上 Google，但为什么微信发不了图、Git clone 报错、Cursor/VS Code AI 登录不上、或者 Steam 商店打不开？”

这是因为 **系统代理开关（System Proxy）只是一种“礼貌的建议”**。主流浏览器会主动遵守它，但绝大多数命令行工具（curl、git、npm、pip、docker）、部分原生桌面应用、UWP 商店应用以及联机游戏，根本不会读取操作系统的 HTTP 代理设置。

**解决办法分两种**：
1. **想让全系统所有软件无感走代理**：在 Clash 客户端开启 **TUN 模式（虚拟网卡模式）**。它会在操作系统底层接管 TCP/UDP/DNS 流量。开启前记得确认已安装 Service Mode / Helper 权限，遇到开关弹回可查阅 [Clash TUN无法启动怎么办？](/guide/clash-tun-failed)。
2. **不想开 TUN、只想让终端走代理**：在需要运行的终端窗口里手动注入当前混合端口的临时环境变量（Windows PowerShell 使用 `$env:HTTPS_PROXY="http://127.0.0.1:7897"`，macOS/Linux 使用 `export https_proxy=http://127.0.0.1:7897`）。

## 三、分平台专项排查清单

### Windows 10 / 11
- 检查 **UWP 应用回环隔离**：Edge/Chrome 正常但 Microsoft Store、邮件、系统自带应用打不开时，用 Clash 客户端自带的 UWP 回环解除工具一键勾选放行。
- 检查 **WinHTTP 代理**：极少数系统服务依赖 WinHTTP 而非浏览器使用的 WinINET 代理。可在命令行用 `netsh winhttp show proxy` 查看是否残留了错误配置。
- 检查 **局域网与本地回环绕过列表**：确保 `ProxyOverride` 中包含 `localhost;127.*;192.168.*;10.*;172.16.*;<local>`，否则开启系统代理后可能导致本地管理后台或 NAS 无法访问。

### macOS
- 确认代理设置写入了**你当前正在联网的那张网卡**（比如插着拓展坞用有线以太网时，Wi-Fi 下的代理设置是不会生效的）。
- 如果使用 [ClashX Meta](/clients/clashx-meta) 或 [Clash Verge Rev](/clients/clash-verge-rev)，检查顶部菜单栏是否误点了“增强模式（TUN）”与系统代理冲突；切换模式后建议等 3 秒再刷新浏览器。

### Android
- **检查分应用代理（Per-App Proxy）**：很多用户只开了“仅代理已选中应用”，结果新装的 App 没有勾上，就会出现“VPN 图标明明亮着，但这个 App 完全打不开”。
- **检查私密 DNS（Private DNS）**：部分安卓系统把“私密 DNS”设为了某个海外或失效的 DoT 地址，开启 Clash 后会导致域名解析卡死。建议将系统“私密 DNS”临时改为“关闭”或“自动”。

### iOS / iPadOS
- **关闭“无线局域网助理”或反复切换 Wi-Fi/蜂窝的干扰**：信号临界时系统频繁切网会导致当前代理连接瞬间中断。
- **检查 iCloud 专用代理（Private Relay）**：如果你订阅了 iCloud+ 并开启了“专用代理”，它与 Clash（[Shadowrocket](/clients/shadowrocket) / [Stash](/clients/stash) / [ClashMi](/clients/clashmi)）在 Safari 里会产生双重隧道冲突。测试时可先对当前 Wi-Fi 关闭“限制 IP 地址跟踪”或暂停专用代理。

## 四、用“连接面板 + 命令行”三步验证真实流量走向

当界面看起来一切正常、你却不确定流量到底有没有穿过 Clash 时，下面三条只读检查能立刻给你铁证：

```powershell
# Windows PowerShell：对比“走本地混合端口”与“直连”的响应结果（端口按实际修改，如 7890 或 7897）
curl.exe -x http://127.0.0.1:7897 -I --connect-timeout 8 https://www.google.com
curl.exe -x http://127.0.0.1:7897 -s https://api.ipify.org
```

```bash
# macOS / Linux 终端：直接通过本地代理端口请求，验证出口 IP 是否变成节点所在地区
curl -x http://127.0.0.1:7897 -I --connect-timeout 8 https://www.google.com
curl -x http://127.0.0.1:7897 -s https://api.ipify.org
```

结果解读非常直观：
- 如果 `curl -x http://127.0.0.1:7897` **能够正常返回 `HTTP/2 200` 和海外出口 IP**，但浏览器依然打不开网页：100% 是**浏览器代理设置、扩展冲突、安全 DNS 或系统代理端口错位**的问题，Clash 内核和节点本身完全健康。
- 如果连 `curl -x` 都报错或卡死：问题出在 **Clash 核心监听端口、策略组选择、规则配置或节点本身对目标网站不可达**，回到第二章原因 2 和 [Clash连接失败怎么办？](/guide/clash-connect-failed) 继续定位。

## 五、特殊场景：国内网站打不开，但海外网站秒开

“已连接却无法访问”还有一种反向表现：Google、YouTube 飞快，但百度、淘宝、微信网页版、学校内网或者家里路由器后台 `192.168.1.1` 反而打不开了。

这通常由三个原因造成：
1. **误开了“全局模式”**：所有国内流量被迫绕道海外节点走一圈，很多国内 App 和银行网站会直接拒绝海外 IP 或极慢超时。切换回 **规则模式（Rule Mode）** 即可。
2. **规则集或 GeoIP 数据库损坏/过期**：导致国内域名没有命中 `GEOIP,CN` 或 `GEOSITE,CN` 直连规则。可在客户端设置里点击更新 GeoSite / GeoIP 数据库。
3. **Fake-IP 与局域网绕过缺失**：局域网设备或 NAS 地址没有加入 `fake-ip-filter` 与绕过列表。详见 [Clash DNS异常怎么排查？](/guide/clash-dns-troubleshooting)。

## 六、常见问答（FAQ）

**问：为什么我把模式从“规则”切成“全局”就能打开网页，切回“规则”又打不开了？**
答：这证明你的节点和系统代理都完全正常，问题精确落在**分流规则或策略组**上。检查一下你当前访问的网站是不是掉进了 `DIRECT` 的“漏网之鱼”，或者订阅里的 `rule-provider` 外部规则集有没有更新失败。

**问：测速有绿灯延迟，但一打开某些 AI 网站或流媒体就显示地区不可用或报错，怎么回事？**
答：测速只检验到 `generate_204` 的基础连通性，不代表该节点 IP 被 AI 平台或流媒体允许访问。请在客户端的 AI/流媒体专用策略组里切换其他地区节点（如新加坡、日本、台湾或美国），或参考 [2027 排行榜](/ranking/2027) 选择对解锁支持更稳定的服务商（如 [极连云](/airports/jilianyun) 或 [EdgeNova](/airports/edgenova)）。

**问：我关掉 Clash 之后，电脑连国内网页也打不开了，怎么急救？**
答：这是客户端异常退出（或强制杀进程）导致“系统代理”没有来得及自动关闭，电脑依然在把流量发往已经关闭的 `127.0.0.1:7890`。急救办法：打开系统“代理”设置，手动把“使用代理服务器”关掉即可秒恢复。或者重新打开 Clash 正常退出一次。

**问：刚安装新客户端就遇到已连接但打不开，最该先查哪三件事？**
答：第一看“系统代理”开关有没有亮；第二看浏览器里有没有其他 VPN/代理插件在抢权限；第三看客户端“连接”页面里请求到底走的是 `DIRECT` 还是具体节点。更多高频问题可随时查看 [Clash 常见问题中心](/faq/)。

## 七、真实排查案例复盘与预防习惯

为了让你在下次遇到“假连通”时更快抓出根因，下面整理了三个最典型的真实场景复盘：

### 案例一：更换客户端后，所有浏览器同时报代理连接失败
一位 Windows 用户从旧版 Clash for Windows 迁移到 [Clash Verge Rev](/clients/clash-verge-rev) 后，虽然顺利导入了订阅并测出了绿色延迟，但 Chrome 与 Edge 均显示 `ERR_PROXY_CONNECTION_FAILED`。排查发现，他此前在 Chrome 的 SwitchyOmega 插件里手动写死了 `127.0.0.1:7890`，而新客户端默认监听的是 `7897`。将插件端口同步改为 `7897`（或切回“系统代理”模式）后，所有网页立即恢复正常。

### 案例二：网页秒开，但命令行 Git、npm 与桌面 AI 工具全部超时
另一位 macOS 开发者开启系统代理后可以流畅浏览海外文档，但终端执行 `git clone` 和桌面开发工具始终超时。原因在于命令行工具默认不读取 macOS 系统代理设置。解决方案是在不需要全量接管时为终端导出与当前 `mixed-port` 一致的临时代理环境变量，或者在安装好权限组件后开启 [TUN 模式](/guide/tun-mode-explained) 让全系统流量统一走分流规则。

### 案例三：普通网页正常，唯独特定流媒体或内网系统打不开
打开“连接（Connections）”面板后，发现该流媒体域名一直命中了 `DIRECT` 规则，而公司内网域名则被错误送去了远端香港节点。前者通过在规则顶部补充分流或把 `漏网之鱼` 切回代理策略组修复，后者通过将公司网段加入系统代理绕过列表与 `DIRECT` 直连规则解决。日常建议定期做好 [配置备份](/guide/clash-config-backup)，避免每次改动都要从头排查。

