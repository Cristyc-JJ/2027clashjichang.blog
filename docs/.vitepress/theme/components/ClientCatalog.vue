<script setup lang="ts">
import { clients } from '@data/clients';
import DisclosureBox from './DisclosureBox.vue';
</script>

<template>
  <div class="cj-custom-page">
    <section class="cc-hero">
      <div class="cj-container">
        <span class="cj-pill">软件产品目录 · 共 14 款主流端</span>
        <h1>Clash 客户端中心</h1>
        <p class="cc-sub">
          严格区分图形客户端与底层代理核心（如 Mihomo、Xray、sing-box）。以下每款软件均由独立团队或组织维护，本站仅提供官方渠道指引，不托管第三方修改包。
        </p>
      </div>
    </section>

    <section class="cj-section cj-section-soft">
      <div class="cj-container">
        <div class="cj-grid-2">
          <article v-for="c in clients" :key="c.id" class="cc-card cj-jelly cj-jelly-hover">
            <div class="cc-head">
              <img :src="c.logo" :alt="`${c.name} 标识`" width="56" height="56" class="cc-logo" />
              <div>
                <div class="cc-badges">
                  <span class="cj-pill" :class="c.isOpenSource ? 'cj-pill-a' : 'cj-pill-purple'">
                    {{ c.isOpenSource ? '开源免费' : '商业付费' }}
                  </span>
                  <span class="cj-pill cj-pill-pending">{{ c.license }}</span>
                </div>
                <h2><a :href="c.slug">{{ c.name }}</a></h2>
              </div>
            </div>
            <p class="cc-desc">{{ c.summary }}</p>
            <div class="cc-meta">
              <div><small>维护方</small><strong>{{ c.maintainer }}</strong></div>
              <div><small>代理核心</small><strong>{{ c.core }}</strong></div>
              <div><small>支持系统</small><strong>{{ c.platforms.join(' / ') }}</strong></div>
            </div>
            <div class="cc-actions">
              <a :href="c.slug" class="cj-btn cj-btn-secondary cj-btn-sm">查看安装与导入教程</a>
              <a
                :href="c.officialDownload"
                target="_blank"
                rel="noopener noreferrer"
                class="cj-btn cj-btn-primary cj-btn-sm"
              >
                官方 {{ c.downloadLabel }} ↗
              </a>
            </div>
          </article>
        </div>

        <DisclosureBox
          title="独立软件说明与防骗提醒"
          text="客户端本身不包含任何网络节点或代理服务。所有下载按钮均指向项目官方 GitHub Releases 或 App Store 页面。选择好客户端后，可前往 2027 Clash机场排行榜了解订阅服务商。"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.cc-hero {
  padding: 50px 0 32px;
  background: radial-gradient(circle at 82% 24%, rgba(57, 117, 246, 0.12), transparent 46%), #ffffff;
}
.cc-hero h1 {
  margin: 14px 0 12px;
  font-size: clamp(28px, 4.2vw, 42px);
  font-weight: 800;
  color: #182238;
}
.cc-sub {
  margin: 0;
  font-size: 15.5px;
  color: #5b6982;
  max-width: 760px;
}
.cc-card {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.cc-head {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}
.cc-logo {
  border-radius: 18px;
  flex-shrink: 0;
  box-shadow: 0 10px 22px rgba(57, 117, 246, 0.16);
}
.cc-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 6px;
}
.cc-badges .cj-pill {
  padding: 3px 9px;
  font-size: 11px;
}
.cc-head h2 {
  margin: 0;
  font-size: 21px;
  font-weight: 800;
}
.cc-head a {
  text-decoration: none;
  color: #182238;
}
.cc-head a:hover {
  color: #3975f6;
}
.cc-desc {
  margin: 0;
  font-size: 14px;
  color: #4e5d78;
  line-height: 1.7;
}
.cc-meta {
  display: grid;
  gap: 8px;
  background: #f5f8ff;
  border-radius: 18px;
  padding: 14px 16px;
}
.cc-meta small {
  display: block;
  font-size: 11.5px;
  color: #788398;
}
.cc-meta strong {
  font-size: 13.5px;
  color: #182238;
}
.cc-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: auto;
}
</style>
