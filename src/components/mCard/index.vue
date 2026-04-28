<template>
  <div class="m-card" :style="cardStyle">
    <!-- 标题栏 -->
    <div class="m-card-header">
      <div class="title-bar"></div>
      <div class="title-wrapper">
        <span class="title-text">{{ title }}</span>
        <span class="title-en">{{ titleEn }}</span>
      </div>
    </div>
    <!-- 内容区 -->
    <div class="m-card-body" :style="bodyStyle">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue"

const props = defineProps({
  width: {
    type: Number,
    default: 398,
  },
  height: {
    type: Number,
    default: 200,
  },
  title: {
    type: String,
    default: "标题",
  },
})

// 根据标题生成英文（简化处理）
const titleEn = computed(() => {
  const enMap = {
    "设备概况": "DEVICE OVERVIEW",
    "健康监测": "HEALTH MONITOR",
    "用户数量": "USER STATISTICS",
    "告警类型分布": "ALERT DISTRIBUTION",
    "告警与设备动态": "ALERT & DEVICE",
  }
  return enMap[props.title] || ""
})

const cardStyle = computed(() => {
  return `width:${props.width}px;height:${props.height}px;`
})

const bodyStyle = computed(() => {
  return `height:${props.height - 40}px;`
})
</script>

<style lang="scss">
.m-card {
  position: relative;
  background: rgba(6, 30, 93, 0.6);
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 4px;
  overflow: hidden;
  transition: all 300ms ease-out;

  &-header {
    display: flex;
    align-items: center;
    height: 40px;
    padding: 0 16px;
    border-bottom: 1px solid rgba(0, 212, 255, 0.2);

    .title-bar {
      width: 4px;
      height: 24px;
      background: #00d4ff;
      border-radius: 2px;
      margin-right: 12px;
      box-shadow: 0 0 8px rgba(0, 212, 255, 0.5);
    }

    .title-wrapper {
      display: flex;
      align-items: baseline;
      gap: 8px;
    }

    .title-text {
      font-size: 16px;
      font-weight: 600;
      color: #ffffff;
      font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
    }

    .title-en {
      font-size: 10px;
      color: #8c9bb3;
      font-family: "Roboto", "DIN Alternate", sans-serif;
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }
  }

  &-body {
    position: relative;
    padding: 12px;
    box-sizing: border-box;
    overflow: hidden;
  }

  &:hover {
    border-color: rgba(0, 212, 255, 0.5);
    box-shadow: 0 0 20px rgba(0, 212, 255, 0.1);
  }
}
</style>