'use client'

import React from 'react'

interface ChromeGridProps {
  isVisible?: boolean
}

export function ChromeGrid({ isVisible = true }: ChromeGridProps) {
  if (!isVisible) {
    return <div className="h-full w-full bg-black relative z-0" />
  }

  return (
    <div className="h-full w-full bg-black relative z-0 flex items-center justify-center overflow-hidden">
      {/* Grid pattern background */}
      <div className="absolute inset-0 opacity-25">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>
      
      {/* Subtle perspective radial gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black pointer-events-none" />
    </div>
  )
}