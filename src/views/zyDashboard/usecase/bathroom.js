import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls"
import { Mini3d } from "@/mini3d"
import emitter from "@/utils/emitter"

export class Bathroom extends Mini3d {
  constructor(canvas) {
    super(canvas)

    // 场景
    this.scene.background = new THREE.Color(0x04101d)
    this.scene.fog = new THREE.Fog(0x04101d, 1, 50)

    // 相机（等距视角）
    const aspect = canvas.clientWidth / canvas.clientHeight
    const d = 7

    this.camera.instance = new THREE.OrthographicCamera(
      -d * aspect,
      d * aspect,
      d,
      -d,
      0.1,
      100
    )

    this.camera.instance.position.set(2, 4, 10)
    this.camera.instance.lookAt(0, -1, 0.5)

    if (this.camera.controls) {
      this.camera.controls.dispose()
    }

    this.camera.controls = new OrbitControls(
      this.camera.instance,
      this.canvas
    )
    this.camera.controls.enableDamping = true
    this.camera.controls.dampingFactor = 0.08
    this.camera.controls.enableZoom = true
    this.camera.controls.enablePan = true
    this.camera.controls.minZoom = 0.3
    this.camera.controls.maxZoom = 10

    if (this.renderer.instance) {
      this.renderer.instance.shadowMap.enabled = true
      this.renderer.instance.outputColorSpace = THREE.SRGBColorSpace
      this.renderer.instance.toneMapping = THREE.ACESFilmicToneMapping
      this.renderer.instance.toneMappingExposure = 1.2
    }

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
    const ambient = new THREE.AmbientLight(0xffffff, 1.8)
    this.scene.add(ambient)

    const dir = new THREE.DirectionalLight(0xffffff, 1.2)
    dir.position.set(8, 14, 10)
    this.scene.add(dir)

    const fill = new THREE.DirectionalLight(0x7ccfff, 0.7)
    fill.position.set(-8, 6, -5)
    this.scene.add(fill)
  }

  loadModel() {
    const loader = new GLTFLoader()
    loader.setPath("/model/")
    loader.load(
      "bathroom_diorama.glb",
      (gltf) => {
        this.model = gltf.scene
        this.model.scale.set(40, 40, 40)
        this.model.position.set(0, -4, 0)
        this.model.rotation.y = Math.PI / 4
        this.scene.add(this.model)
        this.addRadarDevice()
      },
      undefined,
      (error) => {
        console.error("GLB 模型加载失败:", error)
      }
    )
  }

  addRadarDevice() {
    const radarGroup = new THREE.Group()

    // 面板主体（BoxGeometry + 圆角 + 正面凸起）
    const panelGeo = new THREE.BoxGeometry(0.9, 0.9, 0.16, 32, 32, 1)
    const panelPos = panelGeo.attributes.position
    const half = 0.45
    const cornerR = 0.12

    for (let i = 0; i < panelPos.count; i++) {
      const ox = panelPos.getX(i)
      const oy = panelPos.getY(i)
      const z = panelPos.getZ(i)
      let x = ox
      let y = oy

      const aox = Math.abs(ox)
      const aoy = Math.abs(oy)

      // 四边向外凸弧线（余弦曲线，边中心最大，趋近圆角处为 0）
      const edgeBulge = 0.05
      if (aoy > half - cornerR * 1.5) {
        const t = Math.min(aox / (half - cornerR), 1)
        const f = Math.min((aoy - (half - cornerR * 1.5)) / (cornerR * 1.5), 1)
        y += Math.sign(oy) * Math.cos(t * Math.PI * 0.5) * f * edgeBulge
      }
      if (aox > half - cornerR * 1.5) {
        const t = Math.min(aoy / (half - cornerR), 1)
        const f = Math.min((aox - (half - cornerR * 1.5)) / (cornerR * 1.5), 1)
        x += Math.sign(ox) * Math.cos(t * Math.PI * 0.5) * f * edgeBulge
      }

      // 圆角：把角上的顶点往内推
      const ax = Math.abs(x)
      const ay = Math.abs(y)
      if (ax > half - cornerR && ay > half - cornerR) {
        const cxs = half - cornerR
        const cys = half - cornerR
        const dx = ax - cxs
        const dy = ay - cys
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist > cornerR) {
          const s = cornerR / dist
          x = Math.sign(x) * (cxs + dx * s)
          y = Math.sign(y) * (cys + dy * s)
        }
      }

      panelPos.setX(i, x)
      panelPos.setY(i, y)

      // 正面凸起
      if (z > 0) {
        const d = Math.sqrt(x * x + y * y) / 0.65
        const bulge = Math.cos(Math.min(d, 1) * Math.PI * 0.5) * 0.06
        panelPos.setZ(i, z + bulge)
      }
    }
    panelGeo.computeVertexNormals()

    const panelMat = new THREE.MeshStandardMaterial({
      color: 0xf2f2f2,
      roughness: 0.55,
      metalness: 0.03
    })
    const panel = new THREE.Mesh(panelGeo, panelMat)
    radarGroup.add(panel)

    // 中心雷达圈纹
    const ringGeo = new THREE.RingGeometry(0.15, 0.2, 64)
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xd8d8d8,
      roughness: 0.5,
      metalness: 0.08,
      side: THREE.DoubleSide
    })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.position.z = 0.18
    radarGroup.add(ring)

    // 左右侧面扬声器孔（各 3 条黑色细条，嵌在侧面表面）
    const speakerLineMat = new THREE.MeshBasicMaterial({ color: 0x1a1a1a })
    const lineW = 0.08, lineH = 0.012
    ;[-1, 1].forEach((side) => {
      for (let j = -1; j <= 1; j++) {
        const ly = j * 0.08 - 0.12
        const t = Math.min(Math.abs(ly) / (half - cornerR), 1)
        const surfaceX = half + Math.cos(t * Math.PI * 0.5) * 0.05
        const line = new THREE.Mesh(
          new THREE.BoxGeometry(0.004, lineH, lineW),
          speakerLineMat
        )
        line.position.set(side * (surfaceX - 0.002), ly, 0)
        radarGroup.add(line)
      }
    })

    // 面板平放且正面朝下，水平朝向可调
    radarGroup.rotation.set(
      Math.PI / 2,  
      0,  
      Math.PI / 4   
    )

    // 放到合适位置
    radarGroup.position.set(1, 4, -1)

    this.radarGroup = radarGroup
    this.scene.add(radarGroup)

    // 绑定设备悬浮高亮事件
    this.bindHoverEvents()

    // 添加指向箭头
    this.addArrowToRadar()
  }

  // 监听 deviceHover 事件，根据设备类型高亮
  bindHoverEvents() {
    this._hoverHandler = (type) => {
      this.unhighlightAllDevices()
      if (type === 'radar') {
        this.highlightGroups([this.radarGroup])
      }
    }
    emitter.$on("deviceHover", this._hoverHandler)
  }

  // 高亮指定设备组
  highlightGroups(groups) {
    groups.forEach((group) => {
      group.traverse((child) => {
        if (child.isMesh && child.material) {
          const mats = Array.isArray(child.material) ? child.material : [child.material]
          mats.forEach((m) => {
            if (m.emissive) {
              if (m._origEmissive === undefined) {
                m._origEmissive = m.emissive.getHex()
                m._origEmissiveIntensity = m.emissiveIntensity
              }
              m.emissive.setHex(0xffffff)
              m.emissiveIntensity = 1.2
            }
          })
        }
      })
    })
  }

  // 取消高亮：恢复所有设备材质
  unhighlightAllDevices() {
    const groups = [this.radarGroup]
    groups.forEach((group) => {
      group.traverse((child) => {
        if (child.isMesh && child.material) {
          const mats = Array.isArray(child.material) ? child.material : [child.material]
          mats.forEach((m) => {
            if (m.emissive && m._origEmissive !== undefined) {
              m.emissive.setHex(m._origEmissive)
              m.emissiveIntensity = m._origEmissiveIntensity
              delete m._origEmissive
              delete m._origEmissiveIntensity
            }
          })
        }
      })
    })
  }

  addArrowToRadar() {
    // 箭头起点
    const origin = new THREE.Vector3(-0.5, 3, 1)
    // 目标点（雷达位置）
    const target = new THREE.Vector3(0.5, 4, -0.5)
    // 箭头方向（从起点指向目标）
    const dir = new THREE.Vector3().subVectors(target, origin).normalize()
    // 箭头总长度
    const totalLength = origin.distanceTo(target)
    // 箭身长度
    const shaftLength = totalLength * 0.66
    // 箭头头部长度
    const headLength = totalLength * 0.34

    const arrowGroup = new THREE.Group()
    // 浅蓝色材质
    const material = new THREE.MeshStandardMaterial({
      color: 0x4A4A4A,
      roughness: 0.2,
      metalness: 0.3
    })

    // 箭身
    const shaftWidth = 0.3
    const shaftThickness = 0.08
    const shaftGeo = new THREE.BoxGeometry(shaftWidth, shaftLength, shaftThickness)
    const shaft = new THREE.Mesh(shaftGeo, material)
    shaft.position.y = shaftLength / 2
    arrowGroup.add(shaft)

    // 箭头头部
    const headWidth = shaftWidth * 2
    // 用缩放的圆柱体模拟扁平三棱柱
    const headGeo = new THREE.CylinderGeometry(0, headWidth / 1.5, headLength, 3, 1)
    const head = new THREE.Mesh(headGeo, material)
    head.position.y = shaftLength + headLength / 2
    head.rotation.y = Math.PI
    // 压扁让它更扁平（Z轴方向）
    head.scale.set(1, 1, 0.15)
    arrowGroup.add(head)

    // 整体旋转到正确方向
    arrowGroup.position.copy(origin)
    arrowGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir)
    // 绕自身轴线旋转（可调整这个角度值来改变箭头的朝向）
    arrowGroup.rotateOnAxis(new THREE.Vector3(0, 1, 0), Math.PI * 55 / 180)

    this.arrowGroup = arrowGroup
    this.scene.add(arrowGroup)
  }

  play() {
    this.time.resume()
  }

  destroy() {
    if (this._hoverHandler) emitter.$off("deviceHover", this._hoverHandler)
    if (this.model) {
      this.model.traverse((child) => {
        if (child.geometry) child.geometry.dispose()
        if (child.material) {
          const mats = Array.isArray(child.material) ? child.material : [child.material]
          mats.forEach((m) => m.dispose())
        }
      })
    }
    if (this.radarGroup) {
      this.radarGroup.traverse((child) => {
        if (child.geometry) child.geometry.dispose()
        if (child.material) {
          const mats = Array.isArray(child.material) ? child.material : [child.material]
          mats.forEach((m) => m.dispose())
        }
      })
    }
    if (this.arrowGroup) {
      this.arrowGroup.traverse((child) => {
        if (child.geometry) child.geometry.dispose()
        if (child.material) child.material.dispose()
      })
    }
    super.destroy()
  }
}
