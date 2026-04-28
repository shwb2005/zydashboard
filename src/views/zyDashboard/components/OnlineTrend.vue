<template>
  <div class="right-card user-stats-card">
    <div class="card-header-custom">
      <div class="avatar-icon-wrapper">
        <svg class="avatar-line-art" viewBox="0 0 64 64" width="40" height="40">
          <!-- 头部轮廓 -->
          <circle cx="32" cy="22" r="12" fill="none" stroke="#00f2ff" stroke-width="1.5" opacity="0.9"/>
          <!-- 身体轮廓 -->
          <path d="M16 52 Q16 38 32 38 Q48 38 48 52" fill="none" stroke="#00f2ff" stroke-width="1.5" opacity="0.9"/>
          <!-- 内部细节线条 -->
          <circle cx="28" cy="20" r="2" fill="#00f2ff" opacity="0.6"/>
          <circle cx="36" cy="20" r="2" fill="#00f2ff" opacity="0.6"/>
          <path d="M28 26 Q32 29 36 26" fill="none" stroke="#00f2ff" stroke-width="1" opacity="0.6"/>
        </svg>
      </div>
      <div class="title-wrapper-custom">
        <span class="title-text-custom">用户数量</span>
        <span class="title-en-custom">USER STATISTICS</span>
      </div>
    </div>
    
    <div class="card-body-custom">
      <!-- 大数字显示 -->
      <div class="big-number-section">
        <div class="number-wrapper">
          <span v-for="(char, idx) in formattedNumber" :key="idx" class="number-char" :class="{ 'number-comma': char === ',' }">{{ char }}</span>
        </div>
        <div class="number-label">用户总数</div>
      </div>
      
      <!-- 在线/离线进度条 -->
      <div class="progress-section">
        <div class="progress-item">
          <div class="progress-label">
            <span class="status-dot online"></span>
            <span class="status-text">在线用户</span>
            <span class="status-value">{{ animatedOnline.toLocaleString() }}</span>
          </div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill online" :style="{ width: onlinePercent + '%' }"></div>
          </div>
        </div>
        
        <div class="progress-item">
          <div class="progress-label">
            <span class="status-dot offline"></span>
            <span class="status-text">离线用户</span>
            <span class="status-value">{{ animatedOffline.toLocaleString() }}</span>
          </div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill offline" :style="{ width: offlinePercent + '%' }"></div>
          </div>
        </div>
      </div>
      
      <!-- 趋势图 -->
      <div class="trend-section">
        <div class="trend-label">近24小时在线趋势</div>
        <div class="trend-chart" ref="trendChart"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from "vue"
import * as echarts from "echarts"
import { onlineTrendData } from "../mockData"

const userTotal = onlineTrendData.total[onlineTrendData.total.length - 1]
const onlineCount = onlineTrendData.online[onlineTrendData.online.length - 1]
const offlineCount = userTotal - onlineCount

// 动画数值
const animatedTotal = ref(0)
const animatedOnline = ref(0)
const animatedOffline = ref(0)

// 计算百分比
const onlinePercent = computed(() => (animatedOnline.value / animatedTotal.value * 100) || 0)
const offlinePercent = computed(() => (animatedOffline.value / animatedTotal.value * 100) || 0)

// 格式化数字
const formattedNumber = computed(() => animatedTotal.value.toLocaleString().split(''))

// 数字滚动动画
const animateNumber = (target, duration, callback) => {
  const startTime = Date.now()
  const tick = () => {
    const elapsed = Date.now() - startTime
    const progress = Math.min(elapsed / duration, 1)
    // easeOutQuart
    const ease = 1 - Math.pow(1 - progress, 4)
    const current = Math.floor(target * ease)
    if (callback) callback(current)
    if (progress < 1) requestAnimationFrame(tick)
    else callback(target)
  }
  tick()
}

const trendChart = ref(null)
let chart = null

onMounted(() => {
  // 启动数字动画
  animateNumber(userTotal, 2000, (val) => { animatedTotal.value = val })
  animateNumber(onlineCount, 2000, (val) => { animatedOnline.value = val })
  animateNumber(offlineCount, 2000, (val) => { animatedOffline.value = val })
  
  // 初始化图表
  if (trendChart.value) {
    chart = echarts.init(trendChart.value)
    
    const hours = Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, '0')}:00`)
    const data = onlineTrendData.online.slice(-24)
    
    chart.setOption({
      grid: {
        left: 0,
        right: 0,
        top: 5,
        bottom: 0,
      },
      xAxis: {
        type: "category",
        data: hours,
        show: false,
      },
      yAxis: {
        type: "value",
        show: false,
        min: 0,
      },
      tooltip: {
        trigger: "axis",
        backgroundColor: "rgba(6, 30, 93, 0.95)",
        borderColor: "#00d4ff",
        borderWidth: 1,
        textStyle: { color: "#fff", fontSize: 11 },
        formatter: (params) => `${params[0].name}<br/>在线: ${params[0].value}`,
      },
      series: [
        {
          type: "line",
          data: data,
          smooth: true,
          symbol: "none",
          lineStyle: {
            color: {
              type: "linear",
              x: 0, y: 0, x2: 1, y2: 0,
              colorStops: [
                { offset: 0, color: "#00f2ff" },
                { offset: 1, color: "#00c6ff" },
              ],
            },
            width: 2,
            shadowColor: "rgba(0, 242, 255, 0.5)",
            shadowBlur: 10,
          },
          areaStyle: {
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: "rgba(0, 242, 255, 0.5)" },
                { offset: 0.5, color: "rgba(0, 198, 255, 0.2)" },
                { offset: 1, color: "rgba(0, 198, 255, 0)" },
              ],
            },
          },
        },
      ],
    })

    const handleResize = () => chart.resize()
    window.addEventListener("resize", handleResize)

    onBeforeUnmount(() => {
      window.removeEventListener("resize", handleResize)
      chart.dispose()
    })
  }
})
</script>

<style lang="scss" scoped>
.user-stats-card {
  width: 398px;
  height: 220px;
  background: rgba(6, 30, 93, 0.6);
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 4px;
  overflow: hidden;
  transition: all 300ms ease-out;
  
  &:hover {
    border-color: rgba(0, 212, 255, 0.5);
    box-shadow: 0 0 20px rgba(0, 212, 255, 0.1);
  }
}

.card-header-custom {
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 16px;
  border-bottom: 1px solid rgba(0, 212, 255, 0.2);
  background: rgba(0, 242, 255, 0.03);
}

.avatar-icon-wrapper {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(0, 242, 255, 0.05);
  border: 1px solid rgba(0, 242, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  flex-shrink: 0;
  
  .avatar-line-art {
    filter: drop-shadow(0 0 4px rgba(0, 242, 255, 0.5));
  }
}

.title-wrapper-custom {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.title-text-custom {
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
}

.title-en-custom {
  font-size: 10px;
  color: #8c9bb3;
  font-family: "Roboto", "DIN Alternate", sans-serif;
  letter-spacing: 0.5px;
}

.card-body-custom {
  padding: 12px 16px;
  height: calc(100% - 44px);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.big-number-section {
  text-align: center;
  padding: 4px 0;
}

.number-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2px;
}

.number-char {
  font-family: "Roboto", "DIN Alternate", monospace;
  font-size: 42px;
  font-weight: 700;
  background: linear-gradient(180deg, #00f2ff 0%, #00c6ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 0 30px rgba(0, 242, 255, 0.5);
  line-height: 1;
  animation: numberGlow 2s ease-in-out infinite;
}

.number-comma {
  font-size: 32px;
  padding-bottom: 6px;
}

@keyframes numberGlow {
  0%, 100% { filter: brightness(1); }
  50% { filter: brightness(1.2); }
}

.number-label {
  font-size: 12px;
  color: #8c9bb3;
  margin-top: 4px;
  letter-spacing: 1px;
}

.progress-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.progress-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.progress-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
  
  &.online {
    background: #00f2ff;
    box-shadow: 0 0 8px rgba(0, 242, 255, 0.8);
  }
  
  &.offline {
    background: rgba(255, 255, 255, 0.3);
  }
}

.status-text {
  color: rgba(255, 255, 255, 0.7);
  flex: 1;
}

.status-value {
  color: #ffffff;
  font-family: "Roboto", "DIN Alternate", monospace;
  font-weight: 600;
  font-size: 13px;
}

.progress-bar-bg {
  height: 8px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 4px;
  overflow: hidden;
  position: relative;
}

.progress-bar-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 2s ease-out;
  position: relative;
  
  &.online {
    background: linear-gradient(90deg, #00f2ff 0%, #00c6ff 100%);
    box-shadow: 0 0 10px rgba(0, 242, 255, 0.5);
    
    &::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
      animation: shimmer 2s infinite;
    }
  }
  
  &.offline {
    background: linear-gradient(90deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.15) 100%);
  }
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.trend-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.trend-label {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 6px;
}

.trend-chart {
  flex: 1;
  min-height: 0;
}
</style>