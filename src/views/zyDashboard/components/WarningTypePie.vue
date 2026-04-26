<template>
  <div class="right-card">
    <m-card title="告警类型分布" width="398" height="200">
      <div class="warning-type-pie">
        <ThreePie ref="threePieRef" :data="pieData" :colors="colors" :delay="3000">
          <template #default="{ data }">
            <div class="pie-center-info" v-if="data">
              <div class="pie-center-name">{{ data.name }}</div>
              <div class="pie-center-value">{{ data.value }}</div>
            </div>
          </template>
        </ThreePie>
        <div class="pie-legend">
          <div class="pie-legend-item" v-for="(item, index) in warningTypeData" :key="item.name">
            <span class="pie-legend-dot" :style="{ background: legendColors[index] }"></span>
            <span class="pie-legend-text">{{ item.name }}</span>
          </div>
        </div>
      </div>
    </m-card>
  </div>
</template>
<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue"
import mCard from "@/components/mCard/index.vue"
import ThreePie from "@/components/mPie/index.vue"
import { warningTypeData } from "../mockData.js"

const threePieRef = ref(null)
const legendColors = ["#20faae", "#eab108", "#2fa4e7", "#00ffff", "#fc5430"]
const colors = [0x20faae, 0xeab108, 0x2fa4e7, 0x00ffff, 0xfc5430]

const pieData = computed(() =>
  warningTypeData.map((item) => ({ name: item.name, value: item.value }))
)

let resizeObserver = null

onMounted(() => {
  resizeObserver = new ResizeObserver(() => {
    threePieRef.value?.resize()
  })
  const pieEl = document.querySelector(".warning-type-pie")
  if (pieEl) resizeObserver.observe(pieEl)
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
})
</script>
<style lang="scss" scoped>
.warning-type-pie {
  width: 100%;
  height: 100%;
  position: relative;
}
.pie-center-info {
  text-align: center;
  color: #c4f3fe;
  pointer-events: none;
}
.pie-center-name {
  font-size: 12px;
  opacity: 0.8;
}
.pie-center-value {
  font-size: 22px;
  font-weight: bold;
  background: linear-gradient(rgba(117, 232, 255, 1), rgba(255, 255, 255, 1));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.pie-legend {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px 14px;
  padding: 0 10px;
  pointer-events: none;
  &-item {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  &-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }
  &-text {
    color: #c4f3fe;
    font-size: 11px;
    white-space: nowrap;
  }
}
</style>
