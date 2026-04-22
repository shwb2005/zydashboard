<template>
  <div class="right-card">
    <m-card title="近7日在线趋势" width="398" height="200">
      <v-chart ref="vChart" :option="option" :autoresize="true" />
    </m-card>
  </div>
</template>
<script setup>
import { ref } from "vue"
import * as echarts from "echarts"
import mCard from "@/components/mCard/index.vue"
import VChart from "vue-echarts"
import { onlineTrendData } from "../mockData"

const option = ref({
  tooltip: {
    trigger: "axis",
    backgroundColor: "rgba(0,0,0,0.8)",
    borderWidth: 1,
    borderColor: "#30DCFF",
    textStyle: {
      color: "#ffffff",
      fontSize: 10,
    },
  },
  legend: {
    show: true,
    top: 0,
    right: 10,
    textStyle: {
      color: "rgba(255,255,255,0.7)",
      fontSize: 10,
    },
    itemWidth: 12,
    itemHeight: 8,
    data: ["设备总数", "在线数量"],
  },
  grid: {
    left: "12%",
    top: "20%",
    right: "5%",
    bottom: "15%",
  },
  xAxis: {
    type: "category",
    boundaryGap: false,
    data: onlineTrendData.dates,
    axisLine: {
      lineStyle: {
        color: "rgba(255,255,255,0.15)",
      },
    },
    axisTick: {
      show: false,
    },
    axisLabel: {
      color: "rgba(255,255,255,0.6)",
      fontSize: 9,
    },
  },
  yAxis: {
    type: "value",
    axisLine: {
      show: false,
    },
    axisTick: {
      show: false,
    },
    splitLine: {
      lineStyle: {
        type: [2, 2],
        color: "rgba(255,255,255,0.1)",
        width: 0.5,
      },
    },
    axisLabel: {
      color: "rgba(255,255,255,0.5)",
      fontSize: 9,
      formatter: (val) => (val / 10000).toFixed(1) + "w",
    },
  },
  series: [
    {
      name: "设备总数",
      type: "line",
      smooth: true,
      symbol: "none",
      data: onlineTrendData.total,
      lineStyle: {
        width: 1.5,
        color: "rgba(100,180,255,0.5)",
      },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: "rgba(100,180,255,0.15)",
          },
          {
            offset: 1,
            color: "rgba(100,180,255,0.02)",
          },
        ]),
      },
    },
    {
      name: "在线数量",
      type: "line",
      smooth: true,
      symbol: "none",
      data: onlineTrendData.online,
      lineStyle: {
        width: 2,
        color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
          {
            offset: 0,
            color: "#30DCFF",
          },
          {
            offset: 1,
            color: "#6BE0FF",
          },
        ]),
      },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: "rgba(48,220,255,0.35)",
          },
          {
            offset: 0.5,
            color: "rgba(48,220,255,0.1)",
          },
          {
            offset: 1,
            color: "rgba(48,220,255,0.02)",
          },
        ]),
      },
    },
  ],
})
</script>
<style lang="scss" scoped>
.left-card {
  :deep(.vue-echarts) {
    width: 100% !important;
    height: 100% !important;
  }
}
</style>
