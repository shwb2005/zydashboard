import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls"
import emitter from "@/utils/emitter"

export class Bedroom {
  constructor(canvas) {
    this.canvas = canvas
    this.animationId = null
    this.model = null

    const width = canvas.clientWidth
    const height = canvas.clientHeight

    // 场景
    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color(0x04101d)
    this.scene.fog = new THREE.Fog(0x04101d, 1, 50)

    // 相机（等距视角）
    const aspect = width / height
    const d = 7
    this.camera = new THREE.OrthographicCamera(
      -d * aspect,
      d * aspect,
      d,
      -d,
      0.1,
      100
    )
    this.camera.position.set(4, 3, 1)
    this.camera.lookAt(0, 0, 0)

    // 渲染器
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
    })
    this.renderer.setSize(width, height)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.2

    // 控制器
    this.controls = new OrbitControls(this.camera, this.canvas)
    this.controls.enableDamping = true
    this.controls.dampingFactor = 0.08
    this.controls.enablePan = true
    this.controls.enableZoom = true

    this.init()
  }

  init() {
    this.createLights()
    this.loadModel()
    this.animate()
  }

  createLights() {
    const ambient = new THREE.AmbientLight(0xffffff, 2.0)
    this.scene.add(ambient)

    const dir = new THREE.DirectionalLight(0xffffff, 1.5)
    dir.position.set(8, 14, 10)
    this.scene.add(dir)

    const fill = new THREE.DirectionalLight(0x7ccfff, 0.8)
    fill.position.set(-8, 6, -5)
    this.scene.add(fill)
  }

  loadModel() {
    const loader = new GLTFLoader()
    loader.setPath("/model/")
    loader.load(
      "isometric_bedroom_-_lowpoly_-.glb",
      (gltf) => {
        this.model = gltf.scene
        this.model.scale.set(1, 1, 1)
        this.model.rotation.y = Math.PI / 4
        this.model.position.set(0, -4, 0)
        this.scene.add(this.model)
        this.addDevices()
      },
      undefined,
      (error) => {
        console.error("GLB 模型加载失败:", error)
      }
    )
  }

  addDevices() {
    // 白色主控盒
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f5, roughness: 0.7 })
    const sosRedMat = new THREE.MeshBasicMaterial({ color: 0xff3b30 })
    const blackMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.9 })
    const labelGreyMat = new THREE.MeshStandardMaterial({ color: 0xe0e0e0, roughness: 0.8 })

    const sosGroup = new THREE.Group()

    // 主体（圆角立方）
    const bodyGeo = new THREE.BoxGeometry(0.9, 0.9, 0.25)
    const body = new THREE.Mesh(bodyGeo, whiteMat)
    sosGroup.add(body)

    // 顶部扬声器孔（六角形网格区）
    const speakerArea = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.15, 0.02, 6),
      blackMat
    )
    speakerArea.position.set(0, 0.46, 0)
    speakerArea.rotation.x = Math.PI / 2
    sosGroup.add(speakerArea)

    // 中央红色 SOS 按钮
    const sosBtnOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.2, 0.05, 32),
      sosRedMat
    )
    sosBtnOuter.position.set(0, 0, 0.13)
    sosBtnOuter.rotation.x = Math.PI / 2
    sosGroup.add(sosBtnOuter)

    const sosBtnInner = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.13, 0.06, 32),
      sosRedMat
    )
    sosBtnInner.position.set(0, 0, 0.135)
    sosBtnInner.rotation.x = Math.PI / 2
    sosGroup.add(sosBtnInner)

    // SOS 文字
    const cvs = document.createElement("canvas")
    cvs.width = 128
    cvs.height = 128
    const ctx = cvs.getContext("2d")
    ctx.clearRect(0, 0, 128, 128)
    ctx.fillStyle = "#ffffff"
    ctx.font = "bold 60px Arial"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText("SOS", 64, 64)
    const sosTexture = new THREE.CanvasTexture(cvs)
    const sosTextPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.18, 0.18),
      new THREE.MeshBasicMaterial({ map: sosTexture, transparent: true, depthWrite: false })
    )
    sosTextPlane.position.set(0, 0, 0.166)
    sosGroup.add(sosTextPlane)

    // 左上角 3 个 LED 灯孔（垂直排列）
    const ledGeo = new THREE.CircleGeometry(0.025, 12)
    const ledOffMat = new THREE.MeshBasicMaterial({ color: 0x333333 })
    const ledOnMat = new THREE.MeshBasicMaterial({ color: 0x19ffc6 })

    const led1 = new THREE.Mesh(ledGeo, ledOnMat)
    led1.position.set(-0.3, 0.3, 0.13)
    sosGroup.add(led1)

    const led2 = new THREE.Mesh(ledGeo, ledOnMat)
    led2.position.set(-0.3, 0.22, 0.13)
    sosGroup.add(led2)

    const led3 = new THREE.Mesh(ledGeo, ledOffMat)
    led3.position.set(-0.3, 0.14, 0.13)
    sosGroup.add(led3)

    // 底部标签区
    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(0.5, 0.1),
      labelGreyMat
    )
    label.position.set(0, -0.32, 0.13)
    label.rotation.x = -Math.PI / 2
    sosGroup.add(label)

    // 左右辅助按钮
    const leftBtn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.02, 16),
      whiteMat
    )
    leftBtn.position.set(-0.5, 0, 0.1)
    leftBtn.rotation.x = Math.PI / 2
    sosGroup.add(leftBtn)

    const rightBtn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.02, 16),
      whiteMat
    )
    rightBtn.position.set(0.5, 0, 0.1)
    rightBtn.rotation.x = Math.PI / 2
    sosGroup.add(rightBtn)

    // 连接线（从设备延伸到床毯）
    // 本地坐标: (x,y,z) → 世界: (x, -z, y)
    const wireCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.4, -0.5, 0.1),
      new THREE.Vector3(-0.8, -0.8, -0.3),
      new THREE.Vector3(-1.3, -1.5, 0.25)
    )
    const wireGeo = new THREE.TubeGeometry(wireCurve, 8, 0.015, 8, false)
    const wire = new THREE.Mesh(wireGeo, blackMat)
    sosGroup.add(wire)

    // 放在床头柜上（平躺放置，正面朝上）
    sosGroup.position.set(-2.8, -2.7, -3)
    sosGroup.rotation.set(-Math.PI / 2, 0, 3 * Math.PI / 4)
    this.sosGroup = sosGroup
    this.scene.add(sosGroup)

    // 黑色床毯（展开状态，铺在床上）
    const matGroup = new THREE.Group()

    // 毯子主体（细分平面模拟褶皱）
    const matGeo = new THREE.PlaneGeometry(1.8, 1.1, 10, 6)
    const positions = matGeo.attributes.position
    for (let i = 0; i < positions.count; i++) {
      const z = positions.getZ(i)
      // 轻微随机起伏模拟褶皱
      positions.setZ(i, z + (Math.random() - 0.5) * 0.012)
    }
    matGeo.computeVertexNormals()
    const matMat = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.95, side: THREE.DoubleSide })
    const mat = new THREE.Mesh(matGeo, matMat)
    mat.rotation.x = -Math.PI / 2
    matGroup.add(mat)

    // 表面白色传感区域
    const sensorArea = new THREE.Mesh(
      new THREE.PlaneGeometry(0.5, 0.25),
      new THREE.MeshStandardMaterial({ color: 0xf0f0f0, roughness: 0.85, side: THREE.DoubleSide })
    )
    sensorArea.rotation.x = -Math.PI / 2
    sensorArea.position.set(0, 0.015, 0)
    matGroup.add(sensorArea)

    // 传感区域上的黑色小标签
    const tag = new THREE.Mesh(
      new THREE.PlaneGeometry(0.08, 0.05),
      blackMat
    )
    tag.rotation.x = -Math.PI / 2
    tag.position.set(0, 0.016, -0.05)
    matGroup.add(tag)

    // 边缘包边线
    const borderGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.8, 0.02, 1.1))
    const borderLines = new THREE.LineSegments(borderGeo, new THREE.LineBasicMaterial({ color: 0x1a1a1a, opacity: 0.4, transparent: true }))
    borderLines.position.y = 0.01
    matGroup.add(borderLines)

    // 铺在床上（根据床模型位置调整）
    matGroup.position.set(0, -2.5, -3.5)
    matGroup.rotation.y = Math.PI / 4
    this.matGroup = matGroup
    this.scene.add(matGroup)

    this.bindHoverEvents()
  }

  bindHoverEvents() {
    this._hoverHandler = (active) => {
      if (active) this.highlightAllDevices()
      else this.unhighlightAllDevices()
    }
    emitter.$on("deviceHover", this._hoverHandler)
  }

  highlightAllDevices() {
    const groups = [this.sosGroup, this.matGroup]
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

  unhighlightAllDevices() {
    const groups = [this.sosGroup, this.matGroup]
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

  animate() {
    this.animationId = requestAnimationFrame(() => this.animate())
    this.controls.update()
    this.renderer.render(this.scene, this.camera)
  }

  play() {
    if (!this.animationId) {
      this.animate()
    }
  }

  destroy() {
    if (this._hoverHandler) emitter.$off("deviceHover", this._hoverHandler)
    if (this.animationId) {
      cancelAnimationFrame(this.animationId)
      this.animationId = null
    }
    this.controls.dispose()
    this.renderer.dispose()
    this.scene.traverse((child) => {
      if (child.geometry) child.geometry.dispose()
      if (child.material) {
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => m.dispose())
        } else {
          child.material.dispose()
        }
      }
    })
  }
}