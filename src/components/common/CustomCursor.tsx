import {useEffect, useState} from 'react'
import {motion, useMotionValue, useSpring} from 'framer-motion'

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [cursorLabel, setCursorLabel] = useState('')

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const ringX = useSpring(mouseX, {stiffness: 420, damping: 32, mass: 0.5})
  const ringY = useSpring(mouseY, {stiffness: 420, damping: 32, mass: 0.5})

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (!finePointer.matches || reducedMotion.matches) {
      return undefined
    }

    setEnabled(true)
    document.body.classList.add('has-custom-cursor')

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target as HTMLElement | null
      if (!target) return

      const labeledTarget = target.closest('[data-cursor-label]') as HTMLElement | null
      if (labeledTarget) {
        setCursorLabel(labeledTarget.dataset.cursorLabel || '')
        setIsHovering(true)
        return
      }

      const interactive = target.closest(
        'a, button, input, textarea, [role="button"], [role="tab"]',
      )
      setCursorLabel('')
      setIsHovering(Boolean(interactive))
    }

    const handleLeave = () => setVisible(false)
    const handleEnter = () => setVisible(true)

    window.addEventListener('mousemove', handleMove, {passive: true})
    document.addEventListener('mouseleave', handleLeave)
    document.addEventListener('mouseenter', handleEnter)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
      document.removeEventListener('mouseenter', handleEnter)
    }
  }, [mouseX, mouseY, visible])

  if (!enabled || !visible) return null

  return (
    <>
      <motion.div
        className={`custom-cursor-ring ${isHovering ? 'is-hovering' : ''} ${
          cursorLabel ? 'has-label' : ''
        }`}
        style={{x: ringX, y: ringY}}
        aria-hidden="true"
      >
        {cursorLabel && <span className="custom-cursor-label">{cursorLabel}</span>}
      </motion.div>
      {!cursorLabel && (
        <motion.div
          className="custom-cursor-dot"
          style={{x: mouseX, y: mouseY}}
          aria-hidden="true"
        />
      )}
    </>
  )
}
