import {useState} from 'react'
import {AnimatePresence, motion} from 'framer-motion'
import {ABOUT_COPY, JOURNEY_CHAPTERS, PROFILE} from '../../data/portfolioData'

export function AboutSection() {
  const [activeChapterId, setActiveChapterId] = useState(
    JOURNEY_CHAPTERS[0].id,
  )
  const [imgError, setImgError] = useState(false)

  const activeChapter =
    JOURNEY_CHAPTERS.find(c => c.id === activeChapterId) || JOURNEY_CHAPTERS[0]

  return (
    <section id="About" className="section-block">
      <div className="portfolio-container">
        <div className="section-header-grid">
          <span className="section-kicker">01 · ABOUT</span>
          <div>
            <h2 className="section-title">{ABOUT_COPY.heading}</h2>
          </div>
        </div>

        <div className="about-editorial-grid">
          {/* Left Side: Framed Personal Portrait */}
          <motion.div
            className="about-portrait-frame"
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
          >
            <div className="about-portrait-inner">
              {!imgError ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt="Kaniki Pavan Kumar — Software Engineer"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="project-media-fallback">
                  <span>{PROFILE.fullName}</span>
                </div>
              )}
            </div>
            <div className="about-portrait-caption">
              <div>
                <div
                  className="font-display"
                  style={{fontWeight: 600, fontSize: '0.9375rem'}}
                >
                  {PROFILE.fullName}
                </div>
                <div
                  style={{fontSize: '0.8125rem', color: 'var(--text-secondary)'}}
                >
                  {PROFILE.headlineRole}
                </div>
              </div>
              <span
                className="font-mono-tech"
                style={{fontSize: '0.75rem', color: 'var(--accent-primary)'}}
              >
                INDIA
              </span>
            </div>
          </motion.div>

          {/* Right Side: Introduction + Information Grid */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
          >
            <div className="about-prose">
              {ABOUT_COPY.paragraphs.map(para => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="about-info-grid">
              <div className="info-card" data-tone="cyan">
                <span className="info-card-label">CURRENT POSITION</span>
                <div className="info-card-value">{PROFILE.role}</div>
                <div className="info-card-sub">
                  Full-Stack Web &amp; UI/UX
                </div>
              </div>

              <div className="info-card" data-tone="emerald">
                <span className="info-card-label">COMPANY</span>
                <div className="info-card-value">{PROFILE.company}</div>
                <div className="info-card-sub">
                  Interactive EdTech Platform
                </div>
              </div>

              <div className="info-card" data-tone="violet">
                <span className="info-card-label">EDUCATION</span>
                <div className="info-card-value">{PROFILE.education}</div>
                <div className="info-card-sub">{PROFILE.educationDetail}</div>
              </div>

              <div className="info-card" data-tone="amber">
                <span className="info-card-label">LOCATION</span>
                <div className="info-card-value">{PROFILE.location}</div>
                <div className="info-card-sub">{PROFILE.training}</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive Professional Journey Timeline */}
        <div className="journey-section-block">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
              marginBottom: 24,
            }}
          >
            <h3 style={{fontSize: '1.375rem', fontWeight: 700}}>
              Engineering Journey
            </h3>
            <span
              className="font-mono-tech"
              style={{fontSize: '0.8125rem', color: 'var(--text-muted)'}}
            >
              Select a milestone to inspect
            </span>
          </div>

          <div
            className="journey-milestones-grid"
            role="tablist"
            aria-label="Professional Journey Milestones"
          >
            {JOURNEY_CHAPTERS.map(chapter => {
              const isActive = chapter.id === activeChapter.id
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  data-tone={chapter.tone}
                  aria-selected={isActive}
                  className={`journey-milestone-btn ${
                    isActive ? 'is-active' : ''
                  }`}
                  onClick={() => setActiveChapterId(chapter.id)}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      width: '100%',
                    }}
                  >
                    <span
                      className="font-mono-tech"
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: 'var(--tone-color)',
                      }}
                    >
                      {chapter.index}
                    </span>
                    <span
                      className="font-mono-tech"
                      style={{fontSize: '0.75rem', color: 'var(--text-muted)'}}
                    >
                      {chapter.period}
                    </span>
                  </div>
                  <div
                    className="font-display"
                    style={{
                      fontSize: '1rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {chapter.subtitle}
                  </div>
                </button>
              )
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeChapter.id}
              data-tone={activeChapter.tone}
              className="journey-detail-card"
              role="tabpanel"
              initial={{opacity: 0, y: 8}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -8}}
              transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            >
              <div
                className="meta-inline"
                style={{marginBottom: 8, fontSize: '0.8125rem'}}
              >
                <span
                  className="font-mono-tech"
                  style={{color: 'var(--tone-color)', fontWeight: 600}}
                >
                  Milestone {activeChapter.index}
                </span>
                <span className="meta-sep" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono-tech">{activeChapter.period}</span>
              </div>
              <h4 style={{fontSize: '1.25rem', marginBottom: 10}}>
                {activeChapter.title}
              </h4>
              <p
                style={{
                  margin: '0 0 18px',
                  color: 'var(--text-secondary)',
                  maxWidth: '72ch',
                }}
              >
                {activeChapter.narrative}
              </p>
              <div className="bento-chips-row">
                {activeChapter.focusAreas.map(area => (
                  <span key={area} className="tech-chip-token">
                    {area}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
