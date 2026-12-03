import React, { useCallback, useState } from 'react'
import { LuxuryPreloader, Navbar, QuantumCursor } from './components'
import { HomePage } from './pages'

const App: React.FC = () => {
  const [isPreloaderMounted, setIsPreloaderMounted] = useState<boolean>(true)
  const [isContentRevealed, setIsContentRevealed] = useState<boolean>(false)

  const handleRevealStart = useCallback(() => {
    setIsContentRevealed(true)
  }, [])

  const handlePreloaderComplete = useCallback(() => {
    setIsPreloaderMounted(false)
  }, [])

  return (
    <>
      <QuantumCursor />
      {isPreloaderMounted && (
        <LuxuryPreloader
          onRevealStart={handleRevealStart}
          onComplete={handlePreloaderComplete}
        />
      )}
      <div className={`app-content-shell ${isContentRevealed ? 'is-entered' : 'is-preloading'}`}>
        <Navbar />
        <HomePage />
      </div>
    </>
  )
}

export default App
