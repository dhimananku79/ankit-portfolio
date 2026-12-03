import React, { useState, useEffect } from 'react'
import logoImg from '../assets/images/optimized/hero-logo.png'
import '../styles/components/Navbar.css'

interface NavItem {
  id: string
  label: string
}

const navItems: NavItem[] = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Capabilities' },
  { id: 'contact', label: 'Contact' },
]

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false)
  const [scrolled, setScrolled] = useState<boolean>(false)
  const [activeSection, setActiveSection] = useState<string>('hero')

  // Initialize theme from localStorage or system preference
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark'
    const saved = localStorage.getItem('ankit_portfolio_theme') as 'dark' | 'light' | null
    if (saved === 'dark' || saved === 'light') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  // Sync theme changes with DOM & storage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('ankit_portfolio_theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  // Scroll detection & active section spy
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      const sectionIds = navItems.map((n) => n.id)
      const scrollPosition = window.scrollY + 140

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i])
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock background scroll when mobile menu is active
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    const handleKeydown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeydown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeydown)
    }
  }, [menuOpen])

  const handleLinkClick = (id: string, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault()
    }
    setActiveSection(id)
    setMenuOpen(false)

    const targetEl = document.getElementById(id)
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' })
      window.history.pushState(null, '', `#${id}`)
    }
  }

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="header-container">
          {/* Left: Direct Logo Only */}
          <div className="header-left">
            <a
              href="#hero"
              className="site-logo"
              onClick={(e) => handleLinkClick('hero', e)}
              title="Ankit Dev - Home"
            >
              <img src={logoImg} alt="Ankit Logo" className="navbar-logo-img" decoding="async" loading="eager" />
            </a>
          </div>

          {/* Center: Clean Integrated Navigation Links */}
          <nav className="header-nav" aria-label="Main Navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-anchor ${isActive ? 'is-active' : ''}`}
                  onClick={(e) => handleLinkClick(item.id, e)}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="nav-active-pip" aria-hidden="true" />}
                </a>
              )
            })}
          </nav>

          {/* Right: Theme Toggle & [Let's Talk ↗] */}
          <div className="header-right">
            {/* Theme Toggle Button */}
            <button
              type="button"
              className="theme-switch-btn"
              onClick={toggleTheme}
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="theme-svg sun-svg">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="theme-svg moon-svg">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            {/* Requested [Let's Talk ↗] Button */}
            <a
              href="#contact"
              className="lets-talk-cta"
              onClick={(e) => handleLinkClick('contact', e)}
            >
              <span>Let's Talk</span>
              <span className="cta-arrow-icon">↗</span>
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              className={`mobile-menu-btn ${menuOpen ? 'is-active' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={menuOpen}
            >
              <span className="burger-strip strip-top" />
              <span className="burger-strip strip-bottom" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Backdrop */}
      <div
        className={`mobile-sheet-backdrop ${menuOpen ? 'show' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Navigation Drawer */}
      <aside
        className={`mobile-sheet-drawer ${menuOpen ? 'open' : ''}`}
        aria-label="Mobile Navigation"
      >
        <div className="mobile-sheet-content">
          <div className="mobile-sheet-header">
            <a
              href="#hero"
              className="site-logo"
              onClick={(e) => handleLinkClick('hero', e)}
              title="Ankit Dev - Home"
            >
              <img src={logoImg} alt="Ankit Logo" className="navbar-logo-img small" decoding="async" />
            </a>
            <button
              type="button"
              className="mobile-close-btn"
              onClick={() => setMenuOpen(false)}
              aria-label="Close Navigation"
            >
              ✕
            </button>
          </div>

          <nav className="mobile-sheet-links">
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`mobile-nav-item ${isActive ? 'is-active' : ''}`}
                  onClick={(e) => handleLinkClick(item.id, e)}
                >
                  <span>{item.label}</span>
                  <span className="mobile-item-arrow">↗</span>
                </a>
              )
            })}
          </nav>

          <div className="mobile-sheet-footer">
            <a
              href="#contact"
              className="mobile-talk-btn"
              onClick={(e) => handleLinkClick('contact', e)}
            >
              <span>Let's Talk</span>
              <span className="cta-arrow-icon">↗</span>
            </a>

            <button
              type="button"
              className="mobile-theme-chip"
              onClick={toggleTheme}
            >
              <span>{theme === 'dark' ? '☀️ Switch to Light' : '🌙 Switch to Dark'}</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Navbar
