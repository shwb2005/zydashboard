import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry"
import emitter from "@/utils/emitter"

export class Bedroom {
  constructor(canvas) {
    this.canvas = canvas
    this.animationId = null
    this.model = null

    // 获取画布尺寸
    const width = canvas.clientWidth
    const height = canvas.clientHeight

    // 创建场景，设置背景色和雾效
    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color(0xb8b8b8)
    this.scene.fog = new THREE.Fog(0xb8b8b8, 1, 50)

    // 创建正交相机（等距视角，适合展示小场景）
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

    // 创建 WebGL 渲染器，开启抗锯齿、色调映射
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
    })
    this.renderer.setSize(width, height)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.2

    // 创建轨道控制器（支持拖拽旋转、缩放）
    this.controls = new OrbitControls(this.camera, this.canvas)
    this.controls.enableDamping = true
    this.controls.dampingFactor = 0.08
    this.controls.enablePan = true
    this.controls.enableZoom = true

    this.init()
  }

  // 初始化：灯光 → 加载模型 → 开始渲染循环
  init() {
    this.createLights()
    this.loadModel()
    this.animate()
  }

  // 创建场景灯光：环境光 + 主方向光 + 补光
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

  // 加载卧室 GLB 模型，加载完成后添加设备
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

  // 添加所有自建设备：SOS 主控盒 + 床毯
  addDevices() {
    // 共用材质：白色机身、红色按钮、黑色细节、灰色标签
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f5, roughness: 0.7 })
    const sosRedMat = new THREE.MeshBasicMaterial({ color: 0xff3b30 })
    const blackMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.9 })
    const labelGreyMat = new THREE.MeshStandardMaterial({ color: 0xe0e0e0, roughness: 0.8 })

    const sosGroup = new THREE.Group()

    // ===== 主控盒主体（白色圆角立方体） =====
    const bodyGeo = new RoundedBoxGeometry(0.8, 0.8, 0.22, 4, 0.06)
    const body = new THREE.Mesh(bodyGeo, whiteMat)
    sosGroup.add(body)

    // ===== 顶部扬声器孔（六边形排列的小黑点，顶点朝上） =====
    const dotGeo = new THREE.CircleGeometry(0.01, 8)
    const dotMat = new THREE.MeshBasicMaterial({ color: 0x222222 })
    const r = 0.07
    const cx = 0, cy = 0.2
    const dotPositions = []
    // 外圈六边形顶点
    for (let i = 0; i < 6; i++) {
      const angle = Math.PI / 2 - (i * Math.PI) / 3
      dotPositions.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)])
    }
    // 外圈每条边中点
    for (let i = 0; i < 6; i++) {
      const a1 = Math.PI / 2 - (i * Math.PI) / 3
      const a2 = Math.PI / 2 - ((i + 1) * Math.PI) / 3
      dotPositions.push([
        cx + r * 0.5 * (Math.cos(a1) + Math.cos(a2)),
        cy + r * 0.5 * (Math.sin(a1) + Math.sin(a2)),
      ])
    }
    // 中心点
    dotPositions.push([cx, cy])
    // 内圈小六边形
    const r2 = 0.035
    for (let i = 0; i < 6; i++) {
      const angle = Math.PI / 2 - (i * Math.PI) / 3
      dotPositions.push([cx + r2 * Math.cos(angle), cy + r2 * Math.sin(angle)])
    }
    dotPositions.forEach(([x, y]) => {
      const dot = new THREE.Mesh(dotGeo, dotMat)
      dot.position.set(x, y, 0.13)
      sosGroup.add(dot)
    })

    // ===== 红色 SOS 呼叫按钮 =====
    const sosBtn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 0.05, 32),
      sosRedMat
    )
    sosBtn.position.set(0, -0.2, 0.13)
    sosBtn.rotation.x = Math.PI / 2
    sosGroup.add(sosBtn)

    // ===== SOS 按钮上的白色文字 =====
    const cvs = document.createElement("canvas")
    cvs.width = 128
    cvs.height = 128
    const ctx = cvs.getContext("2d")
    ctx.clearRect(0, 0, 128, 128)
    ctx.fillStyle = "#ffffff"
    ctx.font = "bold 70px Arial"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText("SOS", 64, 64)
    const sosTexture = new THREE.CanvasTexture(cvs)
    const sosTextPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.17, 0.17),
      new THREE.MeshBasicMaterial({ map: sosTexture, transparent: true, depthWrite: false })
    )
    sosTextPlane.position.set(0, -0.2, 0.16)
    sosGroup.add(sosTextPlane)

    // ===== 左上角 3 个 LED 状态灯 =====
    const ledGeo = new THREE.CircleGeometry(0.025, 12)
    const ledOffMat = new THREE.MeshBasicMaterial({ color: 0x333333 })
    const ledOnMat = new THREE.MeshBasicMaterial({ color: 0x19ffc6 })

    const led1 = new THREE.Mesh(ledGeo, ledOnMat)
    led1.position.set(-0.3, 0.14, 0.13)
    sosGroup.add(led1)

    const led2 = new THREE.Mesh(ledGeo, ledOnMat)
    led2.position.set(-0.3, 0.06, 0.13)
    sosGroup.add(led2)

    const led3 = new THREE.Mesh(ledGeo, ledOffMat)
    led3.position.set(-0.3, -0.02, 0.13)
    sosGroup.add(led3)

    // ===== 底部灰色标签区 =====
    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(0.5, 0.1),
      labelGreyMat
    )
    label.position.set(0, -0.32, 0.13)
    label.rotation.x = -Math.PI / 2
    sosGroup.add(label)

    // ===== SOS 按钮左右两侧的辅助圆圈按钮 =====
    const auxGeo = new THREE.EdgesGeometry(new THREE.CircleGeometry(0.035, 16))
    const auxLineMat = new THREE.LineBasicMaterial({ color: 0x888888 })

    const leftBtn = new THREE.LineSegments(auxGeo, auxLineMat)
    leftBtn.position.set(-0.26, -0.2, 0.13)
    sosGroup.add(leftBtn)

    const rightBtn = new THREE.LineSegments(auxGeo, auxLineMat)
    rightBtn.position.set(0.26, -0.2, 0.13)
    sosGroup.add(rightBtn)

    // ===== 连接线 =====
    const wireCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.2, -0.39, 0),
      new THREE.Vector3(-0.7, -0.8, -0.04),
      new THREE.Vector3(-1.7, -1.03, 0.22)
    )
    const wireGeo = new THREE.TubeGeometry(wireCurve, 8, 0.015, 8, false)
    const wire = new THREE.Mesh(wireGeo, blackMat)
    sosGroup.add(wire)

    // 将 SOS 组放到床头柜位置（平躺，正面朝上）
    sosGroup.position.set(-2.6, -2.7, -3.4)
    sosGroup.rotation.set(-Math.PI / 2, 0, 3 * Math.PI / 4)
    this.sosGroup = sosGroup
    this.scene.add(sosGroup)

    // ===== 深灰色床毯（展开铺在床上） =====
    const matGroup = new THREE.Group()

    // 毯子主体（平面 + 随机顶点起伏模拟褶皱）
    const matGeo = new THREE.PlaneGeometry(1.8, 0.8, 10, 6)
    const positions = matGeo.attributes.position
    for (let i = 0; i < positions.count; i++) {
      const z = positions.getZ(i)
      positions.setZ(i, z + (Math.random() - 0.5) * 0.012)
    }
    matGeo.computeVertexNormals()
    const matMat = new THREE.MeshStandardMaterial({ color: 0x555555, roughness: 0.95, side: THREE.DoubleSide })
    const mat = new THREE.Mesh(matGeo, matMat)
    mat.rotation.x = -Math.PI / 2
    matGroup.add(mat)

    // 表面浅灰色传感区域
    const sensorArea = new THREE.Mesh(
      new THREE.PlaneGeometry(1.5, 0.4),
      new THREE.MeshStandardMaterial({ color: 0x999999, roughness: 0.85, side: THREE.DoubleSide })
    )
    sensorArea.rotation.x = -Math.PI / 2
    sensorArea.position.set(0, 0.015, 0)
    matGroup.add(sensorArea)

    // 传感区域左侧的品牌标签（"zy" 白字灰底）
    const tagCvs = document.createElement("canvas")
    tagCvs.width = 128
    tagCvs.height = 64
    const tagCtx = tagCvs.getContext("2d")
    tagCtx.fillStyle = "#000000"
    tagCtx.fillRect(0, 0, 128, 64)
    tagCtx.fillStyle = "#ffffff"
    tagCtx.font = "bold 36px Arial"
    tagCtx.textAlign = "center"
    tagCtx.textBaseline = "middle"
    tagCtx.fillText("zy", 64, 32)
    const tagTexture = new THREE.CanvasTexture(tagCvs)
    const tag = new THREE.Mesh(
      new THREE.PlaneGeometry(0.16, 0.08),
      new THREE.MeshBasicMaterial({ map: tagTexture })
    )
    tag.rotation.x = -Math.PI / 2
    tag.position.set(-0.82, 0.016, -0.02)
    tag.rotation.z = Math.PI / 2
    matGroup.add(tag)

    // 毯子边缘包边线（半透明深色线框）
    const borderGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.8, 0.02, 0.8))
    const borderLines = new THREE.LineSegments(borderGeo, new THREE.LineBasicMaterial({ color: 0x1a1a1a, opacity: 0.4, transparent: true }))
    borderLines.position.y = 0.01
    matGroup.add(borderLines)

    // 将床毯放到床上位置
    matGroup.position.set(0, -2.5, -3.5)
    matGroup.rotation.y = Math.PI / 4
    this.matGroup = matGroup
    this.scene.add(matGroup)

    // 绑定设备悬浮高亮事件
    this.bindHoverEvents()

    // ===== 雷达检测设备（白色圆角面板 + 支架 + 圆形底座） =====
    const radarGroup = new THREE.Group()

    // 面板子组（用于整体倾斜）
    const headGroup = new THREE.Group()

    // 面板主体（Shape + ExtrudeGeometry 做圆角矩形）
    const pw = 0.85, ph = 0.72, cr = 0.28
    const hw = pw / 2, hh = ph / 2
    const panelShape = new THREE.Shape()
    panelShape.moveTo(-hw + cr, -hh)
    panelShape.lineTo(hw - cr, -hh)
    panelShape.quadraticCurveTo(hw, -hh, hw, -hh + cr)
    panelShape.lineTo(hw, hh - cr)
    panelShape.quadraticCurveTo(hw, hh, hw - cr, hh)
    panelShape.lineTo(-hw + cr, hh)
    panelShape.quadraticCurveTo(-hw, hh, -hw, hh - cr)
    panelShape.lineTo(-hw, -hh + cr)
    panelShape.quadraticCurveTo(-hw, -hh, -hw + cr, -hh)
    const panelGeo = new THREE.ExtrudeGeometry(panelShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 8,
    })
    // 正面凸起
    const panelPos = panelGeo.attributes.position
    const frontZ = 0.12 + 0.015
    for (let i = 0; i < panelPos.count; i++) {
      const z = panelPos.getZ(i)
      if (z > frontZ - 0.001) {
        const x = panelPos.getX(i)
        const y = panelPos.getY(i)
        const d = Math.sqrt(x * x + y * y) / 0.35
        const bulge = Math.cos(Math.min(d, 1) * Math.PI * 0.5) * 0.04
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
    headGroup.add(panel)

    // 中心雷达圈纹
    const ringGeo = new THREE.RingGeometry(0.08, 0.11, 64)
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xd8d8d8,
      roughness: 0.5,
      metalness: 0.08,
      side: THREE.DoubleSide
    })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.position.z = 0.135 + 0.04 + 0.001
    headGroup.add(ring)

    // 左右侧面扬声器孔（各 3 条黑色横线）
    const speakerLineMat = new THREE.MeshBasicMaterial({ color: 0x1a1a1a, side: THREE.DoubleSide })
    const lineW = 0.08, lineH = 0.008
    const sideX = hw + 0.016
    ;[-1, 1].forEach((side) => {
      for (let j = -1; j <= 1; j++) {
        const line = new THREE.Mesh(
          new THREE.PlaneGeometry(lineW, lineH),
          speakerLineMat
        )
        line.position.set(side * sideX, j * 0.08 - 0.12, 0.067)
        line.rotation.y = side * Math.PI / 2
        headGroup.add(line)
      }
    })

    // 面板整体向后倾斜
    headGroup.position.set(0, 0.2, 0)
    headGroup.rotation.x = -0.44
    radarGroup.add(headGroup)

    // 支架
    const bracketGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.40, 16)
    const bracketMat = new THREE.MeshStandardMaterial({
      color: 0xe6e6e6,
      roughness: 0.45,
      metalness: 0.25
    })
    const bracket = new THREE.Mesh(bracketGeo, bracketMat)
    bracket.position.set(0, -0.05, 0)
    radarGroup.add(bracket)

    // 小平台
    const platformGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.03, 20)
    const platformMat = new THREE.MeshStandardMaterial({ color: 0xf3f3f3, roughness: 0.7 })
    const platform = new THREE.Mesh(platformGeo, platformMat)
    platform.position.set(0, -0.27, 0)
    radarGroup.add(platform)

    // 圆盘底座
    const baseGeo = new THREE.CylinderGeometry(0.28, 0.30, 0.02, 40)
    const baseMat = new THREE.MeshStandardMaterial({ color: 0xf0f0f0, roughness: 0.72 })
    const base = new THREE.Mesh(baseGeo, baseMat)
    base.position.set(0, -0.30, 0)
    radarGroup.add(base)

    
    radarGroup.position.set(-0.55, -0.7, -6)
    radarGroup.rotation.set(-Math.PI / 2, Math.PI, Math.PI/1.33)
    this.radarGroup = radarGroup
    this.scene.add(radarGroup)
  }

  // 监听 deviceHover 事件，根据设备类型高亮
  bindHoverEvents() {
    this._hoverHandler = (type) => {
      this.unhighlightAllDevices()
      if (type === 'sleep') {
        this.highlightGroups([this.sosGroup, this.matGroup])
      } else if (type === 'sleepRadar') {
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
    const groups = [this.sosGroup, this.matGroup, this.radarGroup]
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

  // 渲染循环：每帧更新控制器并绘制场景
  animate() {
    this.animationId = requestAnimationFrame(() => this.animate())
    this.controls.update()
    this.renderer.render(this.scene, this.camera)
  }

  // 恢复渲染（暂停后重新启动）
  play() {
    if (!this.animationId) {
      this.animate()
    }
  }

  // 销毁：取消事件监听、停止动画、释放所有 GPU 资源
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
