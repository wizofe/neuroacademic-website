'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

interface Node {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  region: string
  activation: number
}

interface Connection {
  source: number
  target: number
  strength: number
}

const BRAIN_REGIONS = [
  { name: 'Prefrontal', color: '#0ea5e9', x: 0.25, y: 0.3 },
  { name: 'Motor', color: '#22c55e', x: 0.4, y: 0.2 },
  { name: 'Sensory', color: '#eab308', x: 0.55, y: 0.25 },
  { name: 'Temporal', color: '#ef4444', x: 0.3, y: 0.6 },
  { name: 'Parietal', color: '#8b5cf6', x: 0.5, y: 0.45 },
  { name: 'Occipital', color: '#d946ef', x: 0.7, y: 0.5 },
]

export default function BrainAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const nodesRef = useRef<Node[]>([])
  const connectionsRef = useRef<Connection[]>([])
  const [isHovered, setIsHovered] = useState(false)
  const mouseRef = useRef({ x: 0, y: 0 })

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

    // Initialize nodes in brain-like shape
    const initNodes = () => {
      const nodes: Node[] = []
      const width = canvas.width / window.devicePixelRatio
      const height = canvas.height / window.devicePixelRatio
      const centerX = width / 2
      const centerY = height / 2

      // Create nodes clustered around brain regions
      BRAIN_REGIONS.forEach((region, regionIndex) => {
        const numNodes = 8 + Math.floor(Math.random() * 5)
        for (let i = 0; i < numNodes; i++) {
          const angle = Math.random() * Math.PI * 2
          const distance = Math.random() * 60 + 20
          nodes.push({
            id: nodes.length,
            x: region.x * width + Math.cos(angle) * distance,
            y: region.y * height + Math.sin(angle) * distance,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            radius: Math.random() * 3 + 2,
            region: region.name,
            activation: Math.random(),
          })
        }
      })

      nodesRef.current = nodes

      // Create connections (functional connectivity)
      const connections: Connection[] = []
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dist = Math.sqrt(
            Math.pow(nodes[i].x - nodes[j].x, 2) +
            Math.pow(nodes[i].y - nodes[j].y, 2)
          )
          if (dist < 120 && Math.random() > 0.6) {
            connections.push({
              source: i,
              target: j,
              strength: Math.random() * 0.8 + 0.2,
            })
          }
        }
      }
      connectionsRef.current = connections
    }

    initNodes()

    let time = 0
    const animate = () => {
      const width = canvas.width / window.devicePixelRatio
      const height = canvas.height / window.devicePixelRatio

      ctx.clearRect(0, 0, width, height)
      time += 0.01

      const nodes = nodesRef.current
      const connections = connectionsRef.current

      // Update node positions with subtle movement
      nodes.forEach((node, index) => {
        // Neural oscillation
        node.activation = 0.5 + 0.5 * Math.sin(time * 2 + index * 0.5)

        // Subtle drift
        node.x += node.vx
        node.y += node.vy

        // Boundary bounce
        if (node.x < 50 || node.x > width - 50) node.vx *= -1
        if (node.y < 50 || node.y > height - 50) node.vy *= -1

        // Mouse interaction
        if (isHovered) {
          const dx = mouseRef.current.x - node.x
          const dy = mouseRef.current.y - node.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 100) {
            node.activation = 1
            node.vx += dx / dist * 0.02
            node.vy += dy / dist * 0.02
          }
        }

        // Damping
        node.vx *= 0.99
        node.vy *= 0.99
      })

      // Draw connections with gradient
      connections.forEach((conn) => {
        const source = nodes[conn.source]
        const target = nodes[conn.target]
        const avgActivation = (source.activation + target.activation) / 2

        const gradient = ctx.createLinearGradient(source.x, source.y, target.x, target.y)
        const sourceRegion = BRAIN_REGIONS.find(r => r.name === source.region)
        const targetRegion = BRAIN_REGIONS.find(r => r.name === target.region)

        gradient.addColorStop(0, sourceRegion?.color || '#0ea5e9')
        gradient.addColorStop(1, targetRegion?.color || '#d946ef')

        ctx.beginPath()
        ctx.moveTo(source.x, source.y)
        ctx.lineTo(target.x, target.y)
        ctx.strokeStyle = gradient
        ctx.lineWidth = conn.strength * avgActivation * 2
        ctx.globalAlpha = avgActivation * 0.6
        ctx.stroke()
        ctx.globalAlpha = 1
      })

      // Draw nodes
      nodes.forEach((node) => {
        const region = BRAIN_REGIONS.find(r => r.name === node.region)
        const color = region?.color || '#0ea5e9'

        // Glow effect
        const gradient = ctx.createRadialGradient(
          node.x, node.y, 0,
          node.x, node.y, node.radius * 4
        )
        gradient.addColorStop(0, color)
        gradient.addColorStop(0.5, `${color}40`)
        gradient.addColorStop(1, 'transparent')

        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius * 4, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.globalAlpha = node.activation * 0.5
        ctx.fill()
        ctx.globalAlpha = 1

        // Core node
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius * (0.8 + node.activation * 0.4), 0, Math.PI * 2)
        ctx.fillStyle = color
        ctx.fill()
      })

      // Draw signal propagation
      const signalTime = (time * 10) % 1
      connections.slice(0, 5).forEach((conn, index) => {
        const source = nodes[conn.source]
        const target = nodes[conn.target]
        const t = (signalTime + index * 0.2) % 1

        const x = source.x + (target.x - source.x) * t
        const y = source.y + (target.y - source.y) * t

        ctx.beginPath()
        ctx.arc(x, y, 3, 0, Math.PI * 2)
        ctx.fillStyle = '#ffffff'
        ctx.globalAlpha = 1 - Math.abs(t - 0.5) * 2
        ctx.fill()
        ctx.globalAlpha = 1
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isHovered])

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect()
    if (rect) {
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
    }
  }

  return (
    <div className="relative w-full h-full">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseMove={handleMouseMove}
      />
      {/* Brain region labels */}
      <div className="absolute inset-0 pointer-events-none">
        {BRAIN_REGIONS.map((region) => (
          <motion.div
            key={region.name}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.7, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute text-xs font-medium"
            style={{
              left: `${region.x * 100}%`,
              top: `${region.y * 100}%`,
              color: region.color,
              transform: 'translate(-50%, -50%)',
              textShadow: '0 0 10px rgba(0,0,0,0.8)',
            }}
          >
            {region.name}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
