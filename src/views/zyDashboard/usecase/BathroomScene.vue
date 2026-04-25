<template>
  <div class="bathroom-scene">
    <canvas ref="canvasRef" class="bathroom-canvas"></canvas>
  </div>
</template>
<script setup>
import { onBeforeUnmount, shallowRef, ref } from "vue"
import { Bathroom } from "./bathroom.js"

const canvasRef = ref(null)
const bathroomInstance = shallowRef(null)

onBeforeUnmount(() => {
  bathroomInstance.value && bathroomInstance.value.destroy()
})

function load() {
  bathroomInstance.value = new Bathroom(canvasRef.value)
  bathroomInstance.value.time.pause()
}

function play() {
  if (bathroomInstance.value) {
    bathroomInstance.value.play()
    requestAnimationFrame(() => {
      canvasRef.value.classList.add("visible")
    })
  }
}

defineExpose({ load, play })
</script>
<style lang="scss" scoped>
.bathroom-scene {
  position: absolute;
  inset: 0;
  z-index: 2;
}
.bathroom-canvas {
  width: 100%;
  height: 100%;
  display: block;
  opacity: 0;
  transition: opacity 1.5s ease-out;
}
.bathroom-canvas.visible {
  opacity: 1;
}
</style>
