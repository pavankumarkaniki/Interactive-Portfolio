import React, {useEffect, useRef, useState} from 'react'
import {
  HTMLMotionProps,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import {SemanticTone} from '../../types/portfolio'

interface Tilt3DCardProps extends HTMLMotionProps<'article'> {
  children: React.ReactNode
  className?: string
  tone?: SemanticTone
  maxTilt?: number
}

export function Tilt3DCard({
  children,
  className = '',
  tone,
  maxTilt = 6,
  style,
  onMouseMove,
  onMouseLeave,
  ...rest
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLElement>(null)
  const [tiltEnabled, setTiltEnabled] = useState(false)

  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)

  const springConfig = {stiffness: 260, damping: 24, mass: 0.6}
  const smoothX = useSpring(px, springConfig)
  const smoothY = useSpring(py, springConfig)

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt])
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setTiltEnabled(fine && !reduced)
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (tiltEnabled && cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width
      const ny = (e.clientY - rect.top) / rect.height
      px.set(Math.min(1, Math.max(0, nx)))
      py.set(Math.min(1, Math.max(0, ny)))
      cardRef.current.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`)
      cardRef.current.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`)
    }
    onMouseMove?.(e)
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    if (tiltEnabled) {
      px.set(0.5)
      py.set(0.5)
    }
    onMouseLeave?.(e)
  }

  return (
    <motion.article
      ref={cardRef}
      data-tone={tone}
      className={`tilt-3d-surface ${className}`}
      style={{
        transformPerspective: 1000,
        transformStyle: 'preserve-3d',
        rotateX: tiltEnabled ? rotateX : 0,
        rotateY: tiltEnabled ? rotateY : 0,
        ...style,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      <div className="tilt-3d-glare" aria-hidden="true" />
      {children}
    </motion.article>
  )
}
