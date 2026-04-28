<template>
  <div class="large-screen">
    <!-- 监控中心场景 -->
    <mapScene ref="mapSceneRef"></mapScene>
    <div class="large-screen-wrap" id="large-screen">
      <m-header title="智渊智能管理大屏" sub-text="Device Management Monitoring Center">
        <!--右侧 日期 -->
        <template v-slot:right>
          <div class="m-header-date"><span>{{ currentDate }}</span><span>{{ currentTime }}</span></div>
        </template>
      </m-header>
      <!-- 顶部统计卡片 -->
      <div class="top-count-card cards-container" :class="{ 'hover-enabled': state.hoverEnabled }">
        <mCountCard v-for="(item, index) in state.totalView" :info="item" :key="index"></mCountCard>
      </div>
      <!-- 左边布局 图表 -->
      <div class="left-wrap">
        <div class="left-wrap-3d cards-container" :class="{ 'hover-enabled': state.hoverEnabled }">
          <DeviceTypePie :hover-enabled="state.hoverEnabled"></DeviceTypePie>
          <BodyModel></BodyModel>
        </div>
      </div>
      <!-- 右边布局 图表 -->
      <div class="right-wrap">
        <div class="right-wrap-3d cards-container" :class="{ 'hover-enabled': state.hoverEnabled }">
          <OnlineTrend></OnlineTrend>
          <WarningTypePie></WarningTypePie>
          <WarningScrollList :hover-enabled="state.hoverEnabled"></WarningScrollList>
          <DeviceScrollList></DeviceScrollList>
        </div>
      </div>
      <!-- 雷达 -->
      <div class="bottom-radar">
        <mRadar></mRadar>
      </div>
      <!-- 浴室展示场景 -->
      <div v-if="currentScene === 'bathroom'" class="usage-scene" :class="{ 'scene-interactive': sceneConfig[currentScene]?.interactive }">
        <BathroomScene ref="bathroomSceneRef"></BathroomScene>
      </div>
      <!-- 房间展示场景 -->
      <div v-if="currentScene === 'bedroom'" class="usage-scene" :class="{ 'scene-interactive': sceneConfig[currentScene]?.interactive }">
        <BedroomScene ref="bedroomSceneRef"></BedroomScene>
      </div>
      <!-- 厨房展示场景 -->
      <div v-if="currentScene === 'kitchen'" class="usage-scene" :class="{ 'scene-interactive': sceneConfig[currentScene]?.interactive }">
        <KitchenScene ref="kitchenSceneRef"></KitchenScene>
      </div>
      <!-- 样例2展示场景 -->
      <div v-if="currentScene === 'sample2'" class="usage-scene" :class="{ 'scene-interactive': sceneConfig[currentScene]?.interactive }">
        <Sample2Scene ref="sample2SceneRef"></Sample2Scene>
      </div>
      <!-- 样例3展示场景 -->
      <div v-if="currentScene === 'sample3'" class="usage-scene" :class="{ 'scene-interactive': sceneConfig[currentScene]?.interactive }">
        <Sample3Scene ref="sample3SceneRef"></Sample3Scene>
      </div>
      <!-- 样例4展示场景 -->
      <div v-if="currentScene === 'sample4'" class="usage-scene" :class="{ 'scene-interactive': sceneConfig[currentScene]?.interactive }">
        <Sample4Scene ref="sample4SceneRef"></Sample4Scene>
      </div>
      <!-- 底部导航栏 -->
      <div class="bottom-tray">
        <div class="bottom-menu">
          <div class="bottom-menu-item" :class="{ 'is-active': currentScene === 'monitor' }" @click="switchScene('monitor')"><span>监控中心</span></div>
          <div class="bottom-menu-item" :class="{ 'is-active': currentScene === 'bedroom' }" @click="switchScene('bedroom')"><span>卧室展示</span></div>
          <div class="bottom-menu-item" :class="{ 'is-active': currentScene === 'kitchen' }" @click="switchScene('kitchen')"><span>厨房展示</span></div>
          <div class="bottom-menu-item" :class="{ 'is-active': currentScene === 'bathroom' }" @click="switchScene('bathroom')"><span>浴室展示</span></div>
          <div class="bottom-menu-item" :class="{ 'is-active': currentScene === 'sample2' }" @click="switchScene('sample2')"><span>样例2</span></div>
          <div class="bottom-menu-item" :class="{ 'is-active': currentScene === 'sample3' }" @click="switchScene('sample3')"><span>样例3</span></div>
          <div class="bottom-menu-item" :class="{ 'is-active': currentScene === 'sample4' }" @click="switchScene('sample4')"><span>样例4</span></div>
        </div>
      </div>
      <!-- 左右装饰线 -->
      <div class="large-screen-left-zsline"></div>
      <div class="large-screen-right-zsline"></div>
    </div>

    <!-- loading动画 -->
    <div class="loading">
      <div class="loading-text">
        <span style="--index: 1">L</span>
        <span style="--index: 2">O</span>
        <span style="--index: 3">A</span>
        <span style="--index: 4">D</span>
        <span style="--index: 5">I</span>
        <span style="--index: 6">N</span>
        <span style="--index: 7">G</span>
      </div>
      <div class="loading-progress">
        <span class="value">{{ state.progress }}</span>
        <span class="unit">%</span>
      </div>
    </div>
  </div>
</template>
<script setup>
import { shallowRef, ref, reactive, onMounted, onBeforeUnmount, nextTick } from "vue"
import mapScene from "./map/map.vue"
import mHeader from "@/components/mHeader/index.vue"
import mCountCard from "@/components/mCountCard/index.vue"
import mRadar from "@/components/mRadar/index.vue"
import OnlineTrend from "./components/OnlineTrend.vue"
import DeviceTypePie from "./components/DeviceTypePie.vue"
import BodyModel from "./components/BodyModel.vue"
import WarningTypePie from "./components/WarningTypePie.vue"
import WarningScrollList from "./components/WarningScrollList.vue"
import DeviceScrollList from "./components/DeviceScrollList.vue"
import BathroomScene from "./usecase/BathroomScene.vue"
import BedroomScene from "./usecase/BedroomScene.vue"
import KitchenScene from "./usecase/KitchenScene.vue"
import Sample2Scene from "./usecase/Sample2Scene.vue"
import Sample3Scene from "./usecase/Sample3Scene.vue"
import Sample4Scene from "./usecase/Sample4Scene.vue"
// 工具 & 数据
import { overviewData } from "./mockData.js"
import { Assets } from "./asset/assets.js"
import emitter from "@/utils/emitter"
import gsap from "gsap"
import autofit from "autofit.js"


const assets = shallowRef(null)
const mapSceneRef = ref(null)
const bathroomSceneRef = ref(null)
const bedroomSceneRef = ref(null)
const kitchenSceneRef = ref(null)
const sample2SceneRef = ref(null)
const sample3SceneRef = ref(null)
const sample4SceneRef = ref(null)
const currentDate = ref("")
const currentTime = ref("")
const currentScene = ref("monitor") // 当前场景：monitor | usage | bedroom

// 场景配置表：新增场景只需在这里加一条
const sceneConfig = {
  monitor: { showMap: true, showRadar: true, interactive: false },
  bathroom: { showMap: false, showRadar: false, interactive: true },
  bedroom: { showMap: false, showRadar: false, interactive: true },
  kitchen: { showMap: false, showRadar: false, interactive: true },
  sample2: { showMap: false, showRadar: false, interactive: true },
  sample3: { showMap: false, showRadar: false, interactive: true },
  sample4: { showMap: false, showRadar: false, interactive: true },
}
let dateTimer = null

// 全局响应式状态：loading 进度、hover 开关、顶部统计卡片数据
const state = reactive({
  progress: 0,
  hoverEnabled: false,
  loaded: true,
  totalView: [
    {
      icon: "xiaoshoujine",
      zh: "设备总数",
      en: "Total Devices",
      value: overviewData.totalDevices,
      unit: "台",
    },
    {
      icon: "zongxiaoliang",
      zh: "在线设备",
      en: "Online Devices",
      value: overviewData.onlineDevices,
      unit: "台",
    },
  ],
})

// 实时更新右上角日期时间
function updateDateTime() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  const h = String(now.getHours()).padStart(2, '0')
  const min = String(now.getMinutes()).padStart(2, '0')
  const s = String(now.getSeconds()).padStart(2, '0')
  currentDate.value = `${y}-${m}-${d}`
  currentTime.value = `${h}:${min}:${s}`
}

// 页面挂载：初始化时间、屏幕适配、资源加载、地图播放
onMounted(() => {
  updateDateTime()
  dateTimer = setInterval(updateDateTime, 1000)
  emitter.$on("mapPlayComplete", handleMapPlayComplete)
  autofit.init({
    dh: 1080,
    dw: 1920,
    el: "#large-screen",
    resize: true,
  })
  initAssets(async () => {
    mapSceneRef.value.load(assets.value)
    await hideLoading()
    mapSceneRef.value.play()
  })
})

// 页面销毁：清理定时器和事件监听
onBeforeUnmount(() => {
  clearInterval(dateTimer)
  emitter.$off("mapPlayComplete", handleMapPlayComplete)
})

// 初始化 3D 资源加载器，监听加载进度和完成回调
function initAssets(onLoadCallback) {
  assets.value = new Assets()
  let params = { progress: 0 }
  assets.value.instance.on("onProgress", (path, itemsLoaded, itemsTotal) => {
    let p = Math.floor((itemsLoaded / itemsTotal) * 100)
    gsap.to(params, {
      progress: p,
      onUpdate: () => {
        state.progress = Math.floor(params.progress)
      },
    })
  })
  assets.value.instance.on("onLoad", () => {
    onLoadCallback && onLoadCallback()
  })
}

// 资源加载完成后，播放 loading 消失动画
async function hideLoading() {
  return new Promise((resolve) => {
    let tl = gsap.timeline()
    tl.to(".loading-text span", {
      y: "200%",
      opacity: 0,
      ease: "power4.inOut",
      duration: 2,
      stagger: 0.2,
    })
    tl.to(".loading-progress", { opacity: 0, ease: "power4.inOut", duration: 2 }, "<")
    tl.to(
      ".loading",
      {
        opacity: 0,
        ease: "power4.inOut",
        onComplete: () => {
          resolve()
        },
      },
      "-=1"
    )
  })
}

// 地图入场动画完毕后，依次入场：header → 雷达 → 左右卡片 → 统计卡片，最后启用 hover
function handleMapPlayComplete() {
  let tl = gsap.timeline({ paused: false })
  let leftCards = gsap.utils.toArray(".left-card")
  let rightCards = gsap.utils.toArray(".right-card")
  let countCards = gsap.utils.toArray(".count-card")
  tl.addLabel("start", 0.5)
  tl.addLabel("card", 1)
  tl.addLabel("countCard", 3)
  tl.to(".m-header", { y: 0, opacity: 1, duration: 1.5, ease: "power4.out" }, "start")
  tl.to(".bottom-radar", { y: 0, opacity: 1, duration: 1.5, ease: "power4.out" }, "start")
  tl.to(leftCards, { x: 0, opacity: 1, stagger: 0.2, duration: 1.5, ease: "power4.out" }, "card")
  tl.to(rightCards, { x: 0, opacity: 1, stagger: 0.2, duration: 1.5, ease: "power4.out" }, "card")
  tl.to(countCards, { y: 0, opacity: 1, stagger: 0.2, duration: 1.5, ease: "power4.out" }, "card")
  tl.to(".bottom-tray", { y: 0, opacity: 1, duration: 1.5, ease: "power4.out" })
  tl.call(() => {
    state.hoverEnabled = true
    state.loaded = true
  })
}

// 场景切换：配置驱动，新增场景无需改此函数
const sceneRefs = { monitor: mapSceneRef, bathroom: bathroomSceneRef, bedroom: bedroomSceneRef, kitchen: kitchenSceneRef, sample2: sample2SceneRef, sample3: sample3SceneRef, sample4: sample4SceneRef }

async function switchScene(scene) {
  if (!state.loaded || currentScene.value === scene) return
  const mapEl = document.querySelector(".map")
  const to = sceneConfig[scene]

  // 淡出当前子场景
  gsap.to(".usage-scene", { opacity: 0, duration: 0.4, ease: "power2.inOut" })
  // 地图/雷达过渡
  gsap.to(mapEl, { opacity: to.showMap ? 1 : 0, duration: 0.6, ease: "power2.inOut" })
  gsap.to(".bottom-radar", {
    opacity: to.showRadar ? 1 : 0,
    duration: 0.4,
    ease: "power2.inOut",
    onComplete: async () => {
      currentScene.value = scene
      await nextTick()
      const targetRef = sceneRefs[scene]?.value
      if (targetRef) {
        targetRef.load?.()
        targetRef.play?.()
      }
    },
  })
}
</script>

<style lang="scss">
@import "~@/assets/style/home.scss";
.m-header-date {
  span {
    padding-right: 10px;
    color: #c4f3fe;
    font-size: 14px;
  }
}

/* 增加左右容器的边距 */
.left-wrap {
  left: 80px !important;
}
.right-wrap {
  right: 80px !important;
}

/* 调整组件间距 - 增加间距避免标题覆盖 */
.left-wrap-3d .left-card,
.left-wrap-3d .right-card {
  margin-bottom: 35px !important;
}

.right-wrap-3d .right-card,
.right-wrap-3d .left-card {
  margin-bottom: 35px !important;
}

.bottom-radar {
  position: absolute;
  right: 500px;
  bottom: 100px;
  z-index: 3;
}


/* Hover效果 - 卡片放大缩小 */
.left-card,
.right-card,
.count-card {
  transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.4s ease, box-shadow 0.4s ease, filter 0.4s ease;
  transform-origin: center center;
  will-change: transform;
  /* 默认放大到1.2倍 */
  transform: scale(1.2) !important;
}

/* 只在hover-enabled时启用hover效果 */
.cards-container.hover-enabled:hover .left-card:not(:hover),
.cards-container.hover-enabled:hover .right-card:not(:hover),
.cards-container.hover-enabled:hover .count-card:not(:hover) {
  transform: scale(1.12) !important;
  opacity: 0.75 !important;
  filter: brightness(0.7) grayscale(0.3);
}

.cards-container.hover-enabled .left-card:hover,
.cards-container.hover-enabled .right-card:hover,
.cards-container.hover-enabled .count-card:hover {
  transform: scale(1.32) !important;
  opacity: 1 !important;
  z-index: 10;
  box-shadow: 0 12px 40px rgba(6, 182, 212, 0.4), 0 0 60px rgba(6, 182, 212, 0.2) !important;
  filter: brightness(1.1) saturate(1.2);
}

/* 初始化动画开始位置 */
.m-header {
  transform: translateY(-100%);
  opacity: 0;
  position: relative;
  z-index: 5;
}
.count-card {
  transform: translateY(150%);
  opacity: 0;
}
.left-card {
  transform: translateX(-150%);
  opacity: 0;
}
.right-card {
  transform: translateX(150%);
  opacity: 0;
}
.bottom-radar {
  transform: translateY(100%);
  opacity: 0;
}
/* .bottom-tray {
  transform: translateY(100%);
  opacity: 0;
} */

.usage-placeholder {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: rgba(196, 243, 254, 0.3);
  font-size: 36px;
  letter-spacing: 8px;
  pointer-events: none;
}

.usage-scene {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
}
.usage-scene.scene-interactive {
  pointer-events: all;
}

/* 地图淡入淡出 */
.map {
  transition: opacity 0.3s ease;
}

/* 底部导航栏始终可点击 */
.bottom-tray {
  pointer-events: all !important;
  .bottom-menu-item {
    pointer-events: all !important;
    /* 基础放大 */
    width: 140px !important;
    height: 44px !important;
    font-size: 18px !important;
    line-height: 42px !important;
    transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease;
    span {
      width: 140px !important;
      height: 44px !important;
    }
    /* 默认缩小 */
    transform: scale(0.85);
    opacity: 0.7;
  }
  /* 选中放大 */
  .bottom-menu-item.is-active {
    transform: scale(1.15);
    opacity: 1;
  }
}
</style>
