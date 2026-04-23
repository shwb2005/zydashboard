<template>
  <div class="bedroom-scene">
    <canvas ref="canvasRef" class="bedroom-canvas"></canvas>
  </div>
</template>
<script setup>
import { onBeforeUnmount, shallowRef, ref } from "vue"
import { Bedroom } from "./bedroom.js"

const canvasRef = ref(null)
const bedroomInstance = shallowRef(null)

onBeforeUnmount(() => {
  bedroomInstance.value && bedroomInstance.value.destroy()
})

function load() {
  bedroomInstance.value = new Bedroom(canvasRef.value)
}

function play() {
  if (bedroomInstance.value) {
    bedroomInstance.value.play()
    requestAnimationFrame(() => {
      canvasRef.value.classList.add("visible")
    })
  }
}

defineExpose({ load, play })
</script>
<style lang="scss" scoped>
.bedroom-scene {
  position: absolute;
  inset: 0;
  z-index: 2;
}
.bedroom-canvas {
  width: 100%;
  height: 100%;
  display: block;
  opacity: 0;
  transition: opacity 1.5s ease-out;
}
.bedroom-canvas.visible {
  opacity: 1;
}
</style>
