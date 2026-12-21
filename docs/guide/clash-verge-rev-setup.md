---
title: Clash Verge Rev 安装教程：从官方下载到首次连接成功
description: 手把手教你通过 GitHub 官方 Releases 下载安装 Clash Verge Rev，完成 Windows/macOS 初始化、订阅导入与首次连接。
date: 2026-12-21
---

# Clash Verge Rev 安装教程：从官方下载到首次连接成功

在原版 Clash for Windows 停止维护之后，**Clash Verge Rev**（开源仓库 `clash-verge-rev/clash-verge-rev`）凭借跨平台一致的体验、基于 Tauri + Rust 的轻量化架构、内置持续更新的 Mihomo（原 Clash.Meta）内核以及相对清晰的设置界面，成为目前 Windows 与 macOS 上最受欢迎的 Clash 生态桌面客户端之一。本篇由 **Clash机场选择指南**（2027clashjichang.blog）整理的实操教程，会带你从安装前环境检查开始，一步步完成选包、安装、首次初始化、订阅导入、节点测速、系统代理与 Service Mode（服务模式）/ TUN 模式配置，以及常见故障排查。

如果你还没有确认下载来源或担心误入仿冒站点，建议先阅读 [Clash 客户端官方下载指南](/guide/clash-official-download)，确认你拿到的是官方 GitHub Releases 的正版安装包。

---

## 一、安装前必做的三项环境检查

很多“安装后打不开”“界面白屏”“导入订阅没反应”的问题，其实并不是软件本身故障，而是操作系统前置环境没准备好。花 2 分钟完成检查，可以省去后面大量折腾时间。

### 1.1 检查系统架构与操作系统版本

- **Windows 端**：推荐 Windows 10 20H2 及以上或 Windows 11。打开“设置 → 系统 → 系统信息”，确认系统类型是 **x64** 还是 **ARM64**。绝大多数 Intel/AMD 笔记本与台式机都是 x64。
- **macOS 端**：推荐 macOS 12 及以上。点击左上角苹果图标 → “关于本机”，确认处理器是 **Apple M 系列（aarch64/arm64）** 还是 **Intel（x64）**。
- **Linux 端**：主要支持 Debian/Ubuntu（`.deb`）与通用 `.AppImage`，建议提前了解自己使用的是 X11 还是 Wayland 桌面环境。

### 1.2 检查 Windows WebView2 运行时

Clash Verge Rev 采用 **Tauri** 框架构建，不同于把整套 Chromium 浏览器打包进去的 Electron 软件（比如 Mihomo Party），它直接调用系统内置的 **Microsoft Edge WebView2 Runtime** 来渲染界面，因此安装包小、内存占用低。

- Windows 11 通常已经默认自带 WebView2。
- 精简版 Windows 10 或 LTSC 系统可能缺失 WebView2，导致安装后打开出现**纯白窗口、闪退或报错提示缺失 WebView2Loader**。如果属于这类系统，请提前前往微软官方页面安装“Evergreen Bootstrapper”常青引导程序。

### 1.3 清理冲突的代理软件与杀毒误拦截

- **退出其他代理客户端**：如果电脑上同时开着旧版 Clash for Windows、v2rayN、Shadowrocket（Mac）、Mihomo Party 或商业 VPN，请先彻底关闭它们的系统代理与 TUN 虚拟网卡，避免本地监听端口冲突或路由表互相抢占。
- **留意安装路径**：Windows 上尽量使用纯英文默认路径，不要把软件放进包含特殊符号、超长中文嵌套目录或 OneDrive 自动同步文件夹中。

---

## 二、精确选择安装包（别再下错架构）

打开 GitHub 官方仓库 `clash-verge-rev/clash-verge-rev` 的 **Releases** 页面，找到标记为 **Latest** 的最新稳定版，展开 **Assets** 资源列表，按下面对照表下载：

| 平台与芯片 | 正确的文件名特征 | 说明 |
| --- | --- | --- |
| Windows Intel/AMD 64 位 | `Clash.Verge_x.x.x_x64-setup.exe` | **绝大多数 Windows 用户选这个**（NSIS 安装器，支持覆盖升级） |
| Windows 含便携/免装需求 | `x64_fixed_webview2-setup.exe` | 体积更大，内置 WebView2，专治精简版 Win10 缺运行库 |
| Windows ARM 笔记本 | `Clash.Verge_x.x.x_arm64-setup.exe` | 仅 Surface Pro X、骁龙 X Elite 等 ARM 处理器使用 |
| macOS Apple Silicon (M1–M4) | `Clash.Verge_x.x.x_aarch64.dmg` | **近年新款 MacBook / Mac mini / Mac Studio 必选** |
| macOS Intel 芯片 | `Clash.Verge_x.x.x_x64.dmg` | 老款 Intel 处理器 Mac 专用 |
| Linux Ubuntu / Debian | `clash-verge_x.x.x_amd64.deb` | 使用 `sudo dpkg -i` 安装，自动补齐菜单入口 |
| Linux 通用发行版 | `clash-verge_x.x.x_amd64.AppImage` | 赋予可执行权限后直接运行 |

> 常见误区：不要看见 `arm64` 就以为比 `x64` 更“高级”。Windows 上大多数电脑都是 `x64`；Mac 上只要是 M1/M2/M3/M4 芯片才是 `aarch64`。

---

## 三、分平台安装与首次启动步骤

### 3.1 Windows 安装流程

1. 双击下载好的 `Clash.Verge_x.x.x_x64-setup.exe`。
2. 如果出现 **Windows 已保护你的电脑（SmartScreen）** 蓝框提示，先确认安装包确实来自 GitHub 官方 Releases，再点击“**更多信息 → 仍要运行**”。
3. 在安装向导中选择安装范围（个人电脑建议“仅为我安装”或“为所有用户安装”，如果后续需要长期使用 Service Mode，管理员账户安装更省心）。
4. 安装完成后，勾选“运行 Clash Verge Rev”，初次启动界面会自动检测语言（若默认英文，可在左侧 **Settings → Language** 切换为简体中文）。
5. 如果 Windows 防火墙弹出“允许 Clash Verge Rev / mihomo 在专用网络与公用网络通信”的提示，**勾选专用网络并点击允许**，以免局域网共享或回环通信受阻。

### 3.2 macOS 安装与 Gatekeeper 放行

1. 双击 `Clash.Verge_x.x.x_aarch64.dmg`（或 `x64.dmg`），在弹出的窗口中将 **Clash Verge** 图标拖入 **Applications（应用程序）** 文件夹。
2. 从启动台或应用程序文件夹打开时，如果系统提示“**无法打开 Clash Verge，因为无法验证开发者**”或“**已损坏，无法打开**”，这是 macOS Gatekeeper 对未进行商业苹果公证的开源软件的常规拦截。
3. **处理方式 A（图形界面）**：打开“系统设置 → 隐私与安全性”，向下滚动找到被拦截的提示，点击“**仍要打开**”并输入 Mac 开机密码。
4. **处理方式 B（终端命令清除隔离属性）**：如果提示“已损坏”，打开“终端”执行以下命令（需要输入开机密码，输入时不显示星号）：

```bash
sudo xattr -rd com.apple.quarantine "/Applications/Clash Verge.app"
```

执行完成后重新从应用程序文件夹打开即可正常运行。

---

## 四、首次界面认识与核心设置检查

成功打开 Clash Verge Rev 后，左侧导航栏通常会包含以下核心入口：

- **首页 / 概览（Home）**：直观查看当前启用的订阅、运行模式、系统代理开关、TUN 开关、实时流量曲线和常用快捷操作。
- **代理（Proxies）**：展示所有策略组（如“节点选择”“自动选择”“故障转移”“流媒体”“AI 服务”等）与节点延迟测速按钮。
- **订阅（Profiles）**：导入、更新、切换远程订阅 URL 或本地 YAML 配置，并管理“覆写（Merge）”与“脚本（Script）”。
- **连接（Connections）**：实时查看每一个正在走的 TCP/UDP 连接、命中哪条规则、经过哪个节点，排查“为什么某个网站走错代理”最核心的调试面板。
- **规则（Rules）**：按顺序浏览当前生效的分流规则列表。
- **日志（Logs）**：查看内核运行状态、订阅报错与 DNS 查询日志（遇到连不上时第一时间切换级别到 `Warning` 或 `Info` 看报错）。
- **设置（Settings）**：控制内核切换、端口、系统代理绕过列表、Service Mode、TUN、开机自启与 WebDAV 备份。

在导入订阅之前，建议先去 **Settings（设置）** 确认这三项：

1. **混合端口（Mixed Port）**：新版 Clash Verge Rev 默认常为 `7897`（早期 CFW 常为 `7890`）。记下这个数字，后续如果命令行或浏览器插件需要手动填本地代理地址，填的就是 `http://127.0.0.1:7897` 或 `socks5://127.0.0.1:7897`。
2. **局域网连接（Allow LAN）**：仅在你确定要让同一 Wi-Fi 下的手机/游戏机借用电脑代理时才开启；在咖啡厅、公司等公共网络中务必保持关闭。
3. **系统代理绕过（System Proxy Bypass）**：默认已包含 `localhost`、`127.*`、`192.168.*` 等本地局域网段，不要随意清空，否则会影响内网与路由器后台访问。

---

## 五、导入订阅并完成首次连接

如果你还没有可用的节点订阅，可以先阅读 [2027 Clash 机场排行榜](/ranking/2027) 与 [新手选择机场避坑指南](/guide/clash-buying-pitfalls) 了解如何挑选稳定支持 Mihomo 协议的服务商。

### 5.1 标准远程订阅导入步骤

1. 登录机场用户后台，点击“一键导入 Clash 订阅”或“复制 Clash 订阅链接”（注意复制的是 **Clash/Mihomo 专用订阅地址**，通常是一串以 `https://` 开头的链接，而不是单独某个节点的 `ss://`）。
2. 打开 Clash Verge Rev，进入左侧 **Profiles（订阅）**。
3. 在顶部的 URL 输入框粘贴刚才复制的订阅链接，点击 **Import（导入）**。
4. 导入成功后，列表中会出现一张新的订阅卡片（显示机场名称、剩余流量、到期时间与更新时间）。**鼠标左键点击该卡片一次，让它变成高亮选中/启用状态**（很多新手导入后忘记点击激活，导致一直没有节点）。
5. 切换到左侧 **Proxies（代理）**，确认顶部模式为 **Rule（规则模式）**。
6. 点击策略组右侧的“闪电/测速”图标进行批量延迟测试。只要有节点显示绿色或黄色毫秒数（例如 `85ms`、`140ms`），说明订阅节点通信正常。
7. 回到 **Home（首页）** 或 **Settings（设置）**，打开 **System Proxy（系统代理）** 开关。
8. 打开浏览器访问一个海外常用网站（如 GitHub、Google 或 YouTube），确认网页可以正常打开，同时再访问一个国内常用网站（如百度、B 站），确认国内流量依然直连且速度正常。

如果导入时报错“YAML Parse Error”或“Failed to fetch”，请对照 [Clash YAML 解析错误排查](/guide/clash-yaml-parse-error) 与 [订阅更新失败修复](/guide/subscription-update-failed) 逐项检查。

### 5.2 如何正确使用“覆写（Merge / Script）”而不破坏原订阅

Clash Verge Rev 非常强大的一点是：当你每次点击“更新订阅”，服务器下发的新文件会覆盖本地节点列表，但你写在 **Merge（合并覆写）** 或 **Script（扩展脚本）** 里的个人自定义规则不会被冲掉。

- **Merge（YAML 片段合并）**：适合添加几条简单规则（例如强制某个工作域名直连或走固定地区节点）、调整 DNS、开启 `sniffer` 等。
- **Script（JavaScript 脚本）**：适合对策略组做批量重命名、正则筛选节点、动态插入规则。
- **新手建议**：刚上手时先保持默认空白覆写，等基础连接完全稳定后，再按需为某一个订阅绑定全局或局部覆写，避免一上来改坏配置文件却不知道是哪一行导致报错。

---

## 六、系统代理 vs Service Mode + TUN 模式

很多新手打开了“系统代理”后，浏览器能正常翻墙，但发现**命令行终端（git、pip、npm、curl）、部分桌面软件（Telegram 某些设置、Docker、游戏客户端或系统商店）依然连不上**。原因在于系统代理只影响“遵守系统 HTTP/SOCKS 代理设置的程序”，而不会接管底层所有网卡流量。

| 模式 | 覆盖范围 | 权限要求 | 适用场景 |
| --- | --- | --- | --- |
| 仅 System Proxy（系统代理） | 主流浏览器及支持系统代理的应用 | 无需管理员权限 | 日常网页浏览、轻办公、最省心且不易冲突 |
| Service Mode + TUN 模式 | 操作系统绝大部分 TCP/UDP/ICMP 流量 | 需要安装系统服务（管理员授权） | 终端开发、游戏联机、不遵循系统代理的桌面软件 |

### 开启 TUN 模式的正确顺序

1. 进入 Clash Verge Rev 的 **Settings → Clash Setting / 系统设置**，找到 **Service Mode（服务模式）**。
2. 点击 **Install（安装）**，按系统弹窗提示授权管理员权限。安装成功后，Service Mode 状态会变成绿色小盾牌/“已安装”。
3. 建议**关闭或按需保留 System Proxy**，然后打开 **TUN Mode（虚拟网卡模式）** 开关。
4. 在 **Logs** 或 **Connections** 里确认没有报错，同时用浏览器和终端分别测试连接。

> 如果你不确定是否需要 TUN 模式，可以先读 [TUN 模式原理与使用场景](/guide/tun-mode-explained)，以及遇到虚拟网卡启动失败时的 [Clash TUN 启动失败排查](/guide/clash-tun-failed)。

---

## 七、DNS 与日常稳定性小优化

- **Fake-IP vs Redir-Host**：在 Mihomo 内核中，桌面端推荐默认使用 **Fake-IP** 模式，它能够显著降低域名解析延迟并减少 DNS 泄露风险，配合合理的 `fake-ip-filter`（过滤局域网、时间同步、微软检测域名）即可获得极佳体验。
- **定时更新订阅**：在订阅卡片上右键 → **Edit Info（编辑信息）**，设置合适的自动更新间隔（如 `1440` 分钟即每 24 小时），避免节点 IP 更换后突然断流。
- **关闭不需要的开机弹窗**：打开 **Settings → Silent Start（静默启动）** 与 **Auto Launch（开机自启）**，开机后图标直接静默驻留在任务栏托盘或 macOS 菜单栏。

---

## 八、Clash Verge Rev 常见问题排查表

| 现象 | 常见根因 | 快速解决方法 |
| --- | --- | --- |
| 启动后纯白窗口或闪烁退出 | Windows 缺 WebView2 运行时，或显卡硬件加速冲突 | 安装微软 WebView2 Evergreen 运行时，或下载 `fixed_webview2` 安装包 |
| 报错端口 `7897` 被占用 | 其他代理软件或残留 `verge-mihomo.exe` 未退出 | 任务管理器结束残留进程，或在 Settings 修改混合端口为 `7898` |
| 导入订阅成功但全部节点超时 | 系统时间偏差超过 60 秒、本地网络屏蔽订阅、机场节点维护 | 校准系统时间同步，切换手机热点测一次，详见 [全部节点超时修复](/guide/nodes-timeout-fix) |
| Service Mode 安装失败/一直灰色 | 杀毒软件拦截、非管理员权限、便携版路径权限受限 | 用标准 `setup.exe` 安装，暂时放行服务安装提示，或重启后重试 |
| 开了代理但完全没网 | 上次异常关机导致系统代理残留但内核没启动 | 重新开关一次 System Proxy；或参考 [已连接但无法上网排查](/guide/connected-no-internet) |
| 更新版本后打不开旧配置 | 跨大版本配置字段变更或内核参数不兼容 | 见 [Clash 更新后损坏修复](/guide/clash-after-update-broken) 与 [更新与备份指南](/guide/clash-update-backup) |

---

## 九、常见问题（FAQ）

**Q1：Clash Verge Rev 和原版 Clash Verge 有什么区别？**
原版 Clash Verge 停更较早，Clash Verge Rev 是社区接手继续维护的分支版本，持续同步更新 Tauri、UI 细节与最新版 Mihomo 内核。现在选择桌面端基本都应直接认准 `clash-verge-rev`。

**Q2：我已经在用 Clash Verge Rev，还需要自己单独下载 Mihomo 内核吗？**
不需要。官方安装包已经内置了稳定可用的 Mihomo 内核，并且你可以在 **Settings → Clash Core** 里按需一键更新内核版本，无需手动替换二进制文件。

**Q3：更新订阅时提示“找不到有效配置文件”怎么办？**
最常见的原因是复制错了链接（例如复制了机场网页地址、通用 V2Ray/Shadowrocket 订阅、或订阅已过期）。确认机场后台点击的是 **Clash 专用订阅**，或者尝试把链接放进浏览器无痕窗口看是否能正常下载到 YAML 文本（不要随意把订阅发给陌生人）。

**Q4：Windows 上退出软件时，系统代理会自动关闭吗？**
正常点击托盘右键“退出”时，Clash Verge Rev 会自动清理系统代理开关。但如果你是用任务管理器强杀进程、电脑突然蓝屏或断电，Windows 系统代理可能残留为 `127.0.0.1:7897`，此时重新打开软件再正常退出，或在“Windows 设置 → 网络和 Internet → 代理”手动关闭即可恢复直连。

**Q5：Clash Verge Rev 和 Mihomo Party 该选哪个？**
如果你偏爱**轻量省内存、界面克制、稳定长期挂后台**，Clash Verge Rev 是首选；如果你需要**大量图形化覆写表单、内置 Sub-Store 合并多个机场订阅**，不妨同时对比 [Mihomo Party 安装与使用](/guide/mihomo-party-guide) 和 [Windows 客户端横向对比](/guide/windows-clash-clients)。
