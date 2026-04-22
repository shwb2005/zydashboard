<template>
  <div class="m-device-icon" :style="{ width: size + 'px', height: size + 'px' }">
    <svg
      :width="size"
      :height="size"
      viewBox="0 0 72 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <!-- 蓝色描边渐变 -->
        <linearGradient id="lineBlue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#7ce8ff" />
          <stop offset="100%" stop-color="#3ca8ff" />
        </linearGradient>

        <!-- 床毯面渐变 -->
        <linearGradient id="matFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#102949" />
          <stop offset="100%" stop-color="#0b1b33" />
        </linearGradient>

        <!-- 投影 -->
        <filter id="shadow">
          <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000" flood-opacity="0.35" />
        </filter>
      </defs>
      <g filter="url(#glow)">
        <!-- 睡眠安全监护智能床毯 -->
        <template v-if="type === 'sleep'">
          <!-- 左侧：智能床毯（立体效果） -->
          <!-- 底部阴影 -->
          <ellipse cx="18" cy="46" rx="14" ry="2.5" fill="#000" opacity="0.25" />

          <!-- 床毯主体 - 改进形状 -->
          <path d="M4 18 Q4 14 8 14 L28 14 Q32 14 32 18 L32 32 Q32 35 28 35 L14 35 Q10 35 8 32 L4 28 Z"
            fill="url(#matFill)"
            stroke="url(#lineBlue)"
            stroke-width="1.2"
            filter="url(#shadow)"
          />

          <!-- 前侧卷边（立体关键） -->
          <path d="M4 28 Q8 26 12 28 Q13 31 10 33 Q7 34 4 28 Z"
            fill="#0d223f"
            stroke="url(#lineBlue)"
            stroke-width="0.9"
          />

          <!-- 顶部高光 -->
          <path d="M6 16 H28" stroke="#b9f5ff" stroke-width="0.5" opacity="0.5" />

          <!-- 布料纹理（横线） -->
          <path d="M6 20 H28" :stroke="color" stroke-width="0.35" opacity="0.15" />
          <path d="M6 24 H28" :stroke="color" stroke-width="0.35" opacity="0.15" />
          <path d="M6 28 H28" :stroke="color" stroke-width="0.35" opacity="0.15" />

          <!-- 传感区域 -->
          <rect x="10" y="22" width="12" height="6" rx="1"
            :stroke="statusColor" stroke-width="0.7" fill="none" opacity="0.7" stroke-dasharray="1.5,0.8" />

          <!-- 点阵（减少数量以适应小尺寸） -->
          <circle cx="13" cy="24.5" r="0.8" :fill="statusColor" opacity="0.9" />
          <circle cx="18" cy="24.5" r="0.8" :fill="statusColor" opacity="0.9" />
          <circle cx="13" cy="26.5" r="0.8" :fill="statusColor" opacity="0.9" />
          <circle cx="18" cy="26.5" r="0.8" :fill="statusColor" opacity="0.9" />

          <!-- ZY标（缩小） -->
          <rect x="12" y="15" width="8" height="3" rx="0.5" fill="#112846" :stroke="color" stroke-width="0.4" />
          <text x="16" y="17.2" text-anchor="middle" :fill="color" font-size="2.5" font-weight="700">ZY</text>

          <!-- 连接线：毯子 → 主控盒 -->
          <path d="M34 28 H36" :stroke="color" stroke-width="1" fill="none" stroke-dasharray="2,1.5" opacity="0.7" />

          <!-- 右侧：SOS 主控盒 -->
          <!-- 阴影 -->
          <rect x="38" y="11" width="32" height="32" rx="6" fill="#000" opacity="0.2" />

          <!-- 主体 - 正方形 -->
          <rect x="36" y="9" width="32" height="32" rx="6" fill="#0c1930" stroke="url(#lineBlue)" stroke-width="1.4" />

          <!-- 顶部灯孔（3个） -->
          <circle cx="42" cy="15" r="1" :fill="color" opacity="0.4" />
          <circle cx="52" cy="15" r="1" :fill="color" opacity="0.4" />
          <circle cx="62" cy="15" r="1" :fill="color" opacity="0.4" />

          <!-- SOS 按钮 -->
          <circle cx="52" cy="25" r="9" :stroke="sosColor" stroke-width="1.6" fill="none" />
          <circle cx="52" cy="25" r="6" :stroke="sosColor" stroke-width="0.8" :fill="sosColor" fill-opacity="0.15" />
          <text x="52" y="28" text-anchor="middle" :fill="sosColor" font-size="5" font-weight="700">SOS</text>

          <!-- 状态灯 -->
          <circle cx="43" cy="36" r="1.3" :fill="statusColor" :opacity="status === 'alert' ? 1 : 0.5" />
          <circle cx="52" cy="36" r="1.3" :fill="statusColor" :opacity="status === 'alert' ? 0.8 : 0.35" />
          <circle cx="61" cy="36" r="1.3" :fill="color" opacity="0.3" />
        </template>

        <!-- 语音通话跌倒探测毫米波雷达 -->
        <template v-else-if="type === 'radar'">
          <!-- 主机身 - 圆形 -->
          <circle cx="32" cy="26" r="20" :stroke="color" stroke-width="1.5" fill="none" />
          <!-- 中间圆形凸起（雷达传感器） -->
          <circle cx="32" cy="26" r="7" :stroke="color" stroke-width="1.2" fill="none" />
          <circle cx="32" cy="26" r="3.5" :stroke="color" stroke-width="0.6" :fill="color" fill-opacity="0.12" />
          <circle cx="32" cy="26" r="1.5" :fill="statusColor" />
          <!-- 雷达探测波纹 -->
          <path d="M42 20 Q46 16 50 20" :stroke="color" stroke-width="0.8" fill="none" opacity="0.5" />
          <path d="M44 17 Q49 11 54 17" :stroke="color" stroke-width="0.6" fill="none" opacity="0.35" />
          <path d="M46 14 Q52 6 58 14" :stroke="color" stroke-width="0.5" fill="none" opacity="0.2" />
        
          <!-- 底部天线/接口 -->
          <line x1="26" y1="46" x2="26" y2="52" :stroke="color" stroke-width="1" stroke-linecap="round" />
          <line x1="30" y1="46" x2="30" y2="50" :stroke="color" stroke-width="0.8" stroke-linecap="round" />
          <line x1="34" y1="46" x2="34" y2="52" :stroke="color" stroke-width="1" stroke-linecap="round" />
          <line x1="38" y1="46" x2="38" y2="50" :stroke="color" stroke-width="0.8" stroke-linecap="round" />
        </template>

        <!-- 语音通话睡眠体征毫米波雷达 -->
        <template v-else-if="type === 'sleepRadar'">
          <!-- 主机身 - 圆形 -->
          <circle cx="32" cy="20" r="20" :stroke="color" stroke-width="1.5" fill="none" />
          <!-- 中间圆形雷达传感器 -->
          <circle cx="32" cy="20" r="7" :stroke="color" stroke-width="1.2" fill="none" />
          <circle cx="32" cy="20" r="3.5" :stroke="color" stroke-width="0.6" :fill="color" fill-opacity="0.12" />
          <circle cx="32" cy="20" r="1.5" :fill="statusColor" />
          <!-- 雷达探测波纹 -->
          <path d="M42 14 Q46 10 50 14" :stroke="color" stroke-width="0.8" fill="none" opacity="0.5" />
          <path d="M44 11 Q49 5 54 11" :stroke="color" stroke-width="0.6" fill="none" opacity="0.35" />
          <path d="M46 8 Q52 0 58 8" :stroke="color" stroke-width="0.5" fill="none" opacity="0.2" />
          <!-- 心跳波形（体征） -->
          <polyline points="18,16 22,16 24,10 27,22 30,14 32,16 36,16" :stroke="statusColor" stroke-width="0.8" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.6" />
          <!-- 支架 -->
          <line x1="32" y1="40" x2="32" y2="48" :stroke="color" stroke-width="1.5" stroke-linecap="round" />
          <!-- 底座 -->
          <ellipse cx="32" cy="50" rx="14" ry="3.5" :stroke="color" stroke-width="1" fill="none" />
        </template>

        <!-- 四合一SOS紧急呼救器 -->
        <template v-else-if="type === 'sos4in1'">
          <!-- 主机身 - 圆角方形 -->
          <rect x="14" y="8" width="36" height="36" rx="5" :stroke="color" stroke-width="1.5" fill="none" />
          <!-- 扬声器格栅（顶部） -->
          <circle cx="26" cy="14" r="0.8" :fill="color" opacity="0.4" />
          <circle cx="29" cy="14" r="0.8" :fill="color" opacity="0.4" />
          <circle cx="32" cy="14" r="0.8" :fill="color" opacity="0.4" />
          <circle cx="35" cy="14" r="0.8" :fill="color" opacity="0.4" />
          <circle cx="38" cy="14" r="0.8" :fill="color" opacity="0.4" />
          <!-- SOS 大按钮 -->
          <circle cx="32" cy="26" r="8" :stroke="sosColor" stroke-width="1.8" fill="none" />
          <circle cx="32" cy="26" r="5.5" :stroke="sosColor" stroke-width="0.8" :fill="sosColor" fill-opacity="0.15" />
          <text x="32" y="28.5" text-anchor="middle" :fill="sosColor" font-size="6" font-weight="bold" font-family="Arial">SOS</text>
          <!-- 左侧辅助按钮 -->
          <circle cx="20" cy="26" r="2.5" :stroke="color" stroke-width="0.8" fill="none" opacity="0.6" />
          <!-- 右侧辅助按钮 -->
          <circle cx="44" cy="26" r="2.5" :stroke="color" stroke-width="0.8" fill="none" opacity="0.6" />
          <!-- 指示灯（左上角三个） -->
          <circle cx="18" cy="18" r="1" :fill="statusColor" :opacity="status === 'alert' ? 1 : 0.5" />
          <circle cx="18" cy="21.5" r="1" :fill="statusColor" :opacity="status === 'alert' ? 0.8 : 0.35" />
          <circle cx="18" cy="25" r="1" :fill="color" opacity="0.3" />
          <!-- 四合一标记（四个小方块） -->
          <rect x="22" y="36" width="3" height="3" rx="0.5" :stroke="color" stroke-width="0.5" fill="none" opacity="0.5" />
          <rect x="27" y="36" width="3" height="3" rx="0.5" :stroke="color" stroke-width="0.5" fill="none" opacity="0.5" />
          <rect x="32" y="36" width="3" height="3" rx="0.5" :stroke="color" stroke-width="0.5" fill="none" opacity="0.5" />
          <rect x="37" y="36" width="3" height="3" rx="0.5" :stroke="color" stroke-width="0.5" fill="none" opacity="0.5" />
          <!-- 底部红色拉绳线 -->
          <path d="M28 44 Q28 48 26 50 Q24 52 22 54" :stroke="sosColor" stroke-width="1" fill="none" stroke-linecap="round" />
          <!-- 拉绳插头 -->
          <circle cx="21" cy="55" r="2" :stroke="sosColor" stroke-width="0.8" fill="none" />
        </template>

      </g>
    </svg>
    <div v-if="status === 'alert'" class="alert-pulse"></div>
  </div>
</template>

<script setup>
import { computed } from "vue"

const props = defineProps({
  type: {
    type: String,
    default: "sleep",
    validator: (v) => ["sleep", "radar", "sleepRadar", "sos4in1", "sos", "band", "health", "location", "default"].includes(v),
  },
  size: {
    type: Number,
    default: 48,
  },
  status: {
    type: String,
    default: "online",
    validator: (v) => ["online", "offline", "alert"].includes(v),
  },
})

const color = computed(() => "#3498db")

const sosColor = computed(() => {
  if (props.status === "alert") return "#FF3B30"
  if (props.status === "offline") return "#8B9EA4"
  return "#FF3B30"
})

const statusColor = computed(() => {
  if (props.status === "alert") return "#FF3B30"
  if (props.status === "offline") return "#8B9EA4"
  return "#19FFC6"
})
</script>

<style lang="scss" scoped>
.m-device-icon {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.alert-pulse {
  position: absolute;
  inset: 0;
  border-radius: 4px;
  border: 1.5px solid rgba(255, 59, 48, 0.6);
  animation: alertPulse 1.5s ease-in-out infinite;
  pointer-events: none;
}

@keyframes alertPulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.3;
    transform: scale(1.05);
  }
}
</style>
