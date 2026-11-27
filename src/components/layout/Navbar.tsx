import {useEffect, useState} from 'react'
import {AnimatePresence, motion} from 'framer-motion'
import {ArrowUpRight, Menu, Moon, Sun, X} from 'lucide-react'
import {useTheme} from '../../context/ThemeContext'
import {PROFILE} from '../../data/portfolioData'
import {AccentPreset} from '../../types/portfolio'
import {BrandMonogram} from '../common/BrandMonogram'

const NAV_ITEMS = [
  {id: 'Home', label: 'Home'},
  {id: 'About', label: 'About'},
  {id: 'Services', label: 'Services'},
  {id: 'Expertise', label: 'Expertise'},
  {id: 'Experience', label: 'Experience'},
  {id: 'Projects', label: 'Projects'},
  {id: 'Certificates', label: 'Certificates'},
  {id: 'Contact', label: 'Contact'},
]

const ACCENT_SWATCHES: {id: AccentPreset; label: string; color: string}[] = [
  {id: 'aqua', label: 'Electric Aqua accent', color: '#00E5C3'},
  {id: 'cobalt', label: 'Cobalt Blue accent', color: '#3B82F6'},
  {id: 'amber', label: 'Solar Amber accent', color: '#FBBF24'},
  {id: 'emerald', label: 'Emerald Lime accent', color: '#34D399'},
]

export function Navbar() {
  const {isDarkMode, toggleTheme, accent, setAccent} = useTheme()
  const [activeId, setActiveId] = useState('Home')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, {passive: true})
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    NAV_ITEMS.forEach(({id}) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) setActiveId(id)
          })
        },
        {rootMargin: '-35% 0px -50% 0px', threshold: 0.01},
      )
      observer.observe(el)
      observers.push(observer)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  const handleNavigate = (id: string) => {
    setMobileOpen(false)
    setActiveId(id)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({behavior: 'smooth'})
  }

  return (
    <>
      <div className="floating-nav-shell">
        <header
          className={`floating-navbar ${scrolled ? 'is-scrolled' : ''}`}
          aria-label="Primary Header"
        >
          <a
            href="#Home"
            className="nav-brand-link"
            onClick={e => {
              e.preventDefault()
              handleNavigate('Home')
            }}
            aria-label="K. Pavan Kumar Home"
          >
            <BrandMonogram size={32} />
            <span className="nav-brand-name">{PROFILE.shortName}</span>
          </a>

          <nav className="nav-links-desktop" aria-label="Section Navigation">
            {NAV_ITEMS.map(item => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={e => {
                    e.preventDefault()
                    handleNavigate(item.id)
                  }}
                  className={`nav-link-item ${isActive ? 'is-active' : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-surface"
                      className="nav-active-surface"
                      transition={{type: 'spring', stiffness: 420, damping: 32}}
                    />
                  )}
                  <span className="nav-link-text">{item.label}</span>
                </a>
              )
            })}
          </nav>

          <div className="nav-actions">
            <div
              className="accent-swatch-group"
              role="group"
              aria-label="Color Accent Palette"
            >
              {ACCENT_SWATCHES.map(swatch => (
                <button
                  key={swatch.id}
                  type="button"
                  className={`accent-swatch-btn ${
                    accent === swatch.id ? 'is-active' : ''
                  }`}
                  style={{backgroundColor: swatch.color}}
                  onClick={() => setAccent(swatch.id)}
                  aria-label={swatch.label}
                  aria-pressed={accent === swatch.id}
                  title={swatch.label}
                />
              ))}
            </div>

            <button
              type="button"
              className="icon-control-btn"
              onClick={toggleTheme}
              aria-label={
                isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'
              }
              title={
                isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'
              }
            >
              {isDarkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <button
              type="button"
              className="icon-control-btn mobile-menu-toggle"
              onClick={() => setMobileOpen(prev => !prev)}
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
            >
              {mobileOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </header>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-nav-drawer"
            initial={{opacity: 0, y: -12}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -12}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
          >
            <ul className="mobile-nav-list">
              {NAV_ITEMS.map(item => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`mobile-nav-link ${
                      activeId === item.id ? 'is-active' : ''
                    }`}
                    onClick={e => {
                      e.preventDefault()
                      handleNavigate(item.id)
                    }}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={18} />
                  </a>
                </li>
              ))}
            </ul>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div className="meta-inline">
                <span>{PROFILE.headlineRole}</span>
                <span className="meta-sep" aria-hidden="true">
                  ·
                </span>
                <span>{PROFILE.location}</span>
              </div>

              <div
                className="accent-swatch-group"
                role="group"
                aria-label="Color Accent Palette"
              >
                {ACCENT_SWATCHES.map(swatch => (
                  <button
                    key={swatch.id}
                    type="button"
                    className={`accent-swatch-btn ${
                      accent === swatch.id ? 'is-active' : ''
                    }`}
                    style={{backgroundColor: swatch.color}}
                    onClick={() => setAccent(swatch.id)}
                    aria-label={swatch.label}
                    aria-pressed={accent === swatch.id}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
