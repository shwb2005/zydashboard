<template>
  <div class="room-scene">
    <canvas ref="canvasRef" class="room-canvas"></canvas>
  </div>
</template>
<script setup>
import { onBeforeUnmount, shallowRef, ref } from "vue"
import { Room } from "./room.js"

const canvasRef = ref(null)
const roomInstance = shallowRef(null)

onBeforeUnmount(() => {
  roomInstance.value && roomInstance.value.destroy()
})

function load() {
  roomInstance.value = new Room(canvasRef.value)
  roomInstance.value.time.pause()
}

function play() {
  if (roomInstance.value) {
    roomInstance.value.play()
    requestAnimationFrame(() => {
      canvasRef.value.classList.add("visible")
    })
  }
}

defineExpose({ load, play })
</script>
<style lang="scss" scoped>
.room-scene {
  position: absolute;
  inset: 0;
  z-index: 2;
}
.room-canvas {
  width: 100%;
  height: 100%;
  display: block;
  opacity: 0;
  transition: opacity 1.5s ease-out;
}
.room-canvas.visible {
  opacity: 1;
}
</style>
