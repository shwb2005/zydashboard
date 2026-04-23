import {
  Fog,
  Group,
  Mesh,
  BoxGeometry,
  PlaneGeometry,
  CylinderGeometry,
  SphereGeometry,
  MeshStandardMaterial,
  MeshBasicMaterial,
  AmbientLight,
  DirectionalLight,
  Color,
  OrthographicCamera,
} from "three"
import { Mini3d } from "@/mini3d"

export class Room extends Mini3d {
  constructor(canvas) {
    super(canvas)

    // 场景
    this.scene.background = new Color(0x04101d)
    this.scene.fog = new Fog(0x04101d, 1, 50)

    // 相机（等距视角）
    const aspect = canvas.clientWidth / canvas.clientHeight
    const d = 7

    this.camera.instance = new OrthographicCamera(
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
      this.camera.controls = null
    }

    if (this.renderer.instance) {
      this.renderer.instance.shadowMap.enabled = true
    }

    this.init()
  }

  update() {
    this.renderer.update()
  }

  init() {
    this.createLights()
    this.createFloor()
    this.createWalls()
    this.createBeds()
    this.createTables()
  }

  // =========================
  // 灯光
  // =========================
  createLights() {
    const ambient = new AmbientLight(0xffffff, 1.8)
    this.scene.add(ambient)

    const dir = new DirectionalLight(0xffffff, 1.2)
    dir.position.set(8, 14, 10)
    this.scene.add(dir)

    const fill = new DirectionalLight(0x7ccfff, 0.7)
    fill.position.set(-8, 6, -5)
    this.scene.add(fill)
  }



  // =========================
  // 地板
  // =========================
  createFloor() {
    const floor = new Mesh(
      new PlaneGeometry(12, 7.5),
      new MeshStandardMaterial({
        color: 0xFFFFF0,
        roughness: 1,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1,
      })
    )

    floor.rotation.x = -Math.PI / 2
    floor.position.y = -4.5

    this.scene.add(floor)
  }

  // =========================
  // 墙体（不透明）
  // =========================
  createWalls() {
    const wallMat = new MeshStandardMaterial({
      color: 0xFFE4C4,
      roughness: 1,
    })

    const back = new Mesh(
      new BoxGeometry(12, 5.5, 0.1),
      wallMat
    )

    back.position.set(0, -1.75, -3.75)
    this.scene.add(back)

    const left = new Mesh(
      new BoxGeometry(0.1, 5.5, 7.5),
      wallMat
    )

    left.position.set(-6, -1.75, 0)
    this.scene.add(left)
  }

  // =========================
  // 双床
  // =========================
  createBeds() {
    this.createBed(0, 0.4)
  }

  createBed(x, z) {
    const group = new Group()

    const frameMat = new MeshStandardMaterial({
      color: 0xf6faff,
      roughness: 1,
    })

    const topMat = new MeshStandardMaterial({
      color: 0xeaf3ff,
      roughness: 1,
    })

    // 床底（更大的双人床）
    const frame = new Mesh(
      new BoxGeometry(5, 0.7, 7),
      frameMat
    )
    frame.position.y = 0.39
    group.add(frame)

    // 床垫
    const mattress = new Mesh(
      new BoxGeometry(4.9, 0.24, 6.85),
      topMat
    )
    mattress.position.y = 0.86
    group.add(mattress)

    // 两个枕头（靠近床头）
    const pillow1 = new Mesh(
      new BoxGeometry(1.8, 0.24, 0.72),
      frameMat
    )
    pillow1.position.set(-1.2, 1.06, -2.8)
    group.add(pillow1)

    const pillow2 = new Mesh(
      new BoxGeometry(1.8, 0.24, 0.72),
      frameMat
    )
    pillow2.position.set(1.2, 1.06, -2.8)
    group.add(pillow2)

    // 被子（覆盖床的大部分）
    const quilt = new Mesh(
      new BoxGeometry(4.5, 0.19, 4.5),
      frameMat
    )
    quilt.position.set(0, 0.99, 0.5)
    group.add(quilt)

    // 床头板（在床头位置）
    const head = new Mesh(
      new BoxGeometry(5, 1.2, 0.14),
      frameMat
    )
    head.position.set(0, 1.22, -3.43)
    group.add(head)

    group.position.set(x, -3.95, z)

    this.scene.add(group)
  }

  // =========================
  // 床头柜
  // =========================
  createTables() {
    this.createTable(-3.5, -2, -3.45)   // 左边
    this.createTable(3.5, -2, -3.45)    // 右边
  }

  createTable(x, z, y = -3.45) {
    const body = new Mesh(
      new BoxGeometry(1.3, 1.3, 0.95),
      new MeshStandardMaterial({
        color: 0xf6faff,
        roughness: 1,
      })
    )

    body.position.set(x, y, z)
    this.scene.add(body)

    // 发光设备底座
    const lampBase = new Mesh(
      new CylinderGeometry(0.18, 0.22, 0.12, 32),
      new MeshStandardMaterial({ color: 0x1a2a3a, roughness: 0.5, metalness: 0.3 })
    )
    lampBase.position.set(x, y + 0.66, z)
    this.scene.add(lampBase)

    // 发光核心（亮白青色）
    const core = new Mesh(
      new SphereGeometry(0.15, 32, 16),
      new MeshBasicMaterial({ color: 0xaaeeff })
    )
    core.position.set(x, y + 0.82, z)
    this.scene.add(core)

    // 中层光晕
    const midGlow = new Mesh(
      new SphereGeometry(0.28, 32, 16),
      new MeshBasicMaterial({
        color: 0x55ccff,
        transparent: true,
        opacity: 0.35,
      })
    )
    midGlow.position.set(x, y + 0.82, z)
    this.scene.add(midGlow)

    // 外层柔光
    const outerGlow = new Mesh(
      new SphereGeometry(0.45, 32, 16),
      new MeshBasicMaterial({
        color: 0x3399dd,
        transparent: true,
        opacity: 0.12,
      })
    )
    outerGlow.position.set(x, y + 0.82, z)
    this.scene.add(outerGlow)
  }

  // =========================
  // 椅子
  // =========================
  // createChairs() {
  //   this.createChair(-2.6, 3.2)
  //   this.createChair(4.2, 3)
  // }

  createChair(x, z) {
    const group = new Group()

    const mat = new MeshStandardMaterial({
      color: 0xf7fbff,
      roughness: 1,
    })

    const seat = new Mesh(
      new BoxGeometry(1.25, 0.19, 1.25),
      mat
    )
    seat.position.y = 0.92
    group.add(seat)

    const back = new Mesh(
      new BoxGeometry(1.25, 1.1, 0.14),
      mat
    )
    back.position.set(0, 1.5, -0.48)
    group.add(back)

    const legGeo = new BoxGeometry(0.1, 0.92, 0.1)

    ;[
      [-0.45, 0.46, -0.45],
      [0.45, 0.46, -0.45],
      [-0.45, 0.46, 0.45],
      [0.45, 0.46, 0.45],
    ].forEach(([lx, ly, lz]) => {
      const leg = new Mesh(legGeo, mat)
      leg.position.set(lx, ly, lz)
      group.add(leg)
    })

    group.position.set(x, -3.95, z)

    this.scene.add(group)
  }

  // =========================
  // 播放
  // =========================
  play() {
    this.time.resume()
  }
}