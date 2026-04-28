<template>
  <div class="count-card">
    <div class="count-card-left">
      <div class="count-card-icon" :class="'icon-' + info.icon"></div>
      <div class="count-card-title">
        <div class="title-zh">{{ info.zh }}</div>
        <div class="title-en">{{ toUpper(info.en) }}</div>
      </div>
    </div>
    <div class="count-card-right">
      <div class="flip-counter">
        <div v-for="(char, index) in chars" :key="index" class="flip-digit" :class="{ 'is-number': !isNaN(char) && char !== ',' }">
          {{ char }}
        </div>
      </div>
      <div class="unit">{{ info.unit }}</div>
    </div>
  </div>
</template>
<script setup>
import { ref, watch, onMounted, computed } from 'vue'

const props = defineProps({
  info: {
    type: Object,
    default: () => ({
      icon: "xiaoshoujine",
      zh: "设备总数",
      en: "Total Devices",
      value: 0,
      unit: "台",
    }),
  },
})

const currentValue = ref(0)

const chars = computed(() => {
  return currentValue.value.toLocaleString().split('')
})

const animate = (start, end, duration) => {
  const startTime = Date.now()
  const tick = () => {
    const elapsed = Date.now() - startTime
    const progress = Math.min(elapsed / duration, 1)
    const ease = 1 - Math.pow(1 - progress, 3)
    currentValue.value = Math.floor(start + (end - start) * ease)
    if (progress < 1) requestAnimationFrame(tick)
    else currentValue.value = end
  }
  tick()
}

watch(() => props.info.value, (newVal, oldVal) => {
  animate(oldVal || 0, newVal, 2000)
})

onMounted(() => {
  animate(0, props.info.value, 2000)
})

function toUpper(text) {
  return text?.toUpperCase() || ''
}
</script>
<style lang="scss">
.count-card {
  display: flex;
  align-items: center;
  transition: all 300ms ease-out;

  &-left {
    display: flex;
    align-items: center;
  }

  &-right {
    display: flex;
    align-items: center;
    padding-left: 20px;

    .flip-counter {
      display: flex;
      align-items: center;
      gap: 2px;
      margin-right: 10px;
    }

    .flip-digit {
      min-width: 28px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Roboto', 'DIN Alternate', 'D-DIN', monospace;
      font-weight: bold;
      font-size: 48px;
      color: #ffffff;
      transition: all 300ms ease-out;

      &.is-number {
        background: transparent;
        border: none;
        box-shadow: none;
        text-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
      }
    }

    .unit {
      font-weight: 500;
      font-size: 14px;
      color: #8c9bb3;
      padding-top: 20px;
      white-space: nowrap;
    }
  }

  &-icon {
    width: 58px;
    height: 58px;
    margin-right: 10px;
    background-repeat: no-repeat;
    background-position: center center;
    background-size: 100%;

    &.icon-xiaoshoujine {
      background-image: url("~@/assets/images/icon1.png");
    }

    &.icon-zongxiaoliang {
      background-image: url("~@/assets/images/icon2.png");
    }
  }

  &-title {
    .title-zh {
      font-weight: bold;
      font-size: 18px;
      color: #ffffff;
      white-space: nowrap;
    }

    .title-en {
      font-family: 'Roboto', 'DIN Alternate', sans-serif;
      font-weight: 400;
      font-size: 12px;
      color: #8c9bb3;
      padding-top: 5px;
      white-space: nowrap;
      letter-spacing: 0.5px;
    }
  }
}
</style>