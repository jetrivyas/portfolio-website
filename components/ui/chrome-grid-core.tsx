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

    // Scene, Camera, Renderer
    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x000000, 0.05)

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000)
    camera.position.set(0, -6, 8)
    camera.lookAt(0, 0, 0)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Keypad Grid Matrix
    const rows = 10
    const cols = 16
    const keyWidth = 0.9
    const keyHeight = 0.9
    const keyDepth = 0.3
    const spacing = 1.1

    const keyGroup = new THREE.Group()
    const keys: THREE.Mesh[] = []
    const geometry = new THREE.BoxGeometry(keyWidth, keyHeight, keyDepth)

    // Base Keypad Material (Chrome / Dark Metallic)
    const material = new THREE.MeshStandardMaterial({
      color: 0x111827,
      metalness: 0.85,
      roughness: 0.15,
      wireframe: false,
    })

    // Key Edges / Wireframe Material for Tech Vibe
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.4,
    })

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const keyMesh = new THREE.Mesh(geometry, material)
        const posX = (c - cols / 2 + 0.5) * spacing
        const posY = (r - rows / 2 + 0.5) * spacing
        keyMesh.position.set(posX, posY, 0)

        // Add wireframe outlines for keypads
        const edges = new THREE.EdgesGeometry(geometry)
        const line = new THREE.LineSegments(edges, edgeMaterial)
        keyMesh.add(line)

        keyGroup.add(keyMesh)
        keys.push(keyMesh)
      }
    }

    scene.add(keyGroup)

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    const purpleLight = new THREE.PointLight(0x8b5cf6, 4, 25)
    purpleLight.position.set(-8, 5, 5)
    scene.add(purpleLight)

    const cyanLight = new THREE.PointLight(0x06b6d4, 4, 25)
    cyanLight.position.set(8, -5, 5)
    scene.add(cyanLight)

    const pinkLight = new THREE.PointLight(0xec4899, 3, 20)
    pinkLight.position.set(0, 0, 6)
    scene.add(pinkLight)

    // Mouse Interaction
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

      // Smooth mouse follow
      targetX += (mouseX - targetX) * 0.05
      targetY += (mouseY - targetY) * 0.05

      keyGroup.rotation.x = -0.4 + targetY * 0.15
      keyGroup.rotation.y = targetX * 0.2

      // Wave animation across the keypad grid
      keys.forEach((key, index) => {
        const col = index % cols
        const row = Math.floor(index / cols)
        const dist = Math.sqrt(
          Math.pow(col - cols / 2, 2) + Math.pow(row - rows / 2, 2)
        )
        const wave = Math.sin(time * 2.5 - dist * 0.5) * 0.25
        key.position.z = wave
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
      material.dispose()
      edgeMaterial.dispose()
    }
  }, [])

  return <div ref={containerRef} className="w-full h-full absolute inset-0 z-0 bg-black" />
}
