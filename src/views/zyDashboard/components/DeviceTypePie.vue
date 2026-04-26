<template>
  <div class="left-card device-type-scale">
    <m-card title="设备概况" width="400" height="350">
      <v-chart ref="vChart" :option="option" :autoresize="true" @mouseover="onChartHover" @mouseout="onChartLeave" />
    </m-card>
  </div>
</template>
<script setup>
import { ref } from "vue"
import * as echarts from "echarts"
import mCard from "@/components/mCard/index.vue"
import VChart from "vue-echarts"
import { deviceTypeData } from "../mockData"
import emitter from "@/utils/emitter"

const props = defineProps({
  hoverEnabled: Boolean,
})

const names = deviceTypeData.map(d => d.name)
const values = deviceTypeData.map(d => d.value)
const types = deviceTypeData.map(d => d.type)

const barColors = [
  ["#30DCFF", "#6BE0FF"],
  ["#6C5CE7", "#A29BFE"],
  ["#00B894", "#55EFC4"],
  ["#F39C12", "#FDCB6E"],
]

const option = ref({
  tooltip: {
    trigger: "axis",
    axisPointer: { type: "shadow" },
    backgroundColor: "rgba(0,0,0,0.85)",
    borderWidth: 1,
    borderColor: "rgba(48,220,255,0.4)",
    textStyle: { color: "#c4f3fe", fontSize: 12 },
    formatter: (params) => {
      const d = params[0]
      return `<div style="font-weight:600;color:#30DCFF;margin-bottom:4px">${d.name}</div>
              <div>数量：<span style="color:#fff;font-weight:700">${d.value.toLocaleString()}</span> 台</div>`
    },
  },
  grid: {
    left: "3%",
    right: "14%",
    top: "8%",
    bottom: "8%",
    containLabel: true,
  },
  xAxis: {
    type: "value",
    axisLine: { show: false },
    axisTick: { show: false },
    splitLine: {
      lineStyle: {
        type: [2, 2],
        color: "rgba(255,255,255,0.08)",
        width: 0.5,
      },
    },
    axisLabel: {
      color: "rgba(255,255,255,0.5)",
      fontSize: 10,
      formatter: (val) => (val >= 10000 ? (val / 10000).toFixed(1) + "w" : val),
    },
  },
  yAxis: {
    type: "category",
    data: names,
    inverse: true,
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: {
      color: "rgba(255,255,255,0.7)",
      fontSize: 12,
      formatter: (name) => name.length > 6 ? name.slice(0, 6) + "…" : name,
    },
  },
  series: [
    {
      type: "bar",
      barWidth: 18,
      data: values.map((val, i) => ({
        value: val,
        itemStyle: {
          borderRadius: [0, 9, 9, 0],
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
            { offset: 0, color: barColors[i][0] },
            { offset: 1, color: barColors[i][1] },
          ]),
        },
      })),
      label: {
        show: true,
        position: "right",
        color: "#fff",
        fontSize: 12,
        fontWeight: 600,
        formatter: ({ value }) => value.toLocaleString(),
      },
      animationDuration: 1200,
      animationEasing: "cubicOut",
    },
    {
      type: "bar",
      barWidth: 18,
      barGap: "-100%",
      data: values.map(() => ({
        value: Math.max(...values) * 1.15,
        itemStyle: {
          borderRadius: [0, 9, 9, 0],
          color: "rgba(255,255,255,0.03)",
        },
      })),
      silent: true,
      animation: false,
    },
  ],
})

function onChartHover(params) {
  if (!props.hoverEnabled) return
  const idx = params.dataIndex
  if (idx != null && types[idx]) {
    emitter.$emit("deviceHover", types[idx])
  }
}

function onChartLeave() {
  if (!props.hoverEnabled) return
  emitter.$emit("deviceHover", false)
}
</script>
<style lang="scss" scoped>
.left-card {
  :deep(.vue-echarts) {
    width: 100% !important;
    height: 100% !important;
  }
}
</style>
