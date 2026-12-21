<script setup lang="ts">
import { airports } from '@data/airports';
import AirportCard from './AirportCard.vue';
import DisclosureBox from './DisclosureBox.vue';
</script>

<template>
  <div class="cj-custom-page">
    <section class="rk-hero">
      <div class="cj-container">
        <span class="cj-pill">统一字段数据库 · 共 12 家</span>
        <h1>Clash 机场品牌资料库</h1>
        <p class="rk-sub">
          所有品牌均采用统一字段模板建档（价格、流量、线路、客户端兼容、优缺点与核验日期）。暂未核实的官方信息如实标注“待核验”。
        </p>
      </div>
    </section>

    <section class="cj-section cj-section-soft">
      <div class="cj-container">
        <div class="cj-grid-3">
          <AirportCard v-for="item in airports" :key="item.id" :airport="item" compact />
        </div>
        <DisclosureBox />
      </div>
    </section>
  </div>
</template>

<style scoped>
.rk-hero {
  padding: 50px 0 32px;
  background: radial-gradient(circle at 18% 20%, rgba(167, 139, 250, 0.12), transparent 45%), #ffffff;
}
.rk-hero h1 {
  margin: 14px 0 12px;
  font-size: clamp(28px, 4.2vw, 42px);
  font-weight: 800;
  color: #182238;
}
.rk-sub {
  margin: 0;
  font-size: 15.5px;
  color: #5b6982;
  max-width: 720px;
}
</style>
