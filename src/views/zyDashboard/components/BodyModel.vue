<template>
  <div class="left-card">
    <m-card title="健康监测" width="398" height="412">
      <div class="body-model-container">
        <canvas id="bodyModelCanvas"></canvas>
        <!-- 监测指标标注 -->
        <div class="health-marks">
          <!-- 呼吸 - 肺部位置，先斜向左下再水平 -->
          <div class="mark-item mark-breath">
            <div class="mark-tag">
              <span class="mark-label">呼吸</span>
            </div>
            <svg class="mark-line" viewBox="0 0 100 80" preserveAspectRatio="none">
              <polyline points="100,42 40,75 0,75" fill="none" stroke="rgba(0,212,255,0.6)" stroke-width="1.5" stroke-dasharray="4,2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <div class="mark-dot"></div>
          </div>
          <!-- 心率 - 心脏位置，向右拉线 -->
          <div class="mark-item mark-heart">
            <div class="mark-dot"></div>
            <svg class="mark-line" viewBox="0 0 80 20" preserveAspectRatio="none">
              <line x1="0" y1="10" x2="80" y2="10" stroke="rgba(0,212,255,0.6)" stroke-width="1" stroke-dasharray="4,2" />
            </svg>
            <div class="mark-tag">
              <span class="mark-label">心率</span>
            </div>
          </div>
          <!-- HRV - 心脏位置，向左拉线 -->
          <div class="mark-item mark-hrv">
            <div class="mark-tag">
              <span class="mark-label">HRV</span>
            </div>
            <svg class="mark-line" viewBox="0 0 80 20" preserveAspectRatio="none">
              <line x1="80" y1="10" x2="0" y2="10" stroke="rgba(0,212,255,0.6)" stroke-width="1" stroke-dasharray="4,2" />
            </svg>
            <div class="mark-dot"></div>
          </div>
          <!-- 睡眠 - 头部位置 -->
          <div class="mark-item mark-sleep">
            <div class="mark-tag">
              <span class="mark-label">睡眠</span>
            </div>
            <svg class="mark-line" viewBox="0 0 80 20" preserveAspectRatio="none">
              <line x1="80" y1="10" x2="0" y2="10" stroke="rgba(0,212,255,0.6)" stroke-width="1" stroke-dasharray="4,2" />
            </svg>
            <div class="mark-dot"></div>
          </div>
          <!-- AHI - 头部下方位置，向右拉线 (dot→line→tag) -->
          <div class="mark-item mark-ahi">
            <div class="mark-dot"></div>
            <svg class="mark-line" viewBox="0 0 80 20" preserveAspectRatio="none">
              <line x1="0" y1="10" x2="80" y2="10" stroke="rgba(0,212,255,0.6)" stroke-width="1" stroke-dasharray="4,2" />
            </svg>
            <div class="mark-tag">
              <span class="mark-label">AHI</span>
            </div>
          </div>
          <!-- 久坐 - 腰臀位置 -->
          <div class="mark-item mark-sit">
            <div class="mark-dot"></div>
            <svg class="mark-line" viewBox="0 0 100 80" preserveAspectRatio="none">
              <polyline points="-1,42 40,80 100,80" fill="none" stroke="rgba(0,212,255,0.6)" stroke-width="1.5" stroke-dasharray="4,2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <div class="mark-tag">
              <span class="mark-label">久坐</span>
            </div>
          </div>
        </div>
      </div>
    </m-card>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount } from "vue"
import mCard from "@/components/mCard/index.vue"
import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader"
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js"
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js"
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js"

let scene, camera, renderer, composer, wrapper
let animationId

onMounted(() => {
  initBodyModel()
})

onBeforeUnmount(() => {
  if (animationId) cancelAnimationFrame(animationId)
  if (renderer) renderer.dispose()
})

function initBodyModel() {
  const canvas = document.getElementById("bodyModelCanvas")
  if (!canvas) return

  const container = canvas.parentElement
  const width = container.clientWidth
  const height = container.clientHeight

  scene = new THREE.Scene()

  camera = new THREE.PerspectiveCamera(45, width / height, 0.25, 20)
  camera.position.set(0.7, 0.3, 0)
  camera.lookAt(0, 0.1, 0)

  renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.setSize(width, height)
  renderer.setPixelRatio(window.devicePixelRatio)
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace
  renderer.toneMapping = THREE.ReinhardToneMapping
  renderer.toneMappingExposure = 1.6

  // 灯光
  const ambientLight = new THREE.AmbientLight(0x404040, 1)
  scene.add(ambientLight)

  const pointLight = new THREE.PointLight(0xffffff, 1)
  pointLight.position.set(0, 1, 0)
  camera.add(pointLight)
  scene.add(camera)

  // 后处理 - Bloom发光效果
  composer = new EffectComposer(renderer)

  const renderScene = new RenderPass(scene, camera)
  composer.addPass(renderScene)

  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(width, height),
    1.5,   // strength
    0.4,   // radius
    0.85   // threshold
  )
  composer.addPass(bloomPass)

  // 加载人体模型
  const loader = new GLTFLoader()
  loader.setPath("/model/")
  loader.load("people.glb", (gltf) => {
    const modelGroup = gltf.scene

    // 使用男性模型创建线框几何体 (EdgesGeometry)
    if (modelGroup.children[1]) {
      const edgesGeometry = new THREE.EdgesGeometry(modelGroup.children[1].geometry)
      const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x00d4ff,
        linewidth: 1,
      })
      const lineMesh = new THREE.LineSegments(edgesGeometry, lineMaterial)

      wrapper = new THREE.Object3D()
      wrapper.add(lineMesh)
      wrapper.scale.set(0.0017, 0.0017, 0.0017)
      wrapper.rotateY(Math.PI / 2)
      wrapper.position.y = 0.08

      scene.add(wrapper)
    }
  }, undefined, (error) => {
    console.error("模型加载失败:", error)
  })

  animate()
}

function animate() {
  animationId = requestAnimationFrame(animate)

  if (wrapper) {
    wrapper.rotation.y += 0.03
  }

  composer.render()
}
</script>

<style lang="scss" scoped>
.body-model-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #020810;
  position: relative;
  overflow: hidden;
}

.body-model-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background:
    linear-gradient(rgba(0, 150, 200, 0.2) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 150, 200, 0.2) 1px, transparent 1px);
  background-size: 15px 15px;
  pointer-events: none;
}

#bodyModelCanvas {
  width: 100%;
  height: 100%;
}

// 监测指标标注
.health-marks {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 2;
}

.mark-item {
  position: absolute;
  display: flex;
  align-items: center;
}

.mark-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #00d4ff;
  box-shadow: 0 0 6px #00d4ff, 0 0 12px rgba(0, 212, 255, 0.4);
  flex-shrink: 0;
  animation: dotPulse 2s ease-in-out infinite;
}

@keyframes dotPulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.7); }
}

.mark-line {
  width: 100px;
  height: 80px;
  flex-shrink: 0;
}

.mark-tag {
  background: rgba(0, 10, 20, 0.92);
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 4px;
  padding: 8px 16px;
  display: flex;
  flex-direction: column;
  gap: 1px;
  white-space: nowrap;
}

.mark-label {
  font-size: 17px;
  color: rgba(0, 212, 255, 0.7);
}

// 呼吸 - 肺部位置，向左下角折线 (tag→line→dot)
.mark-breath {
  left: 7%;
  top: 21%;

  .mark-tag {
    margin-top: 60px;
  }
}

// 心率 - 心脏位置，向右拉线 (dot→line→tag)
.mark-heart {
  left: 53%;
  top: 19%;
}

// HRV - 心脏位置，向左拉线 (tag→line→dot)
.mark-hrv {
  left: 7%;
  top: 17%;
}

// 睡眠 - 头部位置，向左拉线 (tag→line→dot)
.mark-sleep {
  left: 5%;
  top: -5%;
}

// AHI - 头部下方位置，向右拉线 (dot→line→tag)
.mark-ahi {
  left: 49%;
  top: 1%;
}

// 久坐 - 腰臀位置，向左拉线 (dot→line→tag)
.mark-sit {
  left: 53%;
  top: 38%;
}

.mark-sit .mark-tag{
  position: relative;
  top: 40px;
}
</style>
