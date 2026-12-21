<script setup lang="ts">
import { computed, ref } from 'vue';
import { articles, articleCategories } from '@data/articles';

const activeCat = ref<'ALL' | 'A' | 'B' | 'C' | 'D'>('ALL');
const filtered = computed(() =>
  activeCat.value === 'ALL' ? articles : articles.filter((a) => a.category === activeCat.value)
);
</script>

<template>
  <div class="cj-custom-page">
    <section class="gc-hero">
      <div class="cj-container">
        <span class="cj-pill">Clash 科普知识库 · 四大栏目</span>
        <h1>Clash 使用教程与机场选购指南</h1>
        <p class="gc-sub">
          按搜索意图分为四大栏目：A 入门与下载、B 订阅与配置、C 机场推荐与选购、D 故障排查。每篇文章均围绕独立问题展开，拒绝机械重复模板。
        </p>

        <div class="gc-tabs">
          <button
            type="button"
            class="gc-tab"
            :class="{ active: activeCat === 'ALL' }"
            @click="activeCat = 'ALL'"
          >
            全部 ({{ articles.length }})
          </button>
          <button
            v-for="(info, key) in articleCategories"
            :key="key"
            type="button"
            class="gc-tab"
            :class="{ active: activeCat === key }"
            @click="activeCat = key"
          >
            {{ key }} · {{ info.label }}
          </button>
        </div>
      </div>
    </section>

    <section class="cj-section cj-section-soft">
      <div class="cj-container">
        <div class="cj-grid-3">
          <a
            v-for="art in filtered"
            :key="art.slug"
            :href="art.slug"
            class="gc-card cj-jelly cj-jelly-hover"
          >
            <div class="gc-top">
              <span class="cj-pill">{{ art.category }} · {{ art.categoryLabel }}</span>
              <small>{{ art.readTime }}</small>
            </div>
            <h2>{{ art.title }}</h2>
            <p>{{ art.summary }}</p>
            <span class="gc-link">阅读全文 →</span>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.gc-hero {
  padding: 50px 0 34px;
  background: radial-gradient(circle at 18% 24%, rgba(167, 139, 250, 0.12), transparent 45%), #ffffff;
}
.gc-hero h1 {
  margin: 14px 0 12px;
  font-size: clamp(28px, 4.2vw, 42px);
  font-weight: 800;
  color: #182238;
}
.gc-sub {
  margin: 0 0 22px;
  font-size: 15.5px;
  color: #5b6982;
  max-width: 740px;
}
.gc-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.gc-tab {
  border: none;
  padding: 9px 16px;
  border-radius: 999px;
  font-size: 13.5px;
  font-weight: 700;
  background: #f5f8ff;
  color: #4f5f7d;
  cursor: pointer;
}
.gc-tab.active {
  background: linear-gradient(135deg, #3975f6, #6e63f6);
  color: #ffffff;
  box-shadow: 0 8px 20px rgba(57, 117, 246, 0.22);
}
.gc-card {
  padding: 22px;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.gc-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.gc-top .cj-pill {
  padding: 4px 10px;
  font-size: 11px;
}
.gc-top small {
  font-size: 12px;
  color: #788398;
}
.gc-card h2 {
  margin: 4px 0 0;
  font-size: 17px;
  font-weight: 800;
  color: #182238;
  line-height: 1.45;
}
.gc-card p {
  margin: 0;
  font-size: 13.5px;
  color: #586680;
  line-height: 1.68;
}
.gc-link {
  margin-top: auto;
  font-size: 13.5px;
  font-weight: 700;
  color: #3975f6;
}
</style>
