import {useEffect, useState} from 'react'
import {AnimatePresence, motion} from 'framer-motion'
import {BrandMonogram} from './BrandMonogram'

export function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return !reduced
  })

  useEffect(() => {
    if (!visible) return undefined
    const timer = window.setTimeout(() => {
      setVisible(false)
    }, 850)
    return () => window.clearTimeout(timer)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader-overlay"
          initial={{opacity: 1}}
          exit={{opacity: 0, transition: {duration: 0.35, ease: [0.16, 1, 0.3, 1]}}}
          aria-hidden="true"
        >
          <motion.div
            className="preloader-monogram"
            initial={{opacity: 0, y: 8}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.35}}
          >
            <BrandMonogram size={42} />
            <span>K. Pavan Kumar</span>
          </motion.div>
          <div className="preloader-track">
            <motion.div
              className="preloader-fill"
              initial={{width: '0%'}}
              animate={{width: '100%'}}
              transition={{duration: 0.72, ease: [0.16, 1, 0.3, 1]}}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
