---
title: macOS Clash客户端安装：M 系列与 Intel 架构选包及菜单栏配置
description: 解决 macOS 选择 aarch64/x64 安装包、未公证应用拦截及对比 Verge Rev、ClashX Meta 与 Stash。
date: 2026-12-21
---

# macOS Clash客户端安装：M 系列与 Intel 架构选包及菜单栏配置

macOS 用户在安装 Clash 生态客户端时，最容易卡在三个苹果系统特有的门槛上：**M 系列 Apple Silicon 与 Intel 芯片选错安装包**、**Gatekeeper 提示“无法验证开发者 / 应用已损坏”**，以及 **Enhanced Mode / TUN 模式与菜单栏常驻权限配置**。本篇由 **Clash机场选择指南**（2027clashjichang.blog）整理的 macOS 专属指南，会帮你一次性选对软件、正确放行权限，并对比 **Clash Verge Rev**、**Mihomo Party**、**ClashX Meta**、**Stash** 与 **Karing** 五款主流方案。

---

## 一、第一步：确认你的 Mac 是 Apple Silicon 还是 Intel

下错架构虽然不会弄坏电脑，但轻则无法运行，重则在 Rosetta 转译下带来不必要的性能损耗和崩溃。花 5 秒确认芯片类型：

1. 点击屏幕左上角 **苹果图标（）→ 关于本机**。
2. 查看 **芯片 / 处理器** 一栏：
   - 显示 **Apple M1 / M2 / M3 / M4**（含 Pro / Max / Ultra）：属于 **ARM 架构**，下载时认准文件名里的 **`aarch64`** 或 **`arm64`**。
   - 显示 **Intel Core i5 / i7 / i9**：属于 **x86 架构**，下载时认准文件名里的 **`x64`** 或 **`amd64`**。
   - 部分项目会提供 **`universal`** 通用包，两种芯片都能直接原生运行，只是安装包体积稍大。

同时建议保持 macOS 版本在 **12（Monterey）及以上**，对新版系统代理权限和网络扩展兼容性更好。

---

## 二、macOS 五款主流代理客户端横向对比

需要强调的是，这五款软件来自完全不同的独立开发者或社区组织，并非同一“Clash 官方团队”出品（官方下载安全核验见 [Clash 客户端官方下载指南](/guide/clash-official-download)）。

| 客户端 | 获取渠道与费用 | 底层内核 | 交互形态 | 核心亮点 | 适合人群 |
| --- | --- | --- | --- | --- | --- |
| [Clash Verge Rev](/clients/clash-verge-rev) | GitHub 免费开源 | Mihomo | 完整窗口 + 菜单栏 | Tauri 轻量化、TUN/Service Mode 稳健、文档全 | **绝大多数 Mac 用户的稳妥首选** |
| [Mihomo Party](/clients/mihomo-party) | GitHub 免费开源 | Mihomo | 完整窗口 + 菜单栏 | 图形化覆写最强、内置 Sub-Store 多订阅聚合 | 爱折腾多机场订阅与精细化分流用户 |
| [ClashX Meta](/clients/clashx-meta) | GitHub 免费开源 | Mihomo | **极简顶部菜单栏** | 延续经典 ClashX 手感、极低存在感、轻快省电 | 怀念老版 ClashX、只想要顶部小图标的人 |
| [Stash](/clients/stash) | App Store 付费买断（非国区） | 自研兼容 Clash 生态 | 原生 SwiftUI + 菜单栏 | 苹果原生质感极佳、支持 iCloud 与 iPhone/iPad 联动 | 重度苹果生态用户、愿意付费换省心体验 |
| [Karing](/clients/karing) | App Store（非国区）/ GitHub 免费 | sing-box | 现代跨平台界面 | 兼容 Clash 与 sing-box 订阅、跨端联动方便 | 新手与多协议混合订阅用户 |

此外，如果你平时习惯使用老牌 [FlClash](/guide/flclash-setup-guide) 统一 Android 手机和 Mac 电脑的操作逻辑，也可以直接从 FlClash 官方 Releases 下载 `macos-arm64.dmg`。

---

## 三、绕开 macOS “无法验证开发者 / 已损坏”的正确姿势

很多从 GitHub 下载 `.dmg` 安装包的 Mac 新手，把应用拖进 **Applications（应用程序）** 后第一次双击打开，往往会撞上两种苹果 Gatekeeper 安全拦截弹窗：

- **提示 A**：“无法打开某某软件，因为 Apple 无法检查其是否包含恶意软件。”
- **提示 B**：“某某软件已损坏，无法打开。你应该将它移到废纸篓。”

**重要安全前提**：只有在你 **100% 确认安装包来自对应项目的官方 GitHub Releases** 时，才执行下面的放行步骤；如果是从搜索引擎广告站或陌生网盘下的文件，请直接删除！

### 方法一：通过系统设置图形界面放行（对应提示 A）

1. 先尝试打开一次应用，让系统弹出拦截提示并点击“完成/好”。
2. 打开 **系统设置 → 隐私与安全性**，向下滚动到“安全性”区域。
3. 你会看到一条提示：“已阻止使用某某软件，因为无法验证开发者”，点击右侧的 **仍要打开**。
4. 在弹窗中再次确认并输入 Mac 开机密码，即可正常启动。

### 方法二：通过终端命令清除隔离属性（对应提示 B）

如果弹窗直接说“已损坏”，或者隐私设置里没出现“仍要打开”按钮，打开 macOS 自带的 **终端（Terminal）** 应用，根据你安装的软件名称执行对应命令：

```bash
# Clash Verge Rev
sudo xattr -rd com.apple.quarantine "/Applications/Clash Verge.app"

# Mihomo Party
sudo xattr -rd com.apple.quarantine "/Applications/Mihomo Party.app"

# ClashX Meta
sudo xattr -rd com.apple.quarantine "/Applications/ClashX Meta.app"

# FlClash
sudo xattr -rd com.apple.quarantine "/Applications/FlClash.app"
```

按下回车后输入你的 Mac 登录密码（输入过程中**屏幕上不会显示任何字符或星号**，输完直接按回车即可）。命令无报错返回后，重新双击应用就能正常打开。

---

## 四、菜单栏配置与开机自启优化

macOS 的桌面交互与 Windows 最大的区别在于顶部 **菜单栏（Menu Bar）**。日常用好下面几项设置，代理几乎可以做到“无感存在”：

1. **开启开机自启与静默启动**：在软件设置中同时打开“开机自动启动”与“启动时最小化/隐藏主窗口”，避免每次重启 Mac 都弹出大窗口遮挡屏幕。
2. **善用顶部图标状态区分**：大多数 Mac 客户端（如 Clash Verge Rev、ClashX Meta、Stash）都可以根据是否开启“系统代理”或“TUN/增强模式”切换顶部图标的黑白/高亮状态，一眼就能看出当前代理有没有生效。
3. **防止刘海屏隐藏菜单栏图标**：如果你用的是带刘海的 MacBook Pro / MacBook Air，顶部菜单栏图标太多时，代理图标可能会被刘海遮住。可以配合 macOS 菜单栏收纳工具整理顺序，或者按住 `Command` 键拖动代理图标到靠近屏幕右侧的固定位置。
4. **注意退出快捷键**：如果你只是关闭了主窗口（`Command + W` 或点红叉），软件通常仍在菜单栏后台运行；只有按 `Command + Q` 或点击菜单栏“退出”才会彻底关闭内核并清理系统代理。

---

## 五、macOS 系统代理 vs TUN / 增强模式（Helper）

在 Mac 上，浏览器（Safari、Chrome、Arc、Edge）都会乖乖遵守“系统设置 → 网络 → 代理”中的配置。但如果你是开发者或经常使用以下工具，仅靠系统代理可能会遇到局部连不上网的情况：

- 终端命令（`git`、`curl`、`brew`、`pip`、`npm`）
- Docker Desktop、OrbStack、虚拟机
- 部分不遵循系统 HTTP 代理的桌面 App 或游戏

此时就需要使用 **TUN 模式 / 增强模式（Enhanced Mode）**：

- **授权机制**：在 macOS 上创建虚拟网卡并接管系统路由需要 root 特权辅助工具（Helper）或管理员授权。第一次点击开启时，系统会弹窗请求输入开机密码安装辅助服务，允许一次即可长期使用。
- **与系统代理的配合**：开启 TUN 后，通常不需要再同时强制保持浏览器走系统代理，或者保留默认配置即可。遇到虚拟网卡异常可参考 [TUN 模式原理与场景](/guide/tun-mode-explained) 与 [Clash TUN 启动失败排查](/guide/clash-tun-failed)。
- **Surge / Little Snitch / 公司 VPN 冲突提示**：如果你同时安装了其他代理软件或抓包工具（Charles、Proxyman），请不要同时开启两个虚拟网卡接管，以免出现断网或 DNS 回环。

---

## 六、苹果生态联动：Stash 与 iCloud 同步体验

如果你同时使用 iPhone、iPad 和 Mac，并且不介意一次性付费购买正版软件，**Stash**（通过非国区 App Store 获取）提供的体验非常贴合苹果原生直觉：

- 在 iPhone 上导入的 Clash 订阅和规则覆写，可以通过 **iCloud** 自动同步到 Mac 端 Stash。
- 使用苹果原生 SwiftUI 与网络扩展框架，合盖休眠再唤醒后的网络重连速度与稳定性表现优秀，不存在未公证应用 Gatekeeper 拦路的问题。
- 购买前同样注意先准备自己的非国区 Apple ID（操作提示见 [iOS 客户端订阅配置指南](/guide/ios-clash-clients)）。

---

## 七、Mac 进阶实用技巧：终端代理、DNS 刷新与从旧版 ClashX 迁移

### 7.1 不想常开 TUN 时，怎么让终端命令行走代理？

如果你只偶尔在 Mac 终端使用 `brew install`、`git clone`、`pip` 或 `npm` 拉取海外依赖，并不想一直开着 TUN 虚拟网卡，完全可以通过临时导出环境变量解决。先在客户端设置里记下你的 **混合端口（Mixed Port）**，例如 Clash Verge Rev 默认为 `7897`、ClashX Meta 常为 `7890`，然后按需在 `~/.zshrc` 里添加两个快捷函数（`proxy` 与 `unproxy`），只在需要时输入 `proxy` 开启当前窗口代理，用完输入 `unproxy` 立即恢复直连。这样做既不会影响公司内网和局域网 Git 仓库，也能省去频繁授权管理员 Helper 辅助服务的麻烦。

### 7.2 怎么确认你当前运行的客户端是不是 M 系列原生版？

很多用户曾经从老电脑通过“迁移助理”把应用整个搬到新款 Apple Silicon Mac 上，结果一直在用 Rosetta 2 转译运行 Intel 版客户端。你可以在启动客户端后打开 macOS 自带的 **活动监视器（Activity Monitor）**，切换到 **CPU** 标签页，查看 **种类（Kind）** 一列：

- 显示 **Apple**：说明是原生 ARM64/aarch64 架构，效率最高、最省电。
- 显示 **Intel**：说明正在转译运行，建议抽空重新去对应项目的官方 GitHub Releases 下载 `aarch64.dmg` 或 `arm64.dmg` 替换。

### 7.3 从停更的 ClashX / ClashX Pro 无损迁移清单

如果你之前一直用的是旧版 ClashX 或 ClashX Pro，打算切换到 Clash Verge Rev、Mihomo Party 或 ClashX Meta，请按以下顺序操作以免断网：

1. 先打开旧版 ClashX 的配置文件夹，把你正在使用的 **远程订阅链接** 复制到备忘录保存好，并记下自己额外加过的直连域名。
2. 从菜单栏**彻底退出旧版 ClashX**，确认顶部图标消失且系统设置里的 Wi-Fi 代理已经恢复关闭。
3. 安装新版客户端并完成 Gatekeeper 放行，导入同一条订阅链接，先在“规则模式”下测延迟并测试海外与国内网页。
4. 确认新客户端连续稳定使用两天以上、休眠唤醒与开机自启都无异常后，再把旧版 ClashX 拖入废纸篓并从“系统设置 → 通用 → 登录项”中移除旧的开机启动项与残留辅助服务。

### 7.4 切换 Wi-Fi 或节点后 macOS 仍命中旧解析结果怎么办？

macOS 自带系统级 DNS 缓存，有时明明已经切换了代理节点或刚修正了分流规则，Safari 访问某个域名依然卡在旧结果。除了在浏览器内强刷页面（`Command + Shift + R`）或关闭客户端所有活跃连接外，还可以打开终端执行 `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder` 清理系统 DNS 缓存，并确保当前网络设置里的 DNS 没有被历史抓包工具或老旧 VPN 插件写死为失效地址。

---

## 八、macOS 常见故障排查表

| 故障现象 | 常见根因 | 解决方法 |
| --- | --- | --- |
| 打开提示“已损坏，无法打开” | macOS Quarantine 隔离属性拦截未公证开源应用 | 核实官方 GitHub 来源后，终端执行 `sudo xattr -rd com.apple.quarantine` 命令 |
| 双击打开立刻闪退或图标跳两下消失 | Apple Silicon 与 Intel 架构选错，或系统版本过低 | 重新核对“关于本机”芯片，重新下载正确架构的 `.dmg` |
| 休眠唤醒后所有网页转圈打不开 | Mac 从休眠切回 Wi-Fi 后旧连接失效或 DNS 缓存异常 | 在客户端内关闭所有活跃连接、切换一次节点，或重新开关代理 |
| 退出客户端后 Safari 和 Chrome 上不了网 | 异常退出导致 macOS 系统代理残留 `127.0.0.1` | 打开“系统设置 → 网络 → 当前 Wi-Fi → 详细信息 → 代理”，关闭残留的网页/安全网页/SOCKS 代理 |
| Homebrew / Git 拉取超时 | 仅开了系统代理，终端默认未走代理 | 开启客户端 TUN 模式，或在终端导出 `https_proxy` 环境变量 |
| 公司 VPN 连上后全网断线 | TUN 模式路由与公司 VPN（如 AnyConnect/WireGuard）冲突 | 关闭客户端 TUN，改用仅系统代理模式并把公司内网域名加入绕过列表 |

---

## 九、常见问题（FAQ）

**Q1：M 系列 Mac 装了 Intel (`x64`) 版 Clash 客户端会怎么样？**
如果电脑装了 Rosetta 2，它可能勉强能启动，但内存占用与功耗会偏高，且部分内核子进程更容易出现兼容性报错。请务必直接下载 `aarch64` 或 `arm64` 原生包。

**Q2：Mac 上可以同时装 Clash Verge Rev 和 ClashX Meta 吗？**
可以同时安装，但日常**只打开一个**运行。如果你担心两者同时残留导致系统代理混乱，切换前务必从菜单栏彻底“退出”前一个软件。

**Q3：为什么 macOS 菜单栏的代理软件有时会弹出“钥匙串”密码请求？**
部分软件（例如安装辅助工具、读取或同步加密凭据时）会请求访问 macOS 登录钥匙串。核实软件来自官方正版后输入开机密码点“始终允许”即可。

**Q4：Mac 上用哪家 Clash 机场订阅体验最好？**
客户端本身只负责执行规则，体验取决于机场线路延迟、高峰期稳定性以及是否完整支持 Mihomo 协议。选型建议参考 [2027 Clash 机场排行榜](/ranking/2027) 与 [稳定 Clash 机场选购标准](/guide/stable-clash-airports)。

**Q5：更新 macOS 大版本（如系统大升级）后代理突然不能用了怎么办？**
大版本系统升级偶尔会重置网络扩展权限或辅助服务（Helper）。只需重新卸载并安装一次 Service Mode / Helper，同时检查客户端是否已经发布适配新 macOS 的更新版本（更新前备份步骤见 [Clash 客户端更新与备份](/guide/clash-update-backup)）。
