import {motion} from 'framer-motion'
import {Award, Briefcase, Layers} from 'lucide-react'
import {ACHIEVEMENTS_DATA, EXPERIENCE_DATA} from '../../data/portfolioData'
import {Tilt3DCard} from '../common/Tilt3DCard'

export function ExperienceSection() {
  return (
    <section id="Experience" className="section-block">
      <div className="portfolio-container">
        <div className="section-header-grid">
          <span className="section-kicker">05 · EXPERIENCE</span>
          <div>
            <h2 className="section-title">Where I Build &amp; Grow.</h2>
            <p className="section-lead">
              Delivering real-world product engineering, interactive learning
              platforms, and responsive interfaces.
            </p>
          </div>
        </div>

        <div className="experience-stack">
          {EXPERIENCE_DATA.map((exp, expIdx) => (
            <motion.article
              key={exp.id}
              className={`experience-card ${expIdx === 0 ? 'is-primary' : ''}`}
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            >
              {/* Left Company & Role Hierarchy */}
              <div>
                <div
                  className="meta-inline"
                  style={{fontSize: '0.8125rem', marginBottom: 4}}
                >
                  <span
                    className="font-mono-tech"
                    style={{color: 'var(--accent-primary)'}}
                  >
                    {exp.status}
                  </span>
                  <span className="meta-sep" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono-tech">{exp.period}</span>
                </div>

                <h3 className="exp-company-title">{exp.company}</h3>
                <div className="exp-role-subtitle">{exp.role}</div>
                <div
                  style={{
                    fontSize: '0.875rem',
                    color: 'var(--text-muted)',
                    marginTop: 4,
                    marginBottom: 16,
                  }}
                >
                  {exp.location}
                </div>

                <p
                  style={{
                    fontSize: '0.9375rem',
                    color: 'var(--text-secondary)',
                    margin: '0 0 20px',
                    lineHeight: 1.65,
                  }}
                >
                  {exp.summary}
                </p>

                {exp.focusArea && (
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      border: '1px solid var(--border-subtle)',
                      backgroundColor: 'var(--bg-primary)',
                      marginBottom: 16,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                        marginBottom: 4,
                      }}
                    >
                      <Layers size={14} color="var(--accent-primary)" />
                      <span className="font-mono-tech">PRIMARY FOCUS</span>
                    </div>
                    <strong style={{fontSize: '0.95rem'}}>
                      {exp.focusArea}
                    </strong>
                  </div>
                )}

                <div className="bento-chips-row">
                  {exp.technologies.map(tech => (
                    <span key={tech} className="tech-chip-token">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Contributions List */}
              <div className="exp-resp-list">
                {exp.responsibilities.map((resp, rIdx) => (
                  <div key={resp.id} className="exp-resp-item">
                    <div className="exp-resp-num">
                      {String(rIdx + 1).padStart(2, '0')}
                    </div>
                    <div>
                      <h4
                        style={{
                          fontSize: '1.0625rem',
                          fontWeight: 600,
                          marginBottom: 4,
                        }}
                      >
                        {resp.title}
                      </h4>
                      <p
                        style={{
                          margin: 0,
                          fontSize: '0.9375rem',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {resp.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}

          {/* Verified Problem-Solving Achievements */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 16,
                marginTop: 8,
              }}
            >
              <Briefcase size={16} color="var(--accent-primary)" />
              <h3 style={{fontSize: '1.25rem', fontWeight: 700}}>
                Algorithmic &amp; Contest Highlights
              </h3>
            </div>

            <div className="achievements-strip">
              {ACHIEVEMENTS_DATA.map(item => (
                <Tilt3DCard
                  key={item.id}
                  tone={item.tone}
                  maxTilt={5}
                  className="achievement-card"
                  initial={{opacity: 0, y: 14}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 0.2}}
                  transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 10,
                    }}
                  >
                    <Award size={16} color="var(--tone-color)" />
                    <span
                      className="font-mono-tech"
                      style={{
                        fontSize: '0.75rem',
                        color: 'var(--tone-color)',
                        fontWeight: 600,
                      }}
                    >
                      {item.context}
                    </span>
                  </div>
                  <h4 style={{fontSize: '1rem', fontWeight: 700, marginBottom: 6}}>
                    {item.title}
                  </h4>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.875rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {item.detail}
                  </p>
                </Tilt3DCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
