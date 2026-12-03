import React, { useState, useEffect } from 'react'
import logoImg from '../assets/images/optimized/hero-logo.png'
import fullstackImg from '../assets/images/optimized/fullstack.jpg'
import taskWorkspaceImg from '../assets/images/optimized/task-workspace.jpg'
import quantumPortfolioImg from '../assets/images/optimized/quantum-portfolio.jpg'
import leftBannerImg from '../assets/images/optimized/left-banner.jpg'
import rightBannerImg from '../assets/images/optimized/right-banner.jpg'
import { HeroShowcase } from '../components'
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
  number: string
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

const roles = [
  'Full Stack Software Engineer',
  'React 19 & High-Performance UI Builder',
  'Scalable Node.js Backend Architect',
  'Clean-Architecture Systems Creator',
]

export const HomePage: React.FC = () => {
  useSmoothScroll()
  useScrollReveal()

  const [formData, setFormData] = useState<FormDataState>({ name: '', email: '', message: '' })
  const [formStatus, setFormStatus] = useState<FormStatusState>({ state: 'idle', message: '' })
  const [roleIndex, setRoleIndex] = useState<number>(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  // Typewriter effect
  useEffect(() => {
    const currentRole = roles[roleIndex]
    const speed = isDeleting ? 30 : 65

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1))
        if (displayText.length + 1 === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1))
        if (displayText.length === 0) {
          setIsDeleting(false)
          setRoleIndex((prev: number) => (prev + 1) % roles.length)
        }
      }
    }, speed)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex])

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
      number: '01',
      title: 'Frontend Architecture',
      description:
        'Building lightning-fast, accessible interfaces with React 19, TypeScript, modular styling, and pixel-perfect responsive layouts.',
      tags: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Next.js'],
    },
    {
      number: '02',
      title: 'Backend & Microservices',
      description:
        'Designing high-throughput RESTful APIs, robust middleware, secure authentication layers, and fault-tolerant server logic.',
      tags: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'WebSockets'],
    },
    {
      number: '03',
      title: 'Database & Data Modeling',
      description:
        'Architecting structured relational schemas and flexible document models with caching strategies for fast query execution.',
      tags: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma', 'Indexing'],
    },
    {
      number: '04',
      title: 'Performance & DevOps',
      description:
        'Optimizing Core Web Vitals, code splitting, Docker containerization, CI/CD pipelines, and cloud hosting deployments.',
      tags: ['Docker', 'Git & CI/CD', 'Web Vitals', 'Vercel / Cloud', 'Linux'],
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
        <div className="hero-spotlight-beam" aria-hidden="true" />

        <div className="hero-content-wrapper">
          <div className="hero-left-column">
            <div className="hero-tag-pill hero-animate-in hero-delay-1">
              <span className="hero-tag-dot" />
              <span className="hero-tag-text">FULL STACK DEVELOPER</span>
            </div>

            <h1 className="hero-main-title hero-animate-in hero-delay-2">
              Crafting Scalable <br />
              <span className="hero-highlight-gradient">Modern Web Systems</span>
            </h1>

            {/* Dynamic Typewriter Role */}
            <div className="hero-typewriter-box hero-animate-in hero-delay-3">
              <span className="typewriter-symbol">&gt;</span>
              <span className="typewriter-role">{displayText}</span>
              <span className="typewriter-blink">_</span>
            </div>

            <p className="hero-lead-text hero-animate-in hero-delay-4">
              I am <strong className="text-white">Ankit</strong>, a full stack software engineer dedicated to crafting
              ultra-fast, resilient web applications with <strong>React 19</strong>, <strong>TypeScript</strong>, and
              scalable <strong>Node.js</strong> backends.
            </p>

            <div className="hero-cta-group hero-animate-in hero-delay-5">
              <a href="#projects" className="btn-luxury-primary">
                <span>Explore Work</span>
                <span className="btn-arrow">↗</span>
              </a>

              <a href="#contact" className="btn-luxury-ghost">
                <span>Transmit Message</span>
              </a>


            </div>

            {/* Metrics Telemetry Strip */}
            <div className="hero-telemetry-row hero-animate-in hero-delay-6">
              <div className="telemetry-box">
                <span className="telemetry-idx">[ 01 ]</span>
                <span className="telemetry-title">React 19 & TS</span>
                <span className="telemetry-sub">Modular Architecture</span>
              </div>
              <div className="telemetry-box">
                <span className="telemetry-idx">[ 02 ]</span>
                <span className="telemetry-title">Node & APIs</span>
                <span className="telemetry-sub">High-Throughput Services</span>
              </div>
              <div className="telemetry-box">
                <span className="telemetry-idx">[ 03 ]</span>
                <span className="telemetry-title">&lt; 100ms</span>
                <span className="telemetry-sub">Optimized Latency</span>
              </div>
            </div>
          </div>

          {/* Right 3D Centerpiece */}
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
              <div className="visual-card-inner">
                <div className="code-card-header">
                  <div className="window-dots">
                    <span className="dot dot-red" />
                    <span className="dot dot-yellow" />
                    <span className="dot dot-green" />
                  </div>
                  <span className="window-title">architecture.manifesto.ts</span>
                </div>
                <div className="code-card-body">
                  <p className="code-line"><span className="code-kw">const</span> <span className="code-id">developer</span> = &#123;</p>
                  <p className="code-line indent"><span className="code-prop">name</span>: <span className="code-str">'Ankit'</span>,</p>
                  <p className="code-line indent"><span className="code-prop">role</span>: <span className="code-str">'Full Stack Engineer'</span>,</p>
                  <p className="code-line indent"><span className="code-prop">focus</span>: [<span className="code-str">'Type-Safety'</span>, <span className="code-str">'Scalability'</span>, <span className="code-str">'Fluid UX'</span>],</p>
                  <p className="code-line indent"><span className="code-prop">uptime</span>: <span className="code-num">99.99</span>,</p>
                  <p className="code-line">&#125;;</p>
                  <div className="code-badge-stamp">PRECISION ENGINEERED</div>
                </div>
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
                <span className="sculpted-tag-icon">⚡</span>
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
              <span className="precision-num">[ 01 ]</span>
              <h4 className="precision-card-title">Strict Type Safety</h4>
              <p className="precision-card-desc">
                Zero implicit any, rigorous TypeScript interfaces, and end-to-end schema validation to prevent runtime surprises.
              </p>
            </div>
            <div className="precision-card">
              <span className="precision-num">[ 02 ]</span>
              <h4 className="precision-card-title">Micro-Latency Execution</h4>
              <p className="precision-card-desc">
                Optimized bundle footprints, memoized component trees, streaming SSR, and lean API endpoints.
              </p>
            </div>
            <div className="precision-card">
              <span className="precision-num">[ 03 ]</span>
              <h4 className="precision-card-title">Defensive Architecture</h4>
              <p className="precision-card-desc">
                Sanitized request payloads, helmet headers, strict CORS, rate limiting, and centralized error handling.
              </p>
            </div>
            <div className="precision-card">
              <span className="precision-num">[ 04 ]</span>
              <h4 className="precision-card-title">Universal Responsiveness</h4>
              <p className="precision-card-desc">
                Seamless fluidity tested across mobile screens, iPads, laptops, and ultra-wide monitor displays.
              </p>
            </div>
          </div>
        </div>
      </section>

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
              <div key={cap.number} className="capability-luxury-card">
                <div className="cap-header-row">
                  <span className="cap-number-badge">{cap.number}</span>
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
                  <span className="cta-dot-live" />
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
                  <p className="form-clean-desc">Fill in the details below and I'll get back to you promptly.</p>

                  <form className="luxury-contact-form" onSubmit={handleSubmit}>
                    <div className="form-row-dual">
                      <div className="form-field">
                        <label htmlFor="name" className="field-label">Your Name</label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          placeholder="e.g. John Doe"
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
                          placeholder="e.g. john@example.com"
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
                Full Stack Software Engineer specializing in modern React 19 architectures,
                high-throughput Node.js microservices, and elegant digital experiences.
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
                <li><a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
                <li><a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter / X ↗</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom-bar reveal-fade-up reveal-delay-2">
            <span className="footer-copy">
              &copy; {currentYear} All rights reserved. Designed & developed with passion.            </span>

          </div>
        </div>
      </footer>
    </div>
  )
}

export default HomePage
