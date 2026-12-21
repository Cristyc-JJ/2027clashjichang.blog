<script setup lang="ts">
defineProps<{
  title?: string;
  text?: string;
}>();
</script>

<template>
  <aside class="disc-box">
    <strong>{{ title || '编辑透明度与商业披露' }}</strong>
    <p>
      {{
        text ||
        '本站是独立的 Clash 使用与机场推荐指南，与各客户端软件项目不存在官方隶属关系。部分推荐入口包含商业合作推广链接（均以 rel="sponsored nofollow" 标注）。所有未知字段均如实标注“待核验”，绝不伪造测速成绩、稳定率或用户评分。'
      }}
    </p>
  </aside>
</template>

<style scoped>
.disc-box {
  background: linear-gradient(135deg, #f5f8ff 0%, #f7f4ff 100%);
  border-radius: 22px;
  padding: 18px 22px;
  margin: 24px 0;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.95);
}

.disc-box strong {
  display: block;
  font-size: 14px;
  color: #182238;
  margin-bottom: 6px;
}

.disc-box p {
  margin: 0;
  font-size: 13.5px;
  color: #54627c;
  line-height: 1.7;
}
</style>
