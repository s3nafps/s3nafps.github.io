import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Download, Menu, Moon, Sun, X, Search } from 'lucide-react'
import { profile } from '../data/profile.ts'
import { useMediaQuery } from '../hooks/useMediaQuery.ts'
import { useScrollSpy } from '../hooks/useScrollSpy.ts'
import { trapTab } from '../lib/focus.ts'
import { useLang, type Language } from '../i18n.ts'
import { panelNames, type OpenPanel } from '../sections/panels.ts'
import type { Theme } from '../hooks/useTheme.ts'
import { EASE_OUT } from './motion/ease.ts'
import './nav.css'

const NAV_ITEMS = [
  { id: 'projects', label: ['Projects', 'Projets', 'المشاريع'] },
  { id: 'apis', label: ['APIs', 'API', 'الواجهات'] },
  { id: 'capabilities', label: ['Skills', 'Compétences', 'المهارات'] },
  { id: 'experience', label: ['Experience', 'Expérience', 'الخبرة'] },
  { id: 'contact', label: ['Contact', 'Contact', 'التواصل'] },
] as const

const SECTION_IDS = NAV_ITEMS.map((item) => item.id)

type NavProps = {
  theme: Theme
  open: OpenPanel
}

export function Nav({ theme, open }: NavProps) {
  const { lang, setLang, t } = useLang()
  const names = panelNames(t)
  const active = useScrollSpy(SECTION_IDS)
  const [menuOpen, setMenuOpen] = useState(false)
  const compact = useMediaQuery('(max-width: 920px)')
  const shellRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // The sheet only exists on compact layouts: close it if the viewport grows (tablet rotation).
  useEffect(() => {
    if (!compact) setMenuOpen(false)
  }, [compact])

  // While the sheet is open it behaves like a modal: page scroll locked, page content inert,
  // Tab cycles through the header and sheet, Escape closes and returns focus to the menu button.
  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const background = [document.getElementById('main'), document.querySelector('.site-footer')]
    for (const node of background) node?.setAttribute('inert', '')
    const frame = requestAnimationFrame(() => {
      document.querySelector<HTMLElement>('#mobile-menu a')?.focus({ preventScroll: true })
    })
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      } else {
        trapTab(event, shellRef.current)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(frame)
      document.body.style.overflow = previousOverflow
      for (const node of background) node?.removeAttribute('inert')
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  return (
    <div ref={shellRef}>
      <header className="nav">
        <nav className="nav-inner container" aria-label={t('Primary', 'Navigation principale', 'التنقل الرئيسي')}>
          <a className="nav-brand" href="#top" onClick={() => setMenuOpen(false)}>
            <img src="/favicon.svg" width="34" height="34" alt="" />
            <span className="nav-brand-text">{profile.name}</span>
            <span className="sr-only">{t(', back to top', ', retour en haut', '، أعلى الصفحة')}</span>
          </a>

          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} aria-current={active === item.id ? 'location' : undefined}>
                  <span className="nav-link-label">{t(item.label[0], item.label[1], item.label[2])}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-tools">
            <select dir="ltr" aria-label={t('Language', 'Langue', 'اللغة')} value={lang} onChange={e => setLang(e.target.value as Language)}>
              <option value="en">EN</option><option value="fr">FR</option><option value="ar">ع</option>
            </select>
            <button className="icon-btn" title={names.search + ' (Ctrl + K)'} aria-label={names.search} aria-keyshortcuts="Control+k Meta+k" onClick={() => { setMenuOpen(false); open('search') }}>
              <Search size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => { setMenuOpen(false); open('window') }}
              aria-label={names.window} title={names.window}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                  style={{ display: 'grid' }}
                >
                  {theme !== 'dark' ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
                </motion.span>
              </AnimatePresence>
            </button>
            <a className="nav-cv" href={profile.links.cv} download>
              CV <ArrowUpRight size={20} aria-hidden="true" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="icon-btn nav-menu-btn"
              aria-label={menuOpen ? t('Close menu', 'Fermer le menu', 'إغلاق القائمة') : t('Open menu', 'Ouvrir le menu', 'فتح القائمة')}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      {menuOpen && compact && (
        <div id="mobile-menu" className="mobile-menu">
          <ul>
            {NAV_ITEMS.map(item => (
              <li key={item.id}>
                <a href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
                  {t(item.label[0], item.label[1], item.label[2])}
                </a>
              </li>
            ))}
          </ul>
          <div className="mobile-menu-footer">
            <a className="btn btn-primary" href={profile.links.cv} download onClick={() => setMenuOpen(false)}>
              <Download size={16} aria-hidden="true" /> {t('Download CV', 'Télécharger le CV', 'تحميل السيرة الذاتية')}
            </a>
            <a className="mobile-menu-email" href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        </div>
      )}
    </div>
  )
}
