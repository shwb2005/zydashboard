<template>
  <div class="right-card">
    <m-card title="实时告警" width="398" height="200">
      <div class="warning-scroll-list">
        <div class="scroll-header">
          <span class="col col-time">时间</span>
          <span class="col col-type">类型</span>
          <span class="col col-device">设备ID</span>
          <span class="col col-area">区域</span>
          <span class="col col-level">级别</span>
        </div>
        <div class="scroll-body">
          <div class="scroll-wrap">
            <div
              class="scroll-item"
              v-for="(item, idx) in doubleList"
              :key="idx"
              :class="{ 'even-row': idx % 2 === 0 }"
              @mouseenter="onItemEnter(item, $event)"
              @mouseleave="onItemLeave"
            >
              <span class="col col-time">{{ item.time }}</span>
              <span class="col col-type">{{ item.type }}</span>
              <span class="col col-device" :title="item.device">{{ item.device }}</span>
              <span class="col col-area" :title="item.area">{{ item.area }}</span>
              <span class="col col-level">
                <span class="level-badge" :class="'level-' + item.levelClass">{{ item.level }}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </m-card>
    <Teleport to="body">
      <Transition name="popup-fade">
        <div
          v-if="hoveredItem"
          class="warning-popup"
          :class="'popup-level-' + hoveredItem.levelClass"
          :style="popupStyle"
          @mouseenter="onPopupEnter"
          @mouseleave="onPopupLeave"
        >
          <div class="popup-header">
            <svg class="popup-warning-icon" viewBox="0 0 24 24" width="16" height="16">
              <path d="M12 2L1 21h22L12 2zm0 4l7.53 13H4.47L12 6z" fill="currentColor"/>
              <path d="M11 10v4h2v-4h-2zm0 6v2h2v-2h-2z" fill="currentColor"/>
            </svg>
            <span class="popup-title">{{ hoveredItem.type }}</span>
          </div>
          <div class="popup-body">
            <div class="popup-row">
              <span class="popup-label">告警编号</span>
              <span class="popup-value">{{ hoveredItem.id }}</span>
            </div>
            <div class="popup-row">
              <span class="popup-label">设备ID</span>
              <span class="popup-value">{{ hoveredItem.device }}</span>
            </div>
            <div class="popup-row">
              <span class="popup-label">告警区域</span>
              <span class="popup-value">{{ hoveredItem.area }}</span>
            </div>
            <div class="popup-row">
              <span class="popup-label">告警时间</span>
              <span class="popup-value">{{ hoveredItem.time }}</span>
            </div>
            <div class="popup-row">
              <span class="popup-label">告警级别</span>
              <span class="popup-value">
                <span class="level-badge" :class="'level-' + hoveredItem.levelClass">{{ hoveredItem.level }}</span>
              </span>
            </div>
          </div>
          <div class="popup-corner-dots">
            <span></span><span></span><span></span>
            <span></span><span></span><span></span>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
<script setup>
import { computed, ref } from "vue"
import mCard from "@/components/mCard/index.vue"
import { warningListData } from "../mockData.js"

const props = defineProps({
  hoverEnabled: Boolean,
})

const listData = computed(() =>
  warningListData.map(item => ({
    ...item,
    levelClass: item.level === '紧急' ? 'urgent' : item.level === '高' ? 'high' : item.level === '中' ? 'mid' : 'low',
  }))
)
const doubleList = computed(() => [...listData.value, ...listData.value])

const hoveredItem = ref(null)
const popupStyle = ref({})
let hoverTimer = null
let leaveTimer = null

function onItemEnter(item, event) {
  if (!props.hoverEnabled) return
  clearTimeout(leaveTimer)
  clearTimeout(hoverTimer)
  const rect = event.currentTarget.getBoundingClientRect()
  hoverTimer = setTimeout(() => {
    hoveredItem.value = item
    popupStyle.value = {
      top: `${rect.top - 20}px`,
      left: `${rect.left - 270}px`,
    }
  }, 1000)
}

function onItemLeave() {
  clearTimeout(hoverTimer)
  leaveTimer = setTimeout(() => {
    hoveredItem.value = null
  }, 200)
}

function onPopupEnter() {
  clearTimeout(leaveTimer)
}

function onPopupLeave() {
  hoveredItem.value = null
}
</script>
<style lang="scss" scoped>
.warning-scroll-list {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  font-size: 12px;
  color: #c4f3fe;
  padding: 0 4px;
  box-sizing: border-box;

  .scroll-header {
    display: flex;
    align-items: center;
    height: 22px;
    line-height: 22px;
    padding: 0 4px;
    background: rgba(10, 40, 60, 0.8);
    border-bottom: 1px solid rgba(48, 220, 255, 0.15);
    font-weight: 600;
    font-size: 11px;
    color: #30DCFF;
    flex-shrink: 0;
  }

  .scroll-body {
    flex: 1;
    overflow: hidden;

    .scroll-wrap {
      animation: scrollUp 20s linear infinite;
    }

    &:hover .scroll-wrap {
      animation-play-state: paused;
    }
  }

  .scroll-item {
    display: flex;
    align-items: center;
    height: 24px;
    line-height: 24px;
    padding: 0 4px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.04);

    &.even-row {
      background: rgba(0, 0, 0, 0.2);
    }

    &:hover {
      background: rgba(48, 220, 255, 0.08);
    }
  }
}

.col {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 0 2px;
}

.col-time {
  width: 60px;
  flex-shrink: 0;
}

.col-type {
  width: 52px;
  flex-shrink: 0;
}

.col-device {
  flex: 1;
  min-width: 0;
}

.col-area {
  width: 76px;
  flex-shrink: 0;
}

.col-level {
  width: 38px;
  flex-shrink: 0;
  text-align: center;
}

.level-badge {
  display: inline-block;
  padding: 0 4px;
  border-radius: 2px;
  font-size: 10px;
  line-height: 18px;
}

.level-urgent {
  background: rgba(255, 59, 48, 0.2);
  color: #FF3B30;
  border: 1px solid rgba(255, 59, 48, 0.4);
}

.level-high {
  background: rgba(255, 149, 0, 0.2);
  color: #FF9500;
  border: 1px solid rgba(255, 149, 0, 0.4);
}

.level-mid {
  background: rgba(255, 204, 0, 0.2);
  color: #FFCC00;
  border: 1px solid rgba(255, 204, 0, 0.4);
}

.level-low {
  background: rgba(48, 220, 255, 0.2);
  color: #30DCFF;
  border: 1px solid rgba(48, 220, 255, 0.4);
}

@keyframes scrollUp {
  0% {
    transform: translateY(0);
  }
  100% {
    transform: translateY(-50%);
  }
}

/* ---- popup ---- */
.warning-popup {
  position: fixed;
  z-index: 9999;
  width: 256px;
  pointer-events: auto;
  background: linear-gradient(160deg, rgba(20, 8, 28, 0.95), rgba(10, 4, 16, 0.98));
  border: 1px solid rgba(255, 59, 48, 0.5);
  border-radius: 4px;
  box-shadow: 0 0 16px rgba(255, 59, 48, 0.2), inset 0 0 20px rgba(255, 59, 48, 0.04);
  overflow: hidden;
  /* clip bottom-left corner */
  clip-path: polygon(0 0, 100% 0, 100% 100%, 24px 100%, 0 calc(100% - 24px));
}

.popup-level-urgent {
  border-color: rgba(255, 59, 48, 0.6);
  box-shadow: 0 0 16px rgba(255, 59, 48, 0.25), inset 0 0 20px rgba(255, 59, 48, 0.05);
  --popup-accent: #FF3B30;
}
.popup-level-high {
  border-color: rgba(255, 149, 0, 0.6);
  box-shadow: 0 0 16px rgba(255, 149, 0, 0.25), inset 0 0 20px rgba(255, 149, 0, 0.05);
  --popup-accent: #FF9500;
}
.popup-level-mid {
  border-color: rgba(255, 204, 0, 0.6);
  box-shadow: 0 0 16px rgba(255, 204, 0, 0.25), inset 0 0 20px rgba(255, 204, 0, 0.05);
  --popup-accent: #FFCC00;
}
.popup-level-low {
  border-color: rgba(48, 220, 255, 0.6);
  box-shadow: 0 0 16px rgba(48, 220, 255, 0.25), inset 0 0 20px rgba(48, 220, 255, 0.05);
  --popup-accent: #30DCFF;
}

.popup-header {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  background: linear-gradient(90deg, rgba(var(--popup-accent-rgb, 255,59,48), 0.18), transparent 80%);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  font-size: 13px;
  font-weight: 600;
  color: var(--popup-accent, #FF3B30);
  /* diagonal texture */
  background-image: repeating-linear-gradient(
    -45deg,
    transparent,
    transparent 4px,
    rgba(255, 255, 255, 0.015) 4px,
    rgba(255, 255, 255, 0.015) 5px
  );
}

.popup-warning-icon {
  flex-shrink: 0;
}

.popup-body {
  padding: 10px 12px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.popup-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.popup-label {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.45);
  white-space: nowrap;
}

.popup-value {
  font-size: 12px;
  color: #fff;
  text-align: right;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 150px;
}

.popup-corner-dots {
  position: absolute;
  left: 4px;
  bottom: 4px;
  display: grid;
  grid-template-columns: repeat(3, 3px);
  gap: 2px;
  opacity: 0.35;

  span {
    width: 3px;
    height: 3px;
    border-radius: 50%;
    background: var(--popup-accent, #FF3B30);
  }
}

/* transition */
.popup-fade-enter-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.popup-fade-leave-active {
  transition: opacity 0.15s ease;
}
.popup-fade-enter-from {
  opacity: 0;
  transform: translateX(8px);
}
.popup-fade-leave-to {
  opacity: 0;
}
</style>
