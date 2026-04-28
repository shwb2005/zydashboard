<template>
  <div class="right-card" style="pointer-events: auto;">
    <m-card title="告警与设备动态" width="398" height="280">
      <div class="alert-device-container" ref="containerRef">
        <!-- Tab切换 -->
        <div class="tab-header">
          <div
            class="tab-item"
            :class="{ active: activeTab === 'alert' }"
            @click="activeTab = 'alert'"
          >
            <span class="tab-dot" :class="{ 'dot-active': activeTab === 'alert' }"></span>
            实时告警
          </div>
          <div
            class="tab-item"
            :class="{ active: activeTab === 'device' }"
            @click="activeTab = 'device'"
          >
            <span class="tab-dot" :class="{ 'dot-active': activeTab === 'device' }"></span>
            设备列表
          </div>
        </div>

        <!-- 实时告警表格 -->
        <div v-show="activeTab === 'alert'" class="table-container">
          <div class="table-header">
            <span class="th" style="width: 50px">时间</span>
            <span class="th" style="width: 70px">类型</span>
            <span class="th" style="width: 80px">设备ID</span>
            <span class="th" style="flex: 1">区域</span>
            <span class="th" style="width: 50px">级别</span>
          </div>
          <div class="table-body" @mouseenter="alertPause=true" @mouseleave="alertPause=false; hoverItem=null">
            <div class="scroll-inner" :class="{ scrolling: !alertPause }" :style="{ animationDuration: alertList.length * 3 + 's' }">
              <div
                v-for="(item, idx) in [...alertList, ...alertList]"
                :key="idx"
                class="table-row"
                :class="{ 'even-row': idx % 2 === 1 }"
                @mouseenter="hoverItem = item"
                @mouseleave="hoverItem = null"
              >
                <span class="td" style="width: 50px">{{ item.time }}</span>
                <span class="td" style="width: 70px">
                  <span class="type-dot" :style="{ backgroundColor: item.color }"></span>
                  {{ item.type }}
                </span>
                <span class="td" style="width: 80px" :title="item.device">{{ item.device }}</span>
                <span class="td" style="flex: 1" :title="item.area">{{ item.area }}</span>
                <span class="td" style="width: 50px">
                  <span class="level-tag" :class="'level-' + item.levelClass">{{ item.level }}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- 设备列表表格 -->
        <div v-show="activeTab === 'device'" class="table-container">
          <div class="table-header">
            <span class="th" style="width: 60px">设备号</span>
            <span class="th" style="width: 70px">名称</span>
            <span class="th" style="width: 50px">类型</span>
            <span class="th" style="width: 50px">状态</span>
            <span class="th" style="flex: 1">区域</span>
            <span class="th" style="width: 50px">使用者</span>
          </div>
          <div class="table-body" @mouseenter="devicePause=true" @mouseleave="devicePause=false">
            <div class="scroll-inner" :class="{ scrolling: !devicePause }" :style="{ animationDuration: deviceList.length * 3 + 's' }">
              <div
                v-for="(item, idx) in [...deviceList, ...deviceList]"
                :key="idx"
                class="table-row"
                :class="{ 'even-row': idx % 2 === 1 }"
              >
                <span class="td" style="width: 60px" :title="item.id">{{ item.id }}</span>
                <span class="td" style="width: 70px" :title="item.name">{{ item.name }}</span>
                <span class="td" style="width: 50px">{{ item.type }}</span>
                <span class="td" style="width: 50px">
                  <span class="status-dot" :class="'status-' + item.statusClass"></span>
                  {{ item.status }}
                </span>
                <span class="td" style="flex: 1" :title="item.area">{{ item.area }}</span>
                <span class="td" style="width: 50px">{{ item.user }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 悬浮弹窗（渲染在最外层，不受 overflow 裁剪） -->
        <Teleport to="body">
          <div
            v-if="hoverItem && popupStyle"
            class="hover-popup"
            :style="{ ...popupStyle, borderColor: hoverItem.color }"
            @mouseleave="hoverItem = null"
          >
            <div class="popup-stripe" :style="{ background: `repeating-linear-gradient(135deg, ${hoverItem.color}, ${hoverItem.color} 4px, rgba(255,255,255,0.15) 4px, rgba(255,255,255,0.15) 8px)` }"></div>
            <div class="popup-body">
              <div class="popup-avatar">
                <img :src="'https://api.dicebear.com/7.x/avataaars/svg?seed=' + hoverItem.device" alt="" />
              </div>
              <div class="popup-info">
                <div class="popup-row">
                  <span class="popup-name">{{ hoverItem.detail.name }}</span>
                  <span class="popup-age">{{ hoverItem.detail.age }}岁</span>
                </div>
                <div class="popup-row">
                  <span class="popup-gender">{{ hoverItem.detail.gender }}</span>
                  <span class="popup-ethnic">{{ hoverItem.detail.ethnic }}</span>
                </div>
                <div class="popup-row popup-tags">
                  <span class="popup-tag tag-severe">{{ hoverItem.detail.severe }}</span>
                  <span class="popup-tag tag-care">{{ hoverItem.detail.care }}</span>
                </div>
                <div class="popup-row popup-vital">
                  <span class="vital-icon" style="color: #ff4d4f">&#9829;</span>
                  <span>心率 {{ hoverItem.detail.heartRate }}</span>
                  <span class="vital-divider">|</span>
                  <span class="vital-icon" style="color: #52c41a">&#9728;</span>
                  <span>呼吸率 {{ hoverItem.detail.breathRate }}</span>
                </div>
              </div>
            </div>
          </div>
        </Teleport>
      </div>
    </m-card>
  </div>
</template>

<script setup>
import { ref, computed } from "vue"
import mCard from "@/components/mCard/index.vue"
import { warningListData, deviceListData } from "../mockData.js"

const activeTab = ref('alert')
const alertPause = ref(false)
const devicePause = ref(false)
const hoverItem = ref(null)
const containerRef = ref(null)

const props = defineProps({
  hoverEnabled: { type: Boolean, default: false }
})

const popupStyle = computed(() => {
  if (!props.hoverEnabled || !hoverItem.value || !containerRef.value) return null
  const rect = containerRef.value.getBoundingClientRect()
  return {
    position: 'fixed',
    left: (rect.left - 248) + 'px',
    top: (rect.top + 20) + 'px',
    zIndex: 9999,
  }
})

const alertColors = {
  '设备离线': '#ff4d4f',
  '电量不足': '#faad14',
  '信号异常': '#1890ff',
  '心率异常': '#ff7a45',
  '跌倒告警': '#f5222d',
}

const alertDetails = [
  { name: '刘得化', age: 65, gender: '♂ 男', ethnic: '蒙古族', severe: '重度失能', care: '特级护理', heartRate: 73, breathRate: 15 },
  { name: '张三丰', age: 78, gender: '♂ 男', ethnic: '汉族', severe: '中度失能', care: '一级护理', heartRate: 68, breathRate: 18 },
  { name: '李秀英', age: 72, gender: '♀ 女', ethnic: '汉族', severe: '轻度失能', care: '二级护理', heartRate: 82, breathRate: 20 },
  { name: '王小明', age: 58, gender: '♂ 男', ethnic: '回族', severe: '重度失能', care: '特级护理', heartRate: 105, breathRate: 22 },
  { name: '陈大妈', age: 81, gender: '♀ 女', ethnic: '汉族', severe: '中度失能', care: '一级护理', heartRate: 91, breathRate: 17 },
  { name: '赵大爷', age: 70, gender: '♂ 男', ethnic: '汉族', severe: '轻度失能', care: '二级护理', heartRate: 76, breathRate: 16 },
  { name: '孙婆婆', age: 85, gender: '♀ 女', ethnic: '满族', severe: '重度失能', care: '特级护理', heartRate: 88, breathRate: 21 },
  { name: '周阿婆', age: 67, gender: '♀ 女', ethnic: '汉族', severe: '中度失能', care: '一级护理', heartRate: 70, breathRate: 19 },
]

const alertList = computed(() =>
  warningListData.slice(0, 8).map((item, i) => ({
    ...item,
    levelClass: item.level === '紧急' ? 'urgent' : item.level === '高' ? 'high' : item.level === '中' ? 'mid' : 'low',
    color: alertColors[item.type] || '#999',
    detail: alertDetails[i],
  }))
)

const deviceList = computed(() =>
  deviceListData.slice(0, 8).map(item => ({
    ...item,
    statusClass: item.status === '在线' ? 'online' : item.status === '离线' ? 'offline' : 'alert',
  }))
)
</script>

<style lang="scss" scoped>
.alert-device-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 8px 12px;
  box-sizing: border-box;
  pointer-events: auto;
}

.tab-header {
  display: flex;
  gap: 20px;
  margin-bottom: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding-bottom: 8px;
}

.tab-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: all 0.3s;
  padding: 4px 8px;
  border-radius: 4px;

  &:hover {
    color: rgba(255, 255, 255, 0.8);
    background: rgba(255, 255, 255, 0.05);
  }

  &.active {
    color: #00d4ff;
    background: rgba(0, 212, 255, 0.1);
  }
}

.tab-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);

  &.dot-active {
    background: #00d4ff;
    box-shadow: 0 0 8px #00d4ff;
  }
}

.table-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.table-header {
  display: flex;
  align-items: center;
  height: 32px;
  background: rgba(0, 212, 255, 0.1);
  border-radius: 4px;
  font-size: 11px;
  color: #00d4ff;
  font-weight: 600;
  padding: 0 8px;
  flex-shrink: 0;
}

.th {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.table-body {
  flex: 1;
  overflow: hidden;
  margin-top: 4px;
}

.scroll-inner {
  &.scrolling {
    animation: scrollUp linear infinite;
  }
}

@keyframes scrollUp {
  0% { transform: translateY(0); }
  100% { transform: translateY(-50%); }
}

.table-row {
  display: flex;
  align-items: center;
  height: 40px;
  padding: 0 8px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.85);
  transition: background 0.3s;
  cursor: pointer;

  &.even-row {
    background: rgba(255, 255, 255, 0.02);
  }

  &:hover {
    background: rgba(0, 212, 255, 0.1);
  }
}

.td {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 4px;
}

.type-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}

.level-tag {
  display: inline-block;
  padding: 2px 6px;
  border-radius: 3px;
  font-size: 10px;
  font-weight: 500;

  &.level-urgent {
    background: rgba(245, 34, 45, 0.2);
    color: #f5222d;
    border: 1px solid rgba(245, 34, 45, 0.3);
  }

  &.level-high {
    background: rgba(255, 77, 79, 0.2);
    color: #ff4d4f;
    border: 1px solid rgba(255, 77, 79, 0.3);
  }

  &.level-mid {
    background: rgba(250, 173, 20, 0.2);
    color: #faad14;
    border: 1px solid rgba(250, 173, 20, 0.3);
  }

  &.level-low {
    background: rgba(24, 144, 255, 0.2);
    color: #1890ff;
    border: 1px solid rgba(24, 144, 255, 0.3);
  }
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;

  &.status-online {
    background: #52c41a;
    box-shadow: 0 0 4px #52c41a;
  }

  &.status-offline {
    background: rgba(255, 255, 255, 0.3);
  }

  &.status-alert {
    background: #faad14;
    box-shadow: 0 0 4px #faad14;
  }
}
</style>

<style lang="scss">
/* 弹窗样式不使用 scoped，因为是 Teleport 到 body */
.hover-popup {
  width: 240px;
  background: linear-gradient(135deg, rgba(30, 0, 0, 0.95), rgba(40, 10, 10, 0.95));
  border: 1px solid;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  animation: popupIn 0.2s ease-out;
  pointer-events: auto;
}

@keyframes popupIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}

.popup-stripe {
  height: 4px;
  width: 100%;
}

.popup-body {
  display: flex;
  gap: 12px;
  padding: 12px;
}

.popup-avatar {
  width: 60px;
  height: 60px;
  border-radius: 6px;
  overflow: hidden;
  flex-shrink: 0;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.15);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.popup-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.popup-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.85);
}

.popup-name {
  font-size: 16px;
  font-weight: bold;
  color: #fff;
}

.popup-age {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
}

.popup-ethnic {
  color: rgba(255, 255, 255, 0.6);
  font-size: 11px;
}

.popup-tags {
  gap: 4px;
  margin-top: 2px;
}

.popup-tag {
  display: inline-block;
  padding: 1px 6px;
  border-radius: 3px;
  font-size: 10px;
  font-weight: 500;

  &.tag-severe {
    background: rgba(255, 77, 79, 0.25);
    color: #ff4d4f;
    border: 1px solid rgba(255, 77, 79, 0.4);
  }

  &.tag-care {
    background: rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.7);
    border: 1px solid rgba(255, 255, 255, 0.15);
  }
}

.popup-vital {
  margin-top: 2px;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.7);
}

.vital-icon {
  font-size: 12px;
}

.vital-divider {
  color: rgba(255, 255, 255, 0.2);
  margin: 0 2px;
}
</style>
