<template>
  <div class="right-card">
    <m-card title="告警类型分布" width="398" height="200">
      <div class="warning-type-pie">
        <v-chart ref="vChart" :option="option" :autoresize="true" />
      </div>
    </m-card>
  </div>
</template>
<script setup>
import { ref } from "vue"
import * as echarts from "echarts"
import mCard from "@/components/mCard/index.vue"
import VChart from "vue-echarts"
import { warningTypeData } from "../mockData.js"

const colorList = ["#FF6B4A", "#FFAA2C", "#F7E03B", "#35A8EB", "#30DCFF"]

const option = ref({
  tooltip: {
    trigger: "item",
    backgroundColor: "rgba(0,0,0,0.8)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    textStyle: {
      color: "#ffffff",
      fontSize: 12,
    },
    formatter: "{b}: {c} ({d}%)",
  },
  legend: {
    orient: "horizontal",
    bottom: 0,
    left: "center",
    itemWidth: 10,
    itemHeight: 10,
    itemGap: 12,
    textStyle: {
      color: "#c4f3fe",
      fontSize: 11,
    },
    data: warningTypeData.map((item) => item.name),
  },
  series: [
    {
      name: "告警类型",
      type: "pie",
      radius: ["35%", "60%"],
      center: ["50%", "42%"],
      avoidLabelOverlap: true,
      itemStyle: {
        borderWidth: 2,
        borderColor: "rgba(26, 57, 77, 1)",
      },
      label: {
        show: true,
        color: "#c4f3fe",
        fontSize: 11,
        formatter: "{b}\n{d}%",
      },
      labelLine: {
        show: true,
        lineStyle: {
          color: "rgba(255,255,255,0.3)",
        },
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 13,
          fontWeight: "bold",
        },
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: "rgba(0, 0, 0, 0.5)",
        },
      },
      color: colorList,
      data: warningTypeData,
    },
  ],
})
</script>
<style lang="scss" scoped>
.warning-type-pie {
  width: 100%;
  height: 100%;
}
</style>
