<template>
  <div class="ref-hero-scene" aria-label="Clash Verge 客户端与 EdgeNova 推荐示意图">
    <!-- Flowing glacier-blue abstract wave backdrop -->
    <svg class="ref-wave" viewBox="0 0 680 460" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="waveG1" x1="60" y1="420" x2="620" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#E8F0FF" stop-opacity="0.15"/>
          <stop offset="50%" stop-color="#60A5FA" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="#3975F6" stop-opacity="0.45"/>
        </linearGradient>
        <linearGradient id="waveG2" x1="120" y1="380" x2="600" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#A78BFA" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#60A5FA" stop-opacity="0.28"/>
        </linearGradient>
      </defs>
      <path d="M20 400C130 280 260 360 390 210C480 105 560 40 660 60V210C540 200 450 260 350 350C250 440 120 430 20 400Z" fill="url(#waveG1)"/>
      <path d="M60 420C180 320 290 380 440 260C540 180 610 150 670 170V340C540 330 430 390 290 430C180 460 110 445 60 420Z" fill="url(#waveG2)"/>
    </svg>

    <!-- Laptop Mockup -->
    <div class="ref-laptop-wrap">
      <div class="ref-laptop">
        <div class="ref-screen">
          <aside class="ref-sidebar">
            <div class="ref-sb-brand">
              <img src="/images/clients/verge.png" alt="Clash Verge" width="22" height="22" />
              <span>Clash Verge</span>
            </div>
            <div class="ref-sb-item active">首页</div>
            <div class="ref-sb-item">代理</div>
            <div class="ref-sb-item">订阅</div>
            <div class="ref-sb-item">规则</div>
            <div class="ref-sb-item">连接</div>
            <div class="ref-sb-item">设置</div>
          </aside>

          <main class="ref-app-main">
            <div class="ref-app-head">
              <strong>主推 · 边缘节点 EdgeNova</strong>
              <span class="ref-app-pill">码 xk808</span>
            </div>

            <div class="ref-center-card">
              <div class="ref-power-ring">
                <span>✓</span>
              </div>
              <div class="ref-power-title">全线 IPLC · 1x 倍率</div>
              <div class="ref-power-sub">年付用券低至 ¥5.9/月 (45G) · 体验月付 ¥15/月</div>
            </div>

            <div class="ref-node-list">
              <div class="ref-node-row">
                <span class="ref-flag">🇭🇰</span>
                <span class="ref-node-name">香港 IPLC 专线</span>
                <span class="ref-node-tag">1x</span>
              </div>
              <div class="ref-node-row selected">
                <span class="ref-flag">🇯🇵</span>
                <span class="ref-node-name">日本 AI 优化区</span>
                <span class="ref-node-tag">1x</span>
              </div>
              <div class="ref-node-row">
                <span class="ref-flag">🇸🇬</span>
                <span class="ref-node-name">新加坡流媒体区</span>
                <span class="ref-node-tag">1x</span>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div class="ref-laptop-base"></div>
    </div>

    <!-- Phone Mockup peeking on right -->
    <div class="ref-phone">
      <div class="ref-phone-notch"></div>
      <div class="ref-phone-title">移动端多端同步</div>
      <div class="ref-phone-item active"><span>● FlClash</span><small>Android</small></div>
      <div class="ref-phone-item"><span>● Shadowrocket</span><small>iOS</small></div>
      <div class="ref-phone-item"><span>● Stash</span><small>Apple</small></div>
      <div class="ref-phone-item"><span>● Karing</span><small>全平台</small></div>
      <div class="ref-phone-cta">¥5.9/月起*</div>
    </div>

    <!-- Floating Frosted Badges matching reference screenshot #1 -->
    <div class="ref-float rf-1">
      <span class="rf-ic rf-blue">⌘</span>
      <div><strong>Mihomo Core</strong><small>内置代理内核</small></div>
    </div>
    <div class="ref-float rf-2">
      <span class="rf-ic rf-green">⇄</span>
      <div><strong>TUN Mode</strong><small>虚拟网卡接管</small></div>
    </div>
    <div class="ref-float rf-3">
      <span class="rf-ic rf-purple">☍</span>
      <div><strong>Rule Based</strong><small>规则智能分流</small></div>
    </div>
    <div class="ref-float rf-4">
      <span class="rf-ic rf-sky">☁</span>
      <div><strong>WebDAV Sync</strong><small>配置同步备份</small></div>
    </div>
    <div class="ref-float rf-price-card">
      <img src="/images/brands/edge-nova.webp" alt="边缘节点 Logo" width="34" height="34" class="rf-brand-img" />
      <div>
        <strong>EdgeNova · ¥5.9/月*</strong>
        <small>45G年付用券 · 体验月付¥15</small>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ref-hero-scene {
  position: relative;
  width: 100%;
  min-height: 410px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px 8px;
}

.ref-wave {
  position: absolute;
  inset: -12px -24px -18px -24px;
  width: calc(100% + 48px);
  height: calc(100% + 30px);
  pointer-events: none;
  z-index: 0;
}

.ref-laptop-wrap {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 460px;
  transform: perspective(1200px) rotateY(-12deg) rotateX(3deg);
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.ref-hero-scene:hover .ref-laptop-wrap {
  transform: perspective(1200px) rotateY(-5deg) rotateX(1deg) translateY(-3px);
}

.ref-laptop {
  background: #141c2e;
  border-radius: 18px 18px 8px 8px;
  padding: 9px;
  box-shadow: 0 28px 60px rgba(37, 89, 214, 0.24), 0 8px 20px rgba(24, 34, 56, 0.14);
}

.ref-laptop-base {
  height: 10px;
  width: 108%;
  margin-left: -4%;
  border-radius: 2px 2px 12px 12px;
  background: linear-gradient(180deg, #dce5f5 0%, #b8c6de 100%);
  box-shadow: 0 12px 28px rgba(24, 34, 56, 0.18);
}

.ref-screen {
  background: #f6f9ff;
  border-radius: 10px;
  overflow: hidden;
  display: grid;
  grid-template-columns: 104px 1fr;
  min-height: 256px;
}

.ref-sidebar {
  background: #eef4ff;
  padding: 12px 8px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.ref-sb-brand {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 800;
  color: #182238;
  margin-bottom: 8px;
}

.ref-sb-brand img {
  border-radius: 50%;
}

.ref-sb-item {
  font-size: 10.5px;
  color: #5b6982;
  padding: 5px 8px;
  border-radius: 8px;
  font-weight: 600;
}

.ref-sb-item.active {
  background: #ffffff;
  color: #3975f6;
  box-shadow: 0 4px 10px rgba(57, 117, 246, 0.12);
}

.ref-app-main {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ref-app-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.ref-app-head strong {
  font-size: 11.5px;
  color: #182238;
}

.ref-app-pill {
  font-size: 10px;
  font-weight: 700;
  color: #3975f6;
  background: #e8f0ff;
  padding: 2px 7px;
  border-radius: 999px;
}

.ref-center-card {
  background: #ffffff;
  border-radius: 14px;
  padding: 12px 10px;
  text-align: center;
  box-shadow: 0 6px 18px rgba(57, 117, 246, 0.08);
}

.ref-power-ring {
  width: 38px;
  height: 38px;
  margin: 0 auto 6px;
  border-radius: 50%;
  background: linear-gradient(135deg, #3975f6, #7c5cff);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 16px;
  box-shadow: 0 0 0 6px rgba(57, 117, 246, 0.12);
}

.ref-power-title {
  font-size: 11.5px;
  font-weight: 800;
  color: #182238;
}

.ref-power-sub {
  font-size: 9.8px;
  color: #3975f6;
  font-weight: 700;
  margin-top: 2px;
}

.ref-node-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.ref-node-row {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #ffffff;
  padding: 5px 8px;
  border-radius: 9px;
  font-size: 10px;
  color: #33415e;
}

.ref-node-row.selected {
  background: #e8f0ff;
  color: #2559d6;
  font-weight: 700;
}

.ref-node-name {
  flex: 1;
}

.ref-node-tag {
  font-size: 9.5px;
  background: rgba(57, 117, 246, 0.1);
  color: #3975f6;
  padding: 1px 5px;
  border-radius: 6px;
}

/* Dark phone mockup matching reference */
.ref-phone {
  position: absolute;
  right: -6px;
  top: 50%;
  transform: translateY(-48%) rotate(4deg);
  width: 118px;
  background: #141c2e;
  border-radius: 22px;
  padding: 10px 8px 12px;
  z-index: 1;
  color: #e2e8f0;
  box-shadow: 0 22px 44px rgba(15, 23, 42, 0.28);
}

.ref-phone-notch {
  width: 34px;
  height: 4px;
  background: #334155;
  border-radius: 999px;
  margin: 0 auto 10px;
}

.ref-phone-title {
  font-size: 9px;
  color: #94a3b8;
  text-align: center;
  margin-bottom: 8px;
}

.ref-phone-item {
  background: rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  padding: 6px 7px;
  margin-bottom: 5px;
  display: flex;
  flex-direction: column;
  font-size: 9px;
}

.ref-phone-item.active {
  background: rgba(57, 117, 246, 0.35);
  color: #ffffff;
}

.ref-phone-item small {
  color: #94a3b8;
  font-size: 8px;
}

.ref-phone-cta {
  margin-top: 8px;
  text-align: center;
  font-size: 9.5px;
  font-weight: 800;
  color: #ffffff;
  background: linear-gradient(135deg, #3975f6, #a78bfa);
  padding: 4px 6px;
  border-radius: 999px;
}

/* Floating frosted pills */
.ref-float {
  position: absolute;
  z-index: 4;
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(18px);
  border-radius: 16px;
  padding: 8px 12px;
  box-shadow: 0 12px 30px rgba(57, 117, 246, 0.14), inset 0 1px 0 #ffffff;
  animation: refFloat 6s ease-in-out infinite;
}

.ref-float strong {
  display: block;
  font-size: 11.5px;
  color: #182238;
  line-height: 1.25;
}

.ref-float small {
  display: block;
  font-size: 10px;
  color: #788398;
  line-height: 1.25;
}

.rf-ic {
  width: 26px;
  height: 26px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 800;
  color: #fff;
}

.rf-blue { background: linear-gradient(135deg, #3975f6, #60a5fa); }
.rf-green { background: linear-gradient(135deg, #10b981, #34d399); }
.rf-purple { background: linear-gradient(135deg, #7c5cff, #a78bfa); }
.rf-sky { background: linear-gradient(135deg, #0ea5e9, #38bdf8); }

.rf-brand-img {
  border-radius: 10px;
  object-fit: cover;
}

.rf-1 { top: 24px; left: -6px; animation-delay: 0s; }
.rf-2 { top: 148px; left: -18px; animation-delay: 1s; }
.rf-3 { bottom: 68px; left: -8px; animation-delay: 2s; }
.rf-4 { top: 16px; right: 20px; animation-delay: 1.5s; }
.rf-price-card {
  bottom: 14px;
  right: 12px;
  padding: 10px 14px;
  animation-delay: 2.5s;
}

@keyframes refFloat {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
}

@media (max-width: 960px) {
  .ref-hero-scene {
    min-height: auto;
    padding: 12px 0 8px;
  }
  .ref-laptop-wrap {
    transform: none;
    max-width: 100%;
  }
  .ref-phone,
  .ref-float {
    display: none;
  }
}

@media (max-width: 480px) {
  .ref-screen {
    grid-template-columns: 1fr;
  }
  .ref-sidebar {
    display: none;
  }
}
</style>
