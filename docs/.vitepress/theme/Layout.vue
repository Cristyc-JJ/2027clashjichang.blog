<script setup lang="ts">
import DefaultTheme from 'vitepress/theme';
import { onMounted, onUnmounted, ref } from 'vue';
import EdgeNovaFloat from './components/EdgeNovaFloat.vue';

const { Layout } = DefaultTheme;
const progress = ref(0);

function updateProgress() {
  const doc = document.documentElement;
  const scrollTop = window.scrollY || doc.scrollTop;
  const total = doc.scrollHeight - doc.clientHeight;
  progress.value = total > 0 ? Math.min(100, Math.round((scrollTop / total) * 100)) : 0;
}

onMounted(() => {
  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', updateProgress);
  window.removeEventListener('resize', updateProgress);
});
</script>

<template>
  <div class="cj-read-progress" :style="{ width: `${progress}%` }" aria-hidden="true"></div>
  <Layout>
    <template #layout-top>
      <div class="cj-shell-notice">
        <strong>独立指南声明：</strong>Clash机场选择指南是独立的 Clash 使用与机场推荐指南，与 Clash Verge Rev、Mihomo、FlClash、Stash 等相关软件项目不存在官方隶属关系。
      </div>
    </template>

    <template #layout-bottom>
      <EdgeNovaFloat />
      <footer class="cj-footer">
        <div class="cj-container">
          <div class="cj-footer-grid">
            <div class="cj-footer-brand">
              <div style="display:flex;align-items:center;gap:10px;">
                <img src="/images/clients/verge.png" alt="Clash Verge Logo" width="34" height="34" style="border-radius:50%;" />
                <strong style="font-size:16px;color:#182238;">Clash机场选择指南</strong>
              </div>
              <p>
                专注 2027 Clash机场推荐、Clash机场排行榜、品牌评测与 Clash 客户端使用指南。让每一次 Clash 机场选择，都有清晰依据。
              </p>
            </div>

            <div class="cj-footer-col">
              <h4>机场推荐</h4>
              <ul>
                <li><a href="/ranking/2027">2027 Clash机场排行榜</a></li>
                <li><a href="/ranking/price">性价比与低门槛榜</a></li>
                <li><a href="/ranking/beginner">新手入门推荐榜</a></li>
                <li><a href="/airports/edgenova">边缘节点 EdgeNova 档案</a></li>
                <li><a href="/airports/">全部 12 家机场资料库</a></li>
              </ul>
            </div>

            <div class="cj-footer-col">
              <h4>客户端与工具</h4>
              <ul>
                <li><a href="/clients/">Clash 客户端中心</a></li>
                <li><a href="/ai/">AI 工具库 (36 款真实 Logo)</a></li>
                <li><a href="/clients/clash-verge-rev">Clash Verge Rev</a></li>
                <li><a href="/clients/flclash">FlClash 多平台端</a></li>
                <li><a href="/guide/import-subscription">订阅导入通用教程</a></li>
              </ul>
            </div>

            <div class="cj-footer-col">
              <h4>知识库与声明</h4>
              <ul>
                <li><a href="/topics/2027-guide">2027 年度选购专题</a></li>
                <li><a href="/topics/2026-review">2026 年度回顾（历史）</a></li>
                <li><a href="/faq/">Clash FAQ（120+ 题）</a></li>
                <li><a href="/about/">编辑标准与商业披露</a></li>
                <li><a href="/sitemap.xml">XML Sitemap</a> · <a href="/feed.xml">RSS</a></li>
              </ul>
            </div>
          </div>

          <div class="cj-footer-bottom">
            <span>© 2026–2027 Clash机场选择指南（2027clashjichang.blog）</span>
            <span>本站与任何代理客户端官方团队无关 · 部分链接含推广披露 · 不伪造测速与稳定率数据</span>
          </div>
        </div>
      </footer>
    </template>
  </Layout>
</template>
