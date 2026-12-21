export interface ArticleMeta {
  slug: string;
  title: string;
  category: 'A' | 'B' | 'C' | 'D';
  categoryLabel: string;
  summary: string;
  keyword: string;
  date: string;
  readTime: string;
  featured?: boolean;
}

export const articleCategories = {
  A: { label: 'Clash机场推荐与排行榜', desc: '2027 排行、套餐比较、流量与购买避坑（12 篇）' },
  B: { label: 'Clash下载与客户端教程', desc: '官方下载、多系统安装与版本维护（10 篇）' },
  C: { label: 'Clash订阅与配置教程', desc: '订阅导入、规则分流、TUN 与备份（10 篇）' },
  D: { label: 'Clash故障排查与 FAQ', desc: '连接失败、超时、DNS 与报错定位（10 篇）' },
} as const;

export const articles: ArticleMeta[] = [
  // A: Clash机场推荐与排行榜 (12)
  { slug: '/guide/2027-clash-ranking', title: '2027 Clash机场推荐排行榜：评选标准与资料核验说明', category: 'A', categoryLabel: 'Clash机场推荐与排行榜', summary: '拆解 2027 年度 S/A/B 分级规则、真实资料来源与边缘节点（EdgeNova）方案。', keyword: '2027 Clash机场推荐排行榜', date: '2026-12-21', readTime: '12 分钟', featured: true },
  { slug: '/guide/2027-how-to-choose', title: '2027 Clash机场推荐指南：6 个核验维度避开常见宣传陷阱', category: 'A', categoryLabel: 'Clash机场推荐与排行榜', summary: '从体验月付、折算价辨析、订阅兼容性、重置周期到售后条款的系统决策清单。', keyword: '2027 Clash机场推荐指南', date: '2026-12-21', readTime: '10 分钟', featured: true },
  { slug: '/guide/ranking-methodology', title: 'Clash机场推荐榜如何评选？公开分级方法与商业披露原则', category: 'A', categoryLabel: 'Clash机场推荐与排行榜', summary: '说明本站如何将商业合作披露与客观字段核验分离，拒绝虚构测速与假评分。', keyword: 'Clash机场推荐榜如何评选', date: '2026-12-21', readTime: '8 分钟' },
  { slug: '/guide/which-clash-airport-best', title: 'Clash机场哪个好？按预算、设备与流量拆解 12 家收录品牌', category: 'A', categoryLabel: 'Clash机场推荐与排行榜', summary: '对比边缘节点、极连云、光年梯、速界、快狸、可信云等 12 家品牌核心差异。', keyword: 'Clash机场哪个好', date: '2026-12-21', readTime: '11 分钟' },
  { slug: '/guide/good-clash-airport-guide', title: '好用的Clash机场怎么选？稳定连接、协议与售后综合评估', category: 'A', categoryLabel: 'Clash机场推荐与排行榜', summary: '从实际使用体验出发评估 Clash 机场的关键指标，避免盲目追求夸张参数。', keyword: '好用的Clash机场', date: '2026-12-21', readTime: '9 分钟' },
  { slug: '/guide/stable-clash-airports', title: '稳定Clash机场推荐：IPLC、IEPL 与 BGP 架构差异实务解析', category: 'A', categoryLabel: 'Clash机场推荐与排行榜', summary: '围绕晚高峰抗波动、双入口冗余与本地三网差异，讲解如何筛选稳定机场。', keyword: '稳定Clash机场推荐', date: '2026-12-21', readTime: '10 分钟' },
  { slug: '/guide/cheap-clash-airports', title: '便宜Clash机场推荐：¥5.9/月年付用券与 ¥15/月体验档怎么看', category: 'A', categoryLabel: 'Clash机场推荐与排行榜', summary: '拆解低价 Clash 机场真实账单结构，区分年付折算价、体验月付与 8/7 折优惠码。', keyword: '便宜Clash机场推荐', date: '2026-12-21', readTime: '9 分钟' },
  { slug: '/guide/clash-plan-price-compare', title: 'Clash机场套餐价格比较：12 家品牌月付、年付与不限时档位表', category: 'A', categoryLabel: 'Clash机场推荐与排行榜', summary: '横向汇总 12 家已收录机场参考起步价、优惠码、流量配额与倍率信息。', keyword: 'Clash机场套餐价格比较', date: '2026-12-21', readTime: '10 分钟' },
  { slug: '/guide/choose-traffic-plan', title: 'Clash机场流量怎么选择？45GB/月、100GB 与不限时包对比', category: 'A', categoryLabel: 'Clash机场推荐与排行榜', summary: '估算办公、AI 工具与高清视频的月流量区间，帮你选对最划算的流量档位。', keyword: 'Clash机场流量怎么选择', date: '2026-12-21', readTime: '8 分钟' },
  { slug: '/guide/beginner-clash-airport-guide', title: '新手Clash机场选择指南：从第一笔月付订单到连上第一个节点', category: 'A', categoryLabel: 'Clash机场推荐与排行榜', summary: '零基础入门路线图：避开长周期风险，先用低门槛月付跑通完整订阅体验。', keyword: '新手Clash机场选择指南', date: '2026-12-21', readTime: '9 分钟' },
  { slug: '/guide/clash-vs-normal-airport', title: 'Clash机场订阅兼容性指南：与普通机场有什么本质区别', category: 'A', categoryLabel: 'Clash机场推荐与排行榜', summary: '剖析原生 YAML 订阅与单节点链接的差异，解释策略组与规则集的实用价值。', keyword: 'Clash机场订阅兼容性', date: '2026-12-21', readTime: '8 分钟' },
  { slug: '/guide/clash-buying-pitfalls', title: 'Clash机场常见购买误区：10 个让新手多花钱的真实坑点', category: 'A', categoryLabel: 'Clash机场推荐与排行榜', summary: '逐条拆解误看折算价、轻信跑分图、盲买不适合的大流量包与忽略重置规则等问题。', keyword: 'Clash机场常见购买误区', date: '2026-12-21', readTime: '9 分钟' },

  // B: Clash下载与客户端教程 (10)
  { slug: '/guide/clash-official-download', title: 'Clash客户端官方下载指南：区分原版停更与活跃继任项目', category: 'B', categoryLabel: 'Clash下载与客户端教程', summary: '梳理各平台安全官方 GitHub Releases 与 App Store 渠道，远离仿冒下载站。', keyword: 'Clash客户端官方下载', date: '2026-12-21', readTime: '9 分钟', featured: true },
  { slug: '/guide/clash-verge-rev-setup', title: 'Clash Verge Rev安装教程：从官方下载到首次连接成功', category: 'B', categoryLabel: 'Clash下载与客户端教程', summary: '涵盖 Win/Mac 架构选包、Service Mode 安装、订阅导入与系统代理开启。', keyword: 'Clash Verge Rev安装教程', date: '2026-12-21', readTime: '9 分钟', featured: true },
  { slug: '/guide/mihomo-party-guide', title: 'Mihomo Party安装与使用：图形化覆写与多订阅管理教程', category: 'B', categoryLabel: 'Clash下载与客户端教程', summary: '介绍 Mihomo Party 桌面端特点、安装要点、与 Clash Verge Rev 的差异对比。', keyword: 'Mihomo Party安装与使用', date: '2026-12-21', readTime: '8 分钟' },
  { slug: '/guide/flclash-setup-guide', title: 'FlClash安装教程：Flutter 跨平台 Mihomo 客户端上手全流程', category: 'B', categoryLabel: 'Clash下载与客户端教程', summary: '适合 Android 与桌面统一体验用户的 FlClash 安装、导入与后台保活设置。', keyword: 'FlClash安装教程', date: '2026-12-21', readTime: '8 分钟' },
  { slug: '/guide/windows-clash-clients', title: 'Windows Clash客户端选择：Verge Rev、Mihomo Party 与 v2rayN 对比', category: 'B', categoryLabel: 'Clash下载与客户端教程', summary: '按内存占用、覆写难度与协议兼容性帮 Windows 用户挑对主力客户端。', keyword: 'Windows Clash客户端', date: '2026-12-21', readTime: '8 分钟' },
  { slug: '/guide/macos-clash-clients', title: 'macOS Clash客户端安装：M 系列与 Intel 架构选包及菜单栏配置', category: 'B', categoryLabel: 'Clash下载与客户端教程', summary: '对比 Clash Verge Rev、ClashX Meta 与 Stash，并解决未公证应用拦截问题。', keyword: 'macOS Clash客户端', date: '2026-12-21', readTime: '8 分钟' },
  { slug: '/guide/android-clash-clients', title: 'Android Clash客户端使用：CMFA、FlClash、v2rayNG 选型与保活', category: 'B', categoryLabel: 'Clash下载与客户端教程', summary: '覆盖安卓手机 APK 架构选择、分应用代理与避免系统后台杀进程技巧。', keyword: 'Android Clash客户端', date: '2026-12-21', readTime: '8 分钟' },
  { slug: '/guide/ios-clash-clients', title: 'iOS客户端订阅配置：Shadowrocket、Stash、Karing 与 ClashMi 指南', category: 'B', categoryLabel: 'Clash下载与客户端教程', summary: '说明外区 Apple ID 获取注意事项、正版核验与 Clash/通用订阅导入步骤。', keyword: 'iOS Clash客户端配置', date: '2026-12-21', readTime: '9 分钟' },
  { slug: '/guide/mihomo-core-guide', title: 'Clash客户端版本如何选择？Mihomo 内核与 GUI 外壳关系澄清', category: 'B', categoryLabel: 'Clash下载与客户端教程', summary: '理清已停更原版 Clash、Mihomo/sing-box 内核与各开源桌面端之间的层级关系。', keyword: 'Clash客户端版本选择', date: '2026-12-21', readTime: '8 分钟' },
  { slug: '/guide/clash-update-backup', title: 'Clash客户端更新与备份：升级前保留订阅、规则与 WebDAV 设置', category: 'B', categoryLabel: 'Clash下载与客户端教程', summary: '介绍 Stable 稳定版与测试版区别，及无损升级回退的标准备份步骤。', keyword: 'Clash客户端更新与备份', date: '2026-12-21', readTime: '7 分钟' },

  // C: Clash订阅与配置教程 (10)
  { slug: '/guide/import-subscription', title: 'Clash订阅链接怎么导入？多平台通用步骤与 YAML 校验要点', category: 'C', categoryLabel: 'Clash订阅与配置教程', summary: '逐步演示复制 Clash 订阅、导入激活、切换节点与常见格式报错排查。', keyword: 'Clash订阅链接怎么导入', date: '2026-12-21', readTime: '9 分钟', featured: true },
  { slug: '/guide/clash-config-file-guide', title: 'Clash配置文件怎么使用？本地 YAML 导入与结构入门', category: 'C', categoryLabel: 'Clash订阅与配置教程', summary: '解析 `proxies`、`proxy-groups` 与 `rules` 核心段落，教你安全使用本地配置。', keyword: 'Clash配置文件怎么使用', date: '2026-12-21', readTime: '9 分钟' },
  { slug: '/guide/clash-sub-update-tips', title: 'Clash订阅自动更新设置：刷新间隔、UA 兼容与失败回退', category: 'C', categoryLabel: 'Clash订阅与配置教程', summary: '说明合理的自动更新周期、保留旧配置策略以及避免覆写丢失的最佳实践。', keyword: 'Clash订阅自动更新', date: '2026-12-21', readTime: '7 分钟' },
  { slug: '/guide/clash-switch-nodes', title: 'Clash节点怎么切换？手动选区、自动测速与 AI 固定出口策略', category: 'C', categoryLabel: 'Clash订阅与配置教程', summary: '教你区分 select、url-test 与 fallback 策略组，为 ChatGPT/Claude 固定地区。', keyword: 'Clash节点怎么切换', date: '2026-12-21', readTime: '8 分钟' },
  { slug: '/guide/rule-mode-guide', title: 'Clash规则模式怎么设置？自定义直连白名单与分流优化', category: 'C', categoryLabel: 'Clash订阅与配置教程', summary: '讲解 Rule 规则优先级顺序，演示如何给公司内网与国内站点添加直连覆写。', keyword: 'Clash规则模式怎么设置', date: '2026-12-21', readTime: '8 分钟' },
  { slug: '/guide/global-vs-rule-mode', title: 'Clash全局模式和规则模式区别：什么时候该用哪一种', category: 'C', categoryLabel: 'Clash订阅与配置教程', summary: '通过流量消耗、国内速度与排查效率对比 Global、Rule 与 Direct 三种工作模式。', keyword: 'Clash全局模式和规则模式区别', date: '2026-12-21', readTime: '7 分钟' },
  { slug: '/guide/tun-mode-explained', title: 'Clash TUN模式怎么使用？与系统代理的区别及终端接管说明', category: 'C', categoryLabel: 'Clash订阅与配置教程', summary: '说明虚拟网卡 TUN 模式工作原理、Service Mode 授权与 Git/npm 终端代理方案。', keyword: 'Clash TUN模式怎么使用', date: '2026-12-21', readTime: '9 分钟' },
  { slug: '/guide/multi-device-sync', title: 'Clash多个订阅如何管理？多设备使用与订阅链接安全提醒', category: 'C', categoryLabel: 'Clash订阅与配置教程', summary: '如何在同一客户端保存主力与备用订阅，并在手机、电脑间安全同步配置。', keyword: 'Clash多个订阅管理', date: '2026-12-21', readTime: '8 分钟' },
  { slug: '/guide/clash-config-backup', title: 'Clash配置文件如何备份？WebDAV 同步与离线归档指南', category: 'C', categoryLabel: 'Clash订阅与配置教程', summary: '介绍使用 WebDAV 同步配置以及本地离线打包备份时必须注意的隐私安全边界。', keyword: 'Clash配置文件如何备份', date: '2026-12-21', readTime: '7 分钟' },
  { slug: '/guide/clash-sub-compatibility', title: 'Clash机场订阅兼容性问题：YAML、Mihomo 与转换站风险解析', category: 'C', categoryLabel: 'Clash订阅与配置教程', summary: '解决 VLESS/Hysteria2 无法解析及误用第三方在线订阅转换导致的信息泄露风险。', keyword: 'Clash订阅兼容性问题', date: '2026-12-21', readTime: '8 分钟' },

  // D: Clash故障排查与 FAQ (10)
  { slug: '/guide/clash-connect-failed', title: 'Clash连接失败怎么办？从权限、端口到订阅状态的完整定位表', category: 'D', categoryLabel: 'Clash故障排查与 FAQ', summary: '按“本地网络 → 客户端状态 → 订阅凭证 → 服务端线路”四层快速排除故障。', keyword: 'Clash连接失败怎么办', date: '2026-12-21', readTime: '8 分钟' },
  { slug: '/guide/nodes-timeout-fix', title: 'Clash节点超时怎么办？5 分钟本地自检与系统时间校准', category: 'D', categoryLabel: 'Clash故障排查与 FAQ', summary: '教你快速区分系统时间偏差、双开代理软件冲突与机场维护导致的超时问题。', keyword: 'Clash节点超时怎么办', date: '2026-12-21', readTime: '8 分钟' },
  { slug: '/guide/subscription-update-failed', title: 'Clash无法更新订阅怎么办？403、404 与 TLS 超时逐项排查', category: 'D', categoryLabel: 'Clash故障排查与 FAQ', summary: '覆盖 7 类常见订阅更新报错原因、无痕浏览器直连验证方法与应对措施。', keyword: 'Clash无法更新订阅怎么办', date: '2026-12-21', readTime: '8 分钟' },
  { slug: '/guide/connected-no-internet', title: 'Clash显示已连接却无法访问怎么办？代理开关与策略组检查', category: 'D', categoryLabel: 'Clash故障排查与 FAQ', summary: '重点排查系统代理未开、策略组误选 DIRECT、浏览器插件冲突与 IPv6 干扰。', keyword: 'Clash已连接却无法访问', date: '2026-12-21', readTime: '8 分钟' },
  { slug: '/guide/clash-dns-troubleshooting', title: 'Clash DNS异常怎么排查？Fake-IP、缓存刷新与局域网绕过', category: 'D', categoryLabel: 'Clash故障排查与 FAQ', summary: '解决域名无法解析、国内站点跳海外 CDN 以及开启后局域网打印机失效问题。', keyword: 'Clash DNS异常怎么排查', date: '2026-12-21', readTime: '8 分钟' },
  { slug: '/guide/clash-tun-failed', title: 'Clash TUN无法启动怎么办？Service Mode 与杀毒软件冲突解决', category: 'D', categoryLabel: 'Clash故障排查与 FAQ', summary: '逐步修复 Windows 权限弹回、macOS Helper 授权失败与企业 VPN 路由冲突。', keyword: 'Clash TUN无法启动怎么办', date: '2026-12-21', readTime: '8 分钟' },
  { slug: '/guide/clash-yaml-parse-error', title: 'Clash配置文件解析失败怎么办？缩进、编码与覆写脚本排错', category: 'D', categoryLabel: 'Clash故障排查与 FAQ', summary: '常见 `unmarshal errors`、`not a valid yaml` 报错原因与快速恢复默认配置步骤。', keyword: 'Clash配置文件解析失败', date: '2026-12-21', readTime: '8 分钟' },
  { slug: '/guide/all-nodes-unavailable', title: 'Clash节点全部不可用怎么办？交叉测试与备用线路切换指南', category: 'D', categoryLabel: 'Clash故障排查与 FAQ', summary: '通过手机热点对比、后台状态核验与客户端对照，判断是否需要启用备用订阅。', keyword: 'Clash节点全部不可用', date: '2026-12-21', readTime: '7 分钟' },
  { slug: '/guide/clash-startup-failed', title: 'Clash客户端启动失败怎么办？WebView2、端口占用与路径排查', category: 'D', categoryLabel: 'Clash故障排查与 FAQ', summary: '解决双击无响应、白屏闪退、7890 端口被占用以及含中文路径无法启动内核等问题。', keyword: 'Clash客户端启动失败', date: '2026-12-21', readTime: '7 分钟' },
  { slug: '/guide/clash-after-update-broken', title: 'Clash更新版本后无法使用怎么办？内核兼容与无损回退方案', category: 'D', categoryLabel: 'Clash故障排查与 FAQ', summary: '整理大版本升级后服务模式失效、防火墙拦截与规则不兼容的快速恢复清单。', keyword: 'Clash更新版本后无法使用', date: '2026-12-21', readTime: '7 分钟' },
];
