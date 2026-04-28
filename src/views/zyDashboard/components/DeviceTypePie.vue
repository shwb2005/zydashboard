<template>
  <div class="left-card device-type-scale">
    <m-card title="设备概况" width="400" height="350">
      <div class="device-chart-container">
        <!-- 设备列表 -->
        <div class="device-list">
          <div v-for="(item, index) in deviceData" :key="index" class="device-item">
            <!-- 设备图标 -->
            <div class="device-icon" :class="'icon-' + item.type"></div>
            <!-- 条形图区域 -->
            <div class="bar-wrapper">
              <div class="device-name">{{ item.name }}</div>
              <div class="bar-container">
                <div class="bar-bg">
                  <div class="bar-fill" :style="{ width: (item.value / maxValue * 100) + '%', '--bar-color': item.color }"></div>
                </div>
                <div class="bar-value">{{ item.value.toLocaleString() }}</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </m-card>
  </div>
</template>

<script setup>
import { computed } from "vue"
import mCard from "@/components/mCard/index.vue"

const deviceData = [
  { name: "睡眠安全监护智能床垫", value: 8956, type: "sleep", color: "#00d4ff" },
  { name: "跌倒探测毫米波雷达", value: 6543, type: "radar", color: "#00ff88" },
  { name: "睡眠体征毫米波雷达", value: 5432, type: "sleepRadar", color: "#ffaa00" },
  { name: "四合一SOS紧急呼救器", value: 4321, type: "sos4in1", color: "#ff6b9d" },
]

const maxValue = computed(() => Math.max(...deviceData.map(d => d.value)))
</script>

<style lang="scss" scoped>
.device-chart-container {
  width: 100%;
  height: 100%;
  padding: 16px;
  box-sizing: border-box;
  position: relative;
}

.device-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.device-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.device-icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: rgba(0, 212, 255, 0.1);
  border: 1px solid rgba(0, 212, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  
  &::before {
    content: "";
    width: 24px;
    height: 24px;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
  }
  
  &.icon-sleep::before {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2300d4ff'%3E%3Cpath d='M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-3.03 0-5.5-2.47-5.5-5.5 0-1.82.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z'/%3E%3C/svg%3E");
  }
  
  &.icon-radar::before {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2300d4ff'%3E%3Cpath d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z'/%3E%3C/svg%3E");
  }
  
  &.icon-sleepRadar::before {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2300d4ff'%3E%3Cpath d='M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z'/%3E%3C/svg%3E");
  }
  
  &.icon-sos4in1::before {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2300d4ff'%3E%3Cpath d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z'/%3E%3C/svg%3E");
  }
}

.bar-wrapper {
  flex: 1;
  min-width: 0;
}

.device-name {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.bar-container {
  display: flex;
  align-items: center;
  gap: 10px;
}

.bar-bg {
  flex: 1;
  height: 20px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 4px;
  overflow: hidden;
  position: relative;
}

.bar-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--bar-color) 0%, var(--bar-color) 100%);
  border-radius: 4px;
  transition: width 1s ease-out;
  box-shadow: 0 0 10px var(--bar-color);
  opacity: 0.9;
}

.bar-value {
  font-size: 14px;
  font-weight: bold;
  color: #fff;
  font-family: 'D-DIN', sans-serif;
  min-width: 50px;
  text-align: right;
}
</style>
