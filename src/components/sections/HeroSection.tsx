import {useState} from 'react'
import {AnimatePresence, motion} from 'framer-motion'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Box,
  Download,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
} from 'lucide-react'
import {useTheme} from '../../context/ThemeContext'
import {PROFILE} from '../../data/portfolioData'
import {AccentPreset} from '../../types/portfolio'
import {
  DomainNodeInfo,
  HERO_DOMAIN_NODES,
  HeroCanvas,
} from '../common/HeroCanvas'
import {IstClock} from '../common/IstClock'
import {MagneticButton} from '../common/MagneticButton'

const DOCK_ACCENTS: {id: AccentPreset; label: string; color: string}[] = [
  {id: 'aqua', label: 'Aqua', color: '#00E5C3'},
  {id: 'cobalt', label: 'Cobalt', color: '#3B82F6'},
  {id: 'amber', label: 'Amber', color: '#FBBF24'},
  {id: 'emerald', label: 'Emerald', color: '#34D399'},
]

export function HeroSection() {
  const {isDarkMode, accent, setAccent} = useTheme()
  const [exploded, setExploded] = useState(false)
  const [wireframe, setWireframe] = useState(false)
  const [resetTrigger, setResetTrigger] = useState(0)
  const [selectedNode, setSelectedNode] = useState<DomainNodeInfo | null>(
    HERO_DOMAIN_NODES[0],
  )

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({behavior: 'smooth'})
  }

  const handleReset = () => {
    setExploded(false)
    setWireframe(false)
    setResetTrigger(prev => prev + 1)
  }

  return (
    <section id="Home" className="hero-section">
      <div className="portfolio-container">
        <div className="hero-split-grid">
          {/* Left Copy Column */}
          <div className="hero-copy-col">
            <motion.div
              className="hero-kicker"
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            >
              <span className="hero-kicker-line" aria-hidden="true" />
              <span>SOFTWARE ENGINEER · INDIA</span>
            </motion.div>

            <motion.h1
              className="hero-headline"
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              Building digital products with{' '}
              <span className="gradient-text">
                code, clarity &amp; creativity.
              </span>
            </motion.h1>

            <motion.p
              className="hero-description"
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{
                duration: 0.55,
                delay: 0.16,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              I&apos;m Pavan Kumar, a Software Engineer and Full Stack Developer
              crafting scalable web applications, interactive 3D interfaces, and
              human-centered digital experiences.
            </motion.p>

            <motion.div
              className="hero-status-bar meta-inline"
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{
                duration: 0.5,
                delay: 0.22,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <span style={{color: 'var(--text-primary)', fontWeight: 600}}>
                {PROFILE.role}
              </span>
              <span className="meta-sep" aria-hidden="true">
                ·
              </span>
              <span>{PROFILE.company}</span>
              <span className="meta-sep" aria-hidden="true">
                ·
              </span>
              <span>Based in {PROFILE.shortLocation}</span>
              <span className="meta-sep" aria-hidden="true">
                ·
              </span>
              <span style={{color: 'var(--accent-primary)', fontWeight: 500}}>
                {PROFILE.availability}
              </span>
            </motion.div>

            <motion.div
              className="hero-cta-row"
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{
                duration: 0.55,
                delay: 0.28,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <MagneticButton>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => scrollToSection('Projects')}
                >
                  <span>Explore My Projects</span>
                  <ArrowDownRight size={17} />
                </button>
              </MagneticButton>

              <MagneticButton>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => scrollToSection('Contact')}
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowUpRight size={17} />
                </button>
              </MagneticButton>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="btn-ghost"
              >
                <Download size={16} />
                <span>Download Resume</span>
              </a>
            </motion.div>
          </div>

          {/* Right Interactive 3D Engineering Stage */}
          <motion.div
            className="hero-stage-col"
            initial={{opacity: 0, scale: 0.97}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
          >
            <HeroCanvas
              isDarkMode={isDarkMode}
              accent={accent}
              exploded={exploded}
              wireframe={wireframe}
              resetTrigger={resetTrigger}
              selectedNodeId={selectedNode?.id || null}
              onSelectNode={setSelectedNode}
            />

            <div className="hero-stage-overlay-top">
              <motion.div
                className="hero-code-glass"
                initial={{opacity: 0, y: -8}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.5, delay: 0.35}}
              >
                <div>
                  <span className="hero-code-key">const</span> engineer = {'{'}
                </div>
                <div style={{paddingLeft: 12}}>
                  focus:{' '}
                  <span className="hero-code-val">
                    &apos;EdTech &amp; 3D Web&apos;
                  </span>
                  ,
                </div>
                <div style={{paddingLeft: 12}}>
                  stack:{' '}
                  <span className="hero-code-val">
                    [&apos;React&apos;, &apos;Node&apos;, &apos;MySQL&apos;]
                  </span>
                  ,
                </div>
                <div style={{paddingLeft: 12}}>
                  dsa: <span className="hero-code-val">&apos;100+ LeetCode&apos;</span>
                </div>
                <div>{'}'}</div>
              </motion.div>

              <div className="hero-ist-glass">
                <div style={{marginBottom: 2}}>Anantapur, IN</div>
                <div style={{color: 'var(--text-primary)', fontWeight: 600}}>
                  <IstClock />
                </div>
                <div
                  className="font-mono-tech"
                  style={{fontSize: '0.6875rem', marginTop: 4}}
                >
                  Move cursor · Drag · Click nodes
                </div>
              </div>
            </div>

            <div className="hero-stage-overlay-bottom">
              <AnimatePresence mode="wait">
                {selectedNode && (
                  <motion.div
                    key={selectedNode.id}
                    data-tone={selectedNode.tone}
                    className="hero-node-readout"
                    initial={{opacity: 0, y: 6}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: 6}}
                    transition={{duration: 0.18}}
                  >
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          marginBottom: 2,
                        }}
                      >
                        <span className="tone-dot" aria-hidden="true" />
                        <span
                          className="font-display"
                          style={{
                            fontSize: '0.875rem',
                            fontWeight: 700,
                            color: 'var(--text-primary)',
                          }}
                        >
                          {selectedNode.label}
                        </span>
                      </div>
                      <div
                        className="font-mono-tech"
                        style={{
                          fontSize: '0.72rem',
                          color: 'var(--tone-color)',
                          marginBottom: 2,
                        }}
                      >
                        {selectedNode.stack}
                      </div>
                      <div
                        style={{
                          fontSize: '0.78rem',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {selectedNode.detail}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedNode(null)}
                      aria-label="Clear 3D node inspection"
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        padding: 4,
                        display: 'inline-flex',
                      }}
                    >
                      <X size={14} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Color-Coded Domain Node Selector Chips */}
              <div
                className="hero-domain-pills-row"
                role="group"
                aria-label="Inspect 3D Engineering Domains"
              >
                {HERO_DOMAIN_NODES.map(node => {
                  const active = selectedNode?.id === node.id
                  return (
                    <button
                      key={node.id}
                      type="button"
                      data-tone={node.tone}
                      className={`hero-domain-chip ${active ? 'is-active' : ''}`}
                      onClick={() =>
                        setSelectedNode(active ? null : node)
                      }
                    >
                      <span className="tone-dot" aria-hidden="true" />
                      <span>{node.label.split(' ')[0]}</span>
                    </button>
                  )
                })}
              </div>

              {/* Compact 3D Viewport Control Dock */}
              <div className="hero-3d-dock">
                <div className="hero-dock-actions">
                  <button
                    type="button"
                    className={`hero-dock-btn ${exploded ? 'is-active' : ''}`}
                    onClick={() => setExploded(prev => !prev)}
                  >
                    {exploded ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
                    <span>{exploded ? 'Assemble' : 'Explode'}</span>
                  </button>

                  <button
                    type="button"
                    className={`hero-dock-btn ${wireframe ? 'is-active' : ''}`}
                    onClick={() => setWireframe(prev => !prev)}
                  >
                    <Box size={13} />
                    <span>Wireframe</span>
                  </button>

                  <button
                    type="button"
                    className="hero-dock-btn"
                    onClick={handleReset}
                    aria-label="Reset 3D camera view"
                  >
                    <RotateCcw size={13} />
                    <span>Reset</span>
                  </button>
                </div>

                <div
                  className="accent-swatch-group"
                  role="group"
                  aria-label="3D & Theme Accent Color"
                >
                  {DOCK_ACCENTS.map(sw => (
                    <button
                      key={sw.id}
                      type="button"
                      className={`accent-swatch-btn ${
                        accent === sw.id ? 'is-active' : ''
                      }`}
                      style={{backgroundColor: sw.color}}
                      onClick={() => setAccent(sw.id)}
                      aria-label={`Set ${sw.label} accent`}
                      title={`${sw.label} accent`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="hero-scroll-indicator"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          transition={{delay: 0.6, duration: 0.5}}
        >
          <button
            type="button"
            className="scroll-cue-btn"
            onClick={() => scrollToSection('About')}
            aria-label="Scroll down to About section"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{y: [0, 4, 0]}}
              transition={{duration: 1.6, repeat: Infinity, ease: 'easeInOut'}}
              style={{display: 'inline-flex'}}
            >
              <ArrowDown size={14} color="var(--accent-primary)" />
            </motion.span>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
