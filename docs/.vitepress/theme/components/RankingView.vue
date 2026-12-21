<script setup lang="ts">
import { computed, ref } from 'vue';
import { airports, airportsByLevel } from '@data/airports';
import AirportCard from './AirportCard.vue';
import DisclosureBox from './DisclosureBox.vue';

const props = defineProps<{
  mode: 'all' | '2027' | 'price' | 'stability' | 'beginner';
  title: string;
  subtitle: string;
}>();

const activeLevel = ref<'ALL' | 'S' | 'A' | 'B'>('ALL');

const navTabs = [
  { key: 'all', label: '综合榜单', href: '/ranking/' },
  { key: '2027', label: '2027 年度榜', href: '/ranking/2027' },
  { key: 'price', label: '性价比参考', href: '/ranking/price' },
  { key: 'stability', label: '稳定性核验', href: '/ranking/stability' },
  { key: 'beginner', label: '新手入门榜', href: '/ranking/beginner' },
];

const list = computed(() => {
  if (activeLevel.value === 'S') return airportsByLevel.S;
  if (activeLevel.value === 'A') return airportsByLevel.A;
  if (activeLevel.value === 'B') return airportsByLevel.B;
  return airports;
});

const modeHint = computed(() => {
  switch (props.mode) {
    case 'price':
      return '价格说明：边缘节点（EdgeNova）年付用券低至 ¥5.9/月（45GB/月，折算宣传价，非单月实付），另提供限时体验月付 ¥15/月。全部 12 家均已录入参考优惠码与起步价，下单前请以官方结算页为准。';
    case 'stability':
      return '稳定性核验原则：本站拒绝伪造实时测速或 99.9% 在线率。各品牌线路架构（IPLC / IEPL / BGP）来自自有参考站公开资料，建议首次购买优先选月付试错。';
    case 'beginner':
      return '新手建议：边缘节点提供 ¥15/月限时体验月付，快狸/可信云亦提供 ¥15/月入门档位。先在 Clash Verge Rev、FlClash 或小火箭跑通流程，再考虑年付。';
    default:
      return '分级依据：S 级为全站唯一主推品牌（边缘节点 EdgeNova，低至 ¥5.9/月 45G 年付用券 · 限时体验月付 ¥15/月）；A/B 级为其余 11 家已同步参考资料品牌。';
  }
});
</script>

<template>
  <div class="cj-custom-page">
    <section class="rk-hero">
      <div class="cj-container">
        <span class="cj-pill">2027 Clash机场排行榜 · 可解释分级</span>
        <h1>{{ title }}</h1>
        <p class="rk-sub">{{ subtitle }}</p>

        <div class="rk-nav">
          <a
            v-for="tab in navTabs"
            :key="tab.key"
            :href="tab.href"
            class="rk-tab"
            :class="{ 'rk-tab-active': props.mode === tab.key }"
          >
            {{ tab.label }}
          </a>
        </div>
      </div>
    </section>

    <section class="cj-section cj-section-soft">
      <div class="cj-container">
        <div class="rk-hint cj-jelly">
          <p>{{ modeHint }}</p>
          <div class="rk-filters">
            <button
              v-for="lvl in (['ALL', 'S', 'A', 'B'] as const)"
              :key="lvl"
              type="button"
              class="rk-filter-btn"
              :class="{ active: activeLevel === lvl }"
              @click="activeLevel = lvl"
            >
              {{ lvl === 'ALL' ? `全部 (${airports.length})` : `${lvl} 级 (${airportsByLevel[lvl].length})` }}
            </button>
          </div>
        </div>

        <div class="cj-grid-2" style="margin-top:24px;">
          <AirportCard
            v-for="(item, idx) in list"
            :key="item.id"
            :airport="item"
            :rank="activeLevel === 'ALL' ? idx + 1 : undefined"
          />
        </div>

        <DisclosureBox />
      </div>
    </section>
  </div>
</template>

<style scoped>
.rk-hero {
  padding: 52px 0 36px;
  background: radial-gradient(circle at 80% 20%, rgba(57, 117, 246, 0.11), transparent 46%), #ffffff;
}

.rk-hero h1 {
  margin: 14px 0 12px;
  font-size: clamp(28px, 4.4vw, 44px);
  font-weight: 800;
  color: #182238;
  line-height: 1.22;
}

.rk-sub {
  margin: 0 0 24px;
  font-size: 15.5px;
  color: #5b6982;
  max-width: 720px;
}

.rk-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.rk-tab {
  text-decoration: none;
  padding: 9px 18px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 700;
  color: #4f5f7d;
  background: #f5f8ff;
  transition: all 0.2s ease;
}

.rk-tab:hover {
  color: #3975f6;
  background: #e8f0ff;
}

.rk-tab-active {
  color: #ffffff;
  background: linear-gradient(135deg, #3975f6, #6e63f6);
  box-shadow: 0 8px 20px rgba(57, 117, 246, 0.25);
}

.rk-hint {
  padding: 20px 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.rk-hint p {
  margin: 0;
  font-size: 14px;
  color: #4e5d78;
  max-width: 740px;
}

.rk-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.rk-filter-btn {
  border: none;
  border-radius: 999px;
  padding: 7px 14px;
  font-size: 13px;
  font-weight: 700;
  background: #f1f5fc;
  color: #51607c;
  cursor: pointer;
}

.rk-filter-btn.active {
  background: #e8f0ff;
  color: #2559d6;
}
</style>
