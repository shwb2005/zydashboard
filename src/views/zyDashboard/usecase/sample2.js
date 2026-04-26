import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls"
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

    this.camera.controls.addEventListener('end', () => {
      const p = this.camera.instance.position
      const t = this.camera.controls.target
      console.log(`相机位置: (${p.x.toFixed(2)}, ${p.y.toFixed(2)}, ${p.z.toFixed(2)}) | 目标: (${t.x.toFixed(2)}, ${t.y.toFixed(2)}, ${t.z.toFixed(2)})`)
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
      "bedroom_-_interior.glb",
      (gltf) => {
        this.model = gltf.scene
        this.model.scale.set(1, 1, 1)
        this.model.position.set(0.008, -1.2, 15)
        this.scene.add(this.model)
        const box = new THREE.Box3().setFromObject(this.model)
        const size = box.getSize(new THREE.Vector3())
        const center = box.getCenter(new THREE.Vector3())
        console.log(`Sample2 | 尺寸: ${size.x.toFixed(2)}, ${size.y.toFixed(2)}, ${size.z.toFixed(2)} | 中心: ${center.x.toFixed(2)}, ${center.y.toFixed(2)}, ${center.z.toFixed(2)}`)
      },
      undefined,
      (error) => console.error("GLB 模型加载失败:", error)
    )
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
