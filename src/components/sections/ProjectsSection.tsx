import {useEffect, useState} from 'react'
import {AnimatePresence, motion} from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  Eye,
  FolderGit2,
  Github,
  Layers,
  X,
} from 'lucide-react'
import {
  GITHUB_REPOS,
  PROFILE,
  PROJECTS_DATA,
} from '../../data/portfolioData'
import {ProjectCategory, ProjectItem} from '../../types/portfolio'
import {Tilt3DCard} from '../common/Tilt3DCard'

const FILTER_TABS: {id: ProjectCategory; label: string}[] = [
  {id: 'all', label: 'All Projects'},
  {id: 'fullstack-ai', label: 'Full-Stack & AI'},
  {id: 'frontend', label: 'Frontend'},
  {id: 'games', label: 'Interactive Games'},
]

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>('all')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  )
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({})

  const filteredProjects =
    filter === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter(p => p.category === filter)

  useEffect(() => {
    if (!selectedProject) return undefined
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [selectedProject])

  return (
    <section id="Projects" className="section-block">
      <div className="portfolio-container">
        <div className="section-header-grid">
          <span className="section-kicker">06 · PORTFOLIO</span>
          <div>
            <h2 className="section-title">Selected Work.</h2>
            <p className="section-lead">
              Product case studies and open-source repositories spanning
              full-stack applications, graph databases, generative AI, and
              interactive React interfaces.
            </p>
          </div>
        </div>

        <div className="projects-toolbar">
          <div
            className="segmented-filter-bar"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTER_TABS.map(tab => {
              const active = filter === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`filter-tab-btn ${active ? 'is-active' : ''}`}
                  onClick={() => setFilter(tab.id)}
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
            {filteredProjects.length} of {PROJECTS_DATA.length} Case Studies
          </span>
        </div>

        <motion.div layout className="projects-gallery-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const variantClass =
                filter === 'all'
                  ? `variant-${project.layoutVariant}`
                  : 'variant-wide'

              return (
                <Tilt3DCard
                  layout
                  key={project.id}
                  tone={project.tone}
                  maxTilt={4}
                  className={`project-case-card ${variantClass}`}
                  initial={{opacity: 0, y: 18}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, scale: 0.97}}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <div
                    className="project-media-wrap"
                    data-cursor-label="Inspect"
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setSelectedProject(project)
                      }
                    }}
                    aria-label={`Open ${project.title} details`}
                  >
                    {!brokenImages[project.id] ? (
                      <img
                        src={project.imageUrl}
                        alt={`${project.title} application preview`}
                        className="project-media-img"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages(prev => ({
                            ...prev,
                            [project.id]: true,
                          }))
                        }
                      />
                    ) : (
                      <div className="project-media-fallback">
                        <Layers size={28} color="var(--tone-color)" />
                        <strong>{project.title}</strong>
                      </div>
                    )}

                    <div className="project-media-overlay">
                      <span
                        className="font-mono-tech"
                        style={{fontSize: '0.8125rem', color: '#ffffff'}}
                      >
                        Click to inspect case study
                      </span>
                    </div>
                  </div>

                  <div className="project-body">
                    <div>
                      <div
                        className="meta-inline"
                        style={{marginBottom: 10, fontSize: '0.8125rem'}}
                      >
                        <span
                          className="font-mono-tech"
                          style={{color: 'var(--tone-color)', fontWeight: 600}}
                        >
                          {String(project.id).padStart(2, '0')}
                        </span>
                        <span className="meta-sep" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-mono-tech">
                          {project.technologies.join(' / ')}
                        </span>
                      </div>

                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-desc">{project.shortDescription}</p>
                    </div>

                    <div>
                      <div className="project-contrib">
                        <strong>My Contribution:</strong> {project.contribution}
                      </div>

                      <div className="project-actions-row">
                        <a
                          href={project.demoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary"
                          style={{padding: '10px 18px', fontSize: '0.875rem'}}
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight size={15} />
                        </a>

                        {project.githubLink && (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary"
                            style={{padding: '10px 16px', fontSize: '0.875rem'}}
                          >
                            <Github size={15} />
                            <span>GitHub</span>
                          </a>
                        )}

                        <button
                          type="button"
                          className="btn-ghost"
                          style={{padding: '10px 14px', fontSize: '0.875rem'}}
                          onClick={() => setSelectedProject(project)}
                        >
                          <Eye size={15} />
                          <span>Details</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </Tilt3DCard>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {/* GitHub Engineering Repositories Showcase */}
        <div className="github-repos-block">
          <div className="github-repos-header">
            <div>
              <div
                className="font-mono-tech"
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--accent-primary)',
                  marginBottom: 6,
                }}
              >
                OPEN-SOURCE &amp; GITHUB BUILDS
              </div>
              <h3 style={{fontSize: '1.625rem', fontWeight: 700}}>
                GitHub Engineering Repositories
              </h3>
            </div>

            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{padding: '10px 18px', fontSize: '0.875rem'}}
            >
              <Github size={16} />
              <span>View All on GitHub</span>
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="github-repos-grid">
            {GITHUB_REPOS.map((repo, idx) => (
              <Tilt3DCard
                key={repo.id}
                tone={repo.tone}
                maxTilt={5}
                className="github-repo-card"
                initial={{opacity: 0, y: 16}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <div>
                  <div className="github-repo-top">
                    <span className="github-repo-cat">{repo.category}</span>
                    <FolderGit2 size={17} color="var(--tone-color)" />
                  </div>

                  <h4 className="github-repo-title">{repo.title}</h4>
                  <p className="github-repo-desc">{repo.description}</p>
                </div>

                <div>
                  <div className="bento-chips-row" style={{marginBottom: 14}}>
                    {repo.stack.map(tech => (
                      <span key={tech} className="tech-chip-token">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="github-repo-footer">
                    <span
                      className="font-mono-tech"
                      style={{fontSize: '0.75rem', color: 'var(--text-muted)'}}
                    >
                      /{repo.name}
                    </span>
                    <a
                      href={repo.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-action-btn"
                    >
                      <span>Repository</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </div>

      {/* Project Case-Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} Details`}
          >
            <motion.div
              data-tone={selectedProject.tone}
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
                    <span
                      className="font-mono-tech"
                      style={{color: 'var(--tone-color)', fontWeight: 600}}
                    >
                      Project {String(selectedProject.id).padStart(2, '0')}
                    </span>
                    <span className="meta-sep" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono-tech">
                      {selectedProject.technologies.join(' / ')}
                    </span>
                  </div>
                  <h3 style={{fontSize: '1.5rem', marginTop: 4}}>
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  className="icon-control-btn"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="modal-content">
                <div className="modal-media-box">
                  {!brokenImages[selectedProject.id] ? (
                    <img
                      src={selectedProject.imageUrl}
                      alt={selectedProject.title}
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div
                      className="project-media-fallback"
                      style={{minHeight: 240}}
                    >
                      <Layers size={32} color="var(--tone-color)" />
                      <strong>{selectedProject.title}</strong>
                    </div>
                  )}
                </div>

                <p
                  style={{
                    fontSize: '1rem',
                    lineHeight: 1.7,
                    color: 'var(--text-secondary)',
                    marginTop: 0,
                  }}
                >
                  {selectedProject.fullDescription}
                </p>

                <div
                  style={{
                    padding: 18,
                    borderRadius: 12,
                    border: '1px solid var(--border-subtle)',
                    backgroundColor: 'var(--bg-primary)',
                    marginBottom: 20,
                  }}
                >
                  <div
                    className="font-mono-tech"
                    style={{
                      fontSize: '0.75rem',
                      color: 'var(--tone-color)',
                      marginBottom: 6,
                    }}
                  >
                    MY CONTRIBUTION
                  </div>
                  <div style={{fontSize: '0.9375rem'}}>
                    {selectedProject.contribution}
                  </div>
                </div>

                {selectedProject.demoCredentials && (
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      border: '1px solid var(--accent-border)',
                      backgroundColor: 'var(--accent-soft)',
                      marginBottom: 20,
                      fontSize: '0.875rem',
                    }}
                  >
                    <strong>Demo Login Credentials:</strong>{' '}
                    <span className="font-mono-tech">
                      Username: {selectedProject.demoCredentials.username} ·
                      Password: {selectedProject.demoCredentials.password}
                    </span>
                  </div>
                )}

                <div style={{marginBottom: 24}}>
                  <div
                    style={{
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      marginBottom: 10,
                    }}
                  >
                    Engineering Highlights
                  </div>
                  <ul
                    style={{
                      listStyle: 'none',
                      margin: 0,
                      padding: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                    }}
                  >
                    {selectedProject.architectureNotes.map(note => (
                      <li
                        key={note}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                          fontSize: '0.9375rem',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <CheckCircle2
                          size={16}
                          color="var(--tone-color)"
                          style={{flexShrink: 0}}
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="project-actions-row">
                  <a
                    href={selectedProject.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <span>Open Live Demo</span>
                    <ArrowUpRight size={16} />
                  </a>
                  {selectedProject.githubLink && (
                    <a
                      href={selectedProject.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      <Github size={16} />
                      <span>View Repository</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
