import {useEffect, useState} from 'react'
import {AnimatePresence, motion} from 'framer-motion'
import {ArrowUp} from 'lucide-react'
import {PROFILE} from '../../data/portfolioData'

export function Footer() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 520)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, {passive: true})
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'})
  }

  return (
    <>
      <footer className="site-footer">
        <div className="portfolio-container footer-inner">
          <div>
            <span>© {new Date().getFullYear()} {PROFILE.fullName}</span>
            <span className="meta-sep" aria-hidden="true">
              {' '}
              ·{' '}
            </span>
            <span>{PROFILE.headlineRole}</span>
          </div>

          <div className="meta-inline">
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <span className="meta-sep" aria-hidden="true">
              ·
            </span>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <span className="meta-sep" aria-hidden="true">
              ·
            </span>
            <a
              href={PROFILE.socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
            >
              X (Twitter)
            </a>
            <span className="meta-sep" aria-hidden="true">
              ·
            </span>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
            >
              Resume
            </a>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            className="back-to-top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: 12}}
            transition={{duration: 0.2}}
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
