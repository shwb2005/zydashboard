<template>
  <div class="sample4-scene">
    <canvas ref="canvasRef" class="sample4-canvas"></canvas>
  </div>
</template>
<script setup>
import { onBeforeUnmount, shallowRef, ref } from "vue"
import { Sample4 } from "./sample4.js"

const canvasRef = ref(null)
const sample4Instance = shallowRef(null)

onBeforeUnmount(() => {
  sample4Instance.value && sample4Instance.value.destroy()
})

function load() {
  sample4Instance.value = new Sample4(canvasRef.value)
  sample4Instance.value.time.pause()
}

function play() {
  if (sample4Instance.value) {
    sample4Instance.value.play()
    requestAnimationFrame(() => {
      canvasRef.value.classList.add("visible")
    })
  }
}

defineExpose({ load, play })
</script>
<style lang="scss" scoped>
.sample4-scene {
  position: absolute;
  inset: 0;
  z-index: 2;
}
.sample4-canvas {
  width: 100%;
  height: 100%;
  display: block;
  opacity: 0;
  transition: opacity 1.5s ease-out;
}
.sample4-canvas.visible {
  opacity: 1;
}
</style>
