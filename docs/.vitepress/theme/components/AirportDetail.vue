<script setup lang="ts">
import { computed } from 'vue';
import { airportById, applyRandomRegistrationUrl } from '@data/airports';
import DisclosureBox from './DisclosureBox.vue';

const props = defineProps<{ id: string }>();
const airport = computed(() => airportById[props.id]);
</script>

<template>
  <div v-if="airport" class="cj-custom-page">
    <section class="ad-hero">
      <div class="cj-container">
        <div class="ad-crumb">
          <a href="/">首页</a> / <a href="/airports/">机场档案</a> / <span>{{ airport.name }}</span>
        </div>

        <div class="ad-head-card cj-jelly">
          <div class="ad-brand">
            <img
              v-if="airport.logo && !airport.logoIsPlaceholder"
              :src="airport.logo"
              :alt="`${airport.name} Logo`"
              class="ad-logo-img"
              width="76"
              height="76"
            />
            <div
              v-else
              class="ad-monogram"
              :style="{ background: `linear-gradient(135deg, ${airport.accentColor}, #a78bfa)` }"
            >
              {{ airport.monogram }}
            </div>
            <div>
              <div class="ad-badges">
                <span class="cj-pill" :class="`cj-pill-${airport.recommendationLevel.toLowerCase()}`">
                  {{ airport.recommendationLevel }} 级
                </span>
                <span v-if="airport.isFeatured" class="cj-pill cj-pill-purple">全站主推 #01</span>
                <span v-if="airport.promoCode" class="cj-pill cj-pill-a">参考优惠码: {{ airport.promoCode }}</span>
              </div>
              <h1>
                {{ airport.name }}
                <span v-if="airport.englishName">{{ airport.englishName }}</span>
              </h1>
              <p>{{ airport.introduction }}</p>
            </div>
          </div>

          <div class="ad-cta-row">
            <a
              v-if="airport.registrationUrl && airport.registrationUrl !== '待核验'"
              :href="airport.registrationUrl"
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              class="cj-btn cj-btn-primary"
              @click="applyRandomRegistrationUrl($event, airport)"
              @auxclick="applyRandomRegistrationUrl($event, airport)"
            >
              前往官方注册入口 ↗
            </a>
            <span v-else class="cj-pill cj-pill-pending">官方注册入口：待核验</span>
            <a href="/ranking/2027" class="cj-btn cj-btn-secondary">返回 2027 排行榜</a>
          </div>
        </div>
      </div>
    </section>

    <section class="cj-section cj-section-soft">
      <div class="cj-container ad-body">
        <div class="ad-main">
          <!-- Plans -->
          <div class="ad-panel cj-jelly">
            <h2>套餐与价格信息</h2>
            <div class="cj-grid-2">
              <div v-for="plan in airport.plans" :key="plan.name" class="ad-plan">
                <small>{{ plan.billingCycle }}</small>
                <h3>{{ plan.name }}</h3>
                <div class="ad-plan-price">{{ plan.priceDisplay }}</div>
                <div class="ad-plan-traffic">流量：{{ plan.trafficDisplay }}</div>
                <p>{{ plan.note }}</p>
              </div>
            </div>
          </div>

          <!-- Advantages & Limitations -->
          <div class="cj-grid-2">
            <div class="ad-panel cj-jelly">
              <h2>特点与已确认优势</h2>
              <ul class="ad-list">
                <li v-for="adv in airport.advantages" :key="adv">{{ adv }}</li>
              </ul>
            </div>
            <div class="ad-panel cj-jelly">
              <h2>局限与风险提醒</h2>
              <ul class="ad-list">
                <li v-for="lim in airport.limitations" :key="lim">{{ lim }}</li>
              </ul>
            </div>
          </div>

          <!-- Scenarios & Purchase notes -->
          <div class="ad-panel cj-jelly">
            <h2>适用场景与购买注意事项</h2>
            <p class="ad-sub-label">适用场景</p>
            <ul class="ad-list">
              <li v-for="sc in airport.scenarios" :key="sc">{{ sc }}</li>
            </ul>
            <p class="ad-sub-label" style="margin-top:18px;">下单前核验清单</p>
            <ul class="ad-list">
              <li v-for="note in airport.purchaseNotes" :key="note">{{ note }}</li>
            </ul>
          </div>

          <DisclosureBox title="商业合作与来源披露" :text="airport.disclosure" />
        </div>

        <aside class="ad-side">
          <div class="ad-panel cj-jelly">
            <h3>档案核心字段</h3>
            <dl class="ad-dl">
              <dt>参考优惠码</dt><dd>{{ airport.promoCode || '暂无' }}</dd>
              <dt>支持协议</dt><dd>{{ airport.protocols || '以官网为准' }}</dd>
              <dt>设备限制</dt><dd>{{ airport.devices || '以官网为准' }}</dd>
              <dt>AI / 流媒体</dt><dd>{{ airport.aiSupport || '以实测为准' }}</dd>
              <dt>价格参考</dt><dd>{{ airport.price }}</dd>
              <dt>流量信息</dt><dd>{{ airport.traffic }}</dd>
              <dt>线路资料</dt><dd>{{ airport.routeType }}</dd>
              <dt>评级依据</dt><dd>{{ airport.rankingReason }}</dd>
              <dt>资料来源</dt><dd>{{ airport.sourceNote }}</dd>
              <dt>最近核验</dt><dd>{{ airport.lastVerified }}</dd>
            </dl>
          </div>
          <div class="ad-panel cj-jelly">
            <h3>兼容客户端参考</h3>
            <div class="ad-clients">
              <span v-for="c in airport.supportedClients" :key="c" class="cj-pill cj-pill-a">{{ c }}</span>
            </div>
            <a href="/guide/import-subscription" class="ad-side-link">查看订阅导入通用教程 →</a>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<style scoped>
.ad-hero {
  padding: 36px 0 28px;
  background: radial-gradient(circle at 85% 20%, rgba(57, 117, 246, 0.11), transparent 46%), #ffffff;
}
.ad-crumb {
  font-size: 13px;
  color: #788398;
  margin-bottom: 18px;
}
.ad-crumb a {
  text-decoration: none;
  color: #4e5d78;
}
.ad-head-card {
  padding: 30px;
  background: linear-gradient(155deg, #ffffff 0%, #f3f7ff 100%);
}
.ad-brand {
  display: flex;
  align-items: flex-start;
  gap: 20px;
}
.ad-logo-img {
  width: 76px;
  height: 76px;
  border-radius: 24px;
  object-fit: cover;
  flex-shrink: 0;
  box-shadow: 0 14px 28px rgba(57, 117, 246, 0.2);
  background: #f5f8ff;
}

.ad-monogram {
  width: 72px;
  height: 72px;
  border-radius: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 26px;
  font-weight: 800;
  flex-shrink: 0;
  box-shadow: 0 14px 28px rgba(57, 117, 246, 0.22);
}
.ad-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
.ad-head-card h1 {
  margin: 0 0 10px;
  font-size: clamp(26px, 4vw, 38px);
  font-weight: 800;
  color: #182238;
}
.ad-head-card h1 span {
  margin-left: 10px;
  font-size: 20px;
  font-weight: 600;
  color: #6f7c95;
}
.ad-head-card p {
  margin: 0;
  font-size: 15px;
  color: #4e5d78;
  line-height: 1.72;
}
.ad-cta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 22px;
}
.ad-body {
  display: grid;
  grid-template-columns: 1.55fr 0.85fr;
  gap: 24px;
  align-items: start;
}
.ad-main, .ad-side {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.ad-panel {
  padding: 24px;
}
.ad-panel h2, .ad-panel h3 {
  margin: 0 0 14px;
  font-size: 19px;
  font-weight: 800;
  color: #182238;
}
.ad-plan {
  background: #f5f8ff;
  border-radius: 20px;
  padding: 18px;
}
.ad-plan small {
  font-size: 12px;
  color: #6f7c95;
}
.ad-plan h3 {
  margin: 6px 0 8px;
  font-size: 17px;
}
.ad-plan-price {
  font-size: 18px;
  font-weight: 800;
  color: #3975f6;
  margin-bottom: 4px;
}
.ad-plan-traffic {
  font-size: 13px;
  font-weight: 700;
  color: #2f4063;
  margin-bottom: 8px;
}
.ad-plan p {
  margin: 0;
  font-size: 13px;
  color: #55637d;
  line-height: 1.6;
}
.ad-list {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 14px;
  color: #4e5d78;
  line-height: 1.68;
}
.ad-sub-label {
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 700;
  color: #182238;
}
.ad-dl {
  margin: 0;
  display: grid;
  gap: 10px;
}
.ad-dl dt {
  font-size: 12px;
  font-weight: 700;
  color: #788398;
}
.ad-dl dd {
  margin: -6px 0 4px;
  font-size: 13.5px;
  color: #182238;
  font-weight: 600;
  line-height: 1.5;
}
.ad-clients {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}
.ad-clients .cj-pill {
  padding: 5px 10px;
  font-size: 12px;
}
.ad-side-link {
  font-size: 13.5px;
  font-weight: 700;
  color: #3975f6;
  text-decoration: none;
}
@media (max-width: 960px) {
  .ad-body {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 640px) {
  .ad-brand {
    flex-direction: column;
  }
  .ad-head-card, .ad-panel {
    padding: 18px;
  }
}
</style>
