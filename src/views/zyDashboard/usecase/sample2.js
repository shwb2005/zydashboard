import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry"
import emitter from "@/utils/emitter"
import { Mini3d } from "@/mini3d"

export class Sample2 extends Mini3d {
  constructor(canvas) {
    super(canvas)

    this.scene.background = new THREE.Color(0x04101d)
    this.scene.fog = new THREE.Fog(0x04101d, 1, 50)

    const aspect = canvas.clientWidth / canvas.clientHeight
    this.camera.instance = new THREE.PerspectiveCamera(60, aspect, 0.01, 100)
    this.camera.instance.position.set(1.48, 0.48, -0.84)
    this.camera.instance.lookAt(0.66, 0.25, -0.56)

    if (this.camera.controls) this.camera.controls.dispose()
    this.camera.controls = new OrbitControls(this.camera.instance, this.canvas)
    this.camera.controls.target.set(0.66, 0.25, -0.56)
    this.camera.controls.update()
    this.camera.controls.enableDamping = true
    this.camera.controls.dampingFactor = 0.08
    this.camera.controls.enableZoom = true
    this.camera.controls.enablePan = true
    this.camera.controls.minZoom = 0.3
    this.camera.controls.maxZoom = 10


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
      "bedroom_-_interior.glb",
      (gltf) => {
        this.model = gltf.scene
        this.model.scale.set(1, 1, 1)
        this.model.position.set(0.008, -1.2, 15)
        this.scene.add(this.model)
        this.addDevices()
      },
      undefined,
      (error) => console.error("GLB 模型加载失败:", error)
    )
  }

  addDevices() {
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f5, roughness: 0.7 })
    const sosRedMat = new THREE.MeshBasicMaterial({ color: 0xff3b30 })
    const blackMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.9 })
    const labelGreyMat = new THREE.MeshStandardMaterial({ color: 0xe0e0e0, roughness: 0.8 })

    // ===== SOS 主控盒 =====
    const sosGroup = new THREE.Group()

    const bodyGeo = new RoundedBoxGeometry(0.8, 0.8, 0.22, 4, 0.06)
    const body = new THREE.Mesh(bodyGeo, whiteMat)
    sosGroup.add(body)

    // 扬声器孔（六边形排列）
    const dotGeo = new THREE.CircleGeometry(0.01, 8)
    const dotMat = new THREE.MeshBasicMaterial({ color: 0x222222 })
    const r = 0.07
    const cx = 0, cy = 0.2
    const dotPositions = []
    for (let i = 0; i < 6; i++) {
      const angle = Math.PI / 2 - (i * Math.PI) / 3
      dotPositions.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)])
    }
    for (let i = 0; i < 6; i++) {
      const a1 = Math.PI / 2 - (i * Math.PI) / 3
      const a2 = Math.PI / 2 - ((i + 1) * Math.PI) / 3
      dotPositions.push([
        cx + r * 0.5 * (Math.cos(a1) + Math.cos(a2)),
        cy + r * 0.5 * (Math.sin(a1) + Math.sin(a2)),
      ])
    }
    dotPositions.push([cx, cy])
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

    // 红色 SOS 按钮
    const sosBtn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 0.05, 32),
      sosRedMat
    )
    sosBtn.position.set(0, -0.2, 0.13)
    sosBtn.rotation.x = Math.PI / 2
    sosGroup.add(sosBtn)

    // SOS 白色文字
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

    // 3 个 LED 状态灯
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

    // 底部灰色标签区
    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(0.5, 0.1),
      labelGreyMat
    )
    label.position.set(0, -0.32, 0.13)
    label.rotation.x = -Math.PI / 2
    sosGroup.add(label)

    // 左右辅助圆圈按钮
    const auxGeo = new THREE.EdgesGeometry(new THREE.CircleGeometry(0.035, 16))
    const auxLineMat = new THREE.LineBasicMaterial({ color: 0x888888 })

    const leftBtn = new THREE.LineSegments(auxGeo, auxLineMat)
    leftBtn.position.set(-0.26, -0.2, 0.13)
    sosGroup.add(leftBtn)

    const rightBtn = new THREE.LineSegments(auxGeo, auxLineMat)
    rightBtn.position.set(0.26, -0.2, 0.13)
    sosGroup.add(rightBtn)

    // 连接线（从SOS盒连到床毯zy标签）
    const wireCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(0.2, -0.39, 0),
      new THREE.Vector3(0.7, -1.4, 0.06),
      new THREE.Vector3(1.22, -1.75, 0.08)
    )
    const wireGeo = new THREE.TubeGeometry(wireCurve, 8, 0.015, 8, false)
    const wire = new THREE.Mesh(wireGeo, blackMat)
    sosGroup.add(wire)

    // SOS 放置到床头柜位置
    sosGroup.scale.set(0.3, 0.3, 0.3)
    sosGroup.position.set(-1.50, -0.57, -0.3)
    sosGroup.rotation.set(-Math.PI / 2, 0, 0)
    this.sosGroup = sosGroup
    this.scene.add(sosGroup)

    // ===== 床毯 =====
    const matGroup = new THREE.Group()

    // 毯子主体（带褶皱）
    const matGeo = new THREE.PlaneGeometry(1.8, 0.5, 10, 6)
    const positions = matGeo.attributes.position
    for (let i = 0; i < positions.count; i++) {
      const z = positions.getZ(i)
      positions.setZ(i, z + (Math.random() - 0.5) * 0.012)
    }
    matGeo.computeVertexNormals()
    const matMat = new THREE.MeshStandardMaterial({ color: 0x555555, roughness: 0.95, side: THREE.DoubleSide })
    const matMesh = new THREE.Mesh(matGeo, matMat)
    matMesh.rotation.x = -Math.PI / 2
    matGroup.add(matMesh)

    // 传感区域
    const sensorArea = new THREE.Mesh(
      new THREE.PlaneGeometry(1.5, 0.4),
      new THREE.MeshStandardMaterial({ color: 0x999999, roughness: 0.85, side: THREE.DoubleSide })
    )
    sensorArea.rotation.x = -Math.PI / 2
    sensorArea.position.set(0, 0.015, 0)
    matGroup.add(sensorArea)

    // "zy" 品牌标签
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

    // 包边线
    const borderGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.8, 0.02, 0.5))
    const borderLines = new THREE.LineSegments(borderGeo, new THREE.LineBasicMaterial({ color: 0x1a1a1a, opacity: 0.4, transparent: true }))
    borderLines.position.y = 0.01
    matGroup.add(borderLines)

    // 床毯放到床上位置
    matGroup.scale.set(0.3, 0.3, 0.3)
    matGroup.position.set(-1.14, -0.55, 0.47)
    matGroup.rotation.y = Math.PI * 1.5
    this.matGroup = matGroup
    this.scene.add(matGroup)

    // ===== 雷达检测设备 =====
    const radarGroup = new THREE.Group()

    // 面板子组
    const headGroup = new THREE.Group()

    // 面板主体（圆角矩形）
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

    // 左右侧面扬声器孔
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

    // 面板向后倾斜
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

    // 雷达放置位置
    radarGroup.position.set(-1.63, 0.045, 1.3)
    radarGroup.rotation.set( Math.PI/2, 0, Math.PI*3/2)
    radarGroup.scale.set(0.3, 0.3, 0.3)
    this.radarGroup = radarGroup
    this.scene.add(radarGroup)

    this.bindHoverEvents()
  }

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

  unhighlightAllDevices() {
    const groups = [this.sosGroup, this.matGroup, this.radarGroup]
    groups.forEach((group) => {
      if (!group) return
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
    super.destroy()
  }
}
