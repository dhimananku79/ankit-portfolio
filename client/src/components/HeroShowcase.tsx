import React, { useEffect, useRef, useState } from 'react'
import fullstackImg from '../assets/images/optimized/fullstack.jpg'
import taskWorkspaceImg from '../assets/images/optimized/task-workspace.jpg'
import quantumPortfolioImg from '../assets/images/optimized/quantum-portfolio.jpg'
import '../styles/components/HeroShowcase.css'

type SequenceStage =
  | 'keyboard-intro'
  | 'laptop-reveal'
  | 'coding'
  | 'orbit-reveal'
  | 'final-showcase'
  | 'loop-fade'

interface KeySpec {
  id: string
  label: string
  width?: 'sm' | 'md' | 'lg' | 'space'
}

interface CodeToken {
  text: string
  cls: string
}

interface CodeLine {
  tokens: CodeToken[]
}

const KEYBOARD_ROWS: KeySpec[][] = [
  [
    { id: 'esc', label: 'esc', width: 'sm' },
    { id: '1', label: '1' },
    { id: '2', label: '2' },
    { id: '3', label: '3' },
    { id: '4', label: '4' },
    { id: '5', label: '5' },
    { id: '6', label: '6' },
    { id: '7', label: '7' },
    { id: '8', label: '8' },
    { id: '9', label: '9' },
    { id: '0', label: '0' },
    { id: 'del', label: '⌫', width: 'md' },
  ],
  [
    { id: 'tab', label: 'tab', width: 'md' },
    { id: 'q', label: 'Q' },
    { id: 'w', label: 'W' },
    { id: 'e', label: 'E' },
    { id: 'r', label: 'R' },
    { id: 't', label: 'T' },
    { id: 'y', label: 'Y' },
    { id: 'u', label: 'U' },
    { id: 'i', label: 'I' },
    { id: 'o', label: 'O' },
    { id: 'p', label: 'P' },
    { id: 'bsl', label: '\\' },
  ],
  [
    { id: 'caps', label: 'caps', width: 'md' },
    { id: 'a', label: 'A' },
    { id: 's', label: 'S' },
    { id: 'd', label: 'D' },
    { id: 'f', label: 'F' },
    { id: 'g', label: 'G' },
    { id: 'h', label: 'H' },
    { id: 'j', label: 'J' },
    { id: 'k', label: 'K' },
    { id: 'l', label: 'L' },
    { id: 'enter', label: 'return', width: 'lg' },
  ],
  [
    { id: 'shift-l', label: 'shift', width: 'lg' },
    { id: 'z', label: 'Z' },
    { id: 'x', label: 'X' },
    { id: 'c', label: 'C' },
    { id: 'v', label: 'V' },
    { id: 'b', label: 'B' },
    { id: 'n', label: 'N' },
    { id: 'm', label: 'M' },
    { id: 'dot', label: '.' },
    { id: 'slash', label: '/' },
    { id: 'shift-r', label: 'shift', width: 'lg' },
  ],
  [
    { id: 'fn', label: 'fn', width: 'sm' },
    { id: 'ctrl', label: 'ctrl', width: 'sm' },
    { id: 'cmd-l', label: '⌘', width: 'md' },
    { id: 'space', label: '', width: 'space' },
    { id: 'cmd-r', label: '⌘', width: 'md' },
    { id: 'alt', label: 'opt', width: 'sm' },
  ],
]

const TYPING_KEY_SEQUENCE = [
  'c', 'o', 'n', 's', 't', 'space',
  'a', 'n', 'k', 'i', 't', 'space',
  'd', 'e', 'v', 'enter',
  'b', 'u', 'i', 'l', 'd', 'space',
  'u', 'i', 'dot', 't', 's', 'x',
]

const KEYBOARD_SNIPPET = 'const Portfolio = () => <Ankit.Architecture scale="production" />'

const LAPTOP_CODE_LINES: CodeLine[] = [
  {
    tokens: [
      { text: 'import ', cls: 'tok-kw' },
      { text: '{ Hero, Projects } ', cls: 'tok-id' },
      { text: 'from ', cls: 'tok-kw' },
      { text: "'@/sections'", cls: 'tok-str' },
    ],
  },
  {
    tokens: [
      { text: 'export const ', cls: 'tok-kw' },
      { text: 'HomePage', cls: 'tok-fn' },
      { text: ' = () => (', cls: 'tok-plain' },
    ],
  },
  {
    tokens: [
      { text: '  <', cls: 'tok-plain' },
      { text: 'main ', cls: 'tok-tag' },
      { text: 'theme', cls: 'tok-prop' },
      { text: '=', cls: 'tok-plain' },
      { text: '"obsidian-gold"', cls: 'tok-str' },
      { text: '>', cls: 'tok-plain' },
    ],
  },
  {
    tokens: [
      { text: '    <', cls: 'tok-plain' },
      { text: 'Hero', cls: 'tok-tag' },
      { text: ' title', cls: 'tok-prop' },
      { text: '=', cls: 'tok-plain' },
      { text: '"Crafting Resilient Products"', cls: 'tok-str' },
      { text: ' />', cls: 'tok-plain' },
    ],
  },
  {
    tokens: [
      { text: '    <', cls: 'tok-plain' },
      { text: 'Projects ', cls: 'tok-tag' },
      { text: 'featured', cls: 'tok-prop' },
      { text: '={', cls: 'tok-plain' },
      { text: '3', cls: 'tok-num' },
      { text: '} ', cls: 'tok-plain' },
      { text: 'status', cls: 'tok-prop' },
      { text: '=', cls: 'tok-plain' },
      { text: '"live"', cls: 'tok-str' },
      { text: ' />', cls: 'tok-plain' },
    ],
  },
  {
    tokens: [
      { text: '  </', cls: 'tok-plain' },
      { text: 'main', cls: 'tok-tag' },
      { text: '>', cls: 'tok-plain' },
    ],
  },
  {
    tokens: [{ text: ')', cls: 'tok-plain' }],
  },
]

const TOTAL_LAPTOP_CHARS = LAPTOP_CODE_LINES.reduce(
  (sum, line) => sum + line.tokens.reduce((s, t) => s + t.text.length, 0),
  0,
)

const LAPTOP_LINE_OFFSETS = LAPTOP_CODE_LINES.reduce<{ start: number; length: number }[]>(
  (acc, line) => {
    const prev = acc[acc.length - 1]
    const start = prev ? prev.start + prev.length : 0
    const length = line.tokens.reduce((s, t) => s + t.text.length, 0)
    return [...acc, { start, length }]
  },
  [],
)

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const HeroShowcase: React.FC = () => {
  const stageRef = useRef<HTMLDivElement | null>(null)

  const [stage, setStage] = useState<SequenceStage>(() =>
    prefersReducedMotion() ? 'final-showcase' : 'keyboard-intro',
  )
  const [activeKey, setActiveKey] = useState<string | null>(null)
  const [ribbonChars, setRibbonChars] = useState<number>(() =>
    prefersReducedMotion() ? KEYBOARD_SNIPPET.length : 0,
  )
  const [laptopChars, setLaptopChars] = useState<number>(() =>
    prefersReducedMotion() ? TOTAL_LAPTOP_CHARS : 0,
  )
  const [terminalReady, setTerminalReady] = useState<boolean>(() => prefersReducedMotion())
  const [websiteRevealed, setWebsiteRevealed] = useState<boolean>(() => prefersReducedMotion())
  const [previewScroll, setPreviewScroll] = useState<boolean>(false)

  useEffect(() => {
    if (prefersReducedMotion()) {
      return
    }

    let cancelled = false
    const timeouts: number[] = []
    const intervals: number[] = []

    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn()
      }, ms)
      timeouts.push(id)
    }

    const runSequence = (resetFirst: boolean) => {
      if (cancelled) return

      if (resetFirst) {
        setStage('keyboard-intro')
        setActiveKey(null)
        setRibbonChars(0)
        setLaptopChars(0)
        setTerminalReady(false)
        setWebsiteRevealed(false)
        setPreviewScroll(false)
      }

      // Act 1: Fast Floating 3D Keyboard Intro + Active Keystrokes (0ms -> 2050ms)
      let keyStep = 0
      let charIdx = 0

      schedule(() => {
        const typingInterval = window.setInterval(() => {
          if (cancelled) {
            window.clearInterval(typingInterval)
            return
          }
          setActiveKey(TYPING_KEY_SEQUENCE[keyStep % TYPING_KEY_SEQUENCE.length])
          keyStep++
          charIdx = Math.min(KEYBOARD_SNIPPET.length, charIdx + 5)
          setRibbonChars(charIdx)

          if (charIdx >= KEYBOARD_SNIPPET.length && keyStep >= 16) {
            window.clearInterval(typingInterval)
            setActiveKey(null)
          }
        }, 65)
        intervals.push(typingInterval)
      }, 280)

      // Act 2: Continuous Laptop Reveal — hinge opens smoothly (2050ms)
      schedule(() => {
        setActiveKey(null)
        setStage('laptop-reveal')
      }, 2050)

      // Act 3: Fast Coding Environment inside Laptop Screen (2950ms)
      schedule(() => {
        setStage('coding')
        let typed = 0

        const codeInterval = window.setInterval(() => {
          if (cancelled) {
            window.clearInterval(codeInterval)
            return
          }
          typed = Math.min(TOTAL_LAPTOP_CHARS, typed + 7)
          setLaptopChars(typed)

          if (typed >= TOTAL_LAPTOP_CHARS) {
            window.clearInterval(codeInterval)
            schedule(() => setTerminalReady(true), 140)
          }
        }, 24)
        intervals.push(codeInterval)
      }, 2950)

      // Act 4: 3D Laptop Orbit Rotation + Seamless Website Reveal (4900ms)
      schedule(() => {
        setStage('orbit-reveal')
        schedule(() => {
          setWebsiteRevealed(true)
        }, 380)
      }, 4900)

      // Act 5: Balanced Final Showcase with subtle float & gentle scroll (6250ms)
      schedule(() => {
        setStage('final-showcase')
        schedule(() => setPreviewScroll(true), 450)
      }, 6250)

      // Smooth fade-out before looping so there is zero abrupt snap (10200ms -> 10680ms)
      schedule(() => {
        setStage('loop-fade')
      }, 10200)

      schedule(() => {
        runSequence(true)
      }, 10680)
    }

    runSequence(false)

    return () => {
      cancelled = true
      timeouts.forEach((id) => window.clearTimeout(id))
      intervals.forEach((id) => window.clearInterval(id))
    }
  }, [])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    el.style.setProperty('--tilt-x', `${(-ny * 5.5).toFixed(2)}deg`)
    el.style.setProperty('--tilt-y', `${(nx * 7.5).toFixed(2)}deg`)
  }

  const handlePointerLeave = () => {
    const el = stageRef.current
    if (!el) return
    el.style.setProperty('--tilt-x', '0deg')
    el.style.setProperty('--tilt-y', '0deg')
  }

  const activeLineIndex = LAPTOP_LINE_OFFSETS.findIndex(
    (item) => laptopChars >= item.start && laptopChars < item.start + item.length,
  )

  const renderedLaptopLines = LAPTOP_CODE_LINES.map((line, lineIdx) => {
    const { start: lineStart, length: lineLen } = LAPTOP_LINE_OFFSETS[lineIdx]
    const visibleInLine = Math.max(0, Math.min(lineLen, laptopChars - lineStart))

    const tokenRanges = line.tokens.reduce<{ tok: CodeToken; start: number }[]>((acc, tok) => {
      const prev = acc[acc.length - 1]
      const start = prev ? prev.start + prev.tok.text.length : 0
      return [...acc, { tok, start }]
    }, [])

    const visibleTokens = tokenRanges.map(({ tok, start }, tokIdx) => {
      const sliceLen = Math.max(0, Math.min(tok.text.length, visibleInLine - start))
      return (
        <span key={tokIdx} className={tok.cls}>
          {tok.text.slice(0, sliceLen)}
        </span>
      )
    })

    const isCursorLine = stage === 'coding' && activeLineIndex === lineIdx
    return { visibleTokens, isCursorLine, isActiveLine: isCursorLine }
  })

  const isLaptopOpen = stage !== 'keyboard-intro'
  const showCodeLayer = (stage === 'coding' || stage === 'orbit-reveal') && !websiteRevealed

  return (
    <div
      ref={stageRef}
      className={`hs-stage stage-${stage}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Cinematic 3D product animation from floating keyboard to Ankit's live portfolio website"
    >
      <div className="hs-ambient-glow" aria-hidden="true" />
      <div className="hs-floor-shadow" aria-hidden="true" />

      {/* Floating Code Ribbon during Keyboard Intro */}
      <div className={`hs-typing-ribbon ${stage === 'keyboard-intro' ? 'is-visible' : ''}`} aria-hidden="true">
        <span className="hs-ribbon-dot" />
        <code className="hs-ribbon-code">
          {KEYBOARD_SNIPPET.slice(0, ribbonChars)}
          <span className="hs-cursor" />
        </code>
      </div>

      {/* Continuous 3D Camera & Device Rig */}
      <div className="hs-device-perspective">
        <div className={`hs-camera-rig stage-${stage}`}>
          <div className={`hs-device-assembly ${isLaptopOpen ? 'is-laptop' : 'is-keyboard'}`}>
            {/* Laptop Lid & Retina Display */}
            <div className={`hs-laptop-lid ${isLaptopOpen ? 'is-open' : ''}`}>
              <div className="hs-lid-bezel">
                <div className="hs-webcam-notch" aria-hidden="true">
                  <span className="hs-webcam-lens" />
                </div>

                <div className="hs-screen-viewport">
                  {/* Layer A: Coding Environment + Terminal */}
                  <div className={`hs-screen-code ${showCodeLayer ? 'is-active' : ''} ${websiteRevealed ? 'is-exiting' : ''}`}>
                    <div className="hs-ide-bar">
                      <div className="hs-mac-dots">
                        <span className="dot red" />
                        <span className="dot yellow" />
                        <span className="dot green" />
                      </div>
                      <span className="hs-ide-tab">HomePage.tsx</span>
                      <span className="hs-ide-badge">TSX</span>
                    </div>

                    <div className="hs-ide-body">
                      {renderedLaptopLines.map((line, idx) => (
                        <div key={idx} className={`hs-code-row ${line.isActiveLine ? 'is-current-line' : ''}`}>
                          <span className="hs-line-num">{idx + 1}</span>
                          <span className="hs-line-text">
                            {line.visibleTokens}
                            {line.isCursorLine && <span className="hs-cursor" />}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className={`hs-ide-terminal ${terminalReady ? 'is-ready' : ''}`}>
                      <span className="hs-term-prompt">$ vite build</span>
                      <span className="hs-term-status">
                        {terminalReady ? '✓ dist/bundle ready in 140ms' : 'Compiling modules...'}
                      </span>
                    </div>
                  </div>

                  {/* Layer B: Actual Portfolio Website Showcase */}
                  <div className={`hs-screen-website ${websiteRevealed ? 'is-active' : ''}`}>
                    <div className="hs-browser-bar">
                      <div className="hs-mac-dots">
                        <span className="dot red" />
                        <span className="dot yellow" />
                        <span className="dot green" />
                      </div>
                      <div className="hs-browser-url">
                        <span className="hs-lock-icon" />
                        <span>ankit.dev</span>
                      </div>
                      <span className="hs-live-pill">LIVE</span>
                    </div>

                    <div className={`hs-site-scroll-container ${previewScroll ? 'is-scrolled' : ''}`}>
                      <div className="hs-site-navbar">
                        <div className="hs-site-logo">
                          <span className="hs-logo-mark">A</span>
                          <span className="hs-logo-name">ANKIT</span>
                        </div>
                        <div className="hs-site-nav-links">
                          <span className="is-current">Home</span>
                          <span>About</span>
                          <span>Work</span>
                          <span>Contact</span>
                        </div>
                      </div>

                      <div className="hs-site-hero">
                        <div className="hs-site-hero-left">
                          <div className="hs-site-pill">
                            <span className="hs-site-pill-dot" />
                            <span>FULL STACK ENGINEER &amp; ARCHITECT</span>
                          </div>
                          <div className="hs-site-h1">
                            Crafting Resilient <br />
                            Digital Products <br />
                            <span className="hs-site-h1-gold">From Concept to Scale.</span>
                          </div>
                          <div className="hs-site-lead">
                            Hi, I&apos;m <strong>Ankit</strong>. Bridging intuitive frontend experiences with
                            fault-tolerant backend architecture.
                          </div>
                          <div className="hs-site-ctas">
                            <span className="hs-site-btn-gold">View Selected Work ↗</span>
                            <span className="hs-site-btn-ghost">Explore Philosophy</span>
                          </div>
                        </div>

                        <div className="hs-site-hero-right" aria-hidden="true">
                          <div className="hs-site-mini-card">
                            <img src={quantumPortfolioImg} alt="" className="hs-mini-hero-thumb" />
                            <span className="hs-mini-bar gold" />
                            <span className="hs-mini-bar short" />
                          </div>
                        </div>
                      </div>

                      <div className="hs-site-projects">
                        <div className="hs-site-sec-head">
                          <span className="hs-site-sec-tag">CURATED OPERATIONS</span>
                          <span className="hs-site-sec-title">Featured Engineering Work</span>
                        </div>
                        <div className="hs-site-cards-row">
                          <div className="hs-site-proj-card">
                            <img src={fullstackImg} alt="" className="hs-proj-thumb" />
                            <span className="hs-proj-badge">FLAGSHIP 01</span>
                            <span className="hs-proj-name">E-Commerce Suite</span>
                          </div>
                          <div className="hs-site-proj-card">
                            <img src={taskWorkspaceImg} alt="" className="hs-proj-thumb" />
                            <span className="hs-proj-badge">APP 02</span>
                            <span className="hs-proj-name">Kanban Workspace</span>
                          </div>
                          <div className="hs-site-proj-card">
                            <img src={quantumPortfolioImg} alt="" className="hs-proj-thumb" />
                            <span className="hs-proj-badge">SYSTEM 03</span>
                            <span className="hs-proj-name">Quantum Hub</span>
                          </div>
                        </div>
                      </div>

                      <div className="hs-site-capabilities">
                        <div className="hs-site-sec-head">
                          <span className="hs-site-sec-tag">ENGINEERING STANDARDS</span>
                          <span className="hs-site-sec-title">Code Born from Precision</span>
                        </div>
                        <div className="hs-site-cap-grid">
                          <div className="hs-cap-chip">Strict Type Safety</div>
                          <div className="hs-cap-chip">Micro-Latency</div>
                          <div className="hs-cap-chip">Defensive API</div>
                          <div className="hs-cap-chip">Local LLM &amp; AI</div>
                        </div>
                      </div>

                      <div className="hs-site-mini-footer">
                        <span className="hs-mini-footer-brand">ANKIT.DEV</span>
                        <span className="hs-mini-footer-copy">Full Stack Engineer &amp; Architect</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hs-lid-glare" aria-hidden="true" />
            </div>

            {/* Metallic Hinge */}
            <div className="hs-laptop-hinge" aria-hidden="true" />

            {/* Keyboard / Laptop Lower Deck */}
            <div className="hs-keyboard-deck">
              <div className="hs-keyboard-well">
                {KEYBOARD_ROWS.map((row, rIdx) => (
                  <div key={rIdx} className="hs-key-row">
                    {row.map((keySpec) => {
                      const isPressed = activeKey === keySpec.id
                      return (
                        <div
                          key={keySpec.id}
                          className={`hs-key ${keySpec.width ? `w-${keySpec.width}` : ''} ${
                            isPressed ? 'is-pressed' : ''
                          }`}
                        >
                          <span className="hs-key-cap">{keySpec.label}</span>
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>

              <div className={`hs-trackpad ${isLaptopOpen ? 'is-visible' : ''}`} aria-hidden="true" />
              <div className="hs-deck-lip" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroShowcase
