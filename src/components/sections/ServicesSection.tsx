import {useState} from 'react'
import {AnimatePresence, motion} from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Gauge,
  Globe,
  Layers,
  Palette,
  Server,
} from 'lucide-react'
import {SERVICES_DATA} from '../../data/portfolioData'
import {ServiceCategory, ServiceItem} from '../../types/portfolio'
import {Tilt3DCard} from '../common/Tilt3DCard'

const SERVICE_TABS: {id: ServiceCategory; label: string}[] = [
  {id: 'all', label: 'All Services'},
  {id: 'web', label: 'Web Development'},
  {id: 'fullstack', label: 'Full-Stack & APIs'},
  {id: 'design-ai', label: 'UI/UX, AI & 3D'},
]

function renderServiceIcon(name: ServiceItem['iconName']) {
  switch (name) {
    case 'Globe':
      return <Globe size={21} />
    case 'Layers':
      return <Layers size={21} />
    case 'Palette':
      return <Palette size={21} />
    case 'Server':
      return <Server size={21} />
    case 'Cpu':
      return <Cpu size={21} />
    case 'Gauge':
    default:
      return <Gauge size={21} />
  }
}

export function ServicesSection() {
  const [category, setCategory] = useState<ServiceCategory>('all')

  const filteredServices =
    category === 'all'
      ? SERVICES_DATA
      : SERVICES_DATA.filter(s => s.category === category)

  const handleRequestService = (serviceTitle: string) => {
    window.dispatchEvent(
      new CustomEvent('pk-select-service', {detail: serviceTitle}),
    )
    const contactEl = document.getElementById('Contact')
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth'})
    }
  }

  return (
    <section id="Services" className="section-block">
      <div className="portfolio-container">
        <div className="section-header-grid">
          <span className="section-kicker">02 · SERVICES</span>
          <div>
            <h2 className="section-title">How I Help You Build.</h2>
            <p className="section-lead">
              End-to-end web, full-stack, UI/UX, and AI engineering services
              designed to take ideas from first concept to polished, reliable
              software.
            </p>
          </div>
        </div>

        <div className="projects-toolbar">
          <div
            className="segmented-filter-bar"
            role="tablist"
            aria-label="Filter services by discipline"
          >
            {SERVICE_TABS.map(tab => {
              const active = category === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`filter-tab-btn ${active ? 'is-active' : ''}`}
                  onClick={() => setCategory(tab.id)}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          <span
            className="font-mono-tech"
            style={{fontSize: '0.8125rem', color: 'var(--text-muted)'}}
          >
            {filteredServices.length} of {SERVICES_DATA.length} Capabilities
          </span>
        </div>

        <motion.div layout className="services-grid">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => (
              <Tilt3DCard
                layout
                key={service.id}
                tone={service.tone}
                maxTilt={5}
                className="service-card"
                initial={{opacity: 0, y: 18}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, scale: 0.97}}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <div>
                  <div className="service-card-top">
                    <div className="bento-icon-box" aria-hidden="true">
                      {renderServiceIcon(service.iconName)}
                    </div>
                    <span className="service-index-badge">
                      SVC · {service.index}
                    </span>
                  </div>

                  <h3 className="service-title">{service.title}</h3>
                  <div className="service-tagline">{service.tagline}</div>
                  <p className="service-desc">{service.description}</p>
                </div>

                <div>
                  <ul className="service-deliverables">
                    {service.deliverables.map(item => (
                      <li key={item}>
                        <CheckCircle2
                          size={15}
                          color="var(--tone-color)"
                          style={{flexShrink: 0}}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="service-card-footer">
                    <div className="service-ideal-for">
                      <span
                        className="font-mono-tech"
                        style={{
                          fontSize: '0.6875rem',
                          color: 'var(--text-muted)',
                          display: 'block',
                        }}
                      >
                        IDEAL FOR
                      </span>
                      <span style={{fontSize: '0.8125rem', fontWeight: 500}}>
                        {service.idealFor}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="text-action-btn"
                      onClick={() => handleRequestService(service.title)}
                    >
                      <span>Inquire</span>
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </div>
              </Tilt3DCard>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
