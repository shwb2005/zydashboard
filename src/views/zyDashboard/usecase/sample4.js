import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls"
import { Mini3d } from "@/mini3d"

export class Sample4 extends Mini3d {
  constructor(canvas) {
    super(canvas)

    this.scene.background = new THREE.Color(0x04101d)
    this.scene.fog = new THREE.Fog(0x04101d, 1, 50)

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
