"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Maximum tilt angle in degrees on X and Y axes. */
  maxTilt?: number
  /** Subtle scale applied while hovered on fine-pointer devices. */
  hoverScale?: number
  /** Whether to render a subtle green/white cursor glare sheen. */
  glare?: boolean
}

/**
 * Subtle 3D perspective tilt wrapper calibrated to the light portfolio theme.
 * Disabled automatically for touch devices and users with prefers-reduced-motion.
 */
export function TiltCard({
  children,
  className,
  maxTilt = 5,
  hoverScale = 1.015,
  glare = true,
  style,
  onMouseMove,
  onMouseLeave,
  ...props
}: TiltCardProps) {
  const cardRef = React.useRef<HTMLDivElement | null>(null)
  const rafRef = React.useRef<number>(0)
  const [glarePos, setGlarePos] = React.useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  })
  const canTiltRef = React.useRef(false)

  React.useEffect(() => {
    if (typeof window === "undefined") return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)")

    const sync = () => {
      canTiltRef.current = !reduced.matches && fine.matches
    }
    sync()

    reduced.addEventListener("change", sync)
    fine.addEventListener("change", sync)
    return () => {
      reduced.removeEventListener("change", sync)
      fine.removeEventListener("change", sync)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseMove?.(e)
    if (!canTiltRef.current || !cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height

    const rotateY = (px - 0.5) * 2 * maxTilt
    const rotateX = (0.5 - py) * 2 * maxTilt

    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      if (!cardRef.current) return
      cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -4px, 0) scale3d(${hoverScale}, ${hoverScale}, 1)`
      if (glare) {
        setGlarePos({
          x: Math.round(px * 100),
          y: Math.round(py * 100),
          active: true,
        })
      }
    })
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseLeave?.(e)
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    if (cardRef.current) {
      cardRef.current.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0) scale3d(1, 1, 1)"
    }
    if (glare) {
      setGlarePos((prev) => ({ ...prev, active: false }))
    }
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        transition:
          "transform 320ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 300ms ease, border-color 300ms ease",
        willChange: "transform",
        ...style,
      }}
      className={cn(
        "relative hover:border-[#5fb57a]/55 hover:shadow-[0_20px_38px_-10px_rgba(0,0,0,0.12),0_10px_22px_-6px_rgba(95,181,122,0.18)]",
        className
      )}
      {...props}
    >
      {glare && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: glarePos.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${glarePos.x}% ${glarePos.y}%, rgba(95, 181, 122, 0.11), transparent 65%)`,
          }}
        />
      )}
      {children}
    </div>
  )
}
