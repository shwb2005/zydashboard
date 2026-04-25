<template>
  <div class="left-card device-type-scale">
    <m-card title="设备概况" width="400" height="350">
      <div class="device-type-container">
        <div class="scroll-body">
          <div class="scroll-wrap">
            <div
              v-for="(item, index) in doubleList"
              :key="index"
              class="device-item"
              @mouseenter="onItemEnter($event, item)"
              @mouseleave="onItemLeave"
            >
              <div class="device-icon-wrapper">
                <m-device-icon :type="item.type" :size="65" />
              </div>
              <div class="device-info">
                <div class="device-name">{{ item.name }}</div>
                <div class="device-count">{{ item.value }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </m-card>
    <!-- 悬停弹窗 -->
    <teleport to="body">
      <transition name="popup-fade">
        <div
          v-if="popup.visible"
          class="device-popup"
          :style="{ top: popup.y + 'px', left: popup.x + 'px' }"
          @mouseenter="onPopupEnter"
          @mouseleave="onPopupLeave"
        >
          <div class="popup-header">
            <span class="popup-title">{{ popup.item?.name }}</span>
            <span class="popup-badge">{{ popup.item?.value }} 台</span>
          </div>
          <div class="popup-body">
            <slot name="popup-content"></slot>
          </div>
        </div>
      </transition>
    </teleport>
  </div>
</template>
<script setup>
import { computed, reactive } from "vue"
import mCard from "@/components/mCard/index.vue"
import mDeviceIcon from "@/components/mDeviceIcon/index.vue"
import { deviceTypeData } from "../mockData"
import emitter from "@/utils/emitter"

const props = defineProps({
  hoverEnabled: Boolean,
})

const doubleList = computed(() => [...deviceTypeData, ...deviceTypeData])

const popup = reactive({
  visible: false,
  item: null,
  x: 0,
  y: 0,
})

let hoverTimer = null
let keepAlive = false

function onItemEnter(event, item) {
  if (!props.hoverEnabled) return
  hoverTimer && clearTimeout(hoverTimer)
  keepAlive = false
  if (item.type === 'sleep' || item.type === 'sleepRadar' || item.type === 'radar') emitter.$emit("deviceHover", item.type)
  // 在同步阶段记录位置，setTimeout 里 currentTarget 为 null
  const rect = event.currentTarget.getBoundingClientRect()
  hoverTimer = setTimeout(() => {
    popup.item = item
    const popW = 260
    popup.x = rect.right + 12
    popup.y = rect.top
    if (popup.x + popW > window.innerWidth) {
      popup.x = rect.left - popW - 12
    }
    popup.visible = true
  }, 500)
}

function onItemLeave() {
  hoverTimer && clearTimeout(hoverTimer)
  emitter.$emit("deviceHover", false)
  setTimeout(() => {
    if (!keepAlive) popup.visible = false
  }, 150)
}

function onPopupEnter() {
  keepAlive = true
}

function onPopupLeave() {
  keepAlive = false
  popup.visible = false
}
</script>
<style lang="scss" scoped>
.device-type-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 0 6px 0 6px;
  box-sizing: border-box;

  .scroll-body {
    flex: 1;
    overflow: hidden;
    width: 100%;

    .scroll-wrap {
      display: grid;
      grid-template-columns: 1fr;
      gap: 12px;
      width: calc(100% - 6px);
      padding: 20px 6px 20px 10px;
      animation: scrollUp 25s linear infinite;
      box-sizing: border-box;
    }

    &:hover .scroll-wrap {
      animation-play-state: paused;
    }
  }

  .device-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px 16px;
    border-radius: 6px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    transition: all 0.3s ease;

    &:hover {
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(48, 220, 255, 0.3);
      transform: translateY(-2px);
    }
  }

  .device-info {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .device-name {
    flex: 1;
    min-width: 0;
    font-size: 18px;
    color: rgba(255,255,255,.75);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    line-height: 1.3;
    margin-bottom: 0;
  }

  .device-count {
    flex-shrink: 0;
    font-size: 16px;
    color: #FFFFFF;
    font-weight: 700;
    letter-spacing: .5px;
    text-align: right;
  }
}

@keyframes scrollUp {
  0% {
    transform: translateY(0);
  }
  100% {
    transform: translateY(-50%);
  }
}
</style>

<style lang="scss">
/* 弹窗样式 - 不加 scoped，teleport 到 body */
.device-popup {
  position: fixed;
  z-index: 9999;
  width: 260px;
  background: linear-gradient(135deg, rgba(8, 30, 50, 0.96), rgba(4, 18, 35, 0.98));
  border: 1px solid rgba(48, 220, 255, 0.35);
  border-radius: 8px;
  padding: 16px;
  color: #c4f3fe;
  font-size: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.6), 0 0 20px rgba(48, 220, 255, 0.15), inset 0 1px 0 rgba(48, 220, 255, 0.1);
  pointer-events: auto;
  backdrop-filter: blur(12px);

  .popup-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 10px;
    border-bottom: 1px solid rgba(48, 220, 255, 0.2);
    margin-bottom: 10px;

    .popup-title {
      font-size: 14px;
      font-weight: 600;
      color: #30DCFF;
    }

    .popup-badge {
      font-size: 11px;
      padding: 2px 10px;
      background: rgba(48, 220, 255, 0.1);
      border: 1px solid rgba(48, 220, 255, 0.25);
      border-radius: 10px;
      color: #7eeaff;
    }
  }

  .popup-body {
    min-height: 40px;
  }
}

.popup-fade-enter-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.popup-fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.popup-fade-enter-from {
  opacity: 0;
  transform: translateX(10px);
}
.popup-fade-leave-to {
  opacity: 0;
  transform: translateX(10px);
}
</style>
