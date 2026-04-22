<template>
  <div class="right-card">
    <m-card title="设备列表" width="398" height="200">
      <div class="device-scroll-list">
        <div class="scroll-header">
          <span class="col col-id">设备号</span>
          <span class="col col-name">名称</span>
          <span class="col col-type">类型</span>
          <span class="col col-status">状态</span>
          <span class="col col-area">区域</span>
          <span class="col col-user">使用者</span>
        </div>
        <div class="scroll-body">
          <div class="scroll-wrap">
            <div
              class="scroll-item"
              v-for="(item, idx) in doubleList"
              :key="idx"
              :class="{ 'even-row': idx % 2 === 0 }"
            >
              <span class="col col-id" :title="item.id">{{ item.id }}</span>
              <span class="col col-name" :title="item.name">{{ item.name }}</span>
              <span class="col col-type">{{ item.type }}</span>
              <span class="col col-status">
                <span class="status-badge" :class="'status-' + item.statusClass">{{ item.status }}</span>
              </span>
              <span class="col col-area" :title="item.area">{{ item.area }}</span>
              <span class="col col-user">{{ item.user }}</span>
            </div>
          </div>
        </div>
      </div>
    </m-card>
  </div>
</template>
<script setup>
import { computed } from "vue"
import mCard from "@/components/mCard/index.vue"
import { deviceListData } from "../mockData.js"

const listData = computed(() =>
  deviceListData.map(item => ({
    ...item,
    statusClass: item.status === '在线' ? 'online' : item.status === '离线' ? 'offline' : 'alert',
  }))
)
const doubleList = computed(() => [...listData.value, ...listData.value])
</script>
<style lang="scss" scoped>
.device-scroll-list {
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

.col-id {
  width: 62px;
  flex-shrink: 0;
}

.col-name {
  width: 54px;
  flex-shrink: 0;
}

.col-type {
  width: 50px;
  flex-shrink: 0;
}

.col-status {
  width: 38px;
  flex-shrink: 0;
  text-align: center;
}

.col-area {
  flex: 1;
  min-width: 0;
}

.col-user {
  width: 32px;
  flex-shrink: 0;
  text-align: center;
}

.status-badge {
  display: inline-block;
  padding: 0 4px;
  border-radius: 2px;
  font-size: 10px;
  line-height: 18px;
}

.status-online {
  background: rgba(25, 255, 198, 0.15);
  color: #19FFC6;
  border: 1px solid rgba(25, 255, 198, 0.4);
}

.status-offline {
  background: rgba(139, 158, 164, 0.15);
  color: #8B9EA4;
  border: 1px solid rgba(139, 158, 164, 0.4);
}

.status-alert {
  background: rgba(255, 59, 48, 0.15);
  color: #FF3B30;
  border: 1px solid rgba(255, 59, 48, 0.4);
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
