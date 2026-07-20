'use client'

import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function ChromeGridCore() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight

    // Scene setup with atmospheric dark fog
    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x050714, 0.04)

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 1000)
    camera.position.set(0, -6.5, 7.5)
    camera.lookAt(0, 0, 0)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Keypad Grid Matrix parameters
    const rows = 12
    const cols = 18
    const keyWidth = 0.85
    const keyHeight = 0.85
    const keyDepth = 0.35
    const spacing = 1.05

    const keyGroup = new THREE.Group()
    const keys: { mesh: THREE.Mesh; line: THREE.LineSegments; col: number; row: number; origX: number; origY: number }[] = []
    const geometry = new THREE.BoxGeometry(keyWidth, keyHeight, keyDepth)

    // Sleek Dark Chrome Metallic Material
    const baseMaterial = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.9,
      roughness: 0.12,
    })

    // Glowing Neon Edge Material
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.6,
    })

    const edgesGeometry = new THREE.EdgesGeometry(geometry)

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const mesh = new THREE.Mesh(geometry, baseMaterial)
        const posX = (c - cols / 2 + 0.5) * spacing
        const posY = (r - rows / 2 + 0.5) * spacing
        mesh.position.set(posX, posY, 0)

        // Neon outline
        const line = new THREE.LineSegments(edgesGeometry, edgeMaterial)
        mesh.add(line)

        keyGroup.add(mesh)
        keys.push({ mesh, line, col: c, row: r, origX: posX, origY: posY })
      }
    }

    scene.add(keyGroup)

    // Floating 3D Particles
    const particleCount = 120
    const particleGeo = new THREE.BufferGeometry()
    const particlePos = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePos[i] = (Math.random() - 0.5) * 30
      particlePos[i + 1] = (Math.random() - 0.5) * 30
      particlePos[i + 2] = Math.random() * 10 - 2
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3))
    const particleMat = new THREE.PointsMaterial({
      size: 0.08,
      color: 0xa855f7,
      transparent: true,
      opacity: 0.7,
    })

    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Dynamic Colored Lighting System
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4)
    scene.add(ambientLight)

    const purpleLight = new THREE.PointLight(0x9333ea, 5, 30)
    purpleLight.position.set(-10, 8, 6)
    scene.add(purpleLight)

    const cyanLight = new THREE.PointLight(0x06b6d4, 5, 30)
    cyanLight.position.set(10, -8, 6)
    scene.add(cyanLight)

    const pinkLight = new THREE.PointLight(0xf43f5e, 4, 25)
    pinkLight.position.set(0, 4, 8)
    scene.add(pinkLight)

    // Mouse Interaction setup
    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 2
      mouseY = (event.clientY / window.innerHeight - 0.5) * 2
    }

    window.addEventListener('mousemove', handleMouseMove)

    // Resize Handler
    const handleResize = () => {
      if (!containerRef.current) return
      const w = containerRef.current.clientWidth
      const h = containerRef.current.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('resize', handleResize)

    // Animation Loop
    let animationFrameId: number
    const clock = new THREE.Clock()

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)

      const time = clock.getElapsedTime()

      // Smooth camera tilt follow mouse
      targetX += (mouseX - targetX) * 0.06
      targetY += (mouseY - targetY) * 0.06

      keyGroup.rotation.x = -0.35 + targetY * 0.2
      keyGroup.rotation.y = targetX * 0.25

      // Orbiting lights
      purpleLight.position.x = Math.sin(time * 0.7) * 12
      purpleLight.position.y = Math.cos(time * 0.5) * 8
      cyanLight.position.x = -Math.sin(time * 0.6) * 12
      cyanLight.position.y = -Math.cos(time * 0.8) * 8

      // Rotate background particle stars slowly
      particles.rotation.z = time * 0.02

      // Interactive 3D Ripple Wave calculation for keycaps
      const mouseWorldX = targetX * 8
      const mouseWorldY = -targetY * 6

      keys.forEach(({ mesh, origX, origY }) => {
        // Base ambient wave
        const distFromCenter = Math.sqrt(origX * origX + origY * origY)
        const baseWave = Math.sin(time * 2.2 - distFromCenter * 0.4) * 0.2

        // Interactive mouse proximity wave
        const distFromMouse = Math.sqrt(
          Math.pow(origX - mouseWorldX, 2) + Math.pow(origY - mouseWorldY, 2)
        )
        const mouseEffect = Math.max(0, 1 - distFromMouse / 4.5) * 0.6 * Math.sin(time * 6 - distFromMouse * 1.5)

        mesh.position.z = baseWave + mouseEffect
      })

      renderer.render(scene, camera)
    }

    animate()

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      geometry.dispose()
      edgesGeometry.dispose()
      baseMaterial.dispose()
      edgeMaterial.dispose()
      particleGeo.dispose()
      particleMat.dispose()
    }
  }, [])

  return <div ref={containerRef} className="w-full h-full absolute inset-0 z-0 bg-black" />
}
