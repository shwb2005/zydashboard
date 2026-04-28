import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls"
import { Mini3d } from "@/mini3d"

export class Sample4 extends Mini3d {
  constructor(canvas) {
    super(canvas)

    this.scene.background = new THREE.Color(0xd0d0d0)
    this.scene.fog = new THREE.Fog(0xd0d0d0, 1, 50)

    const aspect = canvas.clientWidth / canvas.clientHeight
    this.camera.instance = new THREE.PerspectiveCamera(45, aspect, 0.1, 1000)
    this.camera.instance.position.set(0, 5, 12)
    this.camera.instance.lookAt(0, 0, 0)

    if (this.camera.controls) this.camera.controls.dispose()
    this.camera.controls = new OrbitControls(this.camera.instance, this.canvas)
    this.camera.controls.target.set(0, 0, 0)
    this.camera.controls.update()
    this.camera.controls.enableDamping = true
    this.camera.controls.dampingFactor = 0.08
    this.camera.controls.enableZoom = true
    this.camera.controls.enablePan = true
    this.camera.controls.minZoom = 0.3
    this.camera.controls.maxZoom = 10

    this.camera.controls.addEventListener('change', () => {
      const p = this.camera.instance.position
      const t = this.camera.controls.target
      console.log(`camera: (${p.x.toFixed(2)}, ${p.y.toFixed(2)}, ${p.z.toFixed(2)}) | target: (${t.x.toFixed(2)}, ${t.y.toFixed(2)}, ${t.z.toFixed(2)})`)
    })

    this.init()
  }

  update() {
    this.renderer.update()
  }

  init() {
    this.createLights()
    this.loadModel()
  }

  createLights() {
    this.scene.add(new THREE.AmbientLight(0xffffff, 1.5))

    const dir = new THREE.DirectionalLight(0xffffff, 1.5)
    dir.position.set(8, 14, 10)
    this.scene.add(dir)

    const fill = new THREE.DirectionalLight(0xffffff, 1.0)
    fill.position.set(-8, 6, -5)
    this.scene.add(fill)
  }

  loadModel() {
    const loader = new GLTFLoader()
    loader.setPath("/model/")
    loader.load(
      "2_bedroom_cottage.glb",
      (gltf) => {
        this.model = gltf.scene
        this.model.scale.set(0.02, 0.02, 0.02)
        this.model.position.set(-6.28, -1.10, 2.99)
        this.scene.add(this.model)
        this.addMarkers()
      },
      undefined,
      (error) => console.error("GLB 模型加载失败:", error)
    )
  }

  // 创建产品标记：锚点 → 竖线 → 横线 → 图标 + 文字
  // anchor: 锚点世界坐标, direction: 'left'|'right', vHeight: 竖线高度, hLength: 横线长度, icon: 图标路径, label: 文字
  createProductMarker({ anchor, direction = 'left', vHeight = 3, hLength = 1.5, icon, label }) {
    const group = new THREE.Group()
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xff8c00 })

    // 橙色标记点
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 32, 32), lineMat)
    group.add(dot)

    // 竖线
    const vLine = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, vHeight, 8), lineMat)
    vLine.position.y = vHeight / 2
    group.add(vLine)

    // 横线
    const hLine = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, hLength, 8), lineMat)
    let iconX = 0, iconZ = 0
    const iconY = vHeight
    if (direction === 'back') {
      hLine.rotation.x = Math.PI / 2
      hLine.position.set(0, vHeight, -hLength / 2)
      iconZ = -hLength
    } else {
      const dirSign = direction === 'left' ? -1 : 1
      hLine.rotation.z = Math.PI / 2
      hLine.position.set(dirSign * hLength / 2, vHeight, 0)
      iconX = dirSign * hLength
    }
    group.add(hLine)

    // 产品图标（抠白底 + 白色圆形底板 + 阴影）
    const img = new Image()
    img.src = icon
    img.onload = () => {
      const size = 256
      const cvs = document.createElement('canvas')
      cvs.width = size
      cvs.height = size
      const ctx = cvs.getContext('2d')

      // 阴影圆形底板
      ctx.shadowColor = 'rgba(0, 0, 0, 0.25)'
      ctx.shadowBlur = 16
      ctx.shadowOffsetY = 4
      ctx.beginPath()
      ctx.arc(size / 2, size / 2, size / 2 - 12, 0, Math.PI * 2)
      ctx.fillStyle = '#ffffff'
      ctx.fill()
      ctx.shadowColor = 'transparent'

      // 抠掉产品白底
      const tmpCvs = document.createElement('canvas')
      tmpCvs.width = img.width
      tmpCvs.height = img.height
      const tmpCtx = tmpCvs.getContext('2d')
      tmpCtx.drawImage(img, 0, 0)
      const imgData = tmpCtx.getImageData(0, 0, img.width, img.height)
      const px = imgData.data
      for (let i = 0; i < px.length; i += 4) {
        if (px[i] > 240 && px[i + 1] > 240 && px[i + 2] > 240) {
          px[i + 3] = 0
        }
      }
      tmpCtx.putImageData(imgData, 0, 0)

      // 裁剪到圆形区域内绘制产品
      ctx.save()
      ctx.beginPath()
      ctx.arc(size / 2, size / 2, size / 2 - 12, 0, Math.PI * 2)
      ctx.clip()
      const s = (size - 40) / Math.max(img.width, img.height)
      const dw = img.width * s
      const dh = img.height * s
      ctx.drawImage(tmpCvs, (size - dw) / 2, (size - dh) / 2, dw, dh)
      ctx.restore()

      const tex = new THREE.CanvasTexture(cvs)
      const iconSprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false })
      )
      iconSprite.position.set(iconX, iconY, iconZ)
      iconSprite.scale.set(1.6, 1.6, 1)
      group.add(iconSprite)

      // 文字标签（支持 \n 换行）
      const lines = label.split('\n')
      const lineCount = lines.length
      const lineH = 36
      const labelCvs = document.createElement('canvas')
      labelCvs.width = 256
      labelCvs.height = 40 + lineH * lineCount
      const labelCtx = labelCvs.getContext('2d')
      labelCtx.font = 'bold 32px Arial'
      labelCtx.textAlign = 'center'
      labelCtx.textBaseline = 'top'
      labelCtx.fillStyle = '#333333'
      lines.forEach((line, idx) => {
        labelCtx.fillText(line, 128, 10 + idx * lineH)
      })
      const labelTex = new THREE.CanvasTexture(labelCvs)
      const labelSprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: labelTex, transparent: true, depthTest: false })
      )
      const labelHeight = 0.25 * lineCount
      labelSprite.position.set(iconX, iconY - 1.1 - (lineCount - 1) * 0.15, iconZ)
      labelSprite.scale.set(1.6, labelHeight + 0.2, 1)
      group.add(labelSprite)
    }

    group.position.copy(anchor)
    return group
  }

  addMarkers() {
    // 智能床毯
    const marker1 = this.createProductMarker({
      anchor: new THREE.Vector3(-2.99, -1, -4.29),
      direction: 'back',
      vHeight: 3,
      hLength: 1.5,
      icon: '/image/sleep.png',
      label: '智能床毯'
    })
    this.scene.add(marker1)

    // 睡眠雷达
    const marker2 = this.createProductMarker({
      anchor: new THREE.Vector3(-3.6, 0, -2.70),
      direction: 'left',
      vHeight: 3.5,
      hLength: 2,
      icon: '/image/sleep-radar.png',
      label: '睡眠体征\n毫米波雷达'
    })
    this.scene.add(marker2)

    // 跌倒检测雷达
    const marker3 = this.createProductMarker({
      anchor: new THREE.Vector3(2.42, 1.2, -2.87),
      direction: 'right',
      vHeight: 1,
      hLength: 1.5,
      icon: '/image/full-down-radar.png',
      label: '跌倒检测\n毫米波雷达'
    })
    this.scene.add(marker3)

    // 跌倒检测雷达2
    const marker4 = this.createProductMarker({
      anchor: new THREE.Vector3(-2.31, 1.2, -0.98),
      direction: 'left',
      vHeight: 0.8,
      hLength: 2,
      icon: '/image/full-down-radar.png',
      label: '跌倒检测\n毫米波雷达'
    })
    this.scene.add(marker4)
  }

  play() {
    this.time.resume()
  }

  destroy() {
    if (this.model) {
      this.model.traverse((child) => {
        if (child.geometry) child.geometry.dispose()
        if (child.material) {
          const mats = Array.isArray(child.material) ? child.material : [child.material]
          mats.forEach((m) => m.dispose())
        }
      })
    }
    super.destroy()
  }
}
