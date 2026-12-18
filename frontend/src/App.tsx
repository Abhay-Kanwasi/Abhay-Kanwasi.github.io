import { useState } from 'react'
import { ArticlesProvider } from './context/ArticlesContext'
import Terminal from './components/Terminal'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsStrip from './components/StatsStrip'
import TechStack from './components/TechStack'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Articles from './components/Articles'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [mode, setMode] = useState<'terminal' | 'gui'>('terminal')

  if (mode === 'terminal') {
    return <Terminal onSwitchToGui={() => setMode('gui')} />
  }

  return (
    <ArticlesProvider>
    <div className="relative min-h-screen overflow-x-hidden">
      <Navbar onSwitchToTerminal={() => setMode('terminal')} />
      <main className="overflow-x-hidden">
        <Hero />
        <StatsStrip />
        <TechStack />
        <Projects />
        <Experience />
        <Articles />
        <Contact />
      </main>
      <Footer />
    </div>
    </ArticlesProvider>
  )
}
