<script setup lang="ts">
import { computed, ref } from 'vue';
import { faqCategories, fullFaqItems, type FaqCategoryKey } from '@data/faq';
import DisclosureBox from './DisclosureBox.vue';

const activeCat = ref<'ALL' | FaqCategoryKey>('ALL');
const query = ref('');
const openId = ref<string | null>(fullFaqItems[0]?.id || null);

const countByCat = computed(() => {
  const map: Record<string, number> = { ALL: fullFaqItems.length };
  for (const item of fullFaqItems) {
    map[item.cat] = (map[item.cat] || 0) + 1;
  }
  return map;
});

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  return fullFaqItems.filter((item) => {
    const matchCat = activeCat.value === 'ALL' || item.cat === activeCat.value;
    if (!matchCat) return false;
    if (!q) return true;
    return (
      item.q.toLowerCase().includes(q) ||
      item.cause.toLowerCase().includes(q) ||
      item.solution.toLowerCase().includes(q) ||
      item.note.toLowerCase().includes(q)
    );
  });
});

function toggle(id: string) {
  openId.value = openId.value === id ? null : id;
}
</script>

<template>
  <div class="cj-custom-page">
    <section class="fc-hero">
      <div class="cj-container">
        <span class="cj-pill">Clash FAQ 问题库 · 共 {{ fullFaqItems.length }} 题</span>
        <h1>Clash 常见问题与解决方案中心</h1>
        <p class="fc-sub">
          涵盖机场选购、下载安装、订阅配置、节点连接、多端兼容与常见错误排查六大分类。每道题均包含原因分析、解决步骤、注意事项与延伸教程。
        </p>

        <div class="fc-search-wrap">
          <input
            v-model="query"
            type="search"
            class="fc-search"
            placeholder="搜索问题关键词（如：5.9、TUN、超时、403、小火箭、Mac）…"
            aria-label="搜索 FAQ 问题"
          />
          <span class="fc-count">匹配 {{ filtered.length }} 题</span>
        </div>

        <div class="fc-tabs">
          <button
            type="button"
            class="fc-tab"
            :class="{ active: activeCat === 'ALL' }"
            @click="activeCat = 'ALL'"
          >
            全部 ({{ countByCat.ALL }})
          </button>
          <button
            v-for="(info, key) in faqCategories"
            :key="key"
            type="button"
            class="fc-tab"
            :class="{ active: activeCat === key }"
            @click="activeCat = key"
          >
            {{ info.label }} ({{ countByCat[key] || 0 }})
          </button>
        </div>
      </div>
    </section>

    <section class="cj-section cj-section-soft">
      <div class="cj-container">
        <div v-if="filtered.length === 0" class="cj-jelly" style="padding:36px;text-align:center;color:#6b7892;">
          未找到包含“{{ query }}”的问题，请尝试更换关键词或点击“全部”。
        </div>

        <div v-else class="fc-list">
          <article
            v-for="item in filtered"
            :key="item.id"
            class="fc-item cj-jelly"
            :class="{ open: openId === item.id }"
          >
            <button
              type="button"
              class="fc-q"
              :aria-expanded="openId === item.id"
              @click="toggle(item.id)"
            >
              <div class="fc-q-left">
                <span class="cj-pill cj-pill-a">{{ faqCategories[item.cat].label }}</span>
                <h2>{{ item.q }}</h2>
              </div>
              <span class="fc-plus">{{ openId === item.id ? '−' : '+' }}</span>
            </button>

            <div v-show="openId === item.id" class="fc-a">
              <div class="fc-grid">
                <div><strong>可能原因</strong><p>{{ item.cause }}</p></div>
                <div><strong>解决步骤</strong><p>{{ item.solution }}</p></div>
                <div><strong>注意事项</strong><p>{{ item.note }}</p></div>
              </div>
              <a :href="item.link" class="fc-link">{{ item.linkLabel }} →</a>
            </div>
          </article>
        </div>

        <DisclosureBox
          title="FAQ 结构化数据说明"
          text="本页共收录 120 条独立 Clash 常见问题并按真实页面可见内容提供解答。根据 Google 2026 年政策，FAQPage 不再生成 Google FAQ 富结果展示，但仍有助于语义清晰度与站内/AI 检索理解。"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.fc-hero {
  padding: 50px 0 34px;
  background: radial-gradient(circle at 82% 20%, rgba(57, 117, 246, 0.11), transparent 46%), #ffffff;
}
.fc-hero h1 {
  margin: 14px 0 12px;
  font-size: clamp(28px, 4.2vw, 42px);
  font-weight: 800;
  color: #182238;
}
.fc-sub {
  margin: 0 0 20px;
  font-size: 15.5px;
  color: #5b6982;
  max-width: 760px;
}
.fc-search-wrap {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}
.fc-search {
  flex: 1;
  min-width: 240px;
  max-width: 560px;
  padding: 12px 18px;
  border-radius: 999px;
  border: none;
  background: #f5f8ff;
  color: #182238;
  font-size: 14.5px;
  box-shadow: inset 0 1px 3px rgba(57, 117, 246, 0.12);
  outline: none;
}
.fc-search:focus {
  box-shadow: 0 0 0 3px rgba(57, 117, 246, 0.18);
  background: #ffffff;
}
.fc-count {
  font-size: 13px;
  font-weight: 700;
  color: #6b7892;
}
.fc-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.fc-tab {
  border: none;
  border-radius: 999px;
  padding: 8px 14px;
  font-size: 13px;
  font-weight: 700;
  background: #f5f8ff;
  color: #4f5f7d;
  cursor: pointer;
}
.fc-tab.active {
  background: linear-gradient(135deg, #3975f6, #6e63f6);
  color: #ffffff;
  box-shadow: 0 8px 18px rgba(57, 117, 246, 0.22);
}
.fc-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.fc-item {
  border-radius: 22px;
  overflow: hidden;
}
.fc-q {
  width: 100%;
  border: none;
  background: transparent;
  padding: 18px 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  text-align: left;
  cursor: pointer;
}
.fc-q-left {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}
.fc-q-left .cj-pill {
  padding: 2px 9px;
  font-size: 11px;
}
.fc-q-left h2 {
  margin: 0;
  font-size: 15.5px;
  font-weight: 700;
  color: #182238;
  line-height: 1.45;
}
.fc-plus {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #e8f0ff;
  color: #3975f6;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  flex-shrink: 0;
}
.fc-a {
  padding: 0 22px 20px;
}
.fc-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  background: #f5f8ff;
  border-radius: 16px;
  padding: 14px 16px;
  margin-bottom: 12px;
}
.fc-grid strong {
  display: block;
  font-size: 12px;
  color: #3975f6;
  margin-bottom: 4px;
}
.fc-grid p {
  margin: 0;
  font-size: 13.5px;
  color: #3f4f6b;
  line-height: 1.65;
}
.fc-link {
  font-size: 13.5px;
  font-weight: 700;
  color: #3975f6;
  text-decoration: none;
}
@media (max-width: 768px) {
  .fc-grid {
    grid-template-columns: 1fr;
  }
}
</style>
