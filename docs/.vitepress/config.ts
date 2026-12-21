import { defineConfig, type HeadConfig } from 'vitepress';
import { fileURLToPath, URL } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';
import { articles, articleCategories } from '../../src/data/articles';
import { airports } from '../../src/data/airports';
import { clients } from '../../src/data/clients';

const SITE_URL = 'https://2027clashjichang.blog';
const SITE_NAME = 'Clash机场选择指南';
const DEFAULT_DESC =
  'Clash机场选择指南：专注 2027 Clash机场推荐、Clash机场排行榜、12 家品牌评测对比、14 款 Clash 客户端使用与订阅排障指南。';

function buildSidebarGroup(key: 'A' | 'B' | 'C' | 'D') {
  return {
    text: `${key}. ${articleCategories[key].label}`,
    collapsed: false,
    items: articles
      .filter((a) => a.category === key)
      .map((a) => ({
        text: a.title.split('：')[0],
        link: a.slug,
      })),
  };
}

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_NAME,
  titleTemplate: ':title | Clash机场选择指南',
  description: DEFAULT_DESC,
  cleanUrls: true,
  lastUpdated: true,
  appearance: true,
  sitemap: {
    hostname: SITE_URL,
    transformItems(items) {
      return items.filter((item) => !item.url.includes('404'));
    },
  },
  buildEnd(siteConfig) {
    // Generate RSS 2.0 feed.xml automatically
    const itemsXml = articles
      .map(
        (a) => `
    <item>
      <title><![CDATA[${a.title}]]></title>
      <link>${SITE_URL}${a.slug}</link>
      <guid>${SITE_URL}${a.slug}</guid>
      <pubDate>${new Date(a.date).toUTCString()}</pubDate>
      <description><![CDATA[${a.summary}]]></description>
    </item>`
      )
      .join('');
    const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_NAME}</title>
    <link>${SITE_URL}/</link>
    <description>${DEFAULT_DESC}</description>
    <language>zh-CN</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>${itemsXml}
  </channel>
</rss>`;
    fs.writeFileSync(path.join(siteConfig.outDir, 'feed.xml'), rss, 'utf8');
  },
  vite: {
    resolve: {
      alias: {
        '@data': fileURLToPath(new URL('../../src/data', import.meta.url)),
      },
    },
  },
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/images/clients/verge.png' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: SITE_NAME, href: `${SITE_URL}/feed.xml` }],
    ['meta', { name: 'theme-color', content: '#3975F6' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0, viewport-fit=cover' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/og-cover.svg` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: `${SITE_URL}/og-cover.svg` }],
    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': `${SITE_URL}/#organization`,
            name: SITE_NAME,
            url: `${SITE_URL}/`,
            logo: `${SITE_URL}/images/clients/verge.png`,
            description: '独立的 Clash 使用与机场推荐指南站点，与相关软件项目不存在官方隶属关系。',
          },
          {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            url: `${SITE_URL}/`,
            name: SITE_NAME,
            inLanguage: 'zh-CN',
            publisher: { '@id': `${SITE_URL}/#organization` },
          },
        ],
      }),
    ],
  ],
  transformHead({ pageData }) {
    const heads: HeadConfig[] = [];
    const relative = pageData.relativePath
      .replace(/index\.md$/, '')
      .replace(/\.md$/, '');
    const canonicalPath = relative ? `/${relative}` : '/';
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;
    const pageTitle = pageData.title || SITE_NAME;
    const pageDesc = pageData.description || DEFAULT_DESC;

    heads.push(['link', { rel: 'canonical', href: canonicalUrl }]);
    heads.push(['meta', { property: 'og:title', content: pageTitle }]);
    heads.push(['meta', { property: 'og:description', content: pageDesc }]);
    heads.push(['meta', { property: 'og:url', content: canonicalUrl }]);
    heads.push(['meta', { name: 'twitter:title', content: pageTitle }]);
    heads.push(['meta', { name: 'twitter:description', content: pageDesc }]);

    if (canonicalPath !== '/' && !canonicalPath.includes('404')) {
      const segments = canonicalPath.split('/').filter(Boolean);
      const itemListElement = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` },
        ...segments.map((seg, idx) => ({
          '@type': 'ListItem',
          position: idx + 2,
          name: idx === segments.length - 1 ? pageTitle : seg,
          item: `${SITE_URL}/${segments.slice(0, idx + 1).join('/')}`,
        })),
      ];
      heads.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement }),
      ]);
    }

    if (
      pageData.relativePath.startsWith('guide/') && pageData.relativePath !== 'guide/index.md' ||
      pageData.relativePath.startsWith('topics/')
    ) {
      heads.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: pageTitle,
          description: pageDesc,
          image: `${SITE_URL}/og-cover.svg`,
          inLanguage: 'zh-CN',
          dateModified: pageData.frontmatter.date || '2026-12-21',
          datePublished: pageData.frontmatter.date || '2026-12-21',
          author: { '@id': `${SITE_URL}/#organization` },
          publisher: { '@id': `${SITE_URL}/#organization` },
          mainEntityOfPage: canonicalUrl,
        }),
      ]);
    }

    if (pageData.relativePath.startsWith('ranking/')) {
      heads.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: pageTitle,
          description: pageDesc,
          url: canonicalUrl,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: '边缘节点 EdgeNova', url: `${SITE_URL}/airports/edgenova` },
            { '@type': 'ListItem', position: 2, name: '极连云 JiLianYun', url: `${SITE_URL}/airports/jilianyun` },
            { '@type': 'ListItem', position: 3, name: '光年梯 Lightyear', url: `${SITE_URL}/airports/guangnianti` },
            { '@type': 'ListItem', position: 4, name: '速界 SpeedWorld', url: `${SITE_URL}/airports/sujie` },
            { '@type': 'ListItem', position: 5, name: '快狸 KuaiLi', url: `${SITE_URL}/airports/kuaili` },
            { '@type': 'ListItem', position: 6, name: '可信云 Kosing Cloud', url: `${SITE_URL}/airports/kexinyun` },
          ],
        }),
      ]);
    }

    return heads;
  },
  themeConfig: {
    logo: { src: '/images/clients/verge.png', alt: 'Clash机场选择指南 Logo' },
    siteTitle: SITE_NAME,
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索榜单、机场或教程…',
            buttonAriaLabel: '搜索',
          },
          modal: {
            noResultsText: '未找到相关内容',
            resetButtonTitle: '清空查询',
            footer: { selectText: '打开', navigateText: '切换', closeText: '关闭' },
          },
        },
      },
    },
    nav: [
      {
        text: '机场推荐榜',
        items: [
          { text: '2027 年度推荐榜', link: '/ranking/2027' },
          { text: '综合排行榜', link: '/ranking/' },
          { text: '性价比与低门槛榜', link: '/ranking/price' },
          { text: '稳定性核验榜', link: '/ranking/stability' },
          { text: '新手入门推荐榜', link: '/ranking/beginner' },
        ],
      },
      {
        text: '机场档案',
        items: [
          { text: '全部 12 家机场资料库', link: '/airports/' },
          { text: '边缘节点 EdgeNova（主推）', link: '/airports/edgenova' },
          { text: '极连云 JiLianYun', link: '/airports/jilianyun' },
          { text: '光年梯 Lightyear', link: '/airports/guangnianti' },
          { text: '速界 SpeedWorld', link: '/airports/sujie' },
          { text: '快狸 KuaiLi', link: '/airports/kuaili' },
          { text: '可信云 Kosing Cloud', link: '/airports/kexinyun' },
        ],
      },
      {
        text: '客户端中心',
        items: [
          { text: '全部 14 款客户端', link: '/clients/' },
          { text: 'Clash Verge Rev', link: '/clients/clash-verge-rev' },
          { text: 'Mihomo Party', link: '/clients/mihomo-party' },
          { text: 'FlClash（跨平台）', link: '/clients/flclash' },
          { text: 'Shadowrocket（小火箭）', link: '/clients/shadowrocket' },
          { text: 'Clash Meta for Android', link: '/clients/clash-meta-android' },
          { text: 'v2rayN / 桌面多核心', link: '/clients/v2rayn' },
          { text: 'OpenClash（软路由）', link: '/clients/openclash' },
        ],
      },
      { text: 'AI 工具库', link: '/ai/' },
      {
        text: '教程知识库',
        items: [
          { text: '知识库总览（42 篇）', link: '/guide/' },
          { text: 'A. 机场推荐与排行榜（12）', link: '/guide/2027-clash-ranking' },
          { text: 'B. 下载与客户端教程（10）', link: '/guide/clash-official-download' },
          { text: 'C. 订阅与配置教程（10）', link: '/guide/import-subscription' },
          { text: 'D. 故障排查与 FAQ（10）', link: '/guide/clash-connect-failed' },
        ],
      },
      {
        text: '年度专题',
        items: [
          { text: '2027 Clash机场选购指南', link: '/topics/2027-guide' },
          { text: '2026 年度回顾（历史）', link: '/topics/2026-review' },
        ],
      },
      { text: 'FAQ (120)', link: '/faq/' },
      { text: '关于', link: '/about/' },
    ],
    sidebar: {
      '/guide/': [
        { text: '知识库总览（42 篇）', link: '/guide/' },
        buildSidebarGroup('A'),
        buildSidebarGroup('B'),
        buildSidebarGroup('C'),
        buildSidebarGroup('D'),
      ],
      '/ranking/': [
        {
          text: '机场推荐排行榜',
          items: [
            { text: '综合排行榜', link: '/ranking/' },
            { text: '2027 年度推荐榜', link: '/ranking/2027' },
            { text: '性价比与低门槛榜', link: '/ranking/price' },
            { text: '稳定性核验榜', link: '/ranking/stability' },
            { text: '新手入门推荐榜', link: '/ranking/beginner' },
          ],
        },
        {
          text: '12 家机场品牌档案',
          items: airports.map((a) => ({
            text: `${a.name}${a.isFeatured ? ' (主推)' : ''}`,
            link: a.slug,
          })),
        },
        buildSidebarGroup('A'),
      ],
      '/airports/': [
        { text: '全部 12 家机场总览', link: '/airports/' },
        {
          text: 'S 级重点主推',
          items: airports.filter((a) => a.recommendationLevel === 'S').map((a) => ({ text: `${a.name} ${a.englishName || ''}`, link: a.slug })),
        },
        {
          text: 'A 级重点候选',
          items: airports.filter((a) => a.recommendationLevel === 'A').map((a) => ({ text: `${a.name} ${a.englishName || ''}`, link: a.slug })),
        },
        {
          text: 'B 级备选档案',
          items: airports.filter((a) => a.recommendationLevel === 'B').map((a) => ({ text: `${a.name} ${a.englishName || ''}`, link: a.slug })),
        },
      ],
      '/clients/': [
        { text: '客户端中心总览（14 款）', link: '/clients/' },
        {
          text: '主流客户端详情页',
          items: clients.map((c) => ({ text: c.name, link: c.slug })),
        },
        buildSidebarGroup('B'),
      ],
      '/ai/': [
        { text: '36 款 AI 工具库总览', link: '/ai/' },
        {
          text: 'AI 联网与选型指南',
          items: [
            { text: 'Clash 节点切换与 AI 固定出口', link: '/guide/clash-switch-nodes' },
            { text: 'Clash TUN 模式与终端 CLI', link: '/guide/tun-mode-explained' },
            { text: '2027 Clash机场排行榜', link: '/ranking/2027' },
          ],
        },
      ],
      '/topics/': [
        {
          text: '年度专题报告',
          items: [
            { text: '2027 Clash机场选购指南', link: '/topics/2027-guide' },
            { text: '2026 年度回顾（历史资料）', link: '/topics/2026-review' },
          ],
        },
        buildSidebarGroup('A'),
      ],
      '/faq/': [
        { text: 'FAQ 问题库（120 题）', link: '/faq/' },
        buildSidebarGroup('D'),
      ],
      '/about/': [
        { text: '关于本站与商业披露', link: '/about/' },
        { text: '2027 选购专题', link: '/topics/2027-guide' },
        { text: 'FAQ 问题库', link: '/faq/' },
      ],
    },
    outline: {
      level: [2, 3],
      label: '本页目录',
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    lastUpdated: {
      text: '最近核验更新',
    },
  },
});
