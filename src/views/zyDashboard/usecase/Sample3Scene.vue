<template>
  <div class="sample3-scene">
    <canvas ref="canvasRef" class="sample3-canvas"></canvas>
  </div>
</template>
<script setup>
import { onBeforeUnmount, shallowRef, ref } from "vue"
import { Sample3 } from "./sample3.js"

const canvasRef = ref(null)
const sample3Instance = shallowRef(null)

onBeforeUnmount(() => {
  sample3Instance.value && sample3Instance.value.destroy()
})

function load() {
  sample3Instance.value = new Sample3(canvasRef.value)
  sample3Instance.value.time.pause()
}

function play() {
  if (sample3Instance.value) {
    sample3Instance.value.play()
    requestAnimationFrame(() => {
      canvasRef.value.classList.add("visible")
    })
  }
}

defineExpose({ load, play })
</script>
<style lang="scss" scoped>
.sample3-scene {
  position: absolute;
  inset: 0;
  z-index: 2;
}
.sample3-canvas {
  width: 100%;
  height: 100%;
  display: block;
  opacity: 0;
  transition: opacity 1.5s ease-out;
}
.sample3-canvas.visible {
  opacity: 1;
}
</style>
