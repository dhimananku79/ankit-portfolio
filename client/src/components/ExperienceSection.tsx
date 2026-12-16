import React from 'react'
import dedicatedFocusImg from '../assets/images/optimized/dedicated_focus.jpg'
import { techExpertise, type TechId } from './techExpertiseData'
import '../styles/components/ExperienceSection.css'

interface JourneyStage {
  step: string
  era: string
  title: string
  summary: string
  technologies: string[]
  isFeatured?: boolean
}

const journeyStages: JourneyStage[] = [
  {
    step: '01',
    era: 'FOUNDATION',
    title: 'Traditional Web & CMS Engineering',
    summary:
      'Started by building real-world websites, custom CMS architectures, and structured server-rendered applications—mastering database-driven workflows, MVC patterns, and reliable backend delivery.',
    technologies: ['WordPress', 'CodeIgniter', 'Laravel'],
  },
  {
    step: '02',
    era: 'EVOLUTION',
    title: 'Modern Full Stack Systems',
    summary:
      'Expanded into decoupled, component-driven frontends and asynchronous API backends—connecting responsive React.js interfaces with scalable Node.js and Laravel services.',
    technologies: ['React.js', 'Node.js', 'Laravel'],
  },
  {
    step: '03',
    era: 'FRONTIER',
    title: 'AI & Local LLM Development',
    summary:
      'Pushing beyond conventional web stacks by experimenting with and building custom AI workflows and Local LLM solutions—bringing private, intelligent capabilities into modern applications.',
    technologies: ['Local LLM', 'Node.js', 'React.js'],
    isFeatured: true,
  },
]

const llmHighlights: string[] = [
  'Custom Local Model Experimentation',
  'Privacy-First Offline Inference',
  'Full-Stack AI Integration',
  'Prompt & Context Engineering',
]

export const TechIcon: React.FC<{ id: TechId }> = ({ id }) => {
  switch (id) {
    case 'laravel':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4.5 6.5 8 4.5l3.5 2v7l3.5-2 4.5 2.5v4l-8 4.5-7-4v-12Z" />
          <path d="M8 4.5v7l3.5 2" />
          <path d="M4.5 6.5 8 8.5l3.5-2" />
          <path d="M11.5 13.5v7" />
          <path d="M15 11.5v4l4.5-2.5" />
        </svg>
      )
    case 'wordpress':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M6.2 8.5h2.2l2.6 7.5 1.8-5.3" />
          <path d="M11.8 8.5h2.1l2.5 7.5 1.7-5.6c.4-1.2.1-2.2-.6-2.9" />
          <path d="M4.5 12.2 7.8 19" />
        </svg>
      )
    case 'codeigniter':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12.5 2.5c1.5 3.2-.5 5.2-2 6.8-1.4 1.5-2.5 3.1-2.5 5.2a4.5 4.5 0 0 0 9 0c0-2.5-1.5-4.3-3-5.8-.3 1.7-1.3 2.7-2.4 3.1" />
          <path d="M8 18.5c-2.5-1.1-4-3.3-4-6 0-3.5 2.7-6.2 5.5-8.5" />
        </svg>
      )
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      )
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2.5 20 7.1v9.8L12 21.5 4 16.9V7.1L12 2.5Z" />
          <path d="M9.5 14.5V9.5l5 5V9.5" />
        </svg>
      )
    case 'local-llm':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="3" />
          <path d="M9.5 9.5h5v5h-5z" />
          <path d="M9 2.5v3.5M15 2.5v3.5M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5" />
        </svg>
      )
  }
}

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="experience-journey-section" aria-labelledby="experience-heading">
      <div className="experience-ambient-glow" aria-hidden="true" />

      <div className="experience-container">
        {/* 1. Header & Visually Appealing 3–4 Years Highlight */}
        <div className="experience-hero-header">
          <div className="experience-header-copy reveal-slide-left">
            <span className="experience-kicker">EXPERIENCE &amp; PROFESSIONAL JOURNEY</span>
            <h2 id="experience-heading" className="experience-heading">
              From Traditional Web Foundations to <span className="experience-heading-accent">Modern Full Stack &amp; Local AI</span>
            </h2>
            <p className="experience-lead">
              Across 3–4 years of hands-on Full Stack Development, I have built real-world web applications across
              diverse backend frameworks, CMS ecosystems, modern JavaScript stacks, and local AI experimentation.
            </p>
          </div>

          <div className="experience-stat-card reveal-slide-right">
            <div className="stat-card-glow" aria-hidden="true" />
            <div className="stat-card-top">
              <span className="stat-card-tag">CAREER TENURE</span>
              <span className="stat-card-pulse">
                <span className="pulse-dot" />
                ACTIVE BUILDER
              </span>
            </div>

            <div className="stat-number-row">
              <span className="stat-big-number">3–4</span>
              <div className="stat-unit-stack">
                <span className="stat-unit-years">YEARS</span>
                <span className="stat-unit-role">Professional Experience</span>
              </div>
            </div>

            <div className="stat-divider" />

            <div className="stat-meta-grid">
              <div className="stat-meta-item">
                <span className="stat-meta-label">Primary Discipline</span>
                <span className="stat-meta-value">Full Stack Development</span>
              </div>
              <div className="stat-meta-item">
                <span className="stat-meta-label">Current Frontier</span>
                <span className="stat-meta-value text-gold">Local LLM &amp; AI</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Career Evolution Timeline */}
        <div className="journey-timeline-wrapper">
          <div className="journey-section-bar reveal-fade-up">
            <span className="journey-bar-label">EVOLUTION TIMELINE</span>
            <span className="journey-bar-line" aria-hidden="true" />
            <span className="journey-bar-sub">Web Foundations → Full Stack → Local AI</span>
          </div>

          <div className="journey-timeline-grid reveal-stagger-group">
            {journeyStages.map((stage) => (
              <article
                key={stage.step}
                className={`journey-stage-card ${stage.isFeatured ? 'is-featured-stage' : ''}`}
              >
                <div className="stage-node-header">
                  <div className="stage-node-badge">
                    <span className="stage-step-num">{stage.step}</span>
                  </div>
                  <span className="stage-era-tag">{stage.era}</span>
                </div>

                <h3 className="stage-title">{stage.title}</h3>
                <p className="stage-summary">{stage.summary}</p>

                <div className="stage-tech-pills">
                  {stage.technologies.map((tech) => (
                    <span key={tech} className="stage-tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 3. Full-Bleed Dark Borderless Icon Carousel */}
        <div className="tech-matrix-wrapper tech-band-dark">
          <div className="tech-band-inner">
            <div className="journey-section-bar tech-bar-dark reveal-fade-up">
              <span className="journey-bar-label">CORE TECHNICAL EXPERTISE</span>
              <span className="journey-bar-line" aria-hidden="true" />
              <span className="journey-bar-sub">Multi-Stack Production Tooling</span>
            </div>

            <div className="tech-carousel-viewport reveal-fade-up" aria-label="Core Technical Expertise Carousel">
              <div className="tech-carousel-track">
                {[0, 1].map((copyIdx) => (
                  <div
                    key={copyIdx}
                    className="tech-carousel-group"
                    aria-hidden={copyIdx === 1}
                  >
                    {techExpertise.map((item) => (
                      <div
                        key={`${copyIdx}-${item.id}`}
                        className="tech-icon-tile"
                        style={{ '--tech-accent': item.accentColor } as React.CSSProperties}
                      >
                        <span className="tech-tile-glow" aria-hidden="true" />
                        <div className="tech-icon-box">
                          <TechIcon id={item.id} />
                        </div>
                        <span className="tech-icon-label">{item.name}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4. Dedicated Highlight: Local LLM Development Experience */}
        <div className="llm-spotlight-panel reveal-scale-up">
          <div className="llm-spotlight-mesh" aria-hidden="true" />

          <div className="llm-spotlight-content">
            <div className="llm-spotlight-left">
              <div className="llm-badge-pill">
                <span>DEDICATED FOCUS // LOCAL AI LAB</span>
              </div>

              <h3 className="llm-spotlight-title">
                Building &amp; Experimenting with <span className="llm-title-accent">Local LLM Solutions</span>
              </h3>

              <p className="llm-spotlight-desc">
                Beyond traditional and modern web engineering, I actively build and experiment with custom AI models
                and local Large Language Model workflows—bridging full-stack applications with private, controllable,
                and cost-efficient on-device intelligence.
              </p>

              <div className="llm-highlights-grid">
                {llmHighlights.map((highlight) => (
                  <div key={highlight} className="llm-highlight-item">
                    <span className="llm-check-icon" aria-hidden="true">✦</span>
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="llm-spotlight-right">
              <div className="llm-image-frame">
                <img
                  src={dedicatedFocusImg}
                  alt="Dedicated Focus — Local AI Lab & Local LLM Solutions"
                  className="llm-showcase-image"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExperienceSection
