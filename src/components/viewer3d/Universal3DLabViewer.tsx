import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Maximize2, Minimize2, RotateCcw, Play, Pause, Eye, Box } from 'lucide-react'
import type { ModelPresetId } from '../../types/lab'

interface Universal3DLabViewerProps {
  preset: ModelPresetId
  title: string
  code: string
}

function buildAssembly(scene: THREE.Scene, preset: ModelPresetId) {
  const animatedParts: { mesh: THREE.Object3D; axis: 'x' | 'y' | 'z'; speed: number }[] = []
  const group = new THREE.Group()

  // Workbench base
  const benchMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.65, metalness: 0.2 })
  const topMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.45, metalness: 0.15 })
  const benchTop = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.24, 3.2), topMat)
  benchTop.position.set(0, -0.12, 0)
  benchTop.receiveShadow = true
  group.add(benchTop)

  const legGeo = new THREE.BoxGeometry(0.22, 1.4, 0.22)
  for (const [lx, lz] of [[-2.8, -1.3], [2.8, -1.3], [-2.8, 1.3], [2.8, 1.3]]) {
    const leg = new THREE.Mesh(legGeo, benchMat)
    leg.position.set(lx, -0.94, lz)
    group.add(leg)
  }

  // Instrumentation console at back
  const panelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.5 })
  const panel = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.1, 0.45), panelMat)
  panel.position.set(1.5, 0.55, -0.95)
  group.add(panel)

  const screenMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    emissive: 0x0d9488,
    emissiveIntensity: 0.45,
    roughness: 0.2,
  })
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.62, 0.05), screenMat)
  screen.position.set(1.1, 0.62, -0.71)
  group.add(screen)

  // Analog meter bezels
  const dialMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 })
  for (let i = 0; i < 2; i++) {
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.06, 24), dialMat)
    dial.rotation.x = Math.PI / 2
    dial.position.set(1.92 + i * 0.48 - 0.15, 0.64, -0.71)
    group.add(dial)

    const needle = new THREE.Mesh(
      new THREE.BoxGeometry(0.025, 0.16, 0.03),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x7f1d1d })
    )
    needle.position.set(1.92 + i * 0.48 - 0.15, 0.64, -0.67)
    group.add(needle)
    animatedParts.push({ mesh: needle, axis: 'z', speed: i === 0 ? 0.6 : -0.45 })
  }

  // Domain-specific centerpiece assembly
  if (preset === 'dc-shunt-motor' || preset === 'three-phase-induction') {
    const primaryColor = preset === 'dc-shunt-motor' ? 0x0284c7 : 0x0f766e
    const secondaryColor = preset === 'dc-shunt-motor' ? 0x0d9488 : 0x2563eb

    const bedplate = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.16, 1.3),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6, metalness: 0.5 })
    )
    bedplate.position.set(-0.9, 0.08, 0.15)
    group.add(bedplate)

    // Stator / Yoke 1
    const motor1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.55, 1.15, 32),
      new THREE.MeshStandardMaterial({ color: primaryColor, roughness: 0.35, metalness: 0.65 })
    )
    motor1.rotation.z = Math.PI / 2
    motor1.position.set(-1.65, 0.72, 0.15)
    group.add(motor1)

    // Cooling fins
    const finMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.4, metalness: 0.7 })
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      const fin = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.06, 0.08), finMat)
      fin.position.set(-1.65, 0.72 + Math.cos(angle) * 0.56, 0.15 + Math.sin(angle) * 0.56)
      group.add(fin)
    }

    // Stator / Coupled Machine 2
    const motor2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.52, 0.52, 1.05, 32),
      new THREE.MeshStandardMaterial({ color: secondaryColor, roughness: 0.35, metalness: 0.65 })
    )
    motor2.rotation.z = Math.PI / 2
    motor2.position.set(-0.15, 0.72, 0.15)
    group.add(motor2)

    // Rotating coupling + shaft
    const shaftGroup = new THREE.Group()
    shaftGroup.position.set(-0.9, 0.72, 0.15)
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 2.75, 20),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.9 })
    )
    shaft.rotation.z = Math.PI / 2
    shaftGroup.add(shaft)

    const coupling = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.26, 16),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.75 })
    )
    coupling.rotation.z = Math.PI / 2
    shaftGroup.add(coupling)

    for (let b = 0; b < 4; b++) {
      const bolt = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.06, 0.06),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.8 })
      )
      const ang = (b / 4) * Math.PI * 2
      bolt.position.set(0, Math.cos(ang) * 0.18, Math.sin(ang) * 0.18)
      shaftGroup.add(bolt)
    }
    group.add(shaftGroup)
    animatedParts.push({ mesh: shaftGroup, axis: 'x', speed: 3.2 })

    // Field Rheostat
    const rheo = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 1.05, 20),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.45, metalness: 0.6 })
    )
    rheo.rotation.z = Math.PI / 2
    rheo.position.set(1.55, 0.32, 0.65)
    group.add(rheo)
  } else if (preset === 'logic-gate-ic-trainer') {
    // Digital / Electronics Breadboard & IC Trainer
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.18, 1.85),
      new THREE.MeshStandardMaterial({ color: 0x065f46, roughness: 0.5, metalness: 0.2 })
    )
    board.position.set(-0.75, 0.1, 0.2)
    group.add(board)

    // DIP ICs
    const icMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.4 })
    for (let i = 0; i < 3; i++) {
      const ic = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.14, 0.32), icMat)
      ic.position.set(-1.55 + i * 0.85, 0.26, 0.15)
      group.add(ic)
    }

    // Glowing Logic LEDs
    for (let i = 0; i < 6; i++) {
      const isHigh = i % 2 === 0
      const led = new THREE.Mesh(
        new THREE.SphereGeometry(0.08, 16, 16),
        new THREE.MeshStandardMaterial({
          color: isHigh ? 0x10b981 : 0xf59e0b,
          emissive: isHigh ? 0x059669 : 0xd97706,
          emissiveIntensity: 0.8,
        })
      )
      led.position.set(-1.95 + i * 0.48, 0.28, -0.45)
      group.add(led)
      animatedParts.push({ mesh: led, axis: 'y', speed: 1.5 })
    }

    // Rotating Function Generator Knob
    const knob = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.28, 0.25, 20),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3, metalness: 0.6 })
    )
    knob.position.set(1.65, 0.25, 0.65)
    group.add(knob)
    animatedParts.push({ mesh: knob, axis: 'y', speed: 1.1 })
  } else if (preset === 'centrifugal-pump') {
    // Fluid / Mechanics / Chemistry / Workshop Test Rig
    const tank = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.65, 1.25, 28),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        roughness: 0.15,
        metalness: 0.1,
        transparent: true,
        opacity: 0.68,
      })
    )
    tank.position.set(-1.45, 0.64, 0.15)
    group.add(tank)

    const impellerGroup = new THREE.Group()
    impellerGroup.position.set(0.05, 0.62, 0.25)
    const volute = new THREE.Mesh(
      new THREE.TorusGeometry(0.45, 0.16, 16, 28),
      new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.35, metalness: 0.7 })
    )
    group.add(volute)
    volute.position.copy(impellerGroup.position)

    for (let i = 0; i < 6; i++) {
      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 0.08, 0.06),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.7 })
      )
      const ang = (i / 6) * Math.PI * 2
      blade.position.set(Math.cos(ang) * 0.2, Math.sin(ang) * 0.2, 0)
      blade.rotation.z = ang
      impellerGroup.add(blade)
    }
    group.add(impellerGroup)
    animatedParts.push({ mesh: impellerGroup, axis: 'z', speed: 2.8 })

    // Connecting pipe
    const pipe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.1, 1.45, 16),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.3, metalness: 0.8 })
    )
    pipe.rotation.z = Math.PI / 2
    pipe.position.set(-0.72, 0.62, 0.2)
    group.add(pipe)
  } else {
    // RLC / Circuits / Measurements / Power Electronics / Signal Workbench
    const variac = new THREE.Mesh(
      new THREE.CylinderGeometry(0.58, 0.62, 0.72, 28),
      new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.4, metalness: 0.6 })
    )
    variac.position.set(-1.75, 0.36, 0.25)
    group.add(variac)

    const dialKnob = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.22, 0.18, 20),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.5 })
    )
    dialKnob.position.set(-1.75, 0.81, 0.25)
    group.add(dialKnob)
    animatedParts.push({ mesh: dialKnob, axis: 'y', speed: 0.9 })

    // Toroidal Inductor Coil
    const coil = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.16, 18, 32),
      new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3, metalness: 0.78 })
    )
    coil.rotation.x = Math.PI / 2
    coil.position.set(-0.35, 0.28, 0.28)
    group.add(coil)
    animatedParts.push({ mesh: coil, axis: 'z', speed: 0.5 })

    // Capacitor Bank Cylinders
    for (let i = 0; i < 3; i++) {
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.16, 0.62, 20),
        new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.3, metalness: 0.5 })
      )
      cap.position.set(0.65 + i * 0.42, 0.32, 0.55)
      group.add(cap)
    }
  }

  scene.add(group)
  return { group, animatedParts }
}

export function Universal3DLabViewer({ preset, title, code }: Universal3DLabViewerProps) {
  const mountRef = useRef<HTMLDivElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [wireframe, setWireframe] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [resetTick, setResetTick] = useState(0)

  const playingRef = useRef(isPlaying)
  playingRef.current = isPlaying
  const wireframeRef = useRef(wireframe)
  wireframeRef.current = wireframe

  useEffect(() => {
    if (isFullscreen) {
      document.body.classList.add('vlab-fullscreen-active')
    } else {
      document.body.classList.remove('vlab-fullscreen-active')
    }
    return () => {
      document.body.classList.remove('vlab-fullscreen-active')
    }
  }, [isFullscreen])

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const width = mount.clientWidth || 720
    const height = mount.clientHeight || 420

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x0b1220)

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100)
    let theta = 0.65
    let phi = 1.05
    let radius = 6.6
    const updateCamera = () => {
      camera.position.set(
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi) + 0.4,
        radius * Math.sin(phi) * Math.cos(theta)
      )
      camera.lookAt(0, 0.35, 0)
    }
    updateCamera()

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    mount.innerHTML = ''
    mount.appendChild(renderer.domElement)

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.72))
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.15)
    keyLight.position.set(6, 9, 6)
    scene.add(keyLight)
    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.55)
    rimLight.position.set(-6, 4, -5)
    scene.add(rimLight)

    // Grid floor
    const grid = new THREE.GridHelper(16, 24, 0x1e3a5f, 0x172554)
    grid.position.y = -1.64
    scene.add(grid)

    const { group, animatedParts } = buildAssembly(scene, preset)

    // Pointer drag orbit
    let dragging = false
    let lastX = 0
    let lastY = 0
    const onPointerDown = (e: PointerEvent) => {
      dragging = true
      lastX = e.clientX
      lastY = e.clientY
      renderer.domElement.setPointerCapture(e.pointerId)
    }
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      lastX = e.clientX
      lastY = e.clientY
      theta -= dx * 0.008
      phi = Math.max(0.28, Math.min(1.48, phi - dy * 0.008))
      updateCamera()
    }
    const onPointerUp = () => {
      dragging = false
    }
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      radius = Math.max(3.6, Math.min(11.5, radius + e.deltaY * 0.004))
      updateCamera()
    }

    const dom = renderer.domElement
    dom.style.touchAction = 'none'
    dom.style.cursor = 'grab'
    dom.addEventListener('pointerdown', onPointerDown)
    dom.addEventListener('pointermove', onPointerMove)
    dom.addEventListener('pointerup', onPointerUp)
    dom.addEventListener('pointercancel', onPointerUp)
    dom.addEventListener('wheel', onWheel, { passive: false })

    const resizeObserver = new ResizeObserver(() => {
      if (!mount) return
      const w = mount.clientWidth || 720
      const h = mount.clientHeight || 420
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    })
    resizeObserver.observe(mount)

    let rafId = 0
    const clock = new THREE.Clock()
    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const dt = Math.min(clock.getDelta(), 0.05)

      group.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mat = (obj as THREE.Mesh).material as THREE.MeshStandardMaterial
          if (mat && 'wireframe' in mat) mat.wireframe = wireframeRef.current
        }
      })

      if (playingRef.current) {
        if (!dragging) {
          theta += dt * 0.18
          updateCamera()
        }
        for (const item of animatedParts) {
          item.mesh.rotation[item.axis] += dt * item.speed
        }
      }

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      dom.removeEventListener('pointerdown', onPointerDown)
      dom.removeEventListener('pointermove', onPointerMove)
      dom.removeEventListener('pointerup', onPointerUp)
      dom.removeEventListener('pointercancel', onPointerUp)
      dom.removeEventListener('wheel', onWheel)
      renderer.dispose()
    }
  }, [preset, resetTick])

  return (
    <div
      ref={containerRef}
      className={
        isFullscreen
          ? 'fixed inset-0 z-[99999] bg-slate-950 flex flex-col'
          : 'rounded-2xl overflow-hidden border border-slate-200 bg-slate-950 shadow-sm'
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-white">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-teal-600/20 text-teal-300 border border-teal-500/30 text-[11px] font-bold">
            <Box className="w-3.5 h-3.5" /> Interactive 3D Workbench
          </span>
          <span className="text-xs font-semibold text-slate-200 truncate">
            {code} — {title}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-100 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pause' : 'Run'}
          </button>
          <button
            type="button"
            onClick={() => setWireframe((w) => !w)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-100 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            {wireframe ? 'Solid' : 'Cutaway'}
          </button>
          <button
            type="button"
            onClick={() => setResetTick((t) => t + 1)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-100 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => setIsFullscreen((f) => !f)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 text-xs font-semibold text-white cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            {isFullscreen ? 'Exit' : 'Fullscreen'}
          </button>
        </div>
      </div>

      <div className={isFullscreen ? 'relative flex-1 w-full' : 'relative w-full h-[400px] sm:h-[460px]'}>
        <div ref={mountRef} className="w-full h-full" />
        <div className="pointer-events-none absolute bottom-3 left-3 px-3 py-1.5 rounded-lg bg-slate-900/85 border border-slate-700/80 text-[11px] text-slate-300 font-medium">
          Drag to orbit 360° • Scroll to zoom • Interactive Three.js Laboratory Assembly
        </div>
      </div>
    </div>
  )
}
