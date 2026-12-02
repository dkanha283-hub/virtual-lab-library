import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export function HeroEngineering3D() {
  const mountRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let renderer: THREE.WebGLRenderer | null = null
    let frameId = 0

    try {
      const width = Math.max(container.clientWidth, 280)
      const height = Math.max(container.clientHeight, 260)

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
      camera.position.set(0, 0.35, 6.2)

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setSize(width, height)
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.15
      container.innerHTML = ''
      container.appendChild(renderer.domElement)

      // Studio + Cyber Engineering Lighting
      const ambient = new THREE.AmbientLight(0x93c5fd, 0.65)
      scene.add(ambient)

      const keyLight = new THREE.DirectionalLight(0x38bdf8, 2.2)
      keyLight.position.set(4, 5, 5)
      scene.add(keyLight)

      const rimLight = new THREE.PointLight(0x2dd4bf, 3.2, 16)
      rimLight.position.set(-4, -2, 3)
      scene.add(rimLight)

      const violetLight = new THREE.PointLight(0x818cf8, 2.4, 16)
      violetLight.position.set(3, -3, -2)
      scene.add(violetLight)

      // Master Assembly: Electric Machine (Stator + Copper Windings + Spinning Rotor + Flux Rings)
      const machineGroup = new THREE.Group()
      machineGroup.rotation.set(0.28, -0.45, 0.08)
      scene.add(machineGroup)

      const steelMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        metalness: 0.85,
        roughness: 0.25,
      })

      const copperMat = new THREE.MeshStandardMaterial({
        color: 0xd97706,
        emissive: 0x7c2d12,
        emissiveIntensity: 0.35,
        metalness: 0.9,
        roughness: 0.22,
      })

      const cyanGlowMat = new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.9,
        metalness: 0.4,
        roughness: 0.2,
      })

      const blueWireMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0.24,
      })

      // Outer Stator Casing & Technical Wireframe Shell
      const statorRing = new THREE.Mesh(new THREE.TorusGeometry(1.58, 0.22, 20, 64), steelMat)
      machineGroup.add(statorRing)

      const statorWire = new THREE.Mesh(new THREE.TorusGeometry(1.66, 0.28, 12, 36), blueWireMat)
      machineGroup.add(statorWire)

      // 10 Radial Copper Stator Windings
      for (let i = 0; i < 10; i++) {
        const angle = (i / 10) * Math.PI * 2
        const coil = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.56), copperMat)
        coil.position.set(Math.cos(angle) * 1.24, Math.sin(angle) * 1.24, 0)
        coil.rotation.z = angle
        machineGroup.add(coil)
      }

      // Rotating Armature / Rotor Assembly
      const rotorGroup = new THREE.Group()
      machineGroup.add(rotorGroup)

      const rotorCore = new THREE.Mesh(
        new THREE.CylinderGeometry(0.74, 0.74, 0.95, 24),
        steelMat
      )
      rotorCore.rotation.x = Math.PI / 2
      rotorGroup.add(rotorCore)

      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.16, 2.35, 18),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.92, roughness: 0.16 })
      )
      shaft.rotation.x = Math.PI / 2
      rotorGroup.add(shaft)

      // Glowing Rotor Conductors
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 1.05), cyanGlowMat)
        bar.position.set(Math.cos(angle) * 0.76, Math.sin(angle) * 0.76, 0)
        rotorGroup.add(bar)
      }

      // Electromagnetic Flux Rings
      const fluxRing1 = new THREE.Mesh(
        new THREE.TorusGeometry(2.15, 0.02, 12, 90),
        new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.65 })
      )
      fluxRing1.rotation.set(Math.PI / 2.6, 0.35, 0)
      machineGroup.add(fluxRing1)

      const fluxRing2 = new THREE.Mesh(
        new THREE.TorusGeometry(2.42, 0.015, 12, 90),
        new THREE.MeshBasicMaterial({ color: 0x818cf8, transparent: true, opacity: 0.45 })
      )
      fluxRing2.rotation.set(-Math.PI / 3, -0.45, 0.2)
      machineGroup.add(fluxRing2)

      // Orbiting Electron / Current Signal Particles
      const count = 90
      const positions = new Float32Array(count * 3)
      for (let i = 0; i < count; i++) {
        const radius = 1.9 + Math.random() * 1.35
        const theta = Math.random() * Math.PI * 2
        const phi = (Math.random() - 0.5) * Math.PI
        positions[i * 3] = radius * Math.cos(theta) * Math.cos(phi)
        positions[i * 3 + 1] = radius * Math.sin(phi)
        positions[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi)
      }
      const particlesGeo = new THREE.BufferGeometry()
      particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      const particles = new THREE.Points(
        particlesGeo,
        new THREE.PointsMaterial({
          color: 0x38bdf8,
          size: 0.055,
          transparent: true,
          opacity: 0.85,
        })
      )
      scene.add(particles)

      let targetX = 0
      let targetY = 0
      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect()
        const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1
        const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1
        targetX = Math.max(-1, Math.min(1, nx)) * 0.32
        targetY = Math.max(-1, Math.min(1, ny)) * 0.22
      }
      window.addEventListener('pointermove', onPointerMove, { passive: true })

      const resizeObserver = new ResizeObserver(() => {
        if (!container || !renderer) return
        const w = Math.max(container.clientWidth, 240)
        const h = Math.max(container.clientHeight, 240)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
      })
      resizeObserver.observe(container)

      const clock = new THREE.Clock()
      const animate = () => {
        frameId = requestAnimationFrame(animate)
        const elapsed = clock.getElapsedTime()

        if (!reducedMotion) {
          rotorGroup.rotation.z = elapsed * 1.45
          fluxRing1.rotation.z = elapsed * 0.35
          fluxRing2.rotation.z = -elapsed * 0.28
          particles.rotation.y = elapsed * 0.14
          machineGroup.position.y = Math.sin(elapsed * 1.3) * 0.08
          machineGroup.rotation.y += (-0.45 + targetX - machineGroup.rotation.y) * 0.04
          machineGroup.rotation.x += (0.28 + targetY - machineGroup.rotation.x) * 0.04
        }

        renderer?.render(scene, camera)
      }
      animate()

      return () => {
        cancelAnimationFrame(frameId)
        window.removeEventListener('pointermove', onPointerMove)
        resizeObserver.disconnect()
        scene.traverse((obj) => {
          const mesh = obj as THREE.Mesh
          if (mesh.geometry) mesh.geometry.dispose()
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose())
          } else if (mesh.material) {
            mesh.material.dispose()
          }
        })
        renderer?.dispose()
      }
    } catch {
      return undefined
    }
  }, [])

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D Electric Machine Model"
      className="w-full h-[260px] sm:h-[320px] lg:h-[360px] relative cursor-grab active:cursor-grabbing"
    />
  )
}
