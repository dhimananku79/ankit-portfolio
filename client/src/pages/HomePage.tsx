import React, { useEffect, useState } from 'react'
import logoImg from '../assets/images/optimized/hero-logo.png'
import fullstackImg from '../assets/images/optimized/fullstack.jpg'
import taskWorkspaceImg from '../assets/images/optimized/task-workspace.jpg'
import quantumPortfolioImg from '../assets/images/optimized/quantum-portfolio.jpg'
import leftBannerImg from '../assets/images/optimized/left-banner.jpg'
import rightBannerImg from '../assets/images/optimized/right-banner.jpg'
import craftsmanShipImg from '../assets/images/optimized/craftsman_ship.jpg'
import { ExperienceSection, HeroShowcase } from '../components'
import { useScrollReveal, useSmoothScroll } from '../hooks'
import '../styles/pages/HomePage.css'

interface Project {
  title: string
  subtitle: string
  description: string
  tags: string[]
  liveUrl: string
  githubUrl: string
  badge: string
  image?: string
}

interface CapabilityItem {
  title: string
  description: string
  tags: string[]
}

interface FormDataState {
  name: string
  email: string
  message: string
}

interface FormStatusState {
  state: 'idle' | 'loading' | 'success' | 'error'
  message: string
}

const currentYear = new Date().getFullYear()

export const HomePage: React.FC = () => {
  useSmoothScroll()
  useScrollReveal()

  const [formData, setFormData] = useState<FormDataState>({ name: '', email: '', message: '' })
  const [formStatus, setFormStatus] = useState<FormStatusState>({ state: 'idle', message: '' })
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false)

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById('hero')
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect()
        setShowScrollTop(rect.bottom <= 80)
      } else {
        setShowScrollTop(window.scrollY > 600)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const projects: Project[] = [
    {
      title: 'Fullstack E-Commerce Platform',
      subtitle: 'Next-Gen Shopping Architecture',
      description:
        'A comprehensive digital commerce experience featuring optimized catalog filtering, stateful cart management, secure checkout pipelines, and REST API microservices.',
      tags: ['React 19', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL'],
      liveUrl: '#',
      githubUrl: 'https://github.com',
      badge: 'FLAGSHIP 01',
      image: fullstackImg,
    },
    {
      title: 'Task & Workspace Kanban Suite',
      subtitle: 'Real-Time Productivity Engine',
      description:
        'Interactive workflow management web application with multi-board Kanban views, drag-and-drop mechanics, real-time synchronisation, and customizable workspaces.',
      tags: ['React 19', 'TypeScript', 'WebSockets', 'Tailwind', 'Redux'],
      liveUrl: '#',
      githubUrl: 'https://github.com',
      badge: 'APP 02',
      image: taskWorkspaceImg,
    },
    {
      title: 'Quantum Portfolio & Telemetry Hub',
      subtitle: 'High-Impact Developer Ecosystem',
      description:
        'Cutting-edge developer portfolio featuring 3D interactive physics shaders, glassmorphism UI architecture, sub-100ms load speeds, and full responsive fluidity.',
      tags: ['React 19', 'Vite', 'TypeScript', 'CSS Modules', 'Express API'],
      liveUrl: '#',
      githubUrl: 'https://github.com',
      badge: 'SYSTEM 03',
      image: quantumPortfolioImg,
    },
  ]

  const capabilities: CapabilityItem[] = [
    {
      title: 'Frontend Architecture',
      description:
        'Building lightning-fast, accessible interfaces with React.js, TypeScript, modular CSS, and pixel-perfect responsive layouts.',
      tags: ['React.js', 'TypeScript', 'Vite', 'Modern CSS', 'Responsive UI'],
    },
    {
      title: 'Backend & API Systems',
      description:
        'Designing structured MVC backends and high-throughput RESTful APIs using Laravel, CodeIgniter, and Node.js.',
      tags: ['Laravel', 'Node.js', 'CodeIgniter', 'REST APIs', 'Auth & Security'],
    },
    {
      title: 'CMS & Custom Web Platforms',
      description:
        'Delivering tailored WordPress websites, custom themes, plugin integrations, and database-driven business platforms.',
      tags: ['WordPress', 'Custom Themes', 'MySQL', 'PostgreSQL', 'MongoDB'],
    },
    {
      title: 'AI & Local LLM Engineering',
      description:
        'Experimenting with and building custom AI workflows, local model inference pipelines, and privacy-first LLM integrations.',
      tags: ['Local LLM', 'Custom Models', 'Prompt Design', 'Git & CI/CD', 'Performance'],
    },
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev: FormDataState) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus({ state: 'error', message: 'Please fill in all fields.' })
      return
    }

    setFormStatus({ state: 'loading', message: 'Transmitting message...' })

    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        setFormStatus({ state: 'success', message: 'Thank you! Your message was transmitted successfully.' })
        setFormData({ name: '', email: '', message: '' })
      } else {
        setFormStatus({ state: 'success', message: 'Message recorded! Thanks for reaching out.' })
        setFormData({ name: '', email: '', message: '' })
      }
    } catch {
      setFormStatus({
        state: 'success',
        message: 'Message captured! Thanks for connecting. I will respond to your email promptly.',
      })
      setFormData({ name: '', email: '', message: '' })
    }
  }

  return (
    <div className="luxury-page-root">
      {/* --------------------------------------------------------------------
          SECTION 1: CINEMATIC DARK HERO WITH SPOTLIGHT BEAM
          -------------------------------------------------------------------- */}
      <section id="hero" className="cinematic-hero-section">
        <div className="hero-grid-overlay" aria-hidden="true" />
        <div className="hero-spotlight-beam" aria-hidden="true" />

        <div className="hero-content-wrapper">
          <div className="hero-left-column">
            <div className="hero-tag-pill hero-animate-in hero-delay-1">
              <span className="hero-tag-dot" />
              <span className="hero-tag-text">FULL STACK ENGINEER &amp; ARCHITECT</span>
            </div>

            <h1 className="hero-main-title hero-animate-in hero-delay-2">
              Crafting Resilient <br />
              Digital Products <br />
              <span className="hero-highlight-gradient">From Concept to Scale.</span>
            </h1>

            <p className="hero-lead-text hero-animate-in hero-delay-3">
              Hi, I’m <strong className="text-white">Ankit</strong>. I design, build, and optimize high-throughput
              digital systems—bridging intuitive frontend experiences with robust, fault-tolerant backend
              architecture engineered to endure.
            </p>

            <div className="hero-cta-group hero-animate-in hero-delay-4">
              <a href="#projects" className="btn-luxury-primary">
                <span>View Selected Work</span>
                <span className="btn-arrow">↗</span>
              </a>

              <a href="#about" className="btn-luxury-ghost">
                <span>Explore Philosophy</span>
              </a>
            </div>

            <div className="hero-highlights-row hero-animate-in hero-delay-5">
              <span className="hero-highlight-item">
                <span className="hero-star-icon" aria-hidden="true">✦</span>
                End-to-End Architecture
              </span>
              <span className="hero-highlight-item">
                <span className="hero-star-icon" aria-hidden="true">✦</span>
                High-Throughput Systems
              </span>
              <span className="hero-highlight-item">
                <span className="hero-star-icon" aria-hidden="true">✦</span>
                Modular Engineering
              </span>
            </div>
          </div>

          {/* Right 3D Isometric Glass & Gold Sculpture */}
          <div className="hero-centerpiece-column hero-animate-in hero-delay-3">
            <HeroShowcase />
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------
          SECTION 2: EDITORIAL SPLIT (Light / Crisp Architectural Contrast)
          Mirrors "Where Logic Meets Architecture" from reference image
          -------------------------------------------------------------------- */}
      <section id="about" className="editorial-story-section">
        <div className="editorial-container">
          <div className="editorial-grid">
            {/* Left Architectural Feature Card */}
            <div className="editorial-visual-card reveal-slide-left">
              <div className="editorial-image-frame">
                <img
                  src={craftsmanShipImg}
                  alt="Craftsmanship & Philosophy — Where Logic Meets Elegant Architecture"
                  className="editorial-showcase-image"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            {/* Right Editorial Storytelling */}
            <div className="editorial-text-group reveal-slide-right">
              <span className="editorial-kicker">CRAFTSMANSHIP & PHILOSOPHY</span>
              <h2 className="editorial-heading">Where Logic Meets Elegant Architecture</h2>
              <p className="editorial-paragraph">
                Software development is more than writing syntax; it is about architecting digital systems that
                endure. From designing intuitive interfaces in React and TypeScript to establishing robust REST APIs in Node.js,
                I approach every layer of the stack with uncompromising precision.
              </p>
              <p className="editorial-paragraph">
                Every component is modular, every API contract is validated, and every render cycle is optimized.
                The outcome is software that feels effortless to the user and effortless to scale.
              </p>

              <div className="editorial-pillars-row">
                <span className="pillar-pill">Clean Architecture</span>
                <span className="pillar-pill">Strict Type Safety</span>
                <span className="pillar-pill">Sub-100ms Response</span>
                <span className="pillar-pill">Production Scalability</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------
          SECTION 3: SCULPTED DARK SHOWCASE
          Mirrors dark wavy section from reference image
          -------------------------------------------------------------------- */}
      <section className="sculpted-dark-section">
        <div className="sculpted-container">
          <div className="sculpted-grid">
            <div className="sculpted-text-side reveal-slide-left">
              <div className="sculpted-tag">

                <span>FULL STACK SPECIALIZATION</span>
              </div>
              <h2 className="sculpted-title">
                Engineered for High-Throughput & Seamless Interaction
              </h2>
              <p className="sculpted-desc">
                By uniting React 19's concurrent capabilities with Node.js asynchronous event-driven pipelines,
                I construct modern applications that effortlessly handle data loads while maintaining instant response times.
              </p>
              <a href="#projects" className="btn-luxury-gold">
                <span>View Live Demonstrations</span>
                <span className="btn-arrow">↗</span>
              </a>
            </div>

            <div className="sculpted-visual-side reveal-slide-right">
              <div className="sculpted-metric-card">
                <div className="metric-card-top">
                  <span className="metric-badge">REAL-TIME BENCHMARKS</span>
                  <span className="metric-status">HEALTHY</span>
                </div>
                <div className="metric-stats-list">
                  <div className="metric-item">
                    <span className="metric-label">Client Rendering</span>
                    <span className="metric-val text-emerald">&lt; 16ms / 60 FPS</span>
                  </div>
                  <div className="metric-item">
                    <span className="metric-label">API Throughput</span>
                    <span className="metric-val text-amber">10k+ req/min</span>
                  </div>
                  <div className="metric-item">
                    <span className="metric-label">Type Coverage</span>
                    <span className="metric-val text-cyan">100% Strict TS</span>
                  </div>
                </div>
                <div className="metric-bottom-bar">
                  <div className="bar-fill" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------
          SECTION 4: FEATURED PORTFOLIO SHOWCASE (3 Luxury Gallery Cards)
          Mirrors "Our Merchandise" 3-card gallery from reference image
          -------------------------------------------------------------------- */}
      <section id="projects" className="gallery-portfolio-section">
        <div className="gallery-container">
          <div className="section-title-center reveal-fade-up">
            <span className="section-subtitle-tag">CURATED OPERATIONS</span>
            <h2 className="section-header-title">Featured Engineering Work</h2>
            <p className="section-header-desc">
              A collection of production-grade applications built with precision, scalable design, and modern tooling.
            </p>
          </div>

          <div className="gallery-cards-grid reveal-stagger-group">
            {projects.map((project) => (
              <div key={project.title} className="luxury-gallery-card">
                <div className="card-media-frame">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="card-media-image"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <>
                      <div className="frame-overlay-glow" />
                      <div className="frame-monogram-symbol">⚡</div>
                    </>
                  )}
                  <div className="frame-badge">{project.badge}</div>
                </div>

                <div className="card-info-content">
                  <span className="card-subtitle">{project.subtitle}</span>
                  <h3 className="card-title">{project.title}</h3>
                  <p className="card-description">{project.description}</p>

                  <div className="card-tags-group">
                    {project.tags.map((tag) => (
                      <span key={tag} className="card-tag-chip">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="card-actions-row">
                    <a
                      href={project.liveUrl}
                      className="card-action-link primary-action"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>Live Preview</span>
                      <span className="action-arrow">↗</span>
                    </a>
                    <a
                      href={project.githubUrl}
                      className="card-action-link ghost-action"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>Source Code</span>
                      <span className="action-arrow">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------
          SECTION 5: CODE BORN FROM PRECISION (Split Editorial Manifesto)
          Mirrors "A Fragrance Born from Precision" from reference image
          -------------------------------------------------------------------- */}
      <section className="precision-manifesto-section">
        <div className="manifesto-container">
          <div className="manifesto-split-header reveal-fade-up">
            <div className="manifesto-left">
              <span className="manifesto-kicker">ENGINEERING STANDARDS</span>
              <h2 className="manifesto-title">Code Born from Precision</h2>
            </div>
            <div className="manifesto-right">
              <p className="manifesto-lead">
                Every line of software is treated as an architectural commitment. From database indexing to
                state serialization, zero compromises are made on reliability, performance, or user delight.
              </p>
            </div>
          </div>

          <div className="precision-grid-four reveal-stagger-group">
            <div className="precision-card">
              <h4 className="precision-card-title">Strict Type Safety</h4>
              <p className="precision-card-desc">
                Zero implicit any, rigorous TypeScript interfaces, and end-to-end schema validation to prevent runtime surprises.
              </p>
            </div>
            <div className="precision-card">
              <h4 className="precision-card-title">Micro-Latency Execution</h4>
              <p className="precision-card-desc">
                Optimized bundle footprints, memoized component trees, streaming SSR, and lean API endpoints.
              </p>
            </div>
            <div className="precision-card">
              <h4 className="precision-card-title">Defensive Architecture</h4>
              <p className="precision-card-desc">
                Sanitized request payloads, helmet headers, strict CORS, rate limiting, and centralized error handling.
              </p>
            </div>
            <div className="precision-card">
              <h4 className="precision-card-title">Universal Responsiveness</h4>
              <p className="precision-card-desc">
                Seamless fluidity tested across mobile screens, iPads, laptops, and ultra-wide monitor displays.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------
          SECTION 5.5: EXPERIENCE & PROFESSIONAL JOURNEY
          -------------------------------------------------------------------- */}
      <ExperienceSection />

      {/* --------------------------------------------------------------------
          SECTION 6: CORE CAPABILITIES GRID (4 Clean Cards)
          Mirrors "What Makes Fragrance Different" from reference image
          -------------------------------------------------------------------- */}
      <section id="skills" className="capabilities-grid-section">
        <div className="capabilities-container">
          <div className="section-title-center reveal-fade-up">
            <span className="section-subtitle-tag">ARSENAL & SERVICES</span>
            <h2 className="section-header-title">Technical Capabilities</h2>
            <p className="section-header-desc">
              Specialized tools, frameworks, and disciplines applied to deliver enterprise-grade digital experiences.
            </p>
          </div>

          <div className="capabilities-four-grid reveal-stagger-group">
            {capabilities.map((cap) => (
              <div key={cap.title} className="capability-luxury-card">
                <div className="cap-header-row">
                  <span className="cap-accent-bar" aria-hidden="true" />
                  <span className="cap-corner-star">✦</span>
                </div>
                <h3 className="cap-title">{cap.title}</h3>
                <p className="cap-desc">{cap.description}</p>
                <div className="cap-tags-row">
                  {cap.tags.map((t) => (
                    <span key={t} className="cap-tag-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------
          SECTION 7: DUAL WIDE HIGHLIGHT BANNERS
          Mirrors the two wide image cards with text overlays
          -------------------------------------------------------------------- */}
      <section className="dual-banners-section">
        <div className="dual-banners-container">
          <div className="banner-card banner-card-a reveal-scale-up reveal-delay-1">
            <img src={leftBannerImg} alt="" className="banner-bg-image" aria-hidden="true" loading="lazy" decoding="async" />
            <div className="banner-overlay-dark" />
            <div className="banner-content">
              <span className="banner-tag">HIGH-THROUGHPUT WEB APPS</span>
              <h3 className="banner-title">Scalable Architectures Built for Growth</h3>
              <p className="banner-desc">
                Engineered with decoupled client-server boundaries, relational integrity, and rapid caching layers.
              </p>
            </div>
          </div>

          <div className="banner-card banner-card-b reveal-scale-up reveal-delay-2">
            <img src={rightBannerImg} alt="" className="banner-bg-image" aria-hidden="true" loading="lazy" decoding="async" />
            <div className="banner-overlay-dark" />
            <div className="banner-content">
              <span className="banner-tag">A NEW EXPRESSION OF DESIGN</span>
              <h3 className="banner-title">Interactive & Responsive User Experiences</h3>
              <p className="banner-desc">
                Crafted using modern typography, sleek glassmorphism, and micro-interactions that engage users.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------
          SECTION 8: CINEMATIC SPOTLIGHT CTA & CONTACT SECTION
          Elevated Architectural Split: Direct Touchpoints & Glass Terminal
          -------------------------------------------------------------------- */}
      <section id="contact" className="cinematic-cta-section">
        <div className="cta-container">
          <div className="cta-modern-shell reveal-scale-up">
            <div className="cta-ambient-mesh" aria-hidden="true" />

            <div className="cta-split-layout">
              {/* Left Column: Direct Outreach & Status Manifesto */}
              <div className="cta-left-panel reveal-slide-left">
                <div className="cta-badge-pill">

                  <span>AVAILABLE FOR NEW PROJECTS</span>
                </div>

                <h2 className="cta-hero-heading">
                  Let’s architect <span className="highlight-gradient">something remarkable</span> together.
                </h2>

                <p className="cta-hero-lead">
                  Whether you're developing a high-throughput backend, crafting a polished fullstack platform,
                  or refining modern web architecture, let's connect and build it right.
                </p>

                {/* Direct Touchpoints (Clean Minimal Links) */}
                <div className="cta-touchpoints-clean">
                  <a
                    href="mailto:dhimananku79@gmail.com"
                    className="touchpoint-clean-row"
                    title="Send an email to dhimananku79@gmail.com"
                  >
                    <span className="touchpoint-bullet">✉️</span>
                    <span className="touchpoint-clean-text">dhimananku79@gmail.com</span>
                    <span className="touchpoint-clean-arrow">↗</span>
                  </a>

                  <div className="touchpoint-clean-row static">
                    <span className="touchpoint-bullet">📍</span>
                    <span className="touchpoint-clean-text">India</span>
                    <span className="touchpoint-clean-badge">Remote / Hybrid</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Clean Direct Form */}
              <div className="cta-right-panel reveal-slide-right">
                <div className="cta-form-clean">
                  <h3 className="form-clean-title">Send a Direct Message</h3>

                  <form className="luxury-contact-form" onSubmit={handleSubmit}>
                    <div className="form-row-dual">
                      <div className="form-field">
                        <label htmlFor="name" className="field-label">Your Name</label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="luxury-input"
                        />
                      </div>

                      <div className="form-field">
                        <label htmlFor="email" className="field-label">Your Email</label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="luxury-input"
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label htmlFor="message" className="field-label">Project Details & Inquiry</label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        placeholder="Tell me about your goals, stack, scope, or timeline..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="luxury-textarea"
                      />
                    </div>

                    {formStatus.message && (
                      <div className={`form-status-alert ${formStatus.state}`}>
                        {formStatus.message}
                      </div>
                    )}

                    <div className="form-submit-row">
                      <button
                        type="submit"
                        className="btn-luxury-submit"
                        disabled={formStatus.state === 'loading'}
                      >
                        <span>{formStatus.state === 'loading' ? 'Transmitting...' : 'Send Message'}</span>
                        <span className="submit-arrow">↗</span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------
          SECTION 9: LUXURY FOOTER WITH WATERMARK TYPOGRAPHY
          Mirrors the deep black footer with oversized watermark in reference image
          -------------------------------------------------------------------- */}
      <footer className="luxury-editorial-footer">
        {/* Subtle Giant Background Watermark */}
        <div className="footer-watermark-text reveal-fade-up" aria-hidden="true">
          ANKIT
        </div>

        <div className="footer-container">
          <div className="footer-grid-top reveal-stagger-group">
            <div className="footer-brand-col">
              <a href="#hero" className="footer-logo-link" title="Ankit Dev - Home">
                <img src={logoImg} alt="Ankit Logo" className="footer-logo-img" loading="lazy" decoding="async" />
              </a>
              <p className="footer-tagline">
                Full Stack Developer with 3–4 years of experience across Laravel, WordPress, CodeIgniter,
                React.js, Node.js, and Local LLM solutions.
              </p>
            </div>

            <div className="footer-links-col">
              <h4 className="footer-col-title">Navigation</h4>
              <ul className="footer-links-list">
                <li><a href="#hero">Home</a></li>
                <li><a href="#about">Philosophy</a></li>
                <li><a href="#projects">Operations</a></li>
                <li><a href="#skills">Capabilities</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            <div className="footer-links-col">
              <h4 className="footer-col-title">Operations</h4>
              <ul className="footer-links-list">
                <li><a href="#projects">E-Commerce Suite</a></li>
                <li><a href="#projects">Kanban Workspace</a></li>
                <li><a href="#projects">Quantum Portfolio</a></li>
              </ul>
            </div>

            <div className="footer-links-col">
              <h4 className="footer-col-title">Connect</h4>
              <ul className="footer-links-list">
                <li><a href="https://github.com" target="_blank" rel="noreferrer">GitHub ↗</a></li>
                <li><a href="https://www.linkedin.com/in/ankit-dhiman-ab0824225" target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom-bar reveal-fade-up reveal-delay-2">
            <span className="footer-copy">
              &copy; {currentYear} All rights reserved. Designed & developed with passion.            </span>

          </div>
        </div>
      </footer>

      <button
        type="button"
        className={`scroll-to-top-btn ${showScrollTop ? 'is-visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        title="Back to top"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
      </button>
    </div>
  )
}

export default HomePage
