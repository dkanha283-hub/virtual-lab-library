import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Maximize2, Minimize2, RotateCcw, Play, Pause, Eye, Layers, Box } from 'lucide-react'
import type { ModelPresetId } from '../../types/lab'

interface Universal3DLabViewerProps {
  preset: ModelPresetId
  title: string
  code: string
}

function createNameplateTexture(
  title: string,
  line1: string,
  line2: string,
  bg = '#172033',
  fg = '#FFFFFF'
): THREE.CanvasTexture {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 192
  const ctx = c.getContext('2d')!
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, 512, 192)
  ctx.strokeStyle = '#38bdf8'
  ctx.lineWidth = 6
  ctx.strokeRect(8, 8, 496, 176)
  ctx.fillStyle = fg
  ctx.font = 'bold 30px Inter, system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(title.slice(0, 26), 256, 62)
  ctx.fillStyle = '#cbd5e1'
  ctx.font = '600 22px monospace'
  ctx.fillText(line1.slice(0, 32), 256, 112)
  ctx.fillStyle = '#94a3b8'
  ctx.font = '500 18px monospace'
  ctx.fillText(line2.slice(0, 36), 256, 152)
  const tex = new THREE.CanvasTexture(c)
  tex.needsUpdate = true
  return tex
}

function createVariacDialTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 256
  const ctx = c.getContext('2d')!
  ctx.fillStyle = '#0f172a'
  ctx.beginPath()
  ctx.arc(128, 128, 124, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = '#e2e8f0'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.arc(128, 128, 112, 0, Math.PI * 2)
  ctx.stroke()

  for (let i = 0; i <= 24; i++) {
    const ang = -Math.PI * 0.78 + (i / 24) * Math.PI * 1.56
    const r1 = i % 4 === 0 ? 84 : 96
    const r2 = 108
    ctx.strokeStyle = i >= 20 ? '#ef4444' : '#f8fafc'
    ctx.lineWidth = i % 4 === 0 ? 3 : 1.5
    ctx.beginPath()
    ctx.moveTo(128 + Math.cos(ang) * r1, 128 + Math.sin(ang) * r1)
    ctx.lineTo(128 + Math.cos(ang) * r2, 128 + Math.sin(ang) * r2)
    ctx.stroke()
    if (i % 4 === 0) {
      const val = Math.round((i / 24) * 240)
      ctx.fillStyle = '#f8fafc'
      ctx.font = 'bold 14px monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(String(val), 128 + Math.cos(ang) * 66, 128 + Math.sin(ang) * 66)
    }
  }
  ctx.fillStyle = '#38bdf8'
  ctx.font = 'bold 14px Inter, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('VARIAC (V)', 128, 188)
  const tex = new THREE.CanvasTexture(c)
  tex.needsUpdate = true
  return tex
}

function createPanelMeterCanvas(label: string, unit: string, accent: string) {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 192
  const tex = new THREE.CanvasTexture(c)
  const update = (val: number, maxVal: number) => {
    const ctx = c.getContext('2d')!
    ctx.fillStyle = '#f8fafc'
    ctx.fillRect(0, 0, 256, 192)
    ctx.strokeStyle = '#cbd5e1'
    ctx.lineWidth = 6
    ctx.strokeRect(4, 4, 248, 184)

    // Analog arc
    ctx.strokeStyle = '#334155'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.arc(128, 134, 82, Math.PI * 1.15, Math.PI * 1.85)
    ctx.stroke()

    for (let i = 0; i <= 10; i++) {
      const ang = Math.PI * 1.15 + (i / 10) * Math.PI * 0.7
      ctx.strokeStyle = i >= 8 ? '#dc2626' : '#475569'
      ctx.lineWidth = i % 2 === 0 ? 2.5 : 1.5
      ctx.beginPath()
      ctx.moveTo(128 + Math.cos(ang) * 68, 134 + Math.sin(ang) * 68)
      ctx.lineTo(128 + Math.cos(ang) * 82, 134 + Math.sin(ang) * 82)
      ctx.stroke()
    }

    const ratio = Math.max(0, Math.min(1, val / Math.max(1e-6, maxVal)))
    const needleAng = Math.PI * 1.15 + ratio * Math.PI * 0.7
    ctx.strokeStyle = '#dc2626'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.moveTo(128, 134)
    ctx.lineTo(128 + Math.cos(needleAng) * 74, 134 + Math.sin(needleAng) * 74)
    ctx.stroke()

    ctx.fillStyle = '#0f172a'
    ctx.beginPath()
    ctx.arc(128, 134, 8, 0, Math.PI * 2)
    ctx.fill()

    // Digital readout strip
    ctx.fillStyle = '#0f172a'
    ctx.fillRect(28, 144, 200, 34)
    ctx.fillStyle = accent
    ctx.font = 'bold 20px monospace'
    ctx.textAlign = 'center'
    ctx.fillText(`${val.toFixed(1)} ${unit}`, 128, 168)

    ctx.fillStyle = '#334155'
    ctx.font = 'bold 16px Inter, sans-serif'
    ctx.fillText(label, 128, 30)
    tex.needsUpdate = true
  }
  update(0, 100)
  return { tex, update }
}

function addBindingPost(
  parent: THREE.Object3D,
  x: number,
  y: number,
  z: number,
  capColor: number,
  brassMat: THREE.Material
): THREE.Vector3 {
  const postGrp = new THREE.Group()
  postGrp.position.set(x, y, z)
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.068, 0.06, 16), brassMat)
  collar.position.y = 0.03
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.056, 0.056, 0.12, 16),
    new THREE.MeshStandardMaterial({ color: capColor, roughness: 0.28, metalness: 0.15 })
  )
  cap.position.y = 0.11
  postGrp.add(collar, cap)
  parent.add(postGrp)
  return new THREE.Vector3(x, y + 0.16, z)
}

function addDrapedCable(
  parent: THREE.Object3D,
  p1: THREE.Vector3,
  p2: THREE.Vector3,
  color: number,
  sag = 0.28
) {
  const mid1 = p1.clone().lerp(p2, 0.33)
  mid1.y = Math.max(0.08, Math.min(p1.y, p2.y) - sag * 0.5)
  mid1.z += 0.35
  const mid2 = p1.clone().lerp(p2, 0.67)
  mid2.y = Math.max(0.08, Math.min(p1.y, p2.y) - sag * 0.5)
  mid2.z += 0.35
  const curve = new THREE.CatmullRomCurve3(
    [p1, p1.clone().add(new THREE.Vector3(0, 0.18, 0.1)), mid1, mid2, p2.clone().add(new THREE.Vector3(0, 0.18, 0.1)), p2],
    false,
    'catmullrom',
    0.4
  )
  const tubeGeo = new THREE.TubeGeometry(curve, 44, 0.028, 10, false)
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0.08 })
  const mesh = new THREE.Mesh(tubeGeo, mat)
  mesh.castShadow = true
  parent.add(mesh)
}

function buildStudioLabBench(scene: THREE.Scene, preset: ModelPresetId, code: string, title: string) {
  const benchGroup = new THREE.Group()
  scene.add(benchGroup)

  const animatedParts: { mesh: THREE.Object3D; axis: 'x' | 'y' | 'z'; speed: number }[] = []
  const explodeTargets: { mesh: THREE.Object3D; basePos: THREE.Vector3; offset: THREE.Vector3 }[] = []
  const cutawayTargets: THREE.MeshStandardMaterial[] = []

  // B-H Curve Gold-Standard White Laminate Bench + Steel Apron + ESD Mat + Back Wall
  const table = new THREE.Mesh(
    new THREE.BoxGeometry(11.6, 0.34, 5.8),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.42, metalness: 0.04 })
  )
  table.position.set(0, -0.17, 0)
  table.receiveShadow = true
  benchGroup.add(table)

  const apron = new THREE.Mesh(
    new THREE.BoxGeometry(11.0, 0.44, 5.2),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5, roughness: 0.48 })
  )
  apron.position.set(0, -0.56, 0)
  benchGroup.add(apron)

  const esdMat = new THREE.Mesh(
    new THREE.BoxGeometry(10.6, 0.03, 4.9),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.72 })
  )
  esdMat.position.set(0, 0.015, 0)
  esdMat.receiveShadow = true
  benchGroup.add(esdMat)

  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(14.0, 4.8, 0.2),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.85 })
  )
  backWall.position.set(0, 2.1, -2.55)
  backWall.receiveShadow = true
  benchGroup.add(backWall)

  // Shared PBR Materials matching B-H Curve
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.82, roughness: 0.24 })
  const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x172033, metalness: 0.65, roughness: 0.35 })
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.88, roughness: 0.2 })
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.88, roughness: 0.2 })
  const acrylicMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.34,
    roughness: 0.12,
    metalness: 0.05,
  })
  const chassisBlueMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, metalness: 0.38, roughness: 0.4 })
  const chassisTealMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, metalness: 0.38, roughness: 0.4 })
  cutawayTargets.push(chassisBlueMat, chassisTealMat)

  // 1. LEFT: Regulated Mains & Variac Supply Unit
  const supplyGrp = new THREE.Group()
  supplyGrp.position.set(-3.4, 0.03, -0.35)
  const supplyBox = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.35, 1.55), darkSteelMat)
  supplyBox.position.y = 0.675
  supplyGrp.add(supplyBox)

  const supplyPlate = new THREE.Mesh(
    new THREE.PlaneGeometry(1.55, 0.52),
    new THREE.MeshBasicMaterial({
      map: createNameplateTexture('LAB POWER SUPPLY', '230 V AC / 0–240 V', '50 Hz • MCB Protected'),
    })
  )
  supplyPlate.position.set(0, 1.02, 0.785)
  supplyGrp.add(supplyPlate)

  // Variac rotary dial on top
  const variacBody = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.26, 28), steelMat)
  variacBody.position.set(0, 1.48, 0)
  supplyGrp.add(variacBody)
  const dialFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.42, 28),
    new THREE.MeshBasicMaterial({ map: createVariacDialTexture() })
  )
  dialFace.rotation.x = -Math.PI / 2
  dialFace.position.set(0, 1.615, 0)
  supplyGrp.add(dialFace)
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.18, 20), darkSteelMat)
  knob.position.set(0, 1.7, 0)
  supplyGrp.add(knob)
  animatedParts.push({ mesh: knob, axis: 'y', speed: 0.55 })

  const supLive = addBindingPost(supplyGrp, -0.38, 0.22, 0.78, 0xdc2626, brassMat).add(supplyGrp.position)
  const supNeut = addBindingPost(supplyGrp, 0.38, 0.22, 0.78, 0x172033, brassMat).add(supplyGrp.position)
  benchGroup.add(supplyGrp)

  // 2. RIGHT-BACK: Dual-Meter Instrumentation Console
  const consoleGrp = new THREE.Group()
  consoleGrp.position.set(3.2, 0.03, -0.65)
  const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(2.55, 1.55, 1.25), darkSteelMat)
  consoleBox.position.y = 0.775
  consoleGrp.add(consoleBox)

  const meter1 = createPanelMeterCanvas('VOLTMETER (V)', 'V', '#38bdf8')
  const meter2 = createPanelMeterCanvas('AMMETER (I)', 'A', '#34d399')

  const m1Face = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.78), new THREE.MeshBasicMaterial({ map: meter1.tex }))
  m1Face.position.set(-0.6, 0.96, 0.635)
  consoleGrp.add(m1Face)

  const m2Face = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.78), new THREE.MeshBasicMaterial({ map: meter2.tex }))
  m2Face.position.set(0.6, 0.96, 0.635)
  consoleGrp.add(m2Face)

  const conPlate = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 0.34),
    new THREE.MeshBasicMaterial({
      map: createNameplateTexture(code, title.slice(0, 30), 'CALIBRATED CLASS 0.5 PANEL', '#0f172a', '#38bdf8'),
    })
  )
  conPlate.position.set(0, 0.34, 0.635)
  consoleGrp.add(conPlate)

  const metIn1 = addBindingPost(consoleGrp, -0.75, 0.08, 0.64, 0xdc2626, brassMat).add(consoleGrp.position)
  const metIn2 = addBindingPost(consoleGrp, 0.75, 0.08, 0.64, 0x2563eb, brassMat).add(consoleGrp.position)
  benchGroup.add(consoleGrp)

  // 3. CENTERPIECE: Domain-Specific Studio-Grade Engineering Apparatus
  const centerGrp = new THREE.Group()
  centerGrp.position.set(0, 0.03, 0.25)

  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.18, 2.2), darkSteelMat)
  basePlate.position.y = 0.09
  centerGrp.add(basePlate)

  const appPlate = new THREE.Mesh(
    new THREE.PlaneGeometry(1.9, 0.44),
    new THREE.MeshBasicMaterial({
      map: createNameplateTexture('TEST APPARATUS', code, title.slice(0, 32), '#1e3a8a', '#ffffff'),
    })
  )
  appPlate.position.set(0, 0.1, 1.11)
  centerGrp.add(appPlate)

  const appTermL = addBindingPost(centerGrp, -1.35, 0.18, 0.85, 0xdc2626, brassMat).add(centerGrp.position)
  const appTermR = addBindingPost(centerGrp, 1.35, 0.18, 0.85, 0x2563eb, brassMat).add(centerGrp.position)

  if (preset === 'dc-shunt-motor' || preset === 'three-phase-induction') {
    // Coupled Motor-Generator Set with Copper Armature + Finned Stator + Brass Commutator
    const yoke1 = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 1.18, 32), chassisBlueMat)
    yoke1.rotation.z = Math.PI / 2
    yoke1.position.set(-0.82, 0.86, -0.05)
    centerGrp.add(yoke1)
    explodeTargets.push({ mesh: yoke1, basePos: yoke1.position.clone(), offset: new THREE.Vector3(0, 0.75, 0) })

    const yoke2 = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 1.12, 32), chassisTealMat)
    yoke2.rotation.z = Math.PI / 2
    yoke2.position.set(0.82, 0.86, -0.05)
    centerGrp.add(yoke2)
    explodeTargets.push({ mesh: yoke2, basePos: yoke2.position.clone(), offset: new THREE.Vector3(0, 0.75, 0) })

    // Internal Copper Rotor Windings + Shaft + Brass Coupling
    const rotorGrp = new THREE.Group()
    rotorGrp.position.set(0, 0.86, -0.05)
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 3.15, 24), steelMat)
    shaft.rotation.z = Math.PI / 2
    rotorGrp.add(shaft)

    for (const rx of [-0.82, 0.82]) {
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.85, 24), steelMat)
      core.rotation.z = Math.PI / 2
      core.position.x = rx
      rotorGrp.add(core)
      for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.07, 0.07), copperMat)
        bar.position.set(rx, Math.cos(ang) * 0.43, Math.sin(ang) * 0.43)
        rotorGrp.add(bar)
      }
    }
    const coupling = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.28, 20), brassMat)
    coupling.rotation.z = Math.PI / 2
    rotorGrp.add(coupling)
    centerGrp.add(rotorGrp)
    animatedParts.push({ mesh: rotorGrp, axis: 'x', speed: 3.4 })
  } else if (preset === 'logic-gate-ic-trainer') {
    // Precision PCB Trainer with Acrylic Dust Cover, DIP ICs, Copper Bus & LEDs
    const pcb = new THREE.Mesh(
      new THREE.BoxGeometry(2.9, 0.12, 1.55),
      new THREE.MeshStandardMaterial({ color: 0x065f46, roughness: 0.42, metalness: 0.15 })
    )
    pcb.position.set(0, 0.24, -0.05)
    centerGrp.add(pcb)

    for (let i = 0; i < 3; i++) {
      const ic = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.16, 0.34), darkSteelMat)
      ic.position.set(-0.85 + i * 0.85, 0.38, -0.1)
      centerGrp.add(ic)
      for (let p = 0; p < 6; p++) {
        const pin = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 0.42), steelMat)
        pin.position.set(-1.1 + i * 0.85 + p * 0.1, 0.32, -0.1)
        centerGrp.add(pin)
      }
    }

    // Glowing status LEDs
    for (let i = 0; i < 6; i++) {
      const led = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 16, 16),
        new THREE.MeshStandardMaterial({
          color: i % 2 === 0 ? 0x10b981 : 0xf59e0b,
          emissive: i % 2 === 0 ? 0x059669 : 0xd97706,
          emissiveIntensity: 0.85,
        })
      )
      led.position.set(-1.05 + i * 0.42, 0.36, 0.42)
      centerGrp.add(led)
    }

    const cover = new THREE.Mesh(new THREE.BoxGeometry(3.05, 0.65, 1.65), acrylicMat)
    cover.position.set(0, 0.56, -0.05)
    centerGrp.add(cover)
    explodeTargets.push({ mesh: cover, basePos: cover.position.clone(), offset: new THREE.Vector3(0, 0.85, 0) })
  } else if (preset === 'centrifugal-pump') {
    // Transparent Acrylic Hydraulic / Process Chamber with Brass Impeller
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 1.35, 32), acrylicMat)
    tank.position.set(-0.85, 0.86, -0.05)
    centerGrp.add(tank)
    explodeTargets.push({ mesh: tank, basePos: tank.position.clone(), offset: new THREE.Vector3(0, 0.7, 0) })

    const fluid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.52, 0.52, 0.95, 28),
      new THREE.MeshPhysicalMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.55, roughness: 0.1 })
    )
    fluid.position.set(-0.85, 0.66, -0.05)
    centerGrp.add(fluid)

    const volute = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.16, 18, 32), chassisTealMat)
    volute.position.set(0.68, 0.78, -0.05)
    centerGrp.add(volute)

    const impeller = new THREE.Group()
    impeller.position.set(0.68, 0.78, -0.05)
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.08, 0.08), brassMat)
      blade.position.set(Math.cos(ang) * 0.18, Math.sin(ang) * 0.18, 0)
      blade.rotation.z = ang
      impeller.add(blade)
    }
    centerGrp.add(impeller)
    animatedParts.push({ mesh: impeller, axis: 'z', speed: 3.0 })

    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.4, 18), steelMat)
    pipe.rotation.z = Math.PI / 2
    pipe.position.set(-0.1, 0.78, -0.05)
    centerGrp.add(pipe)
  } else {
    // Laminated Iron Core + Dual Copper Windings + Acrylic Enclosure (B-H Curve Inspired)
    const coreFrame = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.35, 0.42), steelMat)
    coreFrame.position.set(0, 0.92, -0.1)
    centerGrp.add(coreFrame)

    const coilL = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.96, 28), copperMat)
    coilL.position.set(-0.55, 0.92, -0.1)
    centerGrp.add(coilL)

    const coilR = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.96, 28), copperMat)
    coilR.position.set(0.55, 0.92, -0.1)
    centerGrp.add(coilR)

    const enclosure = new THREE.Mesh(new THREE.BoxGeometry(2.55, 1.65, 1.35), acrylicMat)
    enclosure.position.set(0, 1.0, -0.08)
    centerGrp.add(enclosure)
    explodeTargets.push({ mesh: enclosure, basePos: enclosure.position.clone(), offset: new THREE.Vector3(0, 0.85, 0) })
  }

  benchGroup.add(centerGrp)

  // 4. Draped 3D CatmullRomCurve3 Wiring Harness connecting Supply → Apparatus → Meters
  addDrapedCable(benchGroup, supLive, appTermL, 0xdc2626, 0.32)
  addDrapedCable(benchGroup, appTermR, metIn1, 0x2563eb, 0.28)
  addDrapedCable(benchGroup, metIn2, supNeut, 0x172033, 0.38)

  // Enable soft shadows on every mesh
  benchGroup.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      child.castShadow = true
      child.receiveShadow = true
    }
  })

  return { animatedParts, explodeTargets, cutawayTargets, meter1, meter2 }
}

export function Universal3DLabViewer({ preset, title, code }: Universal3DLabViewerProps) {
  const mountRef = useRef<HTMLDivElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [cutaway, setCutaway] = useState(false)
  const [exploded, setExploded] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [resetTick, setResetTick] = useState(0)

  const playingRef = useRef(isPlaying)
  playingRef.current = isPlaying
  const cutawayRef = useRef(cutaway)
  cutawayRef.current = cutaway
  const explodedRef = useRef(exploded)
  explodedRef.current = exploded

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

    const width = mount.clientWidth || 760
    const height = mount.clientHeight || 460

    const scene = new THREE.Scene()
    // Exact B-H Curve Daylight Studio Backdrop & Soft Fog
    scene.background = new THREE.Color(0xeceef2)
    scene.fog = new THREE.Fog(0xeceef2, 16, 36)

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100)
    let theta = 0.22
    let phi = 1.06
    let radius = 9.4
    const updateCamera = () => {
      camera.position.set(
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi) + 0.55,
        radius * Math.sin(phi) * Math.cos(theta)
      )
      camera.lookAt(0, 0.72, 0)
    }
    updateCamera()

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    mount.innerHTML = ''
    mount.appendChild(renderer.domElement)

    // Exact B-H Curve 3-Point Daylight Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x94a3b8, 0.9)
    hemiLight.position.set(0, 12, 0)
    scene.add(hemiLight)

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.9)
    dirLight.position.set(6, 11, 7)
    dirLight.castShadow = true
    dirLight.shadow.mapSize.width = 1024
    dirLight.shadow.mapSize.height = 1024
    dirLight.shadow.camera.near = 1
    dirLight.shadow.camera.far = 26
    const d = 7.5
    dirLight.shadow.camera.left = -d
    dirLight.shadow.camera.right = d
    dirLight.shadow.camera.top = d
    dirLight.shadow.camera.bottom = -d
    scene.add(dirLight)

    const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.36)
    fillLight.position.set(-6, 5, -4)
    scene.add(fillLight)

    const { animatedParts, explodeTargets, cutawayTargets, meter1, meter2 } = buildStudioLabBench(
      scene,
      preset,
      code,
      title
    )

    // Pointer / Touch Orbit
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
      theta -= dx * 0.007
      phi = Math.max(0.28, Math.min(1.45, phi - dy * 0.007))
      updateCamera()
    }
    const onPointerUp = () => {
      dragging = false
    }
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      radius = Math.max(4.2, Math.min(15.5, radius + e.deltaY * 0.005))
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
      const w = mount.clientWidth || 760
      const h = mount.clientHeight || 460
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    })
    resizeObserver.observe(mount)

    let rafId = 0
    let elapsed = 0
    let meterTimer = 0
    const clock = new THREE.Clock()
    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const dt = Math.min(clock.getDelta(), 0.05)

      for (const mat of cutawayTargets) {
        mat.transparent = cutawayRef.current
        mat.opacity = cutawayRef.current ? 0.28 : 1.0
      }

      for (const tgt of explodeTargets) {
        const dest = explodedRef.current ? tgt.basePos.clone().add(tgt.offset) : tgt.basePos
        tgt.mesh.position.lerp(dest, 0.1)
      }

      if (playingRef.current) {
        elapsed += dt
        meterTimer += dt
        for (const item of animatedParts) {
          item.mesh.rotation[item.axis] += dt * item.speed
        }
        if (meterTimer > 0.18) {
          meterTimer = 0
          meter1.update(218 + Math.sin(elapsed * 1.4) * 12, 300)
          meter2.update(4.6 + Math.cos(elapsed * 1.1) * 0.8, 10)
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
  }, [preset, code, title, resetTick])

  return (
    <div
      className={
        isFullscreen
          ? 'fixed inset-0 z-[99999] bg-[#ECEEF2] flex flex-col'
          : 'rounded-2xl overflow-hidden border border-slate-200 bg-[#ECEEF2] shadow-sm'
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-white border-b border-slate-200 text-slate-800">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-teal-50 text-teal-700 border border-teal-200 text-[11px] font-bold">
            <Box className="w-3.5 h-3.5" /> Studio 3D Lab Bench
          </span>
          <span className="text-xs font-bold text-slate-800 truncate">
            {code} — {title}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pause' : 'Run'}
          </button>
          <button
            type="button"
            onClick={() => setCutaway((c) => !c)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
              cutaway ? 'bg-teal-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Cutaway
          </button>
          <button
            type="button"
            onClick={() => setExploded((e) => !e)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
              exploded ? 'bg-teal-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Explode
          </button>
          <button
            type="button"
            onClick={() => setResetTick((t) => t + 1)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => setIsFullscreen((f) => !f)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-xs font-semibold text-white cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            {isFullscreen ? 'Exit' : 'Fullscreen'}
          </button>
        </div>
      </div>

      <div className={isFullscreen ? 'relative flex-1 w-full' : 'relative w-full h-[420px] sm:h-[490px]'}>
        <div ref={mountRef} className="w-full h-full" />
        <div className="pointer-events-none absolute bottom-3 left-3 px-3 py-1.5 rounded-lg bg-white/90 border border-slate-200 shadow-2xs text-[11px] text-slate-600 font-medium">
          Drag to orbit 360° • Scroll to zoom • Daylight Studio PBR Workbench with Live Panel Meters &amp; 3D Wiring Harness
        </div>
      </div>
    </div>
  )
}
