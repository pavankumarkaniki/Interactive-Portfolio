import {useEffect, useState} from 'react'
import {AnimatePresence, motion} from 'framer-motion'
import {
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react'
import {CERTIFICATES_DATA} from '../../data/portfolioData'
import {Tilt3DCard} from '../common/Tilt3DCard'

export function CertificatesSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({})

  const selectedCert =
    selectedIndex !== null ? CERTIFICATES_DATA[selectedIndex] : null

  useEffect(() => {
    if (selectedIndex === null) return undefined
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null)
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex(prev =>
          prev === null ? null : (prev + 1) % CERTIFICATES_DATA.length,
        )
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex(prev =>
          prev === null
            ? null
            : (prev - 1 + CERTIFICATES_DATA.length) % CERTIFICATES_DATA.length,
        )
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [selectedIndex])

  return (
    <section id="Certificates" className="section-block">
      <div className="portfolio-container">
        <div className="section-header-grid">
          <span className="section-kicker">08 · CERTIFICATIONS</span>
          <div>
            <h2 className="section-title">
              Learning. Building. Improving.
            </h2>
            <p className="section-lead">
              Verified credentials from NxtWave CCBP 4.0 Academy spanning modern
              frontend engineering, backend APIs, Python, and relational
              databases.
            </p>
          </div>
        </div>

        <div className="certificates-grid">
          {CERTIFICATES_DATA.map((cert, idx) => (
            <Tilt3DCard
              key={cert.id}
              tone={cert.tone}
              maxTilt={5}
              className="certificate-card"
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.1}}
              transition={{
                duration: 0.4,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="certificate-frame">
                <button
                  type="button"
                  className="certificate-preview-btn"
                  data-cursor-label="Preview"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Preview ${cert.title} certificate`}
                >
                  {!brokenImages[cert.id] ? (
                    <img
                      src={cert.imageUrl}
                      alt={`${cert.title} — ${cert.issuer}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages(prev => ({...prev, [cert.id]: true}))
                      }
                    />
                  ) : (
                    <div className="project-media-fallback">
                      <Award size={26} color="var(--tone-color)" />
                      <span style={{fontSize: '0.8125rem'}}>{cert.title}</span>
                    </div>
                  )}
                </button>
              </div>

              <div className="certificate-body">
                <div>
                  <div
                    className="meta-inline"
                    style={{fontSize: '0.75rem', marginBottom: 6}}
                  >
                    <span
                      style={{color: 'var(--tone-color)', fontWeight: 600}}
                    >
                      {cert.category}
                    </span>
                    <span className="meta-sep" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono-tech">{cert.credentialId}</span>
                  </div>
                  <h3 className="certificate-title">{cert.title}</h3>
                  <div
                    style={{fontSize: '0.8125rem', color: 'var(--text-muted)'}}
                  >
                    {cert.issuer}
                  </div>
                </div>

                <div className="certificate-actions">
                  <button
                    type="button"
                    className="text-action-btn"
                    onClick={() => setSelectedIndex(idx)}
                  >
                    <Maximize2 size={13} />
                    <span>Preview</span>
                  </button>

                  <a
                    href={cert.certificateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-action-btn"
                    style={{color: 'var(--text-primary)'}}
                  >
                    <span>View Certificate</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && selectedIndex !== null && (
          <motion.div
            className="modal-backdrop"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCert.title} Certificate Preview`}
          >
            <motion.div
              data-tone={selectedCert.tone}
              className="modal-panel"
              initial={{opacity: 0, y: 16, scale: 0.98}}
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={{opacity: 0, y: 12, scale: 0.98}}
              transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
              onClick={e => e.stopPropagation()}
            >
              <div className="modal-header">
                <div>
                  <div className="meta-inline" style={{fontSize: '0.8125rem'}}>
                    <span style={{color: 'var(--tone-color)', fontWeight: 600}}>
                      {selectedCert.issuer}
                    </span>
                    <span className="meta-sep" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono-tech">
                      ID: {selectedCert.credentialId}
                    </span>
                  </div>
                  <h3 style={{fontSize: '1.375rem', marginTop: 4}}>
                    {selectedCert.title}
                  </h3>
                </div>

                <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                  <button
                    type="button"
                    className="icon-control-btn"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + CERTIFICATES_DATA.length) %
                          CERTIFICATES_DATA.length,
                      )
                    }
                    aria-label="Previous certificate"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="icon-control-btn"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex + 1) % CERTIFICATES_DATA.length,
                      )
                    }
                    aria-label="Next certificate"
                  >
                    <ChevronRight size={18} />
                  </button>
                  <button
                    type="button"
                    className="icon-control-btn"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Close certificate preview"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="modal-content">
                <div className="modal-media-box">
                  {!brokenImages[selectedCert.id] ? (
                    <img
                      src={selectedCert.imageUrl}
                      alt={selectedCert.title}
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div
                      className="project-media-fallback"
                      style={{minHeight: 260}}
                    >
                      <Award size={36} color="var(--tone-color)" />
                      <strong>{selectedCert.title}</strong>
                    </div>
                  )}
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 16,
                  }}
                >
                  <div className="bento-chips-row">
                    {selectedCert.skillsCovered.map(skill => (
                      <span key={skill} className="tech-chip-token">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <a
                    href={selectedCert.certificateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <span>Verify Official Certificate</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
