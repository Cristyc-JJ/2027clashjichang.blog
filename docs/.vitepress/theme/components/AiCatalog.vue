<script setup lang="ts">
import { computed, ref } from 'vue';
import { aiCategories, aiTools } from '@data/ai-tools';
import DisclosureBox from './DisclosureBox.vue';

const activeCat = ref<'all' | 'chat' | 'coding' | 'image' | 'audio'>('all');
const filtered = computed(() =>
  activeCat.value === 'all' ? aiTools : aiTools.filter((t) => t.category === activeCat.value)
);
</script>

<template>
  <div class="cj-custom-page">
    <section class="ai-hero">
      <div class="cj-container">
        <span class="cj-pill cj-pill-purple">真实 SVG Logo 矩阵 · 共 36 款工具</span>
        <h1>AI 工具库与网络连接指引</h1>
        <p class="ai-sub">
          收录 ChatGPT、Claude、Gemini、Cursor、Midjourney、Sora、Suno 等 36 款主流 AI 对话、编程、图像视频与音频效率工具，汇总下载入口与地区/代理配置要点。
        </p>

        <div class="ai-tabs">
          <button type="button" class="ai-tab" :class="{ active: activeCat === 'all' }" @click="activeCat = 'all'">
            全部 ({{ aiTools.length }})
          </button>
          <button
            v-for="(label, key) in aiCategories"
            :key="key"
            type="button"
            class="ai-tab"
            :class="{ active: activeCat === key }"
            @click="activeCat = key"
          >
            {{ label }}
          </button>
        </div>
      </div>
    </section>

    <section class="cj-section cj-section-soft">
      <div class="cj-container">
        <div class="cj-grid-3">
          <article v-for="tool in filtered" :key="tool.name" class="ai-card cj-jelly cj-jelly-hover">
            <div class="ai-card-head">
              <div class="ai-logo-box">
                <img :src="tool.logo" :alt="`${tool.name} Logo`" width="40" height="40" loading="lazy" />
              </div>
              <div>
                <span class="cj-pill cj-pill-a">{{ tool.categoryLabel }}</span>
                <h2>{{ tool.name }}</h2>
              </div>
            </div>
            <div class="ai-meta">
              <div><small>下载 / 入口</small><strong>{{ tool.platform }}</strong></div>
              <div><small>网络要点</small><strong>{{ tool.networkTip }}</strong></div>
            </div>
          </article>
        </div>

        <div class="ai-cta-box cj-jelly">
          <div>
            <h3>使用海外 AI 工具前，先确认专线订阅与客户端分流</h3>
            <p>
              边缘节点（EdgeNova）年付用券低至 <strong>¥5.9/月（45GB/月）</strong>，同时提供 <strong>限时体验月付 ¥15/月</strong>（码 xk808），建议避开香港节点并配合规则/TUN 模式使用。
            </p>
          </div>
          <div class="ai-cta-actions">
            <a href="/ranking/2027" class="cj-btn cj-btn-primary cj-btn-sm">查看 2027 机场推荐榜</a>
            <a href="/clients/" class="cj-btn cj-btn-secondary cj-btn-sm">前往客户端中心</a>
          </div>
        </div>

        <DisclosureBox />
      </div>
    </section>
  </div>
</template>

<style scoped>
.ai-hero {
  padding: 50px 0 34px;
  background: radial-gradient(circle at 80% 24%, rgba(167, 139, 250, 0.14), transparent 46%),
              radial-gradient(circle at 14% 70%, rgba(57, 117, 246, 0.08), transparent 46%),
              #ffffff;
}
.ai-hero h1 {
  margin: 14px 0 12px;
  font-size: clamp(28px, 4.2vw, 42px);
  font-weight: 800;
  color: #182238;
}
.ai-sub {
  margin: 0 0 22px;
  font-size: 15.5px;
  color: #5b6982;
  max-width: 760px;
}
.ai-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.ai-tab {
  border: none;
  padding: 9px 16px;
  border-radius: 999px;
  font-size: 13.5px;
  font-weight: 700;
  background: #f5f8ff;
  color: #4f5f7d;
  cursor: pointer;
}
.ai-tab.active {
  background: linear-gradient(135deg, #3975f6, #6e63f6);
  color: #fff;
  box-shadow: 0 8px 20px rgba(57, 117, 246, 0.24);
}
.ai-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.ai-card-head {
  display: flex;
  align-items: center;
  gap: 14px;
}
.ai-logo-box {
  width: 56px;
  height: 56px;
  border-radius: 18px;
  background: #f5f8ff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 1);
}
.ai-logo-box img {
  width: 36px;
  height: 36px;
  object-fit: contain;
}
.ai-card-head .cj-pill {
  padding: 3px 9px;
  font-size: 11px;
  margin-bottom: 5px;
}
.ai-card-head h2 {
  margin: 0;
  font-size: 17px;
  font-weight: 800;
  color: #182238;
}
.ai-meta {
  background: #f7f9ff;
  border-radius: 16px;
  padding: 12px 14px;
  display: grid;
  gap: 8px;
}
.ai-meta small {
  display: block;
  font-size: 11px;
  color: #788398;
}
.ai-meta strong {
  font-size: 13px;
  color: #2f3f5e;
  line-height: 1.45;
}
.ai-cta-box {
  margin-top: 28px;
  padding: 24px 28px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  background: linear-gradient(145deg, #ffffff 0%, #f1f6ff 100%);
}
.ai-cta-box h3 {
  margin: 0 0 6px;
  font-size: 18px;
  color: #182238;
}
.ai-cta-box p {
  margin: 0;
  font-size: 14px;
  color: #4e5d78;
}
.ai-cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
