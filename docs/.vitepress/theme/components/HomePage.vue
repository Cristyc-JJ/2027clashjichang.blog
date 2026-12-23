<script setup lang="ts">
import { airports, applyRandomRegistrationUrl, featuredAirport } from '@data/airports';
import { clients } from '@data/clients';
import { aiTools } from '@data/ai-tools';
import { articles, articleCategories } from '@data/articles';
import { homeFaq } from '@data/faq';
import HeroScene3D from './HeroScene3D.vue';
import AirportCard from './AirportCard.vue';
import FaqAccordion from './FaqAccordion.vue';

const comparePreview = airports.slice(1, 5);
const tutorialGroups = [
  { key: 'download', title: '下载与安装', desc: '识别官方仓库与各系统安装包', href: '/guide/clash-verge-rev-setup' },
  { key: 'import', title: '订阅导入', desc: '正确导入 YAML 订阅链接', href: '/guide/import-subscription' },
  { key: 'core', title: '内核与概念', desc: '区分客户端与 Mihomo 核心', href: '/guide/mihomo-core-guide' },
  { key: 'rule', title: '规则模式', desc: 'Rule / Global / Direct 分流', href: '/guide/rule-mode-guide' },
  { key: 'tun', title: 'TUN 模式', desc: '虚拟网卡与终端代理支持', href: '/guide/tun-mode-explained' },
  { key: 'multi', title: '多设备使用', desc: '电脑与手机同步管理提醒', href: '/guide/multi-device-sync' },
  { key: 'update', title: '订阅更新报错', desc: '按顺序定位 7 类更新故障', href: '/guide/subscription-update-failed' },
  { key: 'timeout', title: '节点全部超时', desc: '系统时间与双开冲突排查', href: '/guide/nodes-timeout-fix' },
];

const whyCards = [
  {
    badge: '01',
    title: '分清客户端与机场',
    desc: 'Clash Verge Rev 等软件只是本地工具，本身不含节点；机场才是提供线路与订阅的服务商。',
  },
  {
    badge: '02',
    title: '核验订阅兼容性',
    desc: '优先确认是否原生支持 Clash/Mihomo YAML 订阅，减少转换格式带来的规则丢失与报错。',
  },
  {
    badge: '03',
    title: '理性看待线路宣传',
    desc: '不同宽带运营商与地区的实际体验差异很大，建议先通过低门槛月付验证，再决定长期投入。',
  },
  {
    badge: '04',
    title: '看清流量与折算价',
    desc: '年付折算单价往往低于月付实付价，下单前务必核对每月可用流量、重置周期与总付款额。',
  },
  {
    badge: '05',
    title: '确认多设备规则',
    desc: '明确自己是否同时使用电脑、手机或路由器，核查同时在线设备数与订阅安全保护措施。',
  },
  {
    badge: '06',
    title: '保留退款与更新依据',
    desc: '记录购买前后的服务条款、域名公告与最近核验日期，避免因信息不透明造成额外损失。',
  },
];
</script>

<template>
  <div class="cj-custom-page">
    <!-- 1. Hero -->
    <section class="hero-section">
      <div class="cj-orb hero-orb-1"></div>
      <div class="cj-orb hero-orb-2"></div>
      <div class="cj-container hero-grid">
        <div class="hero-copy">
          <div class="hero-kicker">
            <span class="hero-kicker-dot"></span>
            2027 Clash机场推荐 · 评测 · 教程 · AI 工具
          </div>
          <h1>
            <span class="hero-clash-purple">2027 Clash</span><br />
            机场推荐与指南
          </h1>
          <p class="hero-desc">
            围绕 Clash 客户端生态（Mihomo 内核）整理的独立机场排行榜与使用指南。主推边缘节点 EdgeNova（年付用券低至 <strong>¥5.9/月 · 45G</strong>，限时体验月付 <strong>¥15/月</strong>），同步 12 家机场真实资料、14 款客户端与 36 款 AI 工具。
          </p>
          <div class="hero-actions">
            <a href="/ranking/2027" class="cj-btn cj-btn-primary">查看 2027 Clash机场排行榜</a>
            <a href="/clients/" class="cj-btn cj-btn-secondary">客户端下载中心</a>
          </div>
          <div class="hero-platforms">
            <span>Windows</span>
            <span>macOS</span>
            <span>Android</span>
            <span>iOS</span>
            <span>Linux</span>
          </div>
          <div class="hero-trust-row">
            <div class="ht-item">
              <span class="ht-icon ht-blue">★</span>
              <div><strong>12 家机场</strong><small>真实 Logo 档案</small></div>
            </div>
            <div class="ht-item">
              <span class="ht-icon ht-purple">¥</span>
              <div><strong>¥5.9/月起*</strong><small>45G 年付用券</small></div>
            </div>
            <div class="ht-item">
              <span class="ht-icon ht-green">⌘</span>
              <div><strong>14 款客户端</strong><small>官方下载渠道</small></div>
            </div>
            <div class="ht-item">
              <span class="ht-icon ht-amber">✦</span>
              <div><strong>36 款 AI</strong><small>真实 SVG 矩阵</small></div>
            </div>
          </div>
        </div>
        <div class="hero-visual">
          <HeroScene3D />
        </div>
      </div>
    </section>

    <!-- 1.5 Reference 8-Card Grid + 3-Col Bento Showcase -->
    <section class="cj-section ref-bento-sec">
      <div class="cj-container">
        <div class="ref-mini-grid">
          <a href="/ranking/2027" class="ref-mini-card cj-jelly cj-jelly-hover">
            <span class="rm-ic rm-blue">01</span>
            <div><strong>2027 机场排行</strong><small>S/A/B 分类与 12 家真实对比</small></div>
          </a>
          <a href="/airports/edgenova" class="ref-mini-card cj-jelly cj-jelly-hover">
            <span class="rm-ic rm-purple">¥</span>
            <div><strong>低至 ¥5.9/月*</strong><small>EdgeNova 45G 年付用券</small></div>
          </a>
          <a href="/guide/import-subscription" class="ref-mini-card cj-jelly cj-jelly-hover">
            <span class="rm-ic rm-green">⇄</span>
            <div><strong>订阅管理</strong><small>一键导入 Clash YAML 配置</small></div>
          </a>
          <a href="/guide/rule-mode-guide" class="ref-mini-card cj-jelly cj-jelly-hover">
            <span class="rm-ic rm-sky">≡</span>
            <div><strong>节点与分流规则</strong><small>Rule / Global / Direct 详解</small></div>
          </a>
          <a href="/guide/tun-mode-explained" class="ref-mini-card cj-jelly cj-jelly-hover">
            <span class="rm-ic rm-indigo">⊞</span>
            <div><strong>系统代理与 TUN</strong><small>虚拟网卡与终端代理支持</small></div>
          </a>
          <a href="/ai/" class="ref-mini-card cj-jelly cj-jelly-hover">
            <span class="rm-ic rm-pink">✦</span>
            <div><strong>36 款 AI 工具库</strong><small>真实 SVG Logo 与地区指南</small></div>
          </a>
          <a href="/clients/" class="ref-mini-card cj-jelly cj-jelly-hover">
            <span class="rm-ic rm-amber">⌘</span>
            <div><strong>14 款客户端中心</strong><small>Verge Rev / 小火箭 / FlClash</small></div>
          </a>
          <a href="/guide/nodes-timeout-fix" class="ref-mini-card cj-jelly cj-jelly-hover">
            <span class="rm-ic rm-teal">✓</span>
            <div><strong>故障排查指南</strong><small>超时与订阅更新失败定位</small></div>
          </a>
        </div>

        <div class="ref-bento-grid">
          <div class="rb-card rb-left cj-jelly">
            <h3>一站式 Clash 机场选择与配置指南</h3>
            <p>从选机场、领优惠码、核验套餐价格到客户端导入与规则分流，把分散在不同平台的信息集中到清爽统一的界面里。</p>
            <ul class="rb-checks">
              <li>收录 12 家机场真实 Logo、优惠码、线路与注册入口</li>
              <li>全站主推边缘节点 EdgeNova，低至 ¥5.9/月(45G) 年付用券</li>
              <li>同时提供限时体验月付 ¥15/月，方便新手低门槛试错</li>
              <li>严格区分软件官方维护方与本站独立指南立场</li>
            </ul>
            <a href="/topics/2027-guide" class="rb-link">了解 2027 选购方法 →</a>
          </div>

          <div class="rb-card rb-center cj-jelly">
            <div class="rb-globe">
              <div class="rb-globe-ring"></div>
              <img src="/images/clients/verge.png" alt="Clash Verge Logo" width="64" height="64" class="rb-cat-logo" />
              <div class="rb-pill rbp-1">代理转发 · IPLC</div>
              <div class="rb-pill rbp-2">规则分流 · Rule</div>
              <div class="rb-pill rbp-3">多端客户端</div>
              <div class="rb-pill rbp-4">AI 解锁参考</div>
            </div>
            <div class="rb-center-foot">独立生态 · 12 家机场 & 14 款客户端</div>
          </div>

          <div class="rb-right-col">
            <div class="rb-card cj-jelly">
              <h4>系统与客户端兼容性</h4>
              <p style="font-size:13px;color:#5b6982;margin:6px 0 10px;">全部收录机场均支持主流代理客户端导入：</p>
              <ul class="rb-simple-list">
                <li>Windows / macOS：Clash Verge Rev、v2rayN</li>
                <li>Android：FlClash、Clash Meta、v2rayNG</li>
                <li>iOS：Shadowrocket（小火箭）、Stash</li>
              </ul>
              <a href="/clients/" class="rb-link">查看全部客户端 →</a>
            </div>

            <div class="rb-dark-card">
              <h4>快速直达通道</h4>
              <p>选择你想立即浏览的核心板块：</p>
              <a href="/ranking/2027" class="rb-dark-row"><span>2027 Clash机场排行榜</span><small>主推榜单</small></a>
              <a href="/airports/edgenova" class="rb-dark-row"><span>边缘节点 EdgeNova</span><small>¥5.9/月*</small></a>
              <a href="/ai/" class="rb-dark-row"><span>36 款 AI 工具矩阵</span><small>真实 Logo</small></a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. 2027 Clash机场推荐榜 (Core Commercial Section) -->
    <section class="cj-section cj-section-soft" id="ranking">
      <div class="cj-container">
        <div class="cj-section-head">
          <span class="cj-pill">核心商业榜单 · 透明度优先</span>
          <h2>2027 Clash机场推荐榜</h2>
          <p>
            主推重点展示品牌边缘节点（EdgeNova），并收录其余 11 家横向对比档案。本站严禁伪造测速成绩、稳定率、节点数量或用户评分。
          </p>
        </div>

        <!-- EdgeNova Spotlight Card -->
        <div class="en-spotlight cj-jelly">
          <div class="en-spot-left">
            <div class="en-spot-badges">
              <span class="cj-pill cj-pill-s">S 级全站主推 #01</span>
              <span class="cj-pill cj-pill-a">优惠码: {{ featuredAirport.promoCode }}</span>
              <span class="cj-pill cj-pill-purple">商业合作披露</span>
              <span class="cj-pill cj-pill-pending">最近核验 {{ featuredAirport.lastVerified }}</span>
            </div>
            <div class="en-brand-line">
              <img :src="featuredAirport.logo" :alt="`${featuredAirport.name} Logo`" width="64" height="64" class="en-logo-img" />
              <div>
                <h3>
                  {{ featuredAirport.name }}
                  <span>{{ featuredAirport.englishName }}</span>
                </h3>
                <div class="en-route-sub">{{ featuredAirport.routeType }}</div>
              </div>
            </div>
            <p>{{ featuredAirport.introduction }}</p>
            <div class="en-spot-plans">
              <div class="en-plan-box en-plan-box-hot">
                <small>主推最低价 · 年付用券折算</small>
                <strong>低至 ¥5.9 / 月 · 45GB/月*</strong>
                <span>* 年付套餐叠加优惠券折算宣传价，非单月实际扣费价格。</span>
              </div>
              <div class="en-plan-box">
                <small>低门槛体验档位</small>
                <strong>限时体验月付：¥15 / 月</strong>
                <span>适合首次跑通 Clash 客户端订阅流程、验证自身网络环境。</span>
              </div>
            </div>
            <div class="en-spot-actions">
              <a
                :href="featuredAirport.registrationUrl"
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                class="cj-btn cj-btn-primary"
                @click="applyRandomRegistrationUrl($event, featuredAirport)"
                @auxclick="applyRandomRegistrationUrl($event, featuredAirport)"
              >
                前往边缘节点官方注册 ↗
              </a>
              <a href="/airports/edgenova" class="cj-btn cj-btn-ghost">查看完整核验档案</a>
              <a href="/ranking/2027" class="cj-btn cj-btn-secondary">进入完整排行榜</a>
            </div>
          </div>
          <div class="en-spot-right">
            <div class="en-check-list">
              <h4>已录入核验项与注意事项</h4>
              <ul>
                <li><strong>客户端兼容：</strong>Clash Verge Rev / Mihomo Party / FlClash / ClashX Meta / Stash / Shadowrocket / v2rayN / OpenClash</li>
                <li><strong>线路类型：</strong>{{ featuredAirport.routeType }}</li>
                <li><strong>优惠券说明：</strong>不虚构优惠码与有效期，请以注册页实时信息为准</li>
                <li><strong>披露说明：</strong>注册按钮包含推广参数（code=WWiIvxL9）</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Horizontal Comparison Preview -->
        <div class="cj-grid-4" style="margin-top:24px;">
          <AirportCard
            v-for="(item, idx) in comparePreview"
            :key="item.id"
            :airport="item"
            :rank="idx + 2"
            compact
          />
        </div>
        <div style="text-align:center;margin-top:26px;">
          <a href="/ranking/" class="cj-btn cj-btn-secondary">查看全部 12 家机场 S / A / B 分类榜单 →</a>
        </div>
      </div>
    </section>

    <!-- 3. Annual Topics -->
    <section class="cj-section">
      <div class="cj-container">
        <div class="cj-section-head">
          <span class="cj-pill cj-pill-purple">年度专题报告</span>
          <h2>2027 年度推荐专题与历史回顾</h2>
          <p>明确区分当前年度指引与 2026 历史回顾档案，让长期阅读与时效核验互不混淆。</p>
        </div>
        <div class="cj-grid-3">
          <a href="/ranking/2027" class="topic-card cj-jelly cj-jelly-hover topic-blue">
            <span class="cj-pill">2027 当前榜单</span>
            <h3>2027 Clash机场推荐年度榜</h3>
            <p>集中展示 S / A / B 分级、边缘节点已核验方案、其余品牌核验进度与评选透明度说明。</p>
            <span class="topic-cta">打开年度榜单 →</span>
          </a>
          <a href="/topics/2027-guide" class="topic-card cj-jelly cj-jelly-hover topic-purple">
            <span class="cj-pill cj-pill-purple">2027 选购报告</span>
            <h3>2027 Clash机场选购指南</h3>
            <p>围绕预算、折算价陷阱、45GB/月流量评估、客户端兼容性与售后条款的完整决策路径。</p>
            <span class="topic-cta">阅读选购指南 →</span>
          </a>
          <a href="/topics/2026-review" class="topic-card cj-jelly cj-jelly-hover topic-soft">
            <span class="cj-pill cj-pill-pending">2026 历史资料</span>
            <h3>2026 年度回顾存档</h3>
            <p>回顾原版 Clash 生态演进至 Mihomo 内核与多端百花齐放的关键变化（仅作历史参考）。</p>
            <span class="topic-cta">查看历史存档 →</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 4. Why choose the right Clash airport -->
    <section class="cj-section cj-section-tinted">
      <div class="cj-container">
        <div class="cj-section-head">
          <span class="cj-pill">决策框架</span>
          <h2>为什么需要选择合适的 Clash 机场？</h2>
          <p>选错服务商往往比选错客户端更容易导致断连、规则失效或预算浪费。</p>
        </div>
        <div class="cj-grid-3">
          <div v-for="card in whyCards" :key="card.badge" class="why-card cj-jelly">
            <div class="why-num">{{ card.badge }}</div>
            <h3>{{ card.title }}</h3>
            <p>{{ card.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. Clash Clients Center -->
    <section class="cj-section">
      <div class="cj-container">
        <div class="cj-section-head">
          <span class="cj-pill">软件产品目录</span>
          <h2>Clash 客户端中心</h2>
          <p>
            客户端与代理核心相互独立，本站整理 8 款常见客户端的维护方、核心兼容性与官方下载渠道，每款均设有独立详情页。
          </p>
        </div>
        <div class="cj-grid-4">
          <a
            v-for="client in clients"
            :key="client.id"
            :href="client.slug"
            class="cl-card cj-jelly cj-jelly-hover"
          >
            <div class="cl-head">
              <img :src="client.logo" :alt="`${client.name} 标识`" width="46" height="46" class="cl-logo" />
              <div>
                <h3>{{ client.name }}</h3>
                <span>{{ client.platforms.slice(0, 3).join(' · ') }}</span>
              </div>
            </div>
            <p>{{ client.tagline }}</p>
            <div class="cl-foot">
              <span class="cj-pill cj-pill-pending">{{ client.isOpenSource ? '开源项目' : 'App Store 付费' }}</span>
              <span class="cl-arrow">详情 →</span>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- 6. Clash Tutorials -->
    <section class="cj-section cj-section-soft">
      <div class="cj-container">
        <div class="cj-section-head">
          <span class="cj-pill">知识库导航</span>
          <h2>Clash 使用教程</h2>
          <p>从下载安装、订阅导入、规则模式到常见故障排查，覆盖完整使用生命周期。</p>
        </div>
        <div class="cj-grid-4">
          <a
            v-for="g in tutorialGroups"
            :key="g.key"
            :href="g.href"
            class="tut-card cj-jelly cj-jelly-hover"
          >
            <h3>{{ g.title }}</h3>
            <p>{{ g.desc }}</p>
            <span>进入教程 →</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 7. All 12 Airports Library -->
    <section class="cj-section">
      <div class="cj-container">
        <div class="cj-section-head">
          <span class="cj-pill">品牌档案库</span>
          <h2>机场品牌资料库（全部 12 家）</h2>
          <p>点击任意品牌进入独立档案页，查看当前核验状态、套餐记录、注意事项与资料来源说明。</p>
        </div>
        <div class="lib-grid">
          <a
            v-for="item in airports"
            :key="item.id"
            :href="item.slug"
            class="lib-chip cj-jelly cj-jelly-hover"
            :class="{ 'lib-chip-feat': item.isFeatured }"
          >
            <img
              v-if="item.logo && !item.logoIsPlaceholder"
              :src="item.logo"
              :alt="`${item.name} Logo`"
              width="42"
              height="42"
              class="lib-logo-img"
              loading="lazy"
            />
            <span
              v-else
              class="lib-dot"
              :style="{ background: `linear-gradient(135deg, ${item.accentColor}, #a78bfa)` }"
            >{{ item.monogram }}</span>
            <span class="lib-info">
              <strong>{{ item.name }}<template v-if="item.englishName"> {{ item.englishName }}</template></strong>
              <small>{{ item.isFeatured ? '¥5.9/月(45G) · 码 xk808' : `${item.recommendationLevel}级 · 码 ${item.promoCode || '—'}` }}</small>
            </span>
          </a>
        </div>
      </div>
    </section>

    <!-- 7.5 Real AI Tools Matrix -->
    <section class="cj-section cj-section-soft">
      <div class="cj-container">
        <div class="cj-section-head">
          <span class="cj-pill cj-pill-purple">真实 Logo 矩阵 · 36 款 AI 工具</span>
          <h2>AI 工具库与网络连接指引</h2>
          <p>覆盖 ChatGPT、Claude、Gemini、Cursor、Midjourney、Sora 等 36 款主流 AI 工具，解决地区限制、终端代理与下载问题。</p>
        </div>
        <div class="ai-strip">
          <div v-for="tool in aiTools.slice(0, 12)" :key="tool.name" class="ai-mini-card cj-jelly cj-jelly-hover">
            <img :src="tool.logo" :alt="`${tool.name} Logo`" width="36" height="36" loading="lazy" />
            <span>{{ tool.name }}</span>
          </div>
        </div>
        <div style="text-align:center;margin-top:24px;">
          <a href="/ai/" class="cj-btn cj-btn-secondary">进入完整 36 款 AI 工具库 →</a>
        </div>
      </div>
    </section>

    <!-- 8. Clash FAQ -->
    <section class="cj-section cj-section-soft">
      <div class="cj-container">
        <div class="cj-section-head">
          <span class="cj-pill">问题库</span>
          <h2>Clash 常见问题解答</h2>
          <p>汇总新手选购与使用过程中最常遇到的核心疑问，点击展开并直达深度解答。</p>
        </div>
        <FaqAccordion :items="homeFaq" />
      </div>
    </section>

    <!-- 9. Featured Knowledge Articles -->
    <section class="cj-section">
      <div class="cj-container">
        <div class="cj-section-head">
          <span class="cj-pill cj-pill-purple">精选文章</span>
          <h2>最新更新与深度指南</h2>
          <p>四大栏目（A 入门下载 / B 订阅配置 / C 机场选购 / D 故障排查）持续扩充中。</p>
        </div>
        <div class="cj-grid-3">
          <a
            v-for="art in articles.slice(0, 6)"
            :key="art.slug"
            :href="art.slug"
            class="art-card cj-jelly cj-jelly-hover"
          >
            <div class="art-top">
              <span class="cj-pill">{{ art.category }} · {{ articleCategories[art.category].label }}</span>
              <small>{{ art.readTime }}</small>
            </div>
            <h3>{{ art.title }}</h3>
            <p>{{ art.summary }}</p>
            <span class="art-link">阅读全文 →</span>
          </a>
        </div>
        <div style="text-align:center;margin-top:26px;">
          <a href="/guide/" class="cj-btn cj-btn-secondary">浏览全部知识库文章 →</a>
        </div>
      </div>
    </section>

    <!-- 10. Editorial Standard & Disclosure -->
    <section class="cj-section cj-section-tinted">
      <div class="cj-container">
        <div class="std-card cj-jelly">
          <span class="cj-pill">品牌声明与编辑标准</span>
          <h2>透明核验，拒绝虚构评测</h2>
          <div class="cj-grid-3" style="margin-top:22px;">
            <div class="std-item">
              <h4>资料来源与更新机制</h4>
              <p>所有机场价格、流量与注册链接均基于站长可核验资料或官方公开页录入，未知字段一律标记“待核验”，定期复查更新日期。</p>
            </div>
            <div class="std-item">
              <h4>商业合作披露</h4>
              <p>边缘节点（EdgeNova）包含联盟推广参数（code=WWiIvxL9），本站以 rel="sponsored nofollow" 明确标注，不将推广关系伪装成客观跑分。</p>
            </div>
            <div class="std-item">
              <h4>独立生态立场</h4>
              <p>本站仅提供 Clash 使用与机场选购参考，不冒充 Clash 官方组织或软件开发者，不托管盗版安装包，全部下载指向官方项目渠道。</p>
            </div>
          </div>
          <div style="margin-top:24px;">
            <a href="/about/" class="cj-btn cj-btn-ghost cj-btn-sm">阅读完整编辑规范与声明 →</a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero-section {
  position: relative;
  overflow: hidden;
  padding: 58px 0 68px;
  background: radial-gradient(circle at 82% 24%, rgba(57, 117, 246, 0.12), transparent 46%),
              radial-gradient(circle at 12% 80%, rgba(167, 139, 250, 0.11), transparent 44%),
              #ffffff;
}

.hero-orb-1 {
  width: 340px;
  height: 340px;
  top: -120px;
  right: -80px;
  background: rgba(57, 117, 246, 0.14);
}

.hero-orb-2 {
  width: 280px;
  height: 280px;
  bottom: -100px;
  left: -80px;
  background: rgba(167, 139, 250, 0.14);
}

.hero-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: 36px;
}

.hero-live-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #3975f6;
  box-shadow: 0 0 0 4px rgba(57, 117, 246, 0.18);
}

.hero-copy h1 {
  margin: 18px 0 12px;
  font-size: clamp(34px, 5vw, 56px);
  font-weight: 800;
  line-height: 1.16;
  letter-spacing: -0.025em;
  color: #182238;
}

.hero-subtitle {
  margin: 0 0 14px;
  font-size: clamp(17px, 2vw, 20px);
  font-weight: 700;
  color: #2f4369;
}

.hero-desc {
  margin: 0 0 26px;
  font-size: 15.5px;
  color: #6b7892;
  max-width: 520px;
  line-height: 1.75;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 22px;
}

.hero-facts {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 18px;
  font-size: 13px;
  font-weight: 600;
  color: #5b6b88;
}

.hero-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 700;
  color: #546583;
  margin-bottom: 10px;
}

.hero-kicker-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #3975f6;
}

.hero-clash-purple {
  color: #7c3aed;
  font-weight: 800;
}

.hero-platforms {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 16px;
  font-size: 12.5px;
  font-weight: 600;
  color: #6e7b95;
  margin-bottom: 20px;
}

.hero-trust-row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.ht-item {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.9);
  padding: 10px 10px;
  border-radius: 16px;
  box-shadow: 0 8px 20px rgba(57, 117, 246, 0.06);
}

.ht-icon {
  width: 28px;
  height: 28px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 800;
  flex-shrink: 0;
}

.ht-blue { background: #e8f0ff; color: #3975f6; }
.ht-purple { background: #f3e8ff; color: #7c3aed; }
.ht-green { background: #e6f9f0; color: #059669; }
.ht-amber { background: #fef3c7; color: #d97706; }

.ht-item strong {
  display: block;
  font-size: 12.5px;
  color: #182238;
  line-height: 1.25;
}

.ht-item small {
  display: block;
  font-size: 10.5px;
  color: #788398;
  line-height: 1.25;
}

/* Reference 8-card + 3-col Bento */
.ref-bento-sec {
  padding-top: 26px;
  padding-bottom: 42px;
  background: #f7faff;
}

.ref-mini-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 22px;
}

.ref-mini-card {
  padding: 16px 18px;
  border-radius: 20px;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 12px;
}

.rm-ic {
  width: 38px;
  height: 38px;
  border-radius: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 800;
  flex-shrink: 0;
}

.rm-blue { background: #e8f0ff; color: #3975f6; }
.rm-purple { background: #f3e8ff; color: #7c3aed; }
.rm-green { background: #e6f9f0; color: #059669; }
.rm-sky { background: #e0f2fe; color: #0284c7; }
.rm-indigo { background: #eef2ff; color: #4f46e5; }
.rm-pink { background: #fce7f3; color: #db2777; }
.rm-amber { background: #fef3c7; color: #d97706; }
.rm-teal { background: #ccfbf1; color: #0d9488; }

.ref-mini-card strong {
  display: block;
  font-size: 14.5px;
  color: #182238;
}

.ref-mini-card small {
  display: block;
  font-size: 12px;
  color: #788398;
}

.ref-bento-grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr 0.95fr;
  gap: 18px;
  align-items: stretch;
}

.rb-card {
  padding: 24px;
  border-radius: 24px;
}

.rb-left h3 {
  margin: 0 0 10px;
  font-size: 22px;
  font-weight: 800;
  color: #182238;
}

.rb-left p {
  margin: 0 0 16px;
  font-size: 14px;
  color: #5a6882;
  line-height: 1.7;
}

.rb-checks {
  list-style: none;
  margin: 0 0 18px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 13.5px;
  color: #3f4f6b;
}

.rb-checks li::before {
  content: "✓";
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  margin-right: 8px;
  border-radius: 50%;
  background: #3975f6;
  color: #fff;
  font-size: 11px;
  font-weight: 800;
}

.rb-link {
  font-size: 13.5px;
  font-weight: 700;
  color: #3975f6;
  text-decoration: none;
}

.rb-center {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 50% 45%, #dbeafe 0%, #f5f8ff 72%);
  position: relative;
  overflow: hidden;
  min-height: 300px;
}

.rb-globe {
  position: relative;
  width: 196px;
  height: 196px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #ffffff 0%, #93c5fd 52%, #3975f6 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 24px 48px rgba(57, 117, 246, 0.25);
}

.rb-cat-logo {
  border-radius: 50%;
  box-shadow: 0 12px 28px rgba(124, 58, 237, 0.28);
}

.rb-pill {
  position: absolute;
  background: rgba(255, 255, 255, 0.94);
  color: #182238;
  font-size: 11.5px;
  font-weight: 700;
  padding: 5px 11px;
  border-radius: 999px;
  white-space: nowrap;
  box-shadow: 0 8px 20px rgba(57, 117, 246, 0.14);
}

.rbp-1 { top: -8px; left: -24px; }
.rbp-2 { top: 24px; right: -36px; }
.rbp-3 { bottom: 18px; left: -34px; }
.rbp-4 { bottom: -10px; right: -22px; }

.rb-center-foot {
  margin-top: 26px;
  font-size: 12.5px;
  font-weight: 700;
  color: #546583;
}

.rb-right-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.rb-right-col h4 {
  margin: 0;
  font-size: 16px;
  font-weight: 800;
  color: #182238;
}

.rb-simple-list {
  margin: 0 0 12px;
  padding-left: 16px;
  font-size: 13px;
  color: #4e5d78;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.rb-dark-card {
  background: linear-gradient(150deg, #0f172a 0%, #1e293b 100%);
  color: #f8fafc;
  border-radius: 24px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.rb-dark-card h4 {
  color: #ffffff;
  margin: 0;
}

.rb-dark-card p {
  margin: 0 0 4px;
  font-size: 12px;
  color: #94a3b8;
}

.rb-dark-row {
  text-decoration: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 12px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.08);
  color: #f1f5f9;
  font-size: 13px;
  font-weight: 700;
}

.rb-dark-row:hover {
  background: rgba(57, 117, 246, 0.35);
}

.rb-dark-row small {
  color: #93c5fd;
  font-size: 11.5px;
}

@media (max-width: 1024px) {
  .ref-mini-grid,
  .hero-trust-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .ref-bento-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .ref-mini-grid,
  .hero-trust-row {
    grid-template-columns: 1fr;
  }
}

.en-brand-line {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 12px;
}

.en-logo-img {
  width: 64px;
  height: 64px;
  border-radius: 20px;
  object-fit: cover;
  flex-shrink: 0;
  box-shadow: 0 12px 26px rgba(57, 117, 246, 0.22);
}

.en-route-sub {
  font-size: 13px;
  font-weight: 700;
  color: #3975f6;
  margin-top: 2px;
}

.en-plan-box-hot {
  background: linear-gradient(135deg, #3975f6 0%, #7c5cff 100%);
  color: #ffffff;
  box-shadow: 0 14px 28px rgba(57, 117, 246, 0.28);
}

.en-plan-box-hot small,
.en-plan-box-hot span {
  color: rgba(255, 255, 255, 0.9) !important;
}

.en-plan-box-hot strong {
  color: #ffffff !important;
}

.lib-logo-img {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  object-fit: cover;
  flex-shrink: 0;
  box-shadow: 0 6px 14px rgba(57, 117, 246, 0.14);
}

.ai-strip {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 14px;
}

.ai-mini-card {
  padding: 16px 12px;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-align: center;
}

.ai-mini-card img {
  width: 36px;
  height: 36px;
  object-fit: contain;
}

.ai-mini-card span {
  font-size: 12.5px;
  font-weight: 700;
  color: #182238;
}

@media (max-width: 1024px) {
  .ai-strip {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .ai-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* EdgeNova spotlight */
.en-spotlight {
  padding: 32px;
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 28px;
  background: linear-gradient(145deg, #ffffff 0%, #f1f6ff 100%);
  box-shadow:
    0 24px 56px rgba(57, 117, 246, 0.12),
    inset 0 2px 0 rgba(255, 255, 255, 1);
}

.en-spot-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.en-spot-left h3 {
  margin: 0 0 10px;
  font-size: clamp(24px, 3vw, 30px);
  font-weight: 800;
  color: #182238;
}

.en-spot-left h3 span {
  margin-left: 8px;
  font-size: 18px;
  font-weight: 600;
  color: #6e7b95;
}

.en-spot-left > p {
  margin: 0 0 18px;
  color: #4e5d78;
  font-size: 14.5px;
  line-height: 1.7;
}

.en-spot-plans {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-bottom: 22px;
}

.en-plan-box {
  background: #ffffff;
  border-radius: 20px;
  padding: 16px 18px;
  box-shadow: 0 10px 24px rgba(57, 117, 246, 0.07);
}

.en-plan-box-accent {
  background: linear-gradient(145deg, #f5f0ff 0%, #eef4ff 100%);
}

.en-plan-box small {
  display: block;
  font-size: 12px;
  color: #788398;
  margin-bottom: 5px;
}

.en-plan-box strong {
  display: block;
  font-size: 16.5px;
  font-weight: 800;
  color: #3975f6;
  margin-bottom: 6px;
}

.en-plan-box span {
  font-size: 12px;
  color: #5d6b84;
  line-height: 1.5;
}

.en-spot-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.en-check-list {
  height: 100%;
  background: rgba(255, 255, 255, 0.88);
  border-radius: 24px;
  padding: 22px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 1), 0 12px 28px rgba(24, 34, 56, 0.04);
}

.en-check-list h4 {
  margin: 0 0 14px;
  font-size: 15.5px;
  font-weight: 800;
  color: #182238;
}

.en-check-list ul {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 13.5px;
  color: #4e5d78;
  line-height: 1.65;
}

/* Topics */
.topic-card {
  padding: 26px;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.topic-blue {
  background: linear-gradient(155deg, #ffffff 0%, #edf4ff 100%);
}

.topic-purple {
  background: linear-gradient(155deg, #ffffff 0%, #f4efff 100%);
}

.topic-soft {
  background: linear-gradient(155deg, #ffffff 0%, #f6f8fc 100%);
}

.topic-card h3 {
  margin: 4px 0 0;
  font-size: 20px;
  font-weight: 800;
  color: #182238;
}

.topic-card p {
  margin: 0;
  font-size: 14px;
  color: #5b6982;
  line-height: 1.68;
}

.topic-cta {
  margin-top: auto;
  font-size: 14px;
  font-weight: 700;
  color: #3975f6;
}

/* Why cards */
.why-card {
  padding: 24px;
}

.why-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 14px;
  background: #e8f0ff;
  color: #3975f6;
  font-size: 14px;
  font-weight: 800;
  margin-bottom: 14px;
}

.why-card h3 {
  margin: 0 0 8px;
  font-size: 17px;
  font-weight: 800;
  color: #182238;
}

.why-card p {
  margin: 0;
  font-size: 14px;
  color: #5a6882;
  line-height: 1.68;
}

/* Client cards */
.cl-card {
  padding: 20px;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.cl-head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cl-logo {
  border-radius: 14px;
  flex-shrink: 0;
  box-shadow: 0 8px 18px rgba(57, 117, 246, 0.14);
}

.cl-head h3 {
  margin: 0 0 2px;
  font-size: 16px;
  font-weight: 800;
  color: #182238;
}

.cl-head span {
  font-size: 12px;
  color: #788398;
}

.cl-card p {
  margin: 0;
  font-size: 13.5px;
  color: #55637c;
  line-height: 1.6;
}

.cl-foot {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.cl-foot .cj-pill {
  padding: 3px 9px;
  font-size: 11px;
}

.cl-arrow {
  font-size: 13px;
  font-weight: 700;
  color: #3975f6;
}

/* Tutorial cards */
.tut-card {
  padding: 22px;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tut-card h3 {
  margin: 0;
  font-size: 16.5px;
  font-weight: 800;
  color: #182238;
}

.tut-card p {
  margin: 0;
  font-size: 13.5px;
  color: #65738c;
}

.tut-card span {
  margin-top: 6px;
  font-size: 13px;
  font-weight: 700;
  color: #3975f6;
}

/* 12 Airport chips */
.lib-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.lib-chip {
  padding: 14px 16px;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 12px;
  border-radius: 20px;
}

.lib-chip-feat {
  background: linear-gradient(135deg, #f1f6ff, #f7f3ff);
}

.lib-dot {
  width: 40px;
  height: 40px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: 800;
  font-size: 15px;
  flex-shrink: 0;
}

.lib-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.lib-info strong {
  font-size: 14.5px;
  color: #182238;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.lib-info small {
  font-size: 12px;
  color: #788398;
}

/* Articles */
.art-card {
  padding: 22px;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.art-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.art-top .cj-pill {
  padding: 4px 10px;
  font-size: 11px;
}

.art-top small {
  font-size: 12px;
  color: #788398;
}

.art-card h3 {
  margin: 4px 0 0;
  font-size: 16.5px;
  font-weight: 800;
  line-height: 1.45;
  color: #182238;
}

.art-card p {
  margin: 0;
  font-size: 13.5px;
  color: #5b6982;
  line-height: 1.65;
}

.art-link {
  margin-top: auto;
  font-size: 13.5px;
  font-weight: 700;
  color: #3975f6;
}

/* Standards box */
.std-card {
  padding: 36px;
}

.std-card h2 {
  margin: 14px 0 0;
  font-size: clamp(24px, 3vw, 32px);
  font-weight: 800;
  color: #182238;
}

.std-item h4 {
  margin: 0 0 8px;
  font-size: 15.5px;
  font-weight: 800;
  color: #182238;
}

.std-item p {
  margin: 0;
  font-size: 14px;
  color: #586680;
  line-height: 1.7;
}

@media (max-width: 1024px) {
  .hero-grid,
  .en-spotlight {
    grid-template-columns: 1fr;
  }
  .lib-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .hero-section {
    padding: 32px 0 40px;
  }
  .en-spotlight,
  .std-card {
    padding: 20px;
  }
  .en-spot-plans,
  .lib-grid {
    grid-template-columns: 1fr;
  }
}
</style>
