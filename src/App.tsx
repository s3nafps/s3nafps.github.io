import { useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { Footer } from './components/Footer.tsx'
import { Nav } from './components/Nav.tsx'
import { useApifyStore } from './hooks/useApifyStore.ts'
import { useTheme } from './hooks/useTheme.ts'
import { Apis } from './sections/Apis.tsx'
import { Capabilities } from './sections/Capabilities.tsx'
import { Contact } from './sections/Contact.tsx'
import { Experience } from './sections/Experience.tsx'
import { Hero } from './sections/Hero.tsx'
import { Projects } from './sections/Projects.tsx'
import { Stack } from './sections/Stack.tsx'
import { Activity } from './sections/Activity.tsx'
import { DeskDialog } from './sections/DeskDialog.tsx'
import type { Panel } from './sections/panels.ts'
import { useLang } from './i18n.ts'

function App() {
  const { t } = useLang()
  const [panel, setPanel] = useState<Panel | null>(null)
  const [rain, setRain] = useState(false)
  const settings = useTheme()
  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k') return
      if (document.querySelector('.apis-dialog-layer, #mobile-menu')) return
      event.preventDefault()
      setPanel(value => value === 'search' ? null : 'search')
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])
  const store = useApifyStore()

  // React mounts the sections after the browser first looks for the fragment.
  useEffect(() => {
    const fragment = window.location.hash
    if (!fragment) return
    let id: string
    try {
      id = decodeURIComponent(fragment.slice(1))
    } catch {
      return
    }
    const target = document.getElementById(id)
    if (!target) return
    if (target.matches('[tabindex="-1"]')) target.focus({ preventScroll: true })
    const align = () => {
      if (window.location.hash === fragment) target.scrollIntoView({ block: 'start' })
    }
    align()
    document.fonts?.ready.then(align).catch(() => {})
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">{t('Skip to content', 'Aller au contenu', 'تخطَّ إلى المحتوى')}</a>
      <Nav theme={settings.theme} open={setPanel} />
      <main id="main">
        <Hero theme={settings.theme} open={setPanel} rain={rain} />
        <Projects />
        <Apis store={store} />
        <Activity store={store} />
        <Capabilities />
        <Stack />
        <Experience />
        <Contact />
      </main>
      <Footer />
      {panel && <DeskDialog panel={panel} open={setPanel} close={() => setPanel(null)}
        settings={{ ...settings, rain, toggleRain: () => setRain(!rain) }} />}
    </MotionConfig>
  )
}

export default App
