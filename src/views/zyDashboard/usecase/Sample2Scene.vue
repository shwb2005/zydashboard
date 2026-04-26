<template>
  <div class="sample2-scene">
    <canvas ref="canvasRef" class="sample2-canvas"></canvas>
  </div>
</template>
<script setup>
import { onBeforeUnmount, shallowRef, ref } from "vue"
import { Sample2 } from "./sample2.js"

const canvasRef = ref(null)
const sample2Instance = shallowRef(null)

onBeforeUnmount(() => {
  sample2Instance.value && sample2Instance.value.destroy()
})

function load() {
  sample2Instance.value = new Sample2(canvasRef.value)
  sample2Instance.value.time.pause()
}

function play() {
  if (sample2Instance.value) {
    sample2Instance.value.play()
    requestAnimationFrame(() => {
      canvasRef.value.classList.add("visible")
    })
  }
}

defineExpose({ load, play })
</script>
<style lang="scss" scoped>
.sample2-scene {
  position: absolute;
  inset: 0;
  z-index: 2;
}
.sample2-canvas {
  width: 100%;
  height: 100%;
  display: block;
  opacity: 0;
  transition: opacity 1.5s ease-out;
}
.sample2-canvas.visible {
  opacity: 1;
}
</style>
