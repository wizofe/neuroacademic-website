'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

interface GradientPoint {
  x: number
  y: number
  importance: number
  region: string
}

const BRAIN_OUTLINE = [
  // Simplified brain outline points (normalized 0-1)
  { x: 0.5, y: 0.1 }, // top
  { x: 0.7, y: 0.15 },
  { x: 0.85, y: 0.25 },
  { x: 0.92, y: 0.4 },
  { x: 0.9, y: 0.55 },
  { x: 0.85, y: 0.7 },
  { x: 0.75, y: 0.8 },
  { x: 0.6, y: 0.85 },
  { x: 0.5, y: 0.88 },
  { x: 0.4, y: 0.85 },
  { x: 0.25, y: 0.8 },
  { x: 0.15, y: 0.7 },
  { x: 0.1, y: 0.55 },
  { x: 0.08, y: 0.4 },
  { x: 0.15, y: 0.25 },
  { x: 0.3, y: 0.15 },
]

const IMPORTANCE_REGIONS = [
  { name: 'Default Mode Network', x: 0.45, y: 0.35, importance: 0.9, color: '#ef4444' },
  { name: 'Salience Network', x: 0.55, y: 0.45, importance: 0.85, color: '#f97316' },
  { name: 'Social Brain', x: 0.35, y: 0.55, importance: 0.78, color: '#eab308' },
  { name: 'Sensory Cortex', x: 0.65, y: 0.3, importance: 0.65, color: '#22c55e' },
  { name: 'Motor Areas', x: 0.5, y: 0.22, importance: 0.45, color: '#0ea5e9' },
  { name: 'Visual Cortex', x: 0.75, y: 0.55, importance: 0.55, color: '#8b5cf6' },
]

export default function SmoothGradVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [isAnimating, setIsAnimating] = useState(true)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * window.devicePixelRatio
      canvas.height = rect.height * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    let animationId: number
    let time = 0

    const draw = () => {
      const width = canvas.width / window.devicePixelRatio
      const height = canvas.height / window.devicePixelRatio
      ctx.clearRect(0, 0, width, height)

      time += 0.02

      // Draw brain outline
      ctx.beginPath()
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.5)'
      ctx.lineWidth = 2
      BRAIN_OUTLINE.forEach((point, i) => {
        const x = point.x * width
        const y = point.y * height
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      })
      ctx.closePath()
      ctx.stroke()

      // Draw gradient importance heatmap
      IMPORTANCE_REGIONS.forEach((region) => {
        const x = region.x * width
        const y = region.y * height
        const baseRadius = 40 + region.importance * 30
        const pulseRadius = isAnimating ? baseRadius + Math.sin(time * 2) * 5 : baseRadius

        // Create radial gradient for heatmap effect
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, pulseRadius)
        gradient.addColorStop(0, region.color + 'cc')
        gradient.addColorStop(0.5, region.color + '66')
        gradient.addColorStop(1, region.color + '00')

        ctx.beginPath()
        ctx.arc(x, y, pulseRadius, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()

        // Draw center point
        ctx.beginPath()
        ctx.arc(x, y, 4, 0, Math.PI * 2)
        ctx.fillStyle = region.color
        ctx.fill()
        ctx.strokeStyle = 'white'
        ctx.lineWidth = 1
        ctx.stroke()
      })

      // Draw connections between regions (functional connectivity)
      ctx.setLineDash([5, 5])
      IMPORTANCE_REGIONS.forEach((region1, i) => {
        IMPORTANCE_REGIONS.slice(i + 1).forEach((region2) => {
          const dist = Math.sqrt(
            Math.pow(region1.x - region2.x, 2) + Math.pow(region1.y - region2.y, 2)
          )
          if (dist < 0.35) {
            const x1 = region1.x * width
            const y1 = region1.y * height
            const x2 = region2.x * width
            const y2 = region2.y * height

            const gradient = ctx.createLinearGradient(x1, y1, x2, y2)
            gradient.addColorStop(0, region1.color + '60')
            gradient.addColorStop(1, region2.color + '60')

            ctx.beginPath()
            ctx.moveTo(x1, y1)
            ctx.lineTo(x2, y2)
            ctx.strokeStyle = gradient
            ctx.lineWidth = 1
            ctx.stroke()
          }
        })
      })
      ctx.setLineDash([])

      // Draw SmoothGrad noise effect
      if (isAnimating) {
        const noisePoints = 50
        for (let i = 0; i < noisePoints; i++) {
          const region = IMPORTANCE_REGIONS[Math.floor(Math.random() * IMPORTANCE_REGIONS.length)]
          const offsetX = (Math.random() - 0.5) * 60
          const offsetY = (Math.random() - 0.5) * 60
          const x = region.x * width + offsetX
          const y = region.y * height + offsetY
          const alpha = Math.random() * 0.3 * region.importance

          ctx.beginPath()
          ctx.arc(x, y, 2, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`
          ctx.fill()
        }
      }

      animationId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationId)
    }
  }, [isAnimating])

  return (
    <div className="relative w-full h-full">
      <canvas
        ref={canvasRef}
        className="w-full h-full rounded-xl bg-slate-900/80"
      />

      {/* Legend */}
      <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-sm rounded-lg p-3 border border-slate-700">
        <div className="text-xs font-medium text-white mb-2">Attribution Importance</div>
        <div className="flex items-center gap-2">
          <div className="w-20 h-2 rounded-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500" />
          <div className="flex justify-between w-20 text-xs text-slate-400">
            <span>Low</span>
            <span>High</span>
          </div>
        </div>
      </div>

      {/* Regions list */}
      <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-sm rounded-lg p-3 border border-slate-700">
        <div className="text-xs font-medium text-white mb-2">Key Brain Regions</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {IMPORTANCE_REGIONS.slice(0, 6).map((region) => (
            <motion.div
              key={region.name}
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-2 cursor-pointer"
              onMouseEnter={() => setSelectedRegion(region.name)}
              onMouseLeave={() => setSelectedRegion(null)}
            >
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: region.color }}
              />
              <span className="text-xs text-slate-300 truncate">{region.name}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Toggle animation */}
      <button
        onClick={() => setIsAnimating(!isAnimating)}
        className="absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-slate-800/90 text-xs text-slate-300 hover:text-white border border-slate-700 hover:border-slate-600 transition-colors"
      >
        {isAnimating ? 'Pause' : 'Animate'}
      </button>
    </div>
  )
}
