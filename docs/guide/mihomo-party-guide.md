---
title: Mihomo Party安装与使用：图形化覆写与多订阅管理教程
description: 介绍 Mihomo Party 桌面端开源客户端的安装、订阅导入、图形化覆写与和 Clash Verge Rev 的差异。
date: 2026-12-21
---

# Mihomo Party安装与使用：图形化覆写与多订阅管理教程

如果你在找一款**几乎不用手写 YAML 代码**、打开设置就能用表单开关调整 DNS、嗅探（Sniffer）、TUN、分流规则，并且自带 **Sub-Store 多订阅聚合管理** 的桌面端代理软件，**Mihomo Party**（开源仓库 `mihomo-party-org/mihomo-party`）是目前非常值得重点体验的选择。本篇由 **Clash机场选择指南**（2027clashjichang.blog）整理的指南，会带你全面掌握 Mihomo Party 的安装方式、核心特色功能（图形化覆写与 Sub-Store）、多订阅管理策略，以及它与 Clash Verge Rev 的真实取舍对比。

---

## 一、Mihomo Party 的定位与架构特点

与同为桌面端的 Clash Verge Rev 一样，Mihomo Party 底层调用的也是活跃维护的开源代理内核 **Mihomo（原 Clash.Meta）**，但它和 Clash Verge Rev 属于**完全不同的独立开源项目**，在技术栈与产品理念上有着明显差异：

- **前端框架**：Mihomo Party 基于 **Electron** 构建，自带完整的 Chromium 渲染环境，因此不会遇到精简版 Windows 10 缺失 WebView2 导致白屏的问题，界面一致性与动画细节表现稳定，但代价是**安装包体积更大、常驻内存通常高于 Tauri 架构的 Verge Rev**。
- **配置哲学**：Clash Verge Rev 倾向保持核心界面克制，复杂调整多交由 YAML Merge / JS Script 完成；而 Mihomo Party 把绝大多数高频 Mihomo 参数做成了**可视化开关与表单面板**，让不想背配置字段的普通用户也能直观调优。
- **多订阅与聚合**：内置 **Sub-Store**，你可以把两家或三家不同机场的订阅合并成一套节点列表、按关键字剔除失效倍率节点、或者统一转换外部协议，不需要额外搭建服务端。

如果你还不清楚“内核”与“GUI 客户端”的关系，建议先阅读 [Mihomo 内核与 Clash 客户端关系](/guide/mihomo-core-guide) 厘清概念。

---

## 二、官方下载与各平台安装步骤

请务必仅从官方 GitHub 仓库 `mihomo-party-org/mihomo-party` 的 **Releases** 页面下载安装包，警惕第三方仿冒站与所谓“内部破解版”（参见 [Clash 客户端官方下载指南](/guide/clash-official-download)）。

### 2.1 安装包架构选择

| 操作系统 | 芯片架构 | 推荐安装包类型 | 备注 |
| --- | --- | --- | --- |
| Windows 10/11 | Intel / AMD (x64) | `mihomo-party-windows-x64-setup.exe` | 推荐标准安装版，支持覆盖升级 |
| Windows 便携需求 | Intel / AMD (x64) | `mihomo-party-windows-x64-portable.7z` | 免安装解压即用，但服务模式需留意权限 |
| Windows ARM | ARM64 | `mihomo-party-windows-arm64-setup.exe` | 仅 ARM 处理器笔记本使用 |
| macOS Apple Silicon | M1 / M2 / M3 / M4 | `mihomo-party-macos-arm64.dmg` | 近年新款 Mac 必选 |
| macOS Intel | x86_64 | `mihomo-party-macos-x64.dmg` | 老款 Intel Mac |
| Linux | x64 / arm64 | `.deb` / `.AppImage` / `.rpm` | 按发行版包管理器选择 |

### 2.2 Windows 安装与初始化注意事项

1. 运行下载好的 `setup.exe`，如果触发 SmartScreen 蓝框提示，核实来源为 GitHub 官方后点击“更多信息 → 仍要运行”。
2. 安装路径建议使用默认路径或纯英文路径，避免权限限制导致内核无法读写缓存文件。
3. 首次启动如果 Windows 防火墙弹出网络访问许可提示，勾选**专用网络**并允许通信。
4. Mihomo Party 默认支持自动跟随系统深色/浅色主题与简体中文界面，你也可以在“界面设置”中自定义托盘图标样式、字体以及是否在侧边栏显示测速延迟数值。

### 2.3 macOS 安装与隔离属性解除

将 `.dmg` 里的 **Mihomo Party** 拖入 **Applications** 后，如果首次打开提示“无法验证开发者”或“文件已损坏”，在终端执行以下命令解除 macOS Quarantine 隔离属性即可：

```bash
sudo xattr -rd com.apple.quarantine "/Applications/Mihomo Party.app"
```

在 macOS 上如果你打算长期开启 **虚拟网卡（TUN）** 模式，系统会弹出授权对话框请求安装特权辅助服务，输入开机密码允许一次即可。

---

## 三、订阅导入与多配置管理

### 3.1 导入单条机场订阅

1. 登录你所使用的机场后台（选型可参考 [2027 Clash 机场排行榜](/ranking/2027)），复制 **Clash / Mihomo 订阅链接**。
2. 打开 Mihomo Party，进入左侧 **订阅管理（Profiles）**。
3. 在顶部输入订阅 URL 并点击 **导入**，软件会自动拉取远程 YAML、解析节点并识别流量与到期信息。
4. 点击导入后的订阅卡片激活使用。
5. 切换到 **代理组** 页面，点击测速按钮确认各地区节点延迟是否正常；再开启首页的 **系统代理** 开关即可开始分流上网。

### 3.2 多订阅切换与分组策略

很多进阶用户会同时拥有“主力高速机场 + 备用不限时流量包”两份或多份订阅（详见 [多设备与多订阅管理思路](/guide/multi-device-sync)）。Mihomo Party 对这类场景非常友好：

- **快速切换**：订阅卡片上会清晰显示剩余流量、已用比例与到期倒计时，右键可一键更新、编辑名称、修改自动更新间隔或绑定专属覆写。
- **差异化参数**：你可以给主力订阅保持常规规则模式，给仅用于应急的备用订阅绑定一套更精简的规则覆写，避免流量误耗。
- **防止误删**：重要的订阅配置可以在右上角或设置中开启定期 WebDAV 备份，具体策略见 [Clash 客户端更新与备份](/guide/clash-update-backup)。

---

## 四、核心亮点：图形化覆写（Override）实操

**覆写（Override）** 是 Mihomo Party 最打动用户的核心功能。它的含义是：在“机场远程下发的订阅”与“真正交给内核运行的最终配置”之间，插入一层你自己掌控的规则与参数修改。每次机场更新节点列表时，你的个性化修改依然自动生效。

### 4.1 可视化配置 vs 代码覆写

- **图形化面板（推荐新手）**：你不需要记住 `sniffer:` 或 `dns:` 下面复杂的 YAML 缩进规则，直接在 **内核设置 / DNS 设置 / 嗅探设置 / TUN 设置** 中点击开关、选择下拉菜单即可完成修改。Mihomo Party 会自动把你的偏好合并进最终运行时配置。
- **YAML / JavaScript 覆写（进阶用户）**：在 **覆写（Override）** 面板中新建一个规则片段，可以实现：
  - 给所有节点批量注入指定的前缀/后缀，便于识别；
  - 将某几个公司的内网域名或游戏登录域名强制设为 `DIRECT` 直连；
  - 为 OpenAI、Claude、Gemini、Netflix 等服务建立独立的策略组并固定地区节点；
  - 在没有全局规则时追加自定义规则集（Rule Providers）。

### 4.2 三个最实用的覆写场景

1. **解决内网或国内 App 误走代理**：新建覆写，在规则前置（prepend rules）中加入 `DOMAIN-SUFFIX,your-company.internal,DIRECT`，再也不必每次更新订阅后重新改文件。
2. **锁定 AI 服务专用地区节点**：不少机场的默认“自动选择”会把你切到不适合访问部分 AI 平台的地区节点。你可以利用覆写把 AI 域名单独指向一个只包含美国/日本/新加坡等稳定地区的策略组。
3. **关闭无用高频测速或调整健康检查间隔**：如果觉得某家机场节点频繁波动、耗电偏高，可以在覆写中适度放宽 `interval` 测速周期，既减少后台请求也降低延迟抖动带来的断流体感。

---

## 五、内置 Sub-Store：把多家订阅整合成一套

在过去，想把 A 机场的香港节点和 B 机场的美国/日本节点合并到同一个 Clash 配置里，或者把只提供单节点链接的订阅转成标准 Clash 规则配置，用户通常得自己买服务器部署 Sub-Store 容器。而 Mihomo Party 直接内置了本地化的 **Sub-Store** 入口：

- **单订阅清洗**：按正则表达式过滤掉包含“过期”“剩余流量”“官网地址”“高倍率 5x”等非正常节点，让你的代理列表清爽干净。
- **组合订阅（Collection）**：将多个机场的订阅节点汇总进同一个集合，甚至可以按地区自动归类、添加机场名称前缀（避免节点重名报错）。
- **本地订阅生成**：在 Sub-Store 生成一个仅本机可访问的组合订阅链接，直接导入回 Mihomo Party 的订阅列表即可使用。

> 安全提示：Sub-Store 的强大建立在你对配置有一定理解的基础上。**不要把包含自己机场 Token 的组合配置链接随意贴到公共论坛或截图发给陌生人**，以免订阅流量被盗用。

---

## 六、DNS、域名嗅探（Sniffer）与 TUN 调优

Mihomo Party 把三个最容易把新手搞晕的网络底层模块做成了直观卡片：

### 6.1 DNS 设置

- 推荐保持 **Fake-IP** 增强模式，确保浏览器解析域名时不用等待海外 DoH 往返，网页首包响应更快。
- 国内直连解析器（`default-nameserver` / `nameserver`）优先使用运营商 DNS 或阿里/腾讯公共 DoH，境外代理分流尽量通过稳定可信的 DoH 走代理隧道完成，避免 DNS 污染或泄漏。遇到特定网站打不开可参考 [Clash DNS 故障排查](/guide/clash-dns-troubleshooting)。

### 6.2 域名嗅探（Sniffer）

部分应用或老旧程序会直接向 IP 地址发起连接，导致基于域名（`DOMAIN-SUFFIX`）的分流规则失效。开启 **Sniffer**（嗅探 HTTP/TLS/QUIC 握手中的主机名）后，内核可以还原真实目标域名并重新命中正确规则。如果你在开启后发现极少数内网或局域网应用异常，只需在“跳过嗅探域名”列表里补上对应域名或网段即可。

### 6.3 虚拟网卡（TUN）模式

和 Verge Rev 类似，当你需要接管命令行终端、WSL、Docker、游戏平台或其他不遵循系统代理的桌面软件时，打开 **TUN 模式**。Mihomo Party 提供多种协议栈选项：

- **Mixed（推荐默认）**：在兼容性与性能之间平衡最好。
- **gVisor**：稳定性与隔离性极高，适合复杂网络环境或遇到蓝屏/驱动冲突时切换。
- **System**：理论吞吐效率高，但在部分杀毒软件或防火墙环境下更容易被拦截。

---

## 七、Mihomo Party vs Clash Verge Rev 深度对比

很多 Windows 和 macOS 用户都会在这两款优秀的开源客户端之间犹豫。下面这张横向对比表能帮你根据自身习惯一次选对：

| 对比维度 | Mihomo Party | Clash Verge Rev |
| --- | --- | --- |
| UI 技术栈 | Electron（自带 Chromium） | Tauri + Rust（调用系统 WebView2/WKWebView） |
| 内存与安装包体积 | 相对偏大（通常 200MB+ 内存） | 更轻巧省资源（安装体积小） |
| 内核 | Mihomo（支持内核切换/更新） | Mihomo（支持内核切换/更新） |
| 图形化设置完整度 | 非常高，几乎覆盖全部高频参数 | 适中，保持页面简洁直观 |
| 内置 Sub-Store | 原生内置，多订阅聚合方便 | 无内置，需外部工具或自行托管 |
| 主题与外观自定义 | 极其丰富（字体/图标/CSS/悬浮窗） | 简洁现代，支持基础深浅色与图标 |
| 精简版 Win10 兼容性 | 无需单独装 WebView2，开箱即用 | 依赖 WebView2（需用 fixed 版或补装） |
| 更适合人群 | 爱折腾多订阅、想用图形界面调 DNS/覆写 | 追求轻量常驻、低资源占用、简洁省心 |

如果你想把 v2rayN 也放进横向比较，请直接阅读 [Windows Clash 客户端选择对比](/guide/windows-clash-clients)。

---

## 八、常见故障排查表

| 故障表现 | 可能原因 | 处理建议 |
| --- | --- | --- |
| 打开提示“内核启动失败” | 端口冲突、安全软件误杀 `mihomo` 内核文件 | 结束占用端口的程序；将软件目录加入系统安全中心排除项（仅限官方正版包） |
| 覆写启用后订阅加载报错 | YAML 缩进错位或 JS 脚本语法错误 | 先关闭对应覆写确认订阅本身正常，再逐段恢复排查；参见 [YAML 解析错误](/guide/clash-yaml-parse-error) |
| 开启 TUN 后局域网共享/打印机连不上 | 路由表接管了局域网网段或防火墙策略收紧 | 确认 `auto-route` 配置未覆盖内网段，并检查 DNS 绕过与 LAN 访问开关 |
| Sub-Store 页面加载空白或报错 | 内部服务端口被占用或本地回环被代理拦截 | 重启客户端，检查是否同时运行了外部 Sub-Store 或冲突代理 |
| 切换节点后浏览器依然走旧线路 | 长连接保持（HTTP/2、QUIC、WebSocket） | 在“连接”面板点击“关闭所有连接”，强制新建连接走新节点 |

---

## 九、常见问题（FAQ）

**Q1：Mihomo Party 和 Clash Verge Rev 是同一个团队做的吗？**
不是。它们是两个完全独立的开源社区项目，只是都选择内置并兼容 Mihomo（原 Clash.Meta）开源代理内核。

**Q2：电脑内存只有 8GB，建议用 Mihomo Party 吗？**
如果平时浏览器经常开几十个标签页、同时开 IDE 或大型软件，追求极致省内存的话优先选 [Clash Verge Rev](/guide/clash-verge-rev-setup)；如果 16GB 及以上内存，两款客户端日常运行几乎感觉不到体感负担。

**Q3：更新 Mihomo Party 新版本会丢掉我的订阅和覆写吗？**
正常使用安装包覆盖升级会保留本地配置目录。不过在跨大版本升级前，依然建议先去设置里导出一次本地备份或开启 WebDAV 同步，详见 [Clash 客户端更新与备份](/guide/clash-update-backup)。

**Q4：手机端有 Mihomo Party 吗？**
Mihomo Party 主攻桌面端（Windows / macOS / Linux）。如果你需要在手机上使用 Mihomo 内核客户端，Android 推荐 [FlClash](/guide/flclash-setup-guide) 或 [CMFA](/clients/clash-meta-android)，iOS 推荐 [Stash](/clients/stash) 或 [ClashMi](/clients/clashmi)。

**Q5：为什么开启“规则模式”后，某个海外网站还是打开慢？**
先打开 Mihomo Party 的 **连接（Connections）** 页面，刷新那个网页，观察它的请求是否命中了 `DIRECT` 直连（误判为国内流量），还是走了延迟很高的节点。确认命中的规则后，直接在覆写中添加一条定向分流或切换该策略组节点即可解决。
