import {useState} from 'react'
import {Terminal} from 'lucide-react'
import {TECH_STACK} from '../../data/portfolioData'
import {Tilt3DCard} from '../common/Tilt3DCard'

export function TechStackSection() {
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({})

  return (
    <section id="TechStack" className="section-block">
      <div className="portfolio-container">
        <div className="section-header-grid">
          <span className="section-kicker">04 · ECOSYSTEM</span>
          <div>
            <h2 className="section-title">Technology Stack.</h2>
            <p className="section-lead">
              Battle-tested languages, frameworks, databases, and developer
              tooling I rely on to ship production web applications.
            </p>
          </div>
        </div>

        <div className="tech-ecosystem-grid">
          {TECH_STACK.map((tech, idx) => (
            <Tilt3DCard
              key={tech.name}
              tone={tech.tone}
              maxTilt={5}
              className="tech-tile-card"
              initial={{opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{
                duration: 0.35,
                delay: Math.min(idx * 0.03, 0.25),
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="tech-logo-box">
                {!failedLogos[tech.name] ? (
                  <img
                    src={tech.logo}
                    alt={tech.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedLogos(prev => ({...prev, [tech.name]: true}))
                    }
                  />
                ) : (
                  <Terminal size={20} color="var(--tone-color)" />
                )}
              </div>
              <div>
                <div className="tech-tile-name">{tech.name}</div>
                <div className="tech-tile-cat">{tech.category}</div>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  )
}
