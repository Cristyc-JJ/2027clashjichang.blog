<script setup lang="ts">
import { applyRandomRegistrationUrl, type AirportRecord } from '@data/airports';

defineProps<{
  airport: AirportRecord;
  rank?: number;
  compact?: boolean;
}>();
</script>

<template>
  <article
    class="ac-card cj-jelly cj-jelly-hover"
    :class="{ 'ac-featured': airport.isFeatured, 'ac-compact': compact }"
  >
    <div class="ac-head">
      <div class="ac-brand">
        <img
          v-if="airport.logo && !airport.logoIsPlaceholder"
          :src="airport.logo"
          :alt="`${airport.name} Logo`"
          class="ac-logo-img"
          width="54"
          height="54"
          loading="lazy"
        />
        <div
          v-else
          class="ac-monogram"
          :style="{ background: `linear-gradient(135deg, ${airport.accentColor}, #a78bfa)` }"
          :title="airport.logoIsPlaceholder ? '文字占位标识（非官方 Logo）' : airport.name"
        >
          {{ airport.monogram }}
        </div>
        <div>
          <div class="ac-name-row">
            <h3>
              <a :href="airport.slug">{{ airport.name }}</a>
              <span v-if="airport.englishName" class="ac-en">{{ airport.englishName }}</span>
            </h3>
          </div>
          <div class="ac-badges">
            <span
              class="cj-pill"
              :class="`cj-pill-${airport.recommendationLevel.toLowerCase()}`"
            >
              {{ airport.recommendationLevel }} 级
            </span>
            <span v-if="rank" class="cj-pill cj-pill-pending">No. {{ rank }}</span>
            <span v-if="airport.isFeatured" class="cj-pill cj-pill-purple">全站主推</span>
            <span v-if="airport.promoCode" class="cj-pill cj-pill-a">码: {{ airport.promoCode }}</span>
          </div>
        </div>
      </div>
    </div>

    <p class="ac-intro">{{ airport.introduction }}</p>

    <div class="ac-meta-grid">
      <div class="ac-meta-item">
        <small>价格参考</small>
        <strong>{{ airport.price }}</strong>
      </div>
      <div class="ac-meta-item">
        <small>流量信息</small>
        <strong>{{ airport.traffic }}</strong>
      </div>
      <div class="ac-meta-item">
        <small>线路资料</small>
        <strong>{{ airport.routeType }}</strong>
      </div>
      <div class="ac-meta-item">
        <small>最近核验</small>
        <strong>{{ airport.lastVerified }}</strong>
      </div>
    </div>

    <div v-if="airport.isFeatured && !compact" class="ac-note">
      提示：5.9 元/月为年付优惠套餐（每月 45GB）叠加优惠券后的折算宣传价，并非单月实际扣费价格。页内注册入口含商业合作推广披露。
    </div>

    <div class="ac-actions">
      <a :href="airport.slug" class="cj-btn cj-btn-secondary cj-btn-sm">
        查看品牌详情
      </a>
      <a
        v-if="airport.registrationUrl && airport.registrationUrl !== '待核验'"
        :href="airport.registrationUrl"
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        class="cj-btn cj-btn-primary cj-btn-sm"
        @click="applyRandomRegistrationUrl($event, airport)"
        @auxclick="applyRandomRegistrationUrl($event, airport)"
      >
        前往官方注册 ↗
      </a>
      <span v-else class="cj-pill cj-pill-pending">官方入口待核验</span>
    </div>
  </article>
</template>

<style scoped>
.ac-card {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ac-featured {
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(238, 244, 255, 0.96) 100%);
  box-shadow:
    0 22px 48px rgba(57, 117, 246, 0.12),
    inset 0 2px 0 rgba(255, 255, 255, 1);
}

.ac-brand {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.ac-logo-img {
  width: 54px;
  height: 54px;
  border-radius: 18px;
  object-fit: cover;
  flex-shrink: 0;
  box-shadow: 0 10px 22px rgba(57, 117, 246, 0.16);
  background: #f5f8ff;
}

.ac-monogram {
  width: 52px;
  height: 52px;
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 18px;
  font-weight: 800;
  flex-shrink: 0;
  box-shadow: 0 10px 22px rgba(57, 117, 246, 0.2);
}

.ac-name-row h3 {
  margin: 0 0 8px;
  font-size: 20px;
  font-weight: 800;
  color: #182238;
  line-height: 1.25;
}

.ac-name-row a {
  text-decoration: none;
  color: inherit;
}

.ac-name-row a:hover {
  color: #3975f6;
}

.ac-en {
  margin-left: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #788398;
}

.ac-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.ac-badges .cj-pill {
  padding: 4px 10px;
  font-size: 11.5px;
}

.ac-intro {
  margin: 0;
  font-size: 14px;
  color: #4e5d78;
  line-height: 1.68;
}

.ac-meta-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.ac-meta-item {
  background: rgba(245, 248, 255, 0.9);
  border-radius: 16px;
  padding: 11px 13px;
}

.ac-meta-item small {
  display: block;
  font-size: 11.5px;
  color: #788398;
  margin-bottom: 3px;
}

.ac-meta-item strong {
  display: block;
  font-size: 13.5px;
  font-weight: 700;
  color: #182238;
  line-height: 1.45;
  word-break: break-word;
}

.ac-note {
  font-size: 12.5px;
  color: #544192;
  background: rgba(167, 139, 250, 0.11);
  padding: 10px 14px;
  border-radius: 14px;
  line-height: 1.55;
}

.ac-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: auto;
}

@media (max-width: 480px) {
  .ac-card {
    padding: 18px;
  }
  .ac-meta-grid {
    grid-template-columns: 1fr;
  }
}
</style>
