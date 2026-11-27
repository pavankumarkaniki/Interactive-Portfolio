import {
  Database,
  Figma,
  Layers,
  Layout,
  Server,
  Sparkles,
} from 'lucide-react'
import {EXPERTISE_ITEMS} from '../../data/portfolioData'
import {ExpertiseItem} from '../../types/portfolio'
import {Tilt3DCard} from '../common/Tilt3DCard'

function renderIcon(name: ExpertiseItem['iconName']) {
  switch (name) {
    case 'Layout':
      return <Layout size={20} />
    case 'Server':
      return <Server size={20} />
    case 'Database':
      return <Database size={20} />
    case 'Figma':
      return <Figma size={20} />
    case 'Sparkles':
      return <Sparkles size={20} />
    case 'Layers':
    default:
      return <Layers size={20} />
  }
}

function renderMiniVisual(type: ExpertiseItem['visualType']) {
  switch (type) {
    case 'code':
      return (
        <div className="bento-mini-visual" aria-hidden="true">
          <span style={{color: 'var(--tone-color)'}}>export function</span>{' '}
          <span style={{color: 'var(--text-primary)', fontWeight: 600}}>
            UIModule
          </span>
          () =&gt; &lt;ResponsiveSystem /&gt;
        </div>
      )
    case 'api':
      return (
        <div className="bento-mini-visual" aria-hidden="true">
          <span style={{color: 'var(--tone-color)', fontWeight: 600}}>GET</span>{' '}
          /api/v1/modules ·{' '}
          <span style={{color: 'var(--tone-emerald)'}}>200 OK</span> · JWT
          Verified
        </div>
      )
    case 'architecture':
      return (
        <div className="bento-mini-visual" aria-hidden="true">
          <div
            style={{
              marginBottom: 6,
              color: 'var(--tone-color)',
              fontWeight: 600,
            }}
          >
            End-to-End Delivery Pipeline
          </div>
          <div>
            Figma Flow → React + JS → Express REST API → MySQL → Docker Deploy
          </div>
        </div>
      )
    default:
      return null
  }
}

export function ExpertiseSection() {
  return (
    <section id="Expertise" className="section-block">
      <div className="portfolio-container">
        <div className="section-header-grid">
          <span className="section-kicker">03 · EXPERTISE</span>
          <div>
            <h2 className="section-title">What I Bring to the Table.</h2>
            <p className="section-lead">
              A full-spectrum engineering and design toolkit spanning frontend
              systems, RESTful backends, database modeling, and AI integration.
            </p>
          </div>
        </div>

        <div className="bento-grid">
          {EXPERTISE_ITEMS.map((item, idx) => (
            <Tilt3DCard
              key={item.id}
              tone={item.tone}
              className={`bento-card ${item.gridClass}`}
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div>
                <div className="bento-card-header">
                  <div className="bento-icon-box" aria-hidden="true">
                    {renderIcon(item.iconName)}
                  </div>
                  <span className="bento-num">{item.index}</span>
                </div>

                <h3 className="bento-title">{item.title}</h3>
                <p className="bento-desc">{item.summary}</p>
              </div>

              <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
                {renderMiniVisual(item.visualType)}

                <div className="bento-chips-row">
                  {item.capabilities.map(cap => (
                    <span key={cap} className="tech-chip-token">
                      {cap}
                    </span>
                  ))}
                </div>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  )
}
