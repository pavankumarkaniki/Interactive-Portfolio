import React, {useEffect, useRef, useState} from 'react'
import emailjs from 'emailjs-com'
import {motion} from 'framer-motion'
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Linkedin,
  Send,
} from 'lucide-react'
import {useTheme} from '../../context/ThemeContext'
import {PROFILE} from '../../data/portfolioData'
import {AccentPreset} from '../../types/portfolio'
import {MagneticButton} from '../common/MagneticButton'

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

const ACCENT_CANVAS_RGB: Record<AccentPreset, string> = {
  aqua: '0, 229, 195',
  cobalt: '59, 130, 246',
  amber: '251, 191, 36',
  emerald: '52, 211, 153',
}

export function ContactSection() {
  const {isDarkMode, accent} = useTheme()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState<{
    type: 'success' | 'error'
    text: string
  } | null>(null)
  const [copiedEmail, setCopiedEmail] = useState(false)

  useEffect(() => {
    const handleSelectService = (e: Event) => {
      const custom = e as CustomEvent<string>
      if (!custom.detail) return
      setMessage(
        `Hi Pavan, I would like to discuss a project involving ${custom.detail}.`,
      )
      setErrors(prev => ({...prev, message: undefined}))
    }
    window.addEventListener('pk-select-service', handleSelectService)
    return () =>
      window.removeEventListener('pk-select-service', handleSelectService)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let animId = 0
    let width = canvas.parentElement?.clientWidth || 1200
    let height = canvas.parentElement?.clientHeight || 640

    const resize = () => {
      if (!canvas.parentElement) return
      width = canvas.parentElement.clientWidth
      height = canvas.parentElement.clientHeight
      canvas.width = width
      canvas.height = height
    }
    resize()
    window.addEventListener('resize', resize)

    const nodes = Array.from({length: 24}, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
    }))

    const rgb = ACCENT_CANVAS_RGB[accent]

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const strokeColor = isDarkMode
        ? `rgba(${rgb}, 0.16)`
        : `rgba(${rgb}, 0.14)`
      const nodeColor = isDarkMode
        ? `rgba(${rgb}, 0.45)`
        : `rgba(${rgb}, 0.38)`

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i]
        if (!reduced) {
          n.x += n.vx
          n.y += n.vy
          if (n.x < 0 || n.x > width) n.vx *= -1
          if (n.y < 0 || n.y > height) n.vy *= -1
        }

        ctx.fillStyle = nodeColor
        ctx.beginPath()
        ctx.arc(n.x, n.y, 1.8, 0, Math.PI * 2)
        ctx.fill()

        for (let j = i + 1; j < nodes.length; j += 1) {
          const m = nodes[j]
          const dx = n.x - m.x
          const dy = n.y - m.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 175) {
            ctx.strokeStyle = strokeColor
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(m.x, m.y)
            ctx.stroke()
          }
        }
      }

      if (!reduced) {
        animId = window.requestAnimationFrame(draw)
      }
    }

    draw()

    return () => {
      window.cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [isDarkMode, accent])

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {}
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).'
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message =
        'Please share a brief message (at least 10 characters).'
    }
    return nextErrors
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus(null)
    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setSubmitting(true)
    try {
      await emailjs.sendForm(
        'service_bwxe06f',
        'template_sgjw8mx',
        e.currentTarget,
        'rm1Uh12nLPkkaZzUu',
      )
      setStatus({
        type: 'success',
        text: 'Message delivered. Thank you for reaching out — I will respond shortly.',
      })
      setName('')
      setEmail('')
      setMessage('')
    } catch {
      setStatus({
        type: 'error',
        text: `Unable to submit right now. Please reach me directly at ${PROFILE.email}.`,
      })
    } finally {
      setSubmitting(false)
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <section id="Contact" className="section-block contact-section-shell">
      <canvas
        ref={canvasRef}
        className="contact-bg-canvas"
        aria-hidden="true"
      />

      <div className="portfolio-container">
        <div className="contact-grid">
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          >
            <span className="section-kicker" style={{marginBottom: 16}}>
              09 · CONTACT
            </span>
            <h2 className="contact-headline">
              Let&apos;s Build Something Great Together.
            </h2>
            <p className="section-lead" style={{marginTop: 0}}>
              Open to software engineering opportunities, collaborative product
              builds, and design-driven web experiences.
            </p>

            <div className="contact-direct-list">
              <div className="contact-direct-row">
                <div>
                  <span className="contact-direct-label">EMAIL</span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="contact-direct-value"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{padding: '8px 14px', fontSize: '0.8125rem'}}
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="contact-direct-row">
                <div>
                  <span className="contact-direct-label">LINKEDIN</span>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-direct-value"
                  >
                    linkedin.com/in/pavan-kumar-kaniki
                  </a>
                </div>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-control-btn"
                  aria-label="Open LinkedIn Profile"
                >
                  <Linkedin size={16} />
                </a>
              </div>

              <div className="contact-direct-row">
                <div>
                  <span className="contact-direct-label">GITHUB</span>
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-direct-value"
                  >
                    github.com/pavankumarkaniki
                  </a>
                </div>
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-control-btn"
                  aria-label="Open GitHub Profile"
                >
                  <Github size={16} />
                </a>
              </div>

              <div className="contact-direct-row">
                <div>
                  <span className="contact-direct-label">RESUME</span>
                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFileName}
                    className="contact-direct-value"
                  >
                    Download Resume (PDF)
                  </a>
                </div>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="icon-control-btn"
                  aria-label="Download Resume PDF"
                >
                  <Download size={16} />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
          >
            <form
              className="contact-form-card"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="form-field-group">
                <label htmlFor="contact-name" className="form-label">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  className="form-input"
                  value={name}
                  onChange={e => {
                    setName(e.target.value)
                    if (errors.name) {
                      setErrors(prev => ({...prev, name: undefined}))
                    }
                  }}
                  placeholder="Enter your name"
                  required
                />
                {errors.name && (
                  <span className="form-error-text">{errors.name}</span>
                )}
              </div>

              <div className="form-field-group">
                <label htmlFor="contact-email" className="form-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  className="form-input"
                  value={email}
                  onChange={e => {
                    setEmail(e.target.value)
                    if (errors.email) {
                      setErrors(prev => ({...prev, email: undefined}))
                    }
                  }}
                  placeholder="you@example.com"
                  required
                />
                {errors.email && (
                  <span className="form-error-text">{errors.email}</span>
                )}
              </div>

              <div className="form-field-group">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  className="form-textarea"
                  value={message}
                  onChange={e => {
                    setMessage(e.target.value)
                    if (errors.message) {
                      setErrors(prev => ({...prev, message: undefined}))
                    }
                  }}
                  placeholder="Share details about your team, project, or inquiry..."
                  required
                />
                {errors.message && (
                  <span className="form-error-text">{errors.message}</span>
                )}
              </div>

              <MagneticButton>
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={submitting}
                >
                  <Send size={16} />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  <ArrowUpRight size={16} />
                </button>
              </MagneticButton>

              {status && (
                <div
                  className={`form-status-banner ${
                    status.type === 'success' ? 'is-success' : 'is-error'
                  }`}
                  role="status"
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 size={18} color="var(--tone-emerald)" />
                  ) : (
                    <AlertCircle size={18} color="#f87171" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
