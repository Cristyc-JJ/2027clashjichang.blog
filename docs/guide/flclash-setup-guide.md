---
title: FlClash安装教程：Flutter 跨平台 Mihomo 客户端上手全流程
description: 适合 Android 手机与电脑统一界面的 FlClash 安装步骤、订阅导入与安卓后台保活设置。
date: 2026-12-21
---

# FlClash安装教程：Flutter 跨平台 Mihomo 客户端上手全流程

对于同时拥有 Android 手机、Windows 笔记本甚至 macOS/Linux 设备的用户来说，最折腾的往往不是“软件不好用”，而是**手机一套操作逻辑、电脑又是另一套完全不同的界面和术语**。**FlClash**（开源仓库 `chen08209/FlClash`）正是为了解决这一痛点而走红的跨平台代理客户端：它使用 **Flutter** 打造统一的 Material You 现代界面，底层搭载活跃维护的 **Mihomo（原 Clash.Meta）** 内核，并且天然支持通过 WebDAV 在手机与电脑之间同步配置与订阅。

本篇由 **Clash机场选择指南**（2027clashjichang.blog）整理的上手教程，将从架构选择、跨平台安装、订阅导入、安卓分应用代理、通知栏快捷开关、后台防杀保活到 WebDAV 多端同步，带你完整跑通 FlClash 的日常使用流程。

---

## 一、FlClash 适合谁？核心特点与边界

FlClash 是一个独立的开源社区项目，与 Clash Verge Rev、Mihomo Party、CMFA 等均无官方隶属关系。在动手安装之前，先判断它是否符合你的核心需求：

### 1.1 FlClash 的主要优势

- **全平台界面高度统一**：Android、Windows、macOS、Linux 使用同一套设计语言（仪表盘、代理、配置、工具），学会手机端就等于会了电脑端。
- **内置 Mihomo 内核**：完整支持 Hysteria2、VLESS Reality、TUIC、Trojan、Shadowsocks、WireGuard 等现代协议以及 Fake-IP、规则集（Rule Providers）分流。
- **原生 Material You 视觉**：支持动态取色、深浅主题跟随系统、简洁的流量与连接统计卡片，对手机端触控手势非常友好。
- **WebDAV 一键备份与恢复**：适合在 Android 手机和电脑之间无缝同步个人覆写、订阅地址与基础设置。
- **轻量化与低学习成本**：没有堆积如山的高级工程师面板，高频功能（导入订阅、测速、分应用代理、快捷磁贴、备份）放在最显眼的位置。

### 1.2 什么时候考虑其他客户端

- **iPhone / iPad 用户**：FlClash 主力覆盖 Android 与桌面端，iOS 请查看 [iOS 客户端订阅配置指南](/guide/ios-clash-clients)（推荐 Shadowrocket、Stash、Karing 或 ClashMi）。
- **重度多订阅聚合玩家**：如果你需要在桌面端用内置 Sub-Store 把 4–5 家机场规则深度重组，[Mihomo Party](/guide/mihomo-party-guide) 的图形化覆写与 Sub-Store 会更顺手。
- **追求桌面端极致成熟度**：Windows/macOS 如果你很少在手机端同步，[Clash Verge Rev](/guide/clash-verge-rev-setup) 在桌面系统代理与 Service Mode 细节打磨上同样非常稳健。

---

## 二、官方下载与精准选包指南

请务必只从官方 GitHub 仓库 `chen08209/FlClash` 的 **Releases** 页面下载安装包（防仿冒核验方法见 [Clash 客户端官方下载指南](/guide/clash-official-download)）。

### 2.1 Android APK 架构怎么选

| 文件名关键词 | 适用设备 | 选择建议 |
| --- | --- | --- |
| `android-arm64-v8a.apk` | 2018 年后绝大部分安卓手机/平板（骁龙/天玑/麒麟主流机型） | **95% 以上用户的首选**，体积小、性能好 |
| `android-armeabi-v7a.apk` | 非常老旧的 32 位安卓手机或部分老电视盒子 | 仅在 `arm64-v8a` 提示“与设备不兼容”时使用 |
| `android-x86_64.apk` | 部分安卓模拟器或 x86 平板 | 普通真机不要下载 |

如果不小心下载错了架构，安卓系统会在安装阶段直接提示“未安装应用”或“与您的设备不兼容”，不会损坏手机。换回 `arm64-v8a` 重新安装即可。

### 2.2 桌面端安装包选择

| 平台 | 文件名关键词 | 说明 |
| --- | --- | --- |
| Windows 10/11 (Intel/AMD) | `windows-amd64-setup.exe` | 标准安装版，日常推荐 |
| Windows 便携版 | `windows-amd64.zip` | 解压即用，注意杀毒软件误报 |
| macOS Apple Silicon (M 系列) | `macos-arm64.dmg` | M1/M2/M3/M4 芯片 Mac 必选 |
| macOS Intel | `macos-amd64.dmg` | Intel 芯片老款 Mac |
| Linux | `linux-amd64.deb` / `.AppImage` / `.rpm` | 按发行版选择 |

---

## 三、Android 端安装与首次配置全流程

### 3.1 允许安装未知来源应用

1. 使用浏览器从 GitHub Releases 下载 `FlClash-x.x.x-android-arm64-v8a.apk`。
2. 点击安装包，若国产安卓系统弹出“禁止安装未知来源应用”或“纯净模式/安全守护拦截”，选择“单次授权安装”或核验非第三方广告包后继续安装。
3. 首次打开 FlClash，看到简洁的中文仪表盘页面即可开始导入订阅。

### 3.2 导入 Clash 订阅与首次测速连接

1. 先登录机场控制台（选型参考 [2027 Clash 机场排行榜](/ranking/2027)），复制你的 **Clash/Mihomo 订阅链接**。
2. 切回 FlClash，点击底部导航栏 **配置（Profiles）** → 右下角 **+** 号按钮。
3. 选择 **URL（通过 URL 获取配置）**，粘贴订阅链接并点击提交。
4. 导入完成后，列表会出现新卡片（包含配置名称、流量与更新时间），**轻点一下卡片使其变为选中状态**。
5. 切换到 **代理（Proxies）** 页面，确保顶部模式为 **规则（Rule）**，点击右下角的测速图标进行延迟测试。
6. 确认能看到绿色/黄色延迟数字后，回到 **仪表盘（Dashboard）**，点击右下角的 **启动（播放）按钮**。
7. Android 首次启动 VPN 服务时会弹出系统级确认框“FlClash 想要设置 VPN 连接”，点击 **确定**。
8. 打开浏览器访问海外站点验证连通性，再访问国内常用 App 验证直连速度没有变慢。

---

## 四、Android 必做的三项进阶设置（决定了用得稳不稳）

很多安卓用户装完 FlClash 后第一感觉很好用，但第二天就抱怨“微信消息延迟”“国内银行 App 打不开”“锁屏 10 分钟就断网”。把下面这三项一次性配好，日常体验会提升一个档次。

### 4.1 分应用代理（访问控制）

安卓端 FlClash 的 **工具 → 应用 → 访问控制（Access Control）** 是极其实用的功能，你可以决定哪些 App 走代理、哪些 App 彻底绕过 VPN 直连：

- **白名单模式（仅允许已选应用走代理）**：适合平时只在 Chrome、YouTube、Telegram、GitHub、X 等少数几个海外应用里使用代理的用户。**最大好处是国内微信、支付宝、美团、高德、网银、政企 App 完全不受 VPN 影响，也更省电**。
- **黑名单模式（排除已选应用）**：适合希望全机绝大部分应用默认受规则控制，只把少数爱弹窗风控的银行 App、校园网认证 App、局域网投屏 App 排除在外。

**避坑提醒**：当你选择白名单模式时，记得把“你真正用来看海外内容的浏览器”以及“Telegram / ChatGPT 等客户端”全部勾选进去；如果你发现“明明开启了代理，怎么浏览器上不了外网”，第一时间检查是不是开了白名单却漏勾了浏览器。

### 4.2 国产手机后台保活与防杀后台指南

国内定制安卓系统（MIUI/澎湃 OS、ColorOS、OriginOS、HarmonyOS、MagicOS 等）对后台进程管控极为严格。如果不设置白名单，锁屏几分钟系统就会直接杀掉代理内核导致断流。

| 手机系统 | 推荐操作路径与保活设置 |
| --- | --- |
| 小米 / Redmi (澎湃 OS / MIUI) | 设置 → 应用设置 → FlClash → 省电策略选 **无限制**；开启 **自启动**；多任务界面长按卡片点 **锁定** |
| OPPO / 一加 / 真我 (ColorOS) | 应用信息 → 耗电管理 → 开启 **允许完全后台行为**；允许自启动；多任务窗口锁定 |
| vivo / iQOO (OriginOS) | 应用信息 → 耗电 → **允许后台高耗电**；打开自启动权限；多任务锁定 |
| 华为 / 荣耀 (HarmonyOS / MagicOS) | 启动管理 → 将 FlClash 从“自动管理”改为 **手动管理**，同时开启 **允许自启动、允许关联启动、允许后台活动** |
| 通用 Android / Pixel | 应用信息 → 电池 → 选择 **不受限制（Unrestricted）**；同时关闭系统的“暂停闲置应用活动” |

此外，在手机的 **设置 → 网络和互联网 → VPN** 中，如果你确认需要开机或断线重连时始终保持隧道在线，可以视情况开启“始终开启的 VPN”（但注意**不要**轻易打开“阻止未使用 VPN 的连接”，否则关闭代理或订阅到期时会全机断网）。

### 4.3 下拉通知栏快捷磁贴（Quick Settings Tile）

每天在桌面翻找 App 开关代理很麻烦。你可以从手机顶部下拉控制中心 → 点击编辑按钮 → 把 **FlClash** 的快捷磁贴拖到常用位置。以后出门或看视频时，下拉通知栏点一下就能快速启停代理，无需打开主界面。

---

## 五、桌面端（Windows / macOS）使用差异要点

在电脑上使用 FlClash 的流程与安卓端高度一致，只需要额外注意桌面系统的几个特有设置：

1. **系统代理 vs 虚拟网卡（TUN）**：桌面端同样区分“系统代理”和“TUN 模式”。浏览器日常上网开系统代理即可；终端命令行、Docker 或游戏联机再开虚拟网卡（首次在 Windows/macOS 开启虚拟网卡时会请求管理员授权安装辅助服务）。
2. **macOS Gatekeeper 放行**：如果从官方 `.dmg` 拖入应用程序后提示无法验证开发者或已损坏，在终端运行：

```bash
sudo xattr -rd com.apple.quarantine "/Applications/FlClash.app"
```

3. **开机静默启动与托盘最小化**：在 **工具 → 应用** 中打开自启动与静默启动，避免每次开机弹窗打扰。
4. **Windows SmartScreen**：确认来自 GitHub `chen08209/FlClash` 官方 Releases 后，点“更多信息 → 仍要运行”即可。

---

## 六、用 WebDAV 在手机和电脑之间同步配置

如果你同时在 Android 手机和 Windows/macOS 电脑上安装了 FlClash，**WebDAV 同步**可以省去重复复制订阅、重复配置覆写的麻烦。

### 6.1 配置步骤

1. 准备一个支持 WebDAV 的免费网盘或私有云（例如常见的坚果云免费版应用密码、或自建 Nextcloud / Alist WebDAV）。
2. 打开 FlClash → **工具 → 备份与还原 → WebDAV**。
3. 填入服务器地址、用户名、**应用专用密码**（注意：很多网盘要求用 WebDAV 专属应用密码，而不是登录密码）。
4. 在主设备（已经导好订阅、调好覆写规则的那台）点击 **备份**，上传备份包。
5. 在第二台设备的 FlClash 中填入相同的 WebDAV 参数，点击 **还原**，即可把配置和设置完整同步过去。

更多跨设备同步策略与安全提示，请阅读 [多设备配置同步方案](/guide/multi-device-sync) 与 [Clash 客户端更新与备份](/guide/clash-update-backup)。

---

## 七、FlClash 常见故障排查表

| 现象 | 常见原因 | 解决方案 |
| --- | --- | --- |
| 安卓提示“应用未安装” | APK 架构选错（非 `arm64-v8a`），或之前装过不同签名的魔改版 | 确认下载 `arm64-v8a` 官方包；若签名冲突先备份订阅再卸载旧版重装 |
| 启动后状态显示运行中但打不开外网 | 开了白名单分应用代理漏勾浏览器、系统时间不准、节点全超时 | 检查访问控制模式；核对系统自动对时；测速排查是否订阅过期 |
| 锁屏一段时间后 Telegram 收不到消息 | 手机省电策略杀死后台进程 | 按上表为 FlClash 设为“无限制/允许完全后台行为”并锁定多任务卡片 |
| 更新订阅报错 | 复制错订阅格式、网络屏蔽、链接已过期 | 确认是 Clash 专用 YAML 订阅；切换 Wi-Fi / 4G 流量重试 |
| 电脑端开启虚拟网卡后无网络 | 与其他 VPN/代理软件虚拟网卡冲突，或 DNS 缓存异常 | 退出其他代理软件，参考 [Clash TUN 启动失败排查](/guide/clash-tun-failed) |
| 国内银行/办公 App 报风险提示 | 银行 App 检测到了活动 VPN 接口 | 在 FlClash “访问控制”中把该 App 排除直连，或使用白名单模式 |

---

## 八、常见问题（FAQ）

**Q1：FlClash 和 Clash Meta for Android (CMFA) 哪个更适合安卓手机？**
如果你喜欢**更现代的 Material You 界面、未来也想在电脑上用同款软件并通过 WebDAV 同步**，选 FlClash；如果你手机比较老旧、追求极简原生安卓风格且习惯老版 CMFA 布局，也可以看看 [CMFA 详情](/clients/clash-meta-android) 与 [Android Clash 客户端选型对比](/guide/android-clash-clients)。

**Q2：FlClash 耗电高吗？**
代理软件本身耗电主要来自“后台长连接唤醒”和“高频自动测速”。建议关闭不必要的短周期延迟测速、使用规则模式（减少国内大流量经代理转发），并在访问控制里用白名单仅代理必要海外应用，日常续航影响会非常小。

**Q3：在 FlClash 里怎么判断某个网站到底有没有走代理？**
点击 FlClash 内的 **工具 / 请求（Requests）** 或连接日志页面，在手机浏览器重新打开该网站，就能实时看到目标域名、匹配的规则（如 `GEOIP,CN,DIRECT` 或 `MATCH`）以及最终走的节点名称。

**Q4：FlClash 支持覆盖升级吗？**
支持。只要你一直从同一个官方 GitHub Releases 渠道下载新版本 APK 或桌面安装包，直接安装即可覆盖升级并保留原有订阅和配置（但大版本升级前仍建议先点一次 WebDAV 备份或本地备份）。

**Q5：为什么 FlClash 找不到 Google Play 商店版本？**
FlClash 主要通过 GitHub Releases 官方仓库发布更新。网上任何宣称“FlClash 破解高速版”或带付费会员引导的第三方商店链接均非官方渠道，切勿下载。
