<script setup lang="ts">
import { computed } from 'vue';
import { clientById } from '@data/clients';
import { applyRandomRegistrationUrl, featuredAirport } from '@data/airports';
import DisclosureBox from './DisclosureBox.vue';

const props = defineProps<{ id: string }>();
const client = computed(() => clientById[props.id]);
</script>

<template>
  <div v-if="client" class="cj-custom-page">
    <section class="cd-hero">
      <div class="cj-container">
        <div class="cd-crumb">
          <a href="/">首页</a> / <a href="/clients/">客户端中心</a> / <span>{{ client.name }}</span>
        </div>

        <div class="cd-head-card cj-jelly">
          <div class="cd-head-row">
            <img :src="client.logo" :alt="`${client.name} 标识`" width="74" height="74" class="cd-logo" />
            <div>
              <div class="cd-badges">
                <span class="cj-pill" :class="client.isOpenSource ? 'cj-pill-a' : 'cj-pill-purple'">
                  {{ client.isOpenSource ? '开源项目' : '商业付费软件' }}
                </span>
                <span class="cj-pill cj-pill-pending">{{ client.license }}</span>
              </div>
              <h1>{{ client.name }}</h1>
              <p>{{ client.summary }}</p>
            </div>
          </div>

          <div class="cd-meta-row">
            <div><small>开发者/维护方</small><strong>{{ client.maintainer }}</strong></div>
            <div><small>代理核心</small><strong>{{ client.core }}</strong></div>
            <div><small>支持平台</small><strong>{{ client.platforms.join(' / ') }}</strong></div>
          </div>

          <div class="cd-actions">
            <a
              :href="client.officialDownload"
              target="_blank"
              rel="noopener noreferrer"
              class="cj-btn cj-btn-primary"
            >
              前往官方 {{ client.downloadLabel }} ↗
            </a>
            <a
              :href="client.officialRepo"
              target="_blank"
              rel="noopener noreferrer"
              class="cj-btn cj-btn-secondary"
            >
              查看官方项目主页 ↗
            </a>
            <a href="/ranking/2027" class="cj-btn cj-btn-ghost">搭配机场推荐榜</a>
          </div>
        </div>
      </div>
    </section>

    <section class="cj-section cj-section-soft">
      <div class="cj-container cd-grid">
        <div class="cd-main">
          <div class="cd-panel cj-jelly">
            <h2>一、官方安装步骤</h2>
            <ol class="cd-ol">
              <li v-for="step in client.installSteps" :key="step">{{ step }}</li>
            </ol>
          </div>

          <div class="cd-panel cj-jelly">
            <h2>二、机场订阅导入方法</h2>
            <ol class="cd-ol">
              <li v-for="step in client.importSteps" :key="step">{{ step }}</li>
            </ol>
          </div>

          <div class="cd-panel cj-jelly">
            <h2>三、常见故障与排查</h2>
            <ul class="cd-ul">
              <li v-for="issue in client.commonIssues" :key="issue">{{ issue }}</li>
            </ul>
          </div>

          <div class="cd-panel cj-jelly">
            <h2>四、常见问题（FAQ）</h2>
            <div v-for="item in client.faq" :key="item.q" class="cd-faq">
              <h3>{{ item.q }}</h3>
              <p>{{ item.a }}</p>
            </div>
          </div>
        </div>

        <aside class="cd-side">
          <div class="cd-panel cj-jelly cd-recommend">
            <span class="cj-pill cj-pill-s">配合使用推荐</span>
            <h3>客户端不含节点，需要订阅服务</h3>
            <p>
              <strong>{{ featuredAirport.name }}（{{ featuredAirport.englishName }}）</strong>提供限时体验月付 15 元/月，适合先测试 {{ client.name }} 订阅导入流程。年付优惠套餐每月 45GB，用券折算约 5.9 元/月（非单月实付价）。
            </p>
            <a
              :href="featuredAirport.registrationUrl"
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              class="cj-btn cj-btn-primary cj-btn-sm"
              style="width:100%;"
              @click="applyRandomRegistrationUrl($event, featuredAirport)"
              @auxclick="applyRandomRegistrationUrl($event, featuredAirport)"
            >
              前往边缘节点官方注册 ↗
            </a>
            <a href="/airports/edgenova" class="cd-side-link">查看品牌详情与商业披露 →</a>
          </div>
          <DisclosureBox
            title="标识与来源说明"
            text="本页所示软件图标为生态视觉徽章，仅用于导航识别；项目名称、维护方与下载按钮均指向官方可核验渠道。本站与该项目不存在官方隶属关系。"
          />
        </aside>
      </div>
    </section>
  </div>
</template>

<style scoped>
.cd-hero {
  padding: 36px 0 28px;
  background: radial-gradient(circle at 80% 20%, rgba(57, 117, 246, 0.12), transparent 46%), #ffffff;
}
.cd-crumb {
  font-size: 13px;
  color: #788398;
  margin-bottom: 18px;
}
.cd-crumb a {
  text-decoration: none;
  color: #4e5d78;
}
.cd-head-card {
  padding: 30px;
}
.cd-head-row {
  display: flex;
  align-items: flex-start;
  gap: 20px;
}
.cd-logo {
  border-radius: 22px;
  flex-shrink: 0;
  box-shadow: 0 12px 26px rgba(57, 117, 246, 0.18);
}
.cd-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 8px;
}
.cd-head-card h1 {
  margin: 0 0 10px;
  font-size: clamp(26px, 4vw, 38px);
  font-weight: 800;
  color: #182238;
}
.cd-head-card p {
  margin: 0;
  font-size: 15px;
  color: #4e5d78;
  line-height: 1.72;
}
.cd-meta-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 22px;
  background: #f5f8ff;
  border-radius: 20px;
  padding: 16px 18px;
}
.cd-meta-row small {
  display: block;
  font-size: 12px;
  color: #788398;
  margin-bottom: 3px;
}
.cd-meta-row strong {
  font-size: 13.5px;
  color: #182238;
}
.cd-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 22px;
}
.cd-grid {
  display: grid;
  grid-template-columns: 1.55fr 0.85fr;
  gap: 24px;
  align-items: start;
}
.cd-main, .cd-side {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.cd-panel {
  padding: 24px;
}
.cd-panel h2 {
  margin: 0 0 14px;
  font-size: 19px;
  font-weight: 800;
  color: #182238;
}
.cd-ol, .cd-ul {
  margin: 0;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 14.5px;
  color: #445370;
  line-height: 1.72;
}
.cd-faq + .cd-faq {
  margin-top: 16px;
}
.cd-faq h3 {
  margin: 0 0 6px;
  font-size: 15.5px;
  color: #182238;
}
.cd-faq p {
  margin: 0;
  font-size: 14px;
  color: #54637d;
  line-height: 1.7;
}
.cd-recommend {
  background: linear-gradient(155deg, #ffffff 0%, #f1f6ff 100%);
}
.cd-recommend h3 {
  margin: 12px 0 8px;
  font-size: 17.5px;
  color: #182238;
}
.cd-recommend p {
  margin: 0 0 16px;
  font-size: 13.5px;
  color: #4e5d78;
  line-height: 1.7;
}
.cd-side-link {
  display: block;
  margin-top: 12px;
  text-align: center;
  font-size: 13px;
  font-weight: 700;
  color: #3975f6;
  text-decoration: none;
}
@media (max-width: 960px) {
  .cd-grid, .cd-meta-row {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 640px) {
  .cd-head-row {
    flex-direction: column;
  }
  .cd-head-card, .cd-panel {
    padding: 18px;
  }
}
</style>
