'use client'

import React, { Suspense, lazy } from 'react'

// Lazy load the heavy 3D component
const ChromeGridCore = lazy(() => import('./chrome-grid-core'))

interface ChromeGridProps {
  isVisible?: boolean
}

export function ChromeGrid({ isVisible = true }: ChromeGridProps) {
  return (
    <div className="h-full w-full bg-black relative z-0">
      {isVisible ? (
        <Suspense fallback={<ChromeGridFallback />}>
          <ChromeGridCore />
        </Suspense>
      ) : (
        <ChromeGridFallback />
      )}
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
        Initializing 3D Environment...
      </div>
    </div>
  )
}