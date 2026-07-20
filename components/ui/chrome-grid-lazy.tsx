'use client'

import React from 'react'
import dynamic from 'next/dynamic'

// Dynamically import the heavy 3D Keypad Grid component with SSR disabled
const ChromeGridCore = dynamic(() => import('./chrome-grid-core'), {
  ssr: false,
  loading: () => <ChromeGridFallback />,
})

interface ChromeGridProps {
  isVisible?: boolean
}

export function ChromeGrid({ isVisible = true }: ChromeGridProps) {
  if (!isVisible) {
    return <div className="h-full w-full bg-black relative z-0" />
  }

  return (
    <div className="h-full w-full bg-black relative z-0">
      <ChromeGridCore />
    </div>
  )
}

function ChromeGridFallback() {
  return (
    <div className="h-full w-full bg-black relative z-0 flex items-center justify-center">
      {/* Lightweight CSS-only grid pattern */}
      <div className="absolute inset-0 opacity-20">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />
      </div>
      
      {/* Loading indicator */}
      <div className="text-white/30 text-sm animate-pulse">
        Initializing 3D Keypad Environment...
      </div>
    </div>
  )
}