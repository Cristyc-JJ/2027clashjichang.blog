---
title: Clash客户端官方下载指南：区分原版停更与活跃继任项目
description: 梳理 Windows、macOS、Android、iOS 各平台安全官方 GitHub Releases 与 App Store 渠道，远离仿冒下载站。
date: 2026-12-21
---

# Clash客户端官方下载指南：区分原版停更与活跃继任项目

在搜索引擎里直接输入“Clash 下载”“Clash 官网”“Clash for Windows 最新版”，排在前几页的结果里往往混杂着大量仿冒站点、套壳安装器和带推广木马的下载链接。**Clash机场选择指南**（2027clashjichang.blog）整理这份官方下载指南的目的，就是帮助你在下载任何代理客户端之前，先搞清楚哪些项目已经停更归档、哪些开源项目正在活跃维护、各平台的唯一可信获取渠道在哪里，以及如何在双击安装前完成最基础的安全校验。

需要从第一行就明确一个核心事实：**Clash 原版生态并没有一个统一的“官方总公司”**。Clash Verge Rev、Mihomo Party、FlClash、ClashX Meta、Stash、Shadowrocket 等软件由完全不同的独立开发者或开源组织维护，它们只是兼容同一套或相近的配置格式，或共同调用 Mihomo（原 Clash.Meta）等开源代理内核。任何声称自己是“Clash 唯一官方客户端下载中心”“全平台 Clash 官方网站”并要求你输入订阅链接或支付“软件激活费”的第三方网站，都属于需要立刻远离的高风险页面。

---

## 一、原版停更时间线与生态现状

理解“为什么找不到 Clash 官网”，首先要了解 2023 年底至今的代理客户端生态演变。早期用户习惯将整类工具统称为“Clash”，但实际上不同平台的停更情况与继任路径完全不同。

### 1.1 已停更/删库归档的历史项目

| 历史项目名称 | 所在平台 | 原作者/仓库状态 | 为什么不建议继续新装 |
| --- | --- | --- | --- |
| Clash 原版内核 | 跨平台 CLI | Dreamacro 仓库已删库归档 | 缺少对 Hysteria2、TUIC、VLESS Reality 等新协议的支持，无法适配 2027 年主流节点 |
| Clash for Windows (CFW) | Windows / macOS | 2023 年 11 月宣布停止更新 | 长期无安全补丁，旧版 Electron 与旧内核存在已知兼容与安全隐患，网上“汉化最新版”重灾区 |
| ClashX / ClashX Pro | macOS | 原作者归档停更 | 对新版 macOS 与 Apple Silicon 适配停滞，无法解析新协议订阅字段 |
| Clash for Android (CFA) | Android | 原仓库停更 | 缺少新版安卓后台保活与 TLS/QUIC 协议支持 |
| Clash.Meta 原名称 | 跨平台内核 | 更名为 Mihomo | 仅名称与组织迁移，实际内核已由 MetaCubeX/mihomo 持续维护 |

很多人仍在使用别人网盘里流传的“Clash for Windows 0.20.39 汉化绿色版”或“Clash for Android 2.5.12 最终版”。这些历史安装包不仅无法识别现代订阅中常见的 `vless` + `reality`、`hysteria2`、`tuic`、`anytls` 等协议字段，更容易被黑产团队二次打包——表面上是熟悉的界面，后台却静默植入剪贴板劫持、浏览器书签篡改、代理流量转发甚至窃取本地敏感文件的木马程序。

### 1.2 图形客户端（GUI）与代理内核（Core）的区别

想要彻底辨别官方渠道，必须把“外壳”和“引擎”分开看待（更深入的原理说明见 [Mihomo 内核与 Clash 客户端关系](/guide/mihomo-core-guide)）：

- **代理内核（Core）**：负责真正的协议握手、加密隧道建立、DNS 解析、规则分流与流量转发。目前 Clash 生态最主流的活跃开源内核是 **Mihomo**（原 Clash.Meta），此外还有 **sing-box** 与 **Xray-core**。
- **图形客户端（GUI）**：负责提供按钮、订阅列表、节点延迟测速、托盘图标、TUN 开关、配置覆写等可视化界面。GUI 软件通常内置某个版本的内核，或者允许你在设置中手动更新内核文件。

因此，所谓“官方下载”，实际上是指：**去该 GUI 客户端自己的 GitHub Releases 官方发布页，或者 iOS/macOS 对应开发者的 App Store 正版页面下载安装包**，而不是去某个来历不明的聚合站下载打包好的压缩包。

---

## 二、各平台安全官方下载渠道总表

以下按操作系统整理截至当前最主流、维护状态清晰且具备明确开源仓库或 App Store 正版标识的客户端渠道。站内也提供对应软件的详细评测与配置说明，你可以点击内链进一步查阅。

### 2.1 Windows 桌面端渠道

Windows 是仿冒下载站的重灾区，务必只从以下官方开源仓库的 **Releases** 页面下载安装包：

| 客户端 | 开源仓库标识（GitHub） | 内核 | 推荐安装包后缀 | 站内详解 |
| --- | --- | --- | --- | --- |
| Clash Verge Rev | `clash-verge-rev/clash-verge-rev` | Mihomo | `x64-setup.exe`（通用 PC） / `arm64-setup.exe`（ARM 本） | [Clash Verge Rev 详情](/clients/clash-verge-rev) |
| Mihomo Party | `mihomo-party-org/mihomo-party` | Mihomo | `windows-x64-setup.exe` | [Mihomo Party 详情](/clients/mihomo-party) |
| FlClash | `chen08209/FlClash` | Mihomo | `windows-amd64-setup.exe` | [FlClash 详情](/clients/flclash) |
| v2rayN | `2dust/v2rayN` | Xray / sing-box / Mihomo | `v2rayN-windows-64-With-Core.zip` | [v2rayN 详情](/clients/v2rayn) |
| Hiddify | `hiddify/hiddify-app` | sing-box | `Hiddify-Windows-Setup-x64.Msix` / `exe` | [Hiddify 详情](/clients/hiddify) |
| Karing | `KaringX/karing` | sing-box | `windows_x64.exe` | [Karing 详情](/clients/karing) |

在 Windows 上，如果你不清楚电脑是 x64 还是 ARM64，可以按 `Win + X` → 点击“系统” → 查看“系统类型”：绝大多数 Intel 与 AMD 台式机、笔记本都是 **64 位操作系统，基于 x64 的处理器**，对应选择包含 `x64` 或 `amd64` 的安装包即可。

### 2.2 macOS 桌面端渠道

macOS 下载最容易出错的是芯片架构混淆（M 系列 Apple Silicon vs Intel 芯片）以及未公证应用的首次拦截提示：

| 客户端 | 官方渠道 | 架构选择要点 | 适用特点 | 站内详解 |
| --- | --- | --- | --- | --- |
| Clash Verge Rev | GitHub `clash-verge-rev/clash-verge-rev` | M 系列选 `aarch64.dmg`；Intel 选 `x64.dmg` | 跨平台主力、TUN/Service Mode 稳定 | [Clash Verge Rev 详情](/clients/clash-verge-rev) |
| Mihomo Party | GitHub `mihomo-party-org/mihomo-party` | M 系列选 `arm64.dmg`；Intel 选 `x64.dmg` | 图形化覆写强、内置 Sub-Store | [Mihomo Party 详情](/clients/mihomo-party) |
| ClashX Meta | GitHub `MetaCubeX/ClashX.Meta` | 提供通用或对应架构 `dmg` | 极简轻量顶部菜单栏体验 | [ClashX Meta 详情](/clients/clashx-meta) |
| Stash | macOS App Store（非国区账号） | 自动匹配芯片架构 | 付费正版、iCloud 与 iOS 联动 | [Stash 详情](/clients/stash) |
| Karing | GitHub / App Store（非国区） | 自动匹配或按架构下载 | 界面简洁、兼容 Clash 与 sing-box | [Karing 详情](/clients/karing) |

点击屏幕左上角苹果图标 → “关于本机”：看到 **Apple M1/M2/M3/M4** 属于 ARM 架构，选 `aarch64` 或 `arm64`；看到 **Intel Core** 才选 `x64` 或 `x86_64`。

### 2.3 Android 移动端渠道

Android 端尽量避免通过浏览器广告、短信链接或第三方应用市场下载 APK，优先使用 GitHub Releases 或 F-Droid 等开源可信渠道：

| 客户端 | 官方开源仓库（GitHub） | 手机通用 APK 后缀 | 站内详解 |
| --- | --- | --- | --- |
| Clash Meta for Android (CMFA) | `MetaCubeX/ClashMetaForAndroid` | `arm64-v8a-release.apk`（绝大多数近年手机） | [CMFA 详情](/clients/clash-meta-android) |
| FlClash | `chen08209/FlClash` | `android-arm64-v8a.apk` | [FlClash 详情](/clients/flclash) |
| v2rayNG | `2dust/v2rayNG` | `arm64-v8a.apk` | [v2rayNG 详情](/clients/v2rayng) |
| ClashMi | `KaringX/clashmi` | `android_arm64-v8a.apk` | [ClashMi 详情](/clients/clashmi) |
| sing-box (SFA) | `SagerNet/sing-box` | `arm64-v8a.apk` | [sing-box 详情](/clients/sing-box) |
| Hiddify | `hiddify/hiddify-app` | `android-arm64.apk` | [Hiddify 详情](/clients/hiddify) |

如果实在无法确定老旧安卓手机是不是 32 位系统，或者你不想判断架构，部分仓库会提供 `universal-release.apk` 通用包，但体积会明显大于 `arm64-v8a`。安装完成后，别忘了参考 [Android Clash 客户端选型与保活](/guide/android-clash-clients) 关闭电池优化，否则锁屏几分钟就可能断流。

### 2.4 iOS / iPadOS 移动端渠道

苹果移动端由于系统沙盒与签名机制限制，**绝大多数用户必须通过非中国大陆地区的 App Store 获取正版应用**：

- **Shadowrocket（小火箭）**：付费应用（美区通常约 $2.99），注意核对开发者名称为 **Shadow Launch Technology Limited**，避免误买同名或图标高度相似的山寨工具。详见 [Shadowrocket 详情](/clients/shadowrocket)。
- **Stash**：面向 Clash 规则生态的付费正版客户端，适合桌面端已经在用 Clash/Mihomo 并想保持规则一致的用户。详见 [Stash 详情](/clients/stash)。
- **Karing**：免费且界面简洁的多协议客户端，兼容 Clash 与 sing-box 订阅。详见 [Karing 详情](/clients/karing)。
- **ClashMi**：轻量专注 Mihomo 配置生态的 iOS/跨平台选择。详见 [ClashMi 详情](/clients/clashmi)。
- **sing-box VT**：官方 sing-box 团队推出的免费应用，适合使用原生 sing-box JSON 订阅的进阶用户。详见 [sing-box 详情](/clients/sing-box)。

切勿在任何网页点击“免越狱 TF 签名”“企业证书直装小火箭”等链接。企业证书描述文件一旦安装，不仅随时掉签导致无法联网，还可能诱导开启“信任证书”，带来严重的隐私和资金安全风险。更多细节可阅读 [iOS 客户端订阅配置指南](/guide/ios-clash-clients)。

### 2.5 软路由与 Linux 网关

如果你计划在 OpenWrt 软路由或家庭网关上部署透明代理，核心组件依然是通过官方开源插件仓库获取，例如 [OpenClash 详情](/clients/openclash)（`vernesong/OpenClash`）。路由器部署涉及防火墙规则、IPv6 与局域网 DNS 接管，务必先确保本机单端客户端已经跑通，再考虑全屋透明代理。

---

## 三、如何识别仿冒下载站与投毒安装包

仿冒站点通常非常擅长模仿 GitHub 风格或制作精致的中文着陆页，但只要掌握下面这套“五步核验法”，就能过滤掉 99% 的假站。

### 3.1 仿冒站点的典型特征对照

| 核验维度 | 正常官方开源渠道特征 | 高风险仿冒站点特征 |
| --- | --- | --- |
| 域名与托管平台 | 明确指向 `github.com/<组织>/<仓库>/releases` 或苹果官方商店 | 拼写怪异的 `.cc` / `.top` / `.xyz` / 含“clash-official”“clash-cn”等域名 |
| 收费与导流方式 | 开源客户端本身免费无弹窗广告（App Store 付费工具除外） | 首页满屏“高速机场推荐”弹窗、强制关注公众号/加 QQ 群拿解压密码 |
| 版本号与更新时间 | 与 GitHub Releases 列表完全一致，有完整 Commit 与 Changelog | 停留在早已停更的“Clash for Windows 2027 最新汉化版”等荒谬标题 |
| 下载文件形态 | 标准 `.exe` / `.dmg` / `.apk` / `.AppImage` / `.zip` 且无加密 | 下载到带密码的 `.rar`、`.7z` 或要求运行 `.bat` 激活脚本的压缩包 |
| 安装时权限请求 | 仅在开启 TUN/服务模式时提示系统管理员授权 | 首次安装就提示关闭杀毒软件、添加全局白名单或要求输入网银/苹果密码 |

### 3.2 下载后的三项安全检查

1. **核对 GitHub 仓库元数据**：进入仓库页面后，确认右上角 Star 数量合理（主流客户端通常有数千至数万 Star）、Releases 持续有近期更新记录、且没有挂着“Moved to / Deprecated”的归档横幅。
2. **核对 SHA-256 哈希值（推荐）**：正规开源项目的 Releases 页面通常会附带 `SHA256SUMS` 文件或校验码。在 Windows PowerShell 中运行 `Get-FileHash` 或在 macOS/Linux 终端运行 `shasum -a 256`，确认本地文件哈希与官方发布页完全一致，可彻底排除下载过程中被中间人劫持替换的可能。
3. **理性看待未签名软件的系统拦截**：Windows SmartScreen 或 macOS Gatekeeper 弹窗并不一定等于“有病毒”，因为很多免费开源项目没有每年花数百美元购买商业代码签名证书。**关键前提是你确认文件 100% 来自官方 GitHub Releases 且哈希一致**；如果文件来自第三方网盘或搜索广告页，一旦拦截请直接删除，切勿强行放行。

---

## 四、首次无法访问 GitHub 时的安全解决思路

很多新手会陷入一个“先有鸡还是先有蛋”的窘境：还没装上代理客户端，本地网络又打开不了 GitHub Releases 或下载速度只有几 KB/s。此时请遵循**由安全到次安全**的替代策略：

1. **通过手机端可信网络或已知朋友的官方包转存**：请已经在使用正版客户端的同事或朋友，直接从官方 GitHub Releases 下载原始安装包发给你，拿到后依然用哈希值核对。
2. **使用受信任的机场后台内嵌的官方跳转链接**：正规机场控制台通常只贴出指向 GitHub Releases 或 App Store 的说明文档与跳转地址。选服务时可参考站内 [2027 Clash 机场排行榜](/ranking/2027) 与 [EdgeNova 等评测页面](/airports/edgenova)，切勿使用要求你下载“专属魔改客户端”且不提供通用订阅地址的服务商。
3. **慎用匿名“GitHub 加速下载站”**：如果不得不借用公共反代加速链接，尽量只加速已确认的小文件，并且在下载完成后**务必与官方原页展示的 SHA-256 校验值做比对**；一旦校验值缺失或不一致，立刻丢弃。

---

## 五、如果已经不小心安装了仿冒客户端怎么办？

如果你发现自己曾经在不明网站下载过所谓的“Clash 官网中文版”，或者电脑近期出现莫名弹窗、浏览器首页被篡改、剪贴板地址被替换、订阅链接莫名多出流量消耗，请按以下顺序紧急止损：

1. **立刻断开当前代理并退出可疑进程**：在任务管理器或活动监视器中彻底结束该软件及可疑子进程，同时检查系统代理设置是否被强制锁死在 `127.0.0.1` 的某个异常端口。
2. **卸载并清理残留目录**：彻底卸载可疑客户端，删除其配置目录，同时检查浏览器扩展程序列表，移除来历不明的代理或脚本插件。
3. **全盘扫描与系统修复**：使用 Windows Defender（微软自带安全中心）进行离线全盘扫描；必要时检查 `hosts` 文件和系统启动项（任务管理器“启动应用”）。
4. **重置订阅与关键账号密码**：进入机场后台**立即重置订阅链接**（让旧的可能泄露的订阅 Token 失效），并在确保设备干净的前提下，修改常用邮箱、GitHub、加密货币钱包或重要平台密码，开启双重验证（2FA）。

---

## 六、选定客户端后的下一步行动路线

下好了正版客户端，只是完成了整个流程的第一步。为了避免你在首次配置时反复踩坑，建议按下面这条最短路径依次操作：

1. **完成首次安装与初始化**：
   - Windows/macOS 主力用户直接查看 [Clash Verge Rev 安装教程](/guide/clash-verge-rev-setup) 或 [Mihomo Party 安装与使用](/guide/mihomo-party-guide)。
   - 想统一手机和电脑操作界面的用户查看 [FlClash 安装教程](/guide/flclash-setup-guide)。
2. **获取并导入 Clash 订阅**：参考 [订阅导入完整教程](/guide/import-subscription) 与 [订阅兼容性说明](/guide/clash-sub-compatibility)，确认导入后节点延迟正常。
3. **开启分流模式与日常维护**：了解 [全局与规则模式区别](/guide/global-vs-rule-mode)，并按 [Clash 客户端更新与备份](/guide/clash-update-backup) 养成升级前备份习惯。

---

## 七、常见问题（FAQ）

**Q1：Clash for Windows 停更后还能继续用吗？**
如果你只是在旧设备上连非常基础的 SS/Trojan 节点，老版本短时间内可能还能连通，但不推荐继续作为主力工具。它既无法支持 Hysteria2、VLESS Reality 等新协议，也不再修复底层安全漏洞。建议抽 10 分钟迁移到 [Clash Verge Rev](/clients/clash-verge-rev) 或 [Mihomo Party](/clients/mihomo-party)。

**Q2：为什么同一个客户端有 `setup.exe`、`portable.zip` 和 `msi` 好几种包？**
`setup.exe` 是标准安装版（推荐绝大多数新手，自动创建快捷方式与卸载入口）；`portable` 是绿色便携版（解压即用，适合放在 U 盘或多系统环境下使用，但部分客户端的 Service Mode 服务模式在便携模式下权限配置更繁琐）；`msi` 适合企业或标准 Windows 安装器环境。

**Q3：下载 Clash 客户端需要付费吗？**
Windows、macOS、Android 上的主流开源客户端（Clash Verge Rev、Mihomo Party、FlClash、CMFA、v2rayN、v2rayNG、Hiddify、Karing 等）**全部免费且开源**。只有在苹果 App Store 上的部分商业客户端（如 Shadowrocket、Stash）存在一次性买断收费。任何向你兜售“Clash Verge Rev 专业激活码”的行为都是诈骗。

**Q4：苹果手机国区 App Store 搜不到 Shadowrocket 和 Stash 怎么办？**
这是正常现象，相关应用未在中国大陆区 App Store 上架。你需要切换到一个非国区（如美区、港区、台区等）的 Apple ID 登录 **App Store**（注意不是在“设置”最顶部登录 iCloud，避免锁机或照片同步混乱），再搜索正版应用名称下载。

**Q5：为什么 GitHub Releases 里的文件名带有 `alpha`、`beta`、`rc`、`nightly` 字样？**
这些属于测试或预览构建，适合开发者或想抢先体验新功能的进阶用户。日常办公与学习请务必选择标记为 **Latest** 的正式稳定版（Stable），避免遇到未知崩溃或配置字段变更导致断网。
