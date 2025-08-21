"use client"

import { useEffect, useState, useRef } from "react"

interface TrailPoint {
  x: number
  y: number
  id: number
  timestamp: number
}

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [trail, setTrail] = useState<TrailPoint[]>([])
  const [cursorType, setCursorType] = useState<"default" | "text" | "button" | "card">("default")
  const trailIdRef = useRef(0)

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })

      setTrail((prev) => {
        const newTrail = [
          ...prev,
          {
            x: e.clientX,
            y: e.clientY,
            id: trailIdRef.current++,
            timestamp: Date.now(),
          },
        ]
        return newTrail.slice(-20) // Keep more points for smoother line
      })
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)

    const handleMouseEnter = (e: Event) => {
      const target = e.target as HTMLElement

      if (target.tagName === "BUTTON" || target.closest("button")) {
        setIsHovering(true)
        setCursorType("button")
      } else if (target.tagName === "A" || target.closest("a")) {
        setIsHovering(true)
        setCursorType("button")
      } else if (target.classList.contains("cursor-hover")) {
        setIsHovering(true)
        if (target.tagName === "H1" || target.tagName === "H2" || target.tagName === "H3" || target.tagName === "P") {
          setCursorType("text")
        } else if (target.closest(".glass-card") || target.closest("[class*='card']")) {
          setCursorType("card")
        } else {
          setCursorType("default")
        }
      }
    }

    const handleMouseLeave = (e: Event) => {
      const target = e.target as HTMLElement
      if (
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        target.classList.contains("cursor-hover")
      ) {
        setIsHovering(false)
        setCursorType("default")
      }
    }

    document.addEventListener("mousemove", updatePosition)
    document.addEventListener("mousedown", handleMouseDown)
    document.addEventListener("mouseup", handleMouseUp)
    document.addEventListener("mouseover", handleMouseEnter)
    document.addEventListener("mouseout", handleMouseLeave)

    return () => {
      document.removeEventListener("mousemove", updatePosition)
      document.removeEventListener("mousedown", handleMouseDown)
      document.removeEventListener("mouseup", handleMouseUp)
      document.removeEventListener("mouseover", handleMouseEnter)
      document.removeEventListener("mouseout", handleMouseLeave)
    }
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setTrail((prev) => prev.filter((point) => Date.now() - point.timestamp < 800))
    }, 30)
    return () => clearInterval(interval)
  }, [])

  const getCursorScale = () => {
    if (isClicking) return 0.4
    switch (cursorType) {
      case "button":
        return 1.2
      case "text":
        return 0.8
      case "card":
        return 1
      default:
        return isHovering ? 0.8 : 0.6
    }
  }

  const getCursorColor = () => {
    switch (cursorType) {
      case "button":
        return "bg-primary"
      case "text":
        return "bg-primary/80"
      case "card":
        return "bg-primary/60"
      default:
        return "bg-primary"
    }
  }

  return (
    <>
      <svg className="fixed top-0 left-0 pointer-events-none z-40 w-full h-full" style={{ mixBlendMode: "screen" }}>
        <defs>
          <linearGradient id="trailGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#DAA520" stopOpacity="0" />
            <stop offset="50%" stopColor="#DAA520" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#DAA520" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path
          d={
            trail.length > 1
              ? `M ${trail[0].x} ${trail[0].y} ` +
                trail
                  .slice(1)
                  .map((point, index) => {
                    const prevPoint = trail[index]
                    const controlX = (prevPoint.x + point.x) / 2
                    const controlY = (prevPoint.y + point.y) / 2
                    return `Q ${controlX} ${controlY} ${point.x} ${point.y}`
                  })
                  .join(" ")
              : ""
          }
          stroke="url(#trailGradient)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.8"
        />
      </svg>

      {trail.map((point, index) => (
        <div
          key={point.id}
          className="fixed top-0 left-0 pointer-events-none z-41 transition-all duration-100 ease-out"
          style={{
            transform: `translate(${point.x - 1}px, ${point.y - 1}px)`,
            opacity: ((index + 1) / trail.length) * 0.4,
          }}
        >
          <div
            className="w-0.5 h-0.5 bg-primary/60 rounded-full"
            style={{
              transform: `scale(${((index + 1) / trail.length) * 0.5})`,
            }}
          />
        </div>
      ))}

      <div
        className="fixed top-0 left-0 pointer-events-none z-50 transition-all duration-150 ease-out"
        style={{
          transform: `translate(${position.x - 3}px, ${position.y - 3}px) scale(${getCursorScale()})`,
        }}
      >
        <div className={`w-1.5 h-1.5 ${getCursorColor()} rounded-full relative`}>
          <div className="absolute inset-0 bg-primary/40 rounded-full animate-pulse" />
          {cursorType === "button" && (
            <div className="absolute -inset-1 border border-primary/50 rounded-full animate-spin" />
          )}
          {cursorType === "text" && (
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/60 rounded-full" />
          )}
        </div>
      </div>

      <div
        className="fixed top-0 left-0 pointer-events-none z-40 transition-transform duration-300 ease-out"
        style={{
          transform: `translate(${position.x - 8}px, ${position.y - 8}px) scale(${isHovering ? 1.2 : 0.8})`,
        }}
      >
        <div className="w-4 h-4 border border-primary/20 rounded-full" />
      </div>

      {cursorType === "card" && (
        <div
          className="fixed top-0 left-0 pointer-events-none z-30 transition-all duration-700 ease-out"
          style={{
            transform: `translate(${position.x - 16}px, ${position.y - 16}px)`,
          }}
        >
          <div className="w-8 h-8 border border-primary/10 rounded-full animate-pulse" />
        </div>
      )}
    </>
  )
}
