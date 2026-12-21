<script setup lang="ts">
import { ref } from 'vue';
import type { FaqItem } from '@data/faq';

defineProps<{
  items: FaqItem[];
}>();

const openIdx = ref<number | null>(0);
function toggle(i: number) {
  openIdx.value = openIdx.value === i ? null : i;
}
</script>

<template>
  <div class="faq-list">
    <div
      v-for="(item, i) in items"
      :key="item.q"
      class="faq-item cj-jelly"
      :class="{ 'faq-open': openIdx === i }"
    >
      <button type="button" class="faq-q" :aria-expanded="openIdx === i" @click="toggle(i)">
        <span>{{ item.q }}</span>
        <span class="faq-plus">{{ openIdx === i ? '−' : '+' }}</span>
      </button>
      <div v-show="openIdx === i" class="faq-a">
        <p>{{ item.a }}</p>
        <a v-if="item.link" :href="item.link" class="faq-link">
          {{ item.linkLabel || '阅读完整解答' }} →
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.faq-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 860px;
  margin: 0 auto;
}

.faq-item {
  border-radius: 22px;
  overflow: hidden;
  padding: 0;
}

.faq-q {
  width: 100%;
  border: none;
  background: transparent;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  text-align: left;
  font-size: 15.5px;
  font-weight: 700;
  color: #182238;
  cursor: pointer;
}

.faq-plus {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  background: #e8f0ff;
  color: #3975f6;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 600;
  flex-shrink: 0;
}

.faq-a {
  padding: 0 24px 20px;
}

.faq-a p {
  margin: 0 0 10px;
  font-size: 14.5px;
  color: #4e5d78;
  line-height: 1.75;
}

.faq-link {
  font-size: 13.5px;
  font-weight: 700;
  color: #3975f6;
  text-decoration: none;
}

.faq-link:hover {
  text-decoration: underline;
}
</style>
