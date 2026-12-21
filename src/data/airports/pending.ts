import type { AirportRecord } from './types';

function makeAirport(cfg: {
  id: string;
  name: string;
  englishName: string;
  monogram: string;
  accentColor: string;
  logo: string;
  recommendationLevel: 'A' | 'B';
  promoCode: string;
  registrationUrl: string;
  price: string;
  traffic: string;
  routeType: string;
  protocols: string;
  devices: string;
  aiSupport: string;
  introduction: string;
  advantages: string[];
  plans: AirportRecord['plans'];
  scenarios: string[];
  rankingReason: string;
}): AirportRecord {
  return {
    id: cfg.id,
    name: cfg.name,
    englishName: cfg.englishName,
    monogram: cfg.monogram,
    accentColor: cfg.accentColor,
    logo: cfg.logo,
    logoIsPlaceholder: false,
    isFeatured: false,
    slug: `/airports/${cfg.id}`,
    promoCode: cfg.promoCode,
    protocols: cfg.protocols,
    devices: cfg.devices,
    aiSupport: cfg.aiSupport,
    introduction: cfg.introduction,
    officialUrl: cfg.registrationUrl,
    registrationUrl: cfg.registrationUrl,
    plans: cfg.plans,
    traffic: cfg.traffic,
    price: cfg.price,
    routeType: cfg.routeType,
    supportedClients: [
      'Clash Verge Rev',
      'Mihomo Party',
      'FlClash',
      'Shadowrocket',
      'v2rayN',
      'v2rayNG',
      'Clash Meta for Android',
    ],
    advantages: cfg.advantages,
    limitations: [
      '具体套餐价格、节点数与解锁范围来自自有参考站公开资料，实际以上线官网结算页为准。',
      '不同地区运营商晚高峰体验存在差异，建议首次购买优先选月付试错。',
    ],
    scenarios: cfg.scenarios,
    purchaseNotes: [
      `参考优惠码：${cfg.promoCode}（下单前请在结算页核对是否生效及适用周期）。`,
      '建议优先通过官方注册入口查看实时档位与退款说明。',
    ],
    sourceNote: '同步自站长自有站点资料（fanqiangjichang.cc / jichangssr.vip / jctj.cc）',
    lastVerified: '2026-12-21',
    recommendationLevel: cfg.recommendationLevel,
    rankingReason: cfg.rankingReason,
    disclosure: `商业披露：本页“前往官方注册”按钮包含联盟推广参数，参考优惠码 ${cfg.promoCode}。商业展示顺序不代表客观测速排名。`,
  };
}

export const jilianyun = makeAirport({
  id: 'jilianyun',
  name: '极连云',
  englishName: 'JiLianYun',
  monogram: '极',
  accentColor: '#4F7DF9',
  logo: '/images/brands/jilianyun.webp',
  recommendationLevel: 'A',
  promoCode: 'JLY888',
  registrationUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
  price: '¥18 / 月起（体验年付 ¥96 起；不限时 600G ¥399）',
  traffic: '60GB–1.0TB / 月（另有 600GB 不限时包）',
  routeType: '全 IPLC 专线 + 多站 BGP 中转 · 1x 倍率',
  protocols: 'V2Ray / Trojan / Shadowsocks',
  devices: '不限同时使用客户端数量',
  aiSupport: '支持解锁 ChatGPT、TikTok 等主流服务（公开参考资料）',
  introduction: '多站 BGP 中转结合全 IPLC 专线架构（最高 2.5Gbps），覆盖 150+ 节点，全节点 1x 倍率且不限设备数，同时提供 ¥96 限时年付与 ¥399 不限时 600GB 套餐。',
  advantages: [
    '全 IPLC 专线 + 多站 BGP 中转，公开资料标注 150+ 节点。',
    '全节点 1x 倍率且不限同时在线设备数。',
    '周期丰富：覆盖 100GB–1TB 月付、¥96/年体验包与 ¥399/600G 不限时包。',
  ],
  plans: [
    { name: '基础月付档', priceDisplay: '¥18 / 月起', trafficDisplay: '100GB / 月', billingCycle: '月付', note: '参考优惠码 JLY888，1x 倍率。' },
    { name: '体验年付 / 不限时', priceDisplay: '¥96 / 年 · ¥399 不限时', trafficDisplay: '600GB（不限时）', billingCycle: '年付 / 一次性', note: '适合低频备用或大流量周期选择。' },
  ],
  scenarios: ['多设备办公与家庭共享', '需要大流量或不限时流量包的用户'],
  rankingReason: 'A 级重点推荐候选：专线与 BGP 结合、周期透明、不限设备数。',
});

export const guangnianti = makeAirport({
  id: 'guangnianti',
  name: '光年梯',
  englishName: 'Lightyear',
  monogram: '光',
  accentColor: '#6E7FF3',
  logo: '/images/brands/guangnianti.webp',
  recommendationLevel: 'A',
  promoCode: 'GNT80',
  registrationUrl: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
  price: '¥18 / 月起（8 折码约 ¥14.4/月；年付 ¥89 起）',
  traffic: '50GB–900GB / 月',
  routeType: '全程 IPLC 物理专线 + 可选独享专线 · 1x 倍率',
  protocols: 'VLESS / Trojan / Hysteria 2',
  devices: '不限同时在线客户端数量',
  aiSupport: '支持解锁 ChatGPT / TikTok 等主流平台（公开参考资料）',
  introduction: '全程 IPLC 物理专线（最高 2.5Gbps），支持 VLESS、Trojan 与 Hysteria 2 前沿协议，全节点 1x 倍率且不限设备数，另提供独享私人专线方案。',
  advantages: [
    '支持 VLESS / Trojan / Hysteria 2 等现代协议，公开资料标注 120+ 节点。',
    '提供 8 折参考优惠码 GNT80（折后月付约 ¥14.4 起）。',
    '同时提供限时年付 ¥89 起与 ¥680/月独享专线可选。',
  ],
  plans: [
    { name: '标准月付档', priceDisplay: '¥18 / 月起（8 折约 ¥14.4）', trafficDisplay: '110GB / 月', billingCycle: '月付', note: '使用参考优惠码 GNT80。' },
    { name: '限时年付 / 独享专线', priceDisplay: '¥89 / 年 · ¥680 / 月独享', trafficDisplay: '以官网档位为准', billingCycle: '年付 / 独享', note: '兼顾轻量与高端独享需求。' },
  ],
  scenarios: ['偏好 Hysteria 2 / VLESS 新协议的进阶玩家', '有独享私人专线需求的办公用户'],
  rankingReason: 'A 级重点推荐候选：协议前沿、1x 倍率且含 8 折优惠锚点。',
});

export const sujie = makeAirport({
  id: 'sujie',
  name: '速界',
  englishName: 'SpeedWorld',
  monogram: '速',
  accentColor: '#3B82F6',
  logo: '/images/brands/sujie.webp',
  recommendationLevel: 'A',
  promoCode: 'sujie888',
  registrationUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
  price: '¥25 / 月起（活动起步 ¥15/月；年付 ¥255 起）',
  traffic: '150GB–1200GB / 月',
  routeType: 'IEPL 企业级专线（160+ 节点参考）',
  protocols: 'V2Ray / Trojan',
  devices: '不限设备数（Win / Mac / PS / Xbox）',
  aiSupport: '支持主流地区节点访问 ChatGPT / Claude（公开参考资料）',
  introduction: '采用 IEPL 企业级专线架构，专门针对跨服游戏与低丢包场景优化，覆盖 Win/Mac/PS/Xbox 多端且不限设备数，提供 150GB 至 1200GB 四档阶梯流量套餐。',
  advantages: [
    'IEPL 企业级专线，参考资料标注 160+ 节点。',
    '四档月/季/半年/年付阶梯流量透明（150GB–1200GB/月）。',
    '支持主机游戏平台（PS / Xbox）与桌面移动端并发。',
  ],
  plans: [
    { name: '阶梯月付套餐', priceDisplay: '¥25 / 月起（活动 ¥15 起）', trafficDisplay: '150GB–1200GB / 月', billingCycle: '月/季/半年/年付', note: '参考优惠码 sujie888。' },
  ],
  scenarios: ['跨服游戏与低丢包要求场景', '中重度流量需求用户（150GB+）'],
  rankingReason: 'A 级优质候选：IEPL 企业专线且大流量档位齐全。',
});

export const kuaili = makeAirport({
  id: 'kuaili',
  name: '快狸',
  englishName: 'KuaiLi',
  monogram: '快',
  accentColor: '#8B7CF6',
  logo: '/images/brands/kuaili.webp',
  recommendationLevel: 'A',
  promoCode: 'kl888',
  registrationUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
  price: '¥15 / 月起（50GB/月；250GB 档 ¥35/月）',
  traffic: '50GB–500GB / 月',
  routeType: 'BGP 三网优化中转 + 专线备份（140+ 节点参考）',
  protocols: 'V2Ray / Shadowsocks',
  devices: '不限同时在线设备数',
  aiSupport: '支持美/日/新节点接入 ChatGPT 与 Claude（公开参考资料）',
  introduction: '主打新手友好、一键订阅与高性价比，采用 BGP 三网优化中转搭配专线备份，提供 ¥15/月起小包及 50GB–500GB 多档选择。',
  advantages: [
    '¥15/月（50GB）低门槛入门，不限设备数。',
    'BGP 三网优化中转 + 专线备份架构，参考资料标注 140+ 节点。',
  ],
  plans: [
    { name: '入门 / 主力月付', priceDisplay: '¥15 / 月起（250G ¥35/月）', trafficDisplay: '50GB–500GB / 月', billingCycle: '月付', note: '参考优惠码 kl888。' },
  ],
  scenarios: ['初次订阅 Clash 的预算型新手', '需要 250GB 中等流量的日常用户'],
  rankingReason: 'A 级高性价比候选：入门价清晰、上手门槛低。',
});

export const kexinyun = makeAirport({
  id: 'kexinyun',
  name: '可信云',
  englishName: 'Kosing Cloud',
  monogram: '可',
  accentColor: '#2E7CF6',
  logo: '/images/brands/kexinyun.webp',
  recommendationLevel: 'A',
  promoCode: 'kxy80',
  registrationUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
  price: '¥15 / 月起（8 折码约 ¥12/月；小流量年付 ¥96）',
  traffic: '60GB–600GB / 月',
  routeType: 'IEPL 专线（110+ 节点参考）',
  protocols: 'VLESS / Trojan',
  devices: '全平台支持（具体并发数以官网为准）',
  aiSupport: '支持常见美/日/新节点访问 AI 服务（公开参考资料）',
  introduction: '强调高强度加密传输、无日志策略与匿名支付，采用 IEPL 专线架构，支持 VLESS 与 Trojan 协议，提供 ¥15/月小包及 ¥96/年付选择。',
  advantages: [
    'IEPL 专线，支持 VLESS / Trojan 现代协议。',
    '参考 8 折优惠码 kxy80（折后月付约 ¥12 起），另有 ¥96/年小流量包。',
  ],
  plans: [
    { name: '基础月付 / 小流量年付', priceDisplay: '¥15 / 月起（8 折约 ¥12）· ¥96 / 年', trafficDisplay: '60GB–600GB / 月', billingCycle: '月付 / 年付', note: '参考优惠码 kxy80。' },
  ],
  scenarios: ['关注隐私传输与无日志策略的用户', '日常轻量 60GB 左右预算型用户'],
  rankingReason: 'A 级候选：IEPL 专线结合 8 折低价门槛。',
});

export const yunjiexian = makeAirport({
  id: 'yunjiexian',
  name: '云界线',
  englishName: 'YunJieXian',
  monogram: '云',
  accentColor: '#5B8DF6',
  logo: '/images/brands/yunjiexian.webp',
  recommendationLevel: 'B',
  promoCode: 'yjx888',
  registrationUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
  price: '¥15.4 / 月起（原价 ¥22，7 折码 yjx888）',
  traffic: '以官网实时档位为准',
  routeType: 'IEPL 基础专线（120+ 节点参考）',
  protocols: 'Shadowsocks / Trojan',
  devices: '全平台通用客户端支持',
  aiSupport: '支持美/日/新节点访问 AI 工具（公开参考资料）',
  introduction: '主打 IEPL 基础专线方案，月付门槛友好（原价 ¥22/月，参考 7 折优惠码 yjx888 后约 ¥15.4/月起），适合轻量日常访问或作为第二条备用专线。',
  advantages: ['IEPL 基础专线架构，参考资料标注 120+ 节点。', '原价 ¥22/月，参考 7 折码 yjx888 约 ¥15.4/月起。'],
  plans: [{ name: '基础月付档', priceDisplay: '¥15.4 / 月起（原价 ¥22）', trafficDisplay: '以官网为准', billingCycle: '月付', note: '参考 7 折码 yjx888。' }],
  scenarios: ['轻量日常访问', '双线路备用方案'],
  rankingReason: 'B 级基础专线候选：适合作为轻量备选对比。',
});

export const dalaoyun = makeAirport({
  id: 'dalaoyun',
  name: '大佬云',
  englishName: 'DaLaoYun',
  monogram: '大',
  accentColor: '#6366F1',
  logo: '/images/brands/dalaoyun.webp',
  recommendationLevel: 'B',
  promoCode: 'dly88',
  registrationUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
  price: '¥16.1 / 月起（原价 ¥23，7 折码 dly88）',
  traffic: '以官网实时档位为准',
  routeType: '多线 IEPL 专线 + 多地 BGP（180+ 节点参考）',
  protocols: 'Shadowsocks / Trojan',
  devices: '支持多终端同时在线',
  aiSupport: '适合 AI 工具与多终端并发使用（公开参考资料）',
  introduction: '多线 IEPL 专线结合多地 BGP 节点，公开资料标注 180+ 节点，适合家庭多设备共享、AI 工具与日常高清流媒体使用。',
  advantages: ['多线 IEPL + 多地 BGP 架构，参考标注 180+ 节点。', '原价 ¥23/月，参考 7 折码 dly88 约 ¥16.1/月起。'],
  plans: [{ name: '基础月付档', priceDisplay: '¥16.1 / 月起（原价 ¥23）', trafficDisplay: '以官网为准', billingCycle: '月付', note: '参考 7 折码 dly88。' }],
  scenarios: ['家庭多设备共享', '日常高清流媒体'],
  rankingReason: 'B 级候选：节点覆盖较广，待进一步核验流量细分。',
});

export const huanqiuti = makeAirport({
  id: 'huanqiuti',
  name: '环球梯',
  englishName: 'HuanQiuTi',
  monogram: '环',
  accentColor: '#38BDF8',
  logo: '/images/brands/huanqiuti.webp',
  recommendationLevel: 'B',
  promoCode: 'HQ66',
  registrationUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
  price: '¥15.4 / 月起（原价 ¥22，7 折码 HQ66）',
  traffic: '以官网实时档位为准',
  routeType: 'BGP 中转 + IEPL 专线（100+ 节点参考）',
  protocols: 'Shadowsocks / Trojan',
  devices: '全平台客户端支持',
  aiSupport: '支持轻办公与 AI 查询（公开参考资料）',
  introduction: '采用 BGP 中转搭配 IEPL 专线，入门门槛低、配置简单，适合首次尝试代理订阅、轻办公与普通网页浏览用户。',
  advantages: ['BGP 中转 + IEPL 混合架构，参考标注 100+ 节点。', '原价 ¥22/月，参考 7 折码 HQ66 约 ¥15.4/月起。'],
  plans: [{ name: '基础月付档', priceDisplay: '¥15.4 / 月起（原价 ¥22）', trafficDisplay: '以官网为准', billingCycle: '月付', note: '参考 7 折码 HQ66。' }],
  scenarios: ['轻办公网页浏览', '新手入门备选'],
  rankingReason: 'B 级候选：混合中转架构，入门价格友好。',
});

export const shandianshu = makeAirport({
  id: 'shandianshu',
  name: '闪电鼠',
  englishName: 'ShanDianShu',
  monogram: '闪',
  accentColor: '#7C8CF8',
  logo: '/images/brands/shandianshu.webp',
  recommendationLevel: 'B',
  promoCode: 'sd88',
  registrationUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
  price: '¥15.4 / 月起（原价 ¥22，7 折码 sd88）',
  traffic: '以官网实时档位为准',
  routeType: 'IEPL 双入口专线冗余（110+ 节点参考）',
  protocols: 'Shadowsocks / Trojan',
  devices: '全平台客户端支持',
  aiSupport: '支持日常 AI 访问与 4K 流媒体（公开参考资料）',
  introduction: '采用 IEPL 双入口冗余架构以降低单点故障风险，适合日常办公、高清视频和注重连接稳定性的备选主线路用户。',
  advantages: ['IEPL 双入口专线冗余，参考标注 110+ 节点。', '原价 ¥22/月，参考 7 折码 sd88 约 ¥15.4/月起。'],
  plans: [{ name: '基础月付档', priceDisplay: '¥15.4 / 月起（原价 ¥22）', trafficDisplay: '以官网为准', billingCycle: '月付', note: '参考 7 折码 sd88。' }],
  scenarios: ['双入口冗余需求', '日常办公与视频'],
  rankingReason: 'B 级候选：双入口冗余设计，适合横向对比。',
});

export const liulianyun = makeAirport({
  id: 'liulianyun',
  name: '榴莲云',
  englishName: 'LiuLianYun',
  monogram: '榴',
  accentColor: '#9D8BFA',
  logo: '/images/brands/liulianyun.webp',
  recommendationLevel: 'B',
  promoCode: 'll88',
  registrationUrl: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
  price: '¥16.8 / 月起（原价 ¥24，7 折码 ll88）',
  traffic: '以官网实时档位为准',
  routeType: 'IPLC / IEPL 组合专线（120+ 节点参考）',
  protocols: 'Shadowsocks / Trojan',
  devices: '全平台客户端支持',
  aiSupport: '支持常见美/日/新节点接入 AI 工具（公开参考资料）',
  introduction: '采用 IPLC/IEPL 组合专线，节点地区分布均衡，侧重高清流媒体播放、AI 工具与日常顺畅浏览体验。',
  advantages: ['IPLC/IEPL 组合专线，参考标注 120+ 节点。', '原价 ¥24/月，参考 7 折码 ll88 约 ¥16.8/月起。'],
  plans: [{ name: '基础月付档', priceDisplay: '¥16.8 / 月起（原价 ¥24）', trafficDisplay: '以官网为准', billingCycle: '月付', note: '参考 7 折码 ll88。' }],
  scenarios: ['高清流媒体播放', '地区均衡需求'],
  rankingReason: 'B 级候选：组合专线且地区覆盖均衡。',
});

export const shenxing = makeAirport({
  id: 'shenxing',
  name: '神行加速',
  englishName: 'ShenXing',
  monogram: '神',
  accentColor: '#4A8CF7',
  logo: '/images/brands/shenxing.webp',
  recommendationLevel: 'B',
  promoCode: 'sx0077',
  registrationUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
  price: '¥16.1 / 月起（原价 ¥23，7 折码 sx0077）',
  traffic: '以官网实时档位为准',
  routeType: 'IEPL 智能选路专线（100+ 节点参考）',
  protocols: 'Shadowsocks / Trojan',
  devices: '手机、平板与桌面全平台支持',
  aiSupport: '支持移动端 AI 应用连接（公开参考资料）',
  introduction: '采用 IEPL 智能选路优化，针对蜂窝移动网络与 Wi-Fi 频繁切换场景做了衔接优化，适合手机、平板与移动办公用户。',
  advantages: ['IEPL 智能选路专线，参考标注 100+ 节点。', '针对移动端蜂窝 / Wi-Fi 切换衔接优化。'],
  plans: [{ name: '基础月付档', priceDisplay: '¥16.1 / 月起（原价 ¥23）', trafficDisplay: '以官网为准', billingCycle: '月付', note: '参考 7 折码 sx0077。' }],
  scenarios: ['手机移动办公', '频繁切换网络场景'],
  rankingReason: 'B 级候选：移动端选路切换特点明确。',
});
