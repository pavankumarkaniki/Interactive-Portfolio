import {useState} from 'react'
import {AnimatePresence, motion} from 'framer-motion'
import {ArrowRight, CheckCircle2} from 'lucide-react'
import {APPROACH_STEPS} from '../../data/portfolioData'

export function ApproachSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeStep = APPROACH_STEPS[activeIndex]
  const progressPct = ((activeIndex + 1) / APPROACH_STEPS.length) * 100

  return (
    <section id="Approach" className="section-block">
      <div className="portfolio-container">
        <div className="section-header-grid">
          <span className="section-kicker">07 · PROCESS</span>
          <div>
            <h2 className="section-title">From Idea to Implementation.</h2>
            <p className="section-lead">
              A structured six-stage development workflow turning early concepts
              into intuitive, maintainable software.
            </p>
          </div>
        </div>

        <div className="approach-progress-track" aria-hidden="true">
          <motion.div
            className="approach-progress-fill"
            initial={false}
            animate={{width: `${progressPct}%`}}
            transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
          />
        </div>

        <div
          className="approach-steps-nav"
          role="tablist"
          aria-label="Development Process Stages"
        >
          {APPROACH_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                data-tone={step.tone}
                aria-selected={isActive}
                className={`approach-step-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                <span
                  className="font-mono-tech"
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'var(--tone-color)',
                  }}
                >
                  {step.index}
                </span>
                <span
                  className="font-display"
                  style={{
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                  }}
                >
                  {step.title}
                </span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.id}
            data-tone={activeStep.tone}
            className="approach-stage-card"
            role="tabpanel"
            initial={{opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -10}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
          >
            <div>
              <div
                className="font-mono-tech"
                style={{
                  fontSize: '0.8125rem',
                  color: 'var(--text-muted)',
                  marginBottom: 8,
                }}
              >
                Stage {activeStep.index} of 06
              </div>
              <h3 style={{fontSize: '1.75rem', marginBottom: 8}}>
                {activeStep.title}
              </h3>
              <p
                style={{
                  fontSize: '1.0625rem',
                  fontWeight: 500,
                  color: 'var(--tone-color)',
                  margin: '0 0 14px',
                }}
              >
                {activeStep.tagline}
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: '1rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.7,
                }}
              >
                {activeStep.description}
              </p>

              <div style={{marginTop: 22}}>
                <button
                  type="button"
                  className="text-action-btn"
                  onClick={() =>
                    setActiveIndex(prev => (prev + 1) % APPROACH_STEPS.length)
                  }
                >
                  <span>
                    Next Stage:{' '}
                    {
                      APPROACH_STEPS[(activeIndex + 1) % APPROACH_STEPS.length]
                        .title
                    }
                  </span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>

            <div>
              <div
                className="font-mono-tech"
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  marginBottom: 12,
                }}
              >
                STAGE OUTCOMES
              </div>
              <ul className="approach-deliverables-list">
                {activeStep.deliverables.map(item => (
                  <li key={item}>
                    <CheckCircle2
                      size={16}
                      color="var(--tone-color)"
                      style={{flexShrink: 0}}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
