<template>
  <div class="right-card">
    <m-card title="用户数量" width="398" height="200">
      <div class="user-count-container">
        <div class="avatar-wrapper">
          <div class="avatar-ring"></div>
          <img src="/model/elderly.png" alt="用户" class="avatar-img" />
        </div>
        <div class="stat-area">
          <div class="stat-number">
            <m-count-to :end-val="userTotal" :duration="3000" />
          </div>
          <div class="stat-label">用户总数</div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <span class="dot online"></span>
            <span class="stat-item-label">在线</span>
            <span class="stat-item-val"><m-count-to :end-val="onlineCount" :duration="3000" /></span>
          </div>
          <div class="stat-item">
            <span class="dot offline"></span>
            <span class="stat-item-label">离线</span>
            <span class="stat-item-val"><m-count-to :end-val="userTotal - onlineCount" :duration="3000" /></span>
          </div>
        </div>
      </div>
    </m-card>
  </div>
</template>
<script setup>
import mCard from "@/components/mCard/index.vue"
import mCountTo from "@/components/mCountTo/vue-countTo.vue"
import { onlineTrendData } from "../mockData"

const userTotal = onlineTrendData.total[onlineTrendData.total.length - 1]
const onlineCount = onlineTrendData.online[onlineTrendData.online.length - 1]
</script>
<style lang="scss" scoped>
.user-count-container {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  padding: 0 12px;
  box-sizing: border-box;
  gap: 12px;
}

.avatar-wrapper {
  position: relative;
  width: 120px;
  height: 120px;
  flex-shrink: 0;

  .avatar-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
    position: relative;
    z-index: 1;
  }
}

.avatar-ring {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 1.5px solid rgba(48, 220, 255, 0.35);
  background: radial-gradient(circle, rgba(48, 220, 255, 0.08) 0%, transparent 70%);
  animation: glow-pulse 3s ease-in-out infinite;
}

@keyframes glow-pulse {
  0%, 100% { opacity: 0.6; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.05); }
}

.stat-area {
  flex: 1;
  min-width: 0;
}

.stat-number {
  font-size: 36px;
  font-weight: 700;
  color: #30DCFF;
  line-height: 1.1;
  letter-spacing: 1px;
  text-shadow: 0 0 20px rgba(48, 220, 255, 0.4);
}

.stat-label {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.4);
  margin-top: 2px;
}

.stat-divider {
  height: 1px;
  background: linear-gradient(90deg, rgba(48, 220, 255, 0.3), transparent);
  margin: 10px 0;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.55);
  margin-top: 6px;

  .dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;

    &.online {
      background: #00B894;
      box-shadow: 0 0 6px rgba(0, 184, 148, 0.6);
    }
    &.offline {
      background: #F39C12;
      box-shadow: 0 0 6px rgba(243, 156, 18, 0.4);
    }
  }

  &-label {
    color: rgba(255, 255, 255, 0.45);
  }

  &-val {
    margin-left: auto;
    color: rgba(255, 255, 255, 0.85);
    font-weight: 600;
    font-size: 13px;
  }
}
</style>
