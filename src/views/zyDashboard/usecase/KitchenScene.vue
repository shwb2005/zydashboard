<template>
  <div class="kitchen-scene">
    <canvas ref="canvasRef" class="kitchen-canvas"></canvas>
  </div>
</template>
<script setup>
import { onBeforeUnmount, shallowRef, ref } from "vue"
import { Kitchen } from "./kitchen.js"

const canvasRef = ref(null)
const kitchenInstance = shallowRef(null)

onBeforeUnmount(() => {
  kitchenInstance.value && kitchenInstance.value.destroy()
})

function load() {
  kitchenInstance.value = new Kitchen(canvasRef.value)
}

function play() {
  if (kitchenInstance.value) {
    kitchenInstance.value.play()
    requestAnimationFrame(() => {
      canvasRef.value.classList.add("visible")
    })
  }
}

defineExpose({ load, play })
</script>
<style lang="scss" scoped>
.kitchen-scene {
  position: absolute;
  inset: 0;
  z-index: 2;
  overflow: hidden;
}
.kitchen-canvas {
  width: 100%;
  height: 100%;
  display: block;
  opacity: 0;
  transition: opacity 1.5s ease-out;
}
.kitchen-canvas.visible {
  opacity: 1;
}


</style>
