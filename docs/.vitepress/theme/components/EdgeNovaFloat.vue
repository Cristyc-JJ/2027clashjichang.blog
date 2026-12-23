<script setup lang="ts">
import { ref } from 'vue';
import { applyRandomRegistrationUrl, featuredAirport } from '@data/airports';

const dismissed = ref(false);
</script>

<template>
  <aside
    v-if="!dismissed"
    class="en-rail"
    aria-label="全站主推 边缘节点 EdgeNova"
  >
    <button
      type="button"
      class="en-rail-close"
      title="收起推荐卡"
      aria-label="收起推荐卡"
      @click="dismissed = true"
    >
      ×
    </button>

    <div class="en-rail-badge">S 级全站主推 #01</div>

    <div class="en-rail-head">
      <img
        :src="featuredAirport.logo"
        alt="边缘节点 EdgeNova Logo"
        width="44"
        height="44"
        class="en-rail-logo"
      />
      <div>
        <strong>{{ featuredAirport.name }}</strong>
        <span>{{ featuredAirport.englishName }}</span>
      </div>
    </div>

    <div class="en-rail-price-hot">
      <small>年付用券最低价 · 45GB/月</small>
      <strong>¥5.9 / 月*</strong>
    </div>

    <div class="en-rail-price-sub">
      <small>新手低门槛档位</small>
      <strong>限时体验月付 ¥15 / 月</strong>
    </div>

    <ul class="en-rail-points">
      <li>全线 IPLC 专线 · 1x 倍率</li>
      <li>不限同时在线设备数</li>
      <li>参考优惠码：<code>{{ featuredAirport.promoCode }}</code></li>
      <li>兼容 Clash / 小火箭 / FlClash</li>
    </ul>

    <a
      :href="featuredAirport.registrationUrl"
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      class="en-rail-cta"
      @click="applyRandomRegistrationUrl($event, featuredAirport)"
      @auxclick="applyRandomRegistrationUrl($event, featuredAirport)"
    >
      前往官方注册 ↗
    </a>
    <a href="/airports/edgenova" class="en-rail-link">
      查看完整评测与披露 →
    </a>

    <p class="en-rail-note">
      * 5.9 元/月为年付用券折算宣传价，非单月实付价。外链含商业合作披露。
    </p>
  </aside>
</template>

<style scoped>
.en-rail {
  position: fixed;
  right: 16px;
  top: 120px;
  width: 214px;
  z-index: 25;
  padding: 16px 14px 14px;
  border-radius: 22px;
  background: linear-gradient(160deg, rgba(255, 255, 255, 0.96) 0%, rgba(238, 244, 255, 0.96) 100%);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  box-shadow:
    0 18px 42px rgba(57, 117, 246, 0.14),
    0 4px 12px rgba(24, 34, 56, 0.05),
    inset 0 1.5px 0 rgba(255, 255, 255, 1);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.en-rail-close {
  position: absolute;
  top: 8px;
  right: 10px;
  border: none;
  background: rgba(57, 117, 246, 0.08);
  color: #5b6b88;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 14px;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.en-rail-close:hover {
  background: rgba(57, 117, 246, 0.18);
  color: #182238;
}

.en-rail-badge {
  display: inline-flex;
  align-self: flex-start;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
  color: #ffffff;
  background: linear-gradient(135deg, #3975f6 0%, #7c5cff 100%);
}

.en-rail-head {
  display: flex;
  align-items: center;
  gap: 10px;
}

.en-rail-logo {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  object-fit: cover;
  flex-shrink: 0;
  box-shadow: 0 8px 18px rgba(57, 117, 246, 0.22);
}

.en-rail-head strong {
  display: block;
  font-size: 15px;
  font-weight: 800;
  color: #182238;
  line-height: 1.25;
}

.en-rail-head span {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: #6c7992;
}

.en-rail-price-hot {
  border-radius: 14px;
  padding: 10px 11px;
  background: linear-gradient(135deg, #3975f6 0%, #7c5cff 100%);
  color: #ffffff;
  box-shadow: 0 8px 18px rgba(57, 117, 246, 0.24);
}

.en-rail-price-hot small {
  display: block;
  font-size: 10.5px;
  opacity: 0.92;
  margin-bottom: 2px;
}

.en-rail-price-hot strong {
  font-size: 17px;
  font-weight: 800;
}

.en-rail-price-sub {
  border-radius: 12px;
  padding: 8px 10px;
  background: #ffffff;
  box-shadow: 0 4px 12px rgba(57, 117, 246, 0.06);
}

.en-rail-price-sub small {
  display: block;
  font-size: 10.5px;
  color: #788398;
}

.en-rail-price-sub strong {
  font-size: 12.5px;
  font-weight: 800;
  color: #3975f6;
}

.en-rail-points {
  margin: 0;
  padding-left: 15px;
  font-size: 11.5px;
  color: #465570;
  line-height: 1.6;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.en-rail-points code {
  background: #e8f0ff;
  color: #2559d6;
  padding: 1px 5px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 700;
}

.en-rail-cta {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 36px;
  border-radius: 999px;
  text-decoration: none !important;
  font-size: 13px;
  font-weight: 800;
  color: #ffffff !important;
  background: linear-gradient(135deg, #3975f6 0%, #5b6ff8 100%);
  box-shadow: 0 8px 18px rgba(57, 117, 246, 0.28);
  transition: transform 0.2s ease;
}

.en-rail-cta:hover {
  transform: translateY(-2px);
}

.en-rail-link {
  text-align: center;
  font-size: 12px;
  font-weight: 700;
  color: #3975f6;
  text-decoration: none;
}

.en-rail-link:hover {
  text-decoration: underline;
}

.en-rail-note {
  margin: 0;
  font-size: 10px;
  line-height: 1.45;
  color: #788398;
}

/* Show on wide desktop right margin only; hide below 1420px to avoid covering content */
@media (max-width: 1419px) {
  .en-rail {
    display: none;
  }
}

/* Dark mode */
:global(.dark) .en-rail {
  background: linear-gradient(160deg, rgba(23, 33, 56, 0.96) 0%, rgba(19, 28, 49, 0.96) 100%);
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

:global(.dark) .en-rail-head strong {
  color: #f1f5f9;
}

:global(.dark) .en-rail-price-sub {
  background: #10182b;
}

:global(.dark) .en-rail-points {
  color: #cbd5e1;
}

:global(.dark) .en-rail-points code {
  background: rgba(57, 117, 246, 0.22);
  color: #93c5fd;
}

:global(.dark) .en-rail-close {
  background: rgba(148, 163, 184, 0.16);
  color: #cbd5e1;
}
</style>
