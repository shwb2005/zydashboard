<template>
  <div class="right-card">
    <m-card title="告警类型分布" width="398" height="210">
      <div class="warning-chart-container">
        <div class="warning-list">
          <div v-for="(item, index) in warningData" :key="index" class="warning-item">
            <!-- 左侧：图标和名称 -->
            <div class="warning-left">
              <div class="warning-icon" :style="{ backgroundColor: item.color + '20', borderColor: item.color + '40' }">
                <svg viewBox="0 0 24 24" :fill="item.color" width="16" height="16">
                  <path v-if="item.type === 'offline'" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  <path v-if="item.type === 'battery'" d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z"/>
                  <path v-if="item.type === 'signal'" d="M12 3C6.95 3 3 6.95 3 12s3.95 9 9 9 9-3.95 9-9-3.95-9-9-9zm0 16c-3.86 0-7-3.14-7-7s3.14-7 7-7 7 3.14 7 7-3.14 7-7 7zm1-11h-2v6h2V8zm0 8h-2v2h2v-2z"/>
                  <path v-if="item.type === 'heartrate'" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  <path v-if="item.type === 'fall'" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                </svg>
              </div>
              <span class="warning-name">{{ item.name }}</span>
            </div>
            <!-- 中间：条形图 -->
            <div class="warning-bar-wrapper">
              <div class="warning-bar-bg">
                <div class="warning-bar-fill" :style="{ width: item.percent + '%', backgroundColor: item.color }"></div>
              </div>
            </div>
            <!-- 右侧：数量和百分比 -->
            <div class="warning-right">
              <span class="warning-count">{{ item.value }}</span>
              <span class="warning-percent">{{ item.percent }}%</span>
            </div>
          </div>
        </div>
      </div>
    </m-card>
  </div>
</template>

<script setup>
import mCard from "@/components/mCard/index.vue"

const warningData = [
  { name: "设备离线", value: 18, type: "offline", color: "#ff4d4f" },
  { name: "电量不足", value: 12, type: "battery", color: "#faad14" },
  { name: "信号异常", value: 10, type: "signal", color: "#1890ff" },
  { name: "心率异常", value: 6, type: "heartrate", color: "#ff7a45" },
  { name: "跌倒告警", value: 4, type: "fall", color: "#f5222d" },
]

const total = warningData.reduce((sum, item) => sum + item.value, 0)
warningData.forEach(item => {
  item.percent = Math.round((item.value / total) * 100)
})
</script>

<style lang="scss" scoped>
.warning-chart-container {
  width: 100%;
  height: 100%;
  padding: 12px 16px;
  box-sizing: border-box;
}

.warning-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: 100%;
  justify-content: center;
}

.warning-item {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 28px;
}

.warning-left {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 90px;
  flex-shrink: 0;
}

.warning-icon {
  width: 24px;
  height: 24px;
  border-radius: 4px;
  border: 1px solid;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.warning-name {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.85);
  white-space: nowrap;
}

.warning-bar-wrapper {
  flex: 1;
  min-width: 0;
}

.warning-bar-bg {
  width: 100%;
  height: 8px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 4px;
  overflow: hidden;
}

.warning-bar-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.8s ease-out;
  box-shadow: 0 0 6px currentColor;
}

.warning-right {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 70px;
  justify-content: flex-end;
  flex-shrink: 0;
}

.warning-count {
  font-size: 13px;
  font-weight: bold;
  color: #fff;
  font-family: 'D-DIN', sans-serif;
}

.warning-percent {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.5);
  min-width: 32px;
  text-align: right;
}
</style>
