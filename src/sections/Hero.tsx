import { useEffect, useRef, useState } from 'react'
import { ArrowDown, Download, MousePointerClick } from 'lucide-react'
import { scenes, type Theme } from '../hooks/useTheme.ts'
import { useMediaQuery } from '../hooks/useMediaQuery.ts'
import { profile } from '../data/profile.ts'
import { useLang } from '../i18n.ts'
import { DeskAnimation } from './DeskAnimation.tsx'
import { panelNames, type OpenPanel } from './panels.ts'
import './hero.css'

function Cat() {
  const { t } = useLang()
  const [purring, setPurring] = useState(false)
  useEffect(() => {
    if (!purring) return
    const timer = window.setTimeout(() => setPurring(false), 2400)
    return () => window.clearTimeout(timer)
  }, [purring])
  return (
    <button className="cat" aria-label={t('Pet the cat', 'Caresser le chat', 'داعب القط')} onClick={() => setPurring(!purring)}>
      <img src="/desk/cat.webp" alt="" />
      <span aria-live="polite">{purring ? '♥' : 'zZ'}</span>
    </button>
  )
}

export function Hero({ theme, open, rain }: { theme: Theme; open: OpenPanel; rain: boolean }) {
  const { t, lang } = useLang()
  const names = panelNames(t)
  const art = useRef<HTMLDivElement>(null)
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [paused, setPaused] = useState(reduced)
  useEffect(() => setPaused(reduced), [reduced])
  function move(x = 0, y = 0) {
    if (art.current) art.current.style.transform = 'translate(' + x + 'px,' + y + 'px)'
  }
  useEffect(() => { if (paused) move() }, [paused])

  return (
    <section id="top" className="hero container" aria-labelledby="hero-title">
      <div className="intro">
        <button className="portrait" onClick={() => open('portrait')} aria-label={names.portrait} title={names.portrait}>
          <img width="480" height="480" src="/desk/portrait.webp" alt="" />
        </button>
        <h1 id="hero-title">{t('Hi, I’m', 'Salut, moi c’est', 'مرحبًا، أنا')} <br />{t('Mohamed.', 'Mohamed.', 'محمد.')}</h1>
        <p className="intro-role">{t('Systems administrator in Algiers, Algeria.', 'Administrateur systèmes à Alger, en Algérie.', 'مسؤول أنظمة في الجزائر العاصمة.')}</p>
        <p>{t(
          'I manage Windows servers and networks, automate checks with PowerShell, and build cloud platforms, data APIs and Android apps.',
          'Je gère des serveurs Windows et des réseaux. J’automatise les contrôles avec PowerShell et je crée des plateformes cloud, des API et des applis Android.',
          'أدير خوادم Windows والشبكات، وأؤتمت الفحوصات باستخدام PowerShell، وأطوّر منصات سحابية وواجهات بيانات وتطبيقات أندرويد.',
        )}</p>
        <div className="intro-links">
          <a href="#projects">{t('Explore my work', 'Mes projets', 'تصفّح أعمالي')} <ArrowDown /></a>
          <a href={profile.links.cv} download>{t('Download CV', 'Télécharger le CV', 'تحميل سيرتي')} <Download /></a>
        </div>
      </div>
      <div className="workbench" dir="ltr" data-paused={paused} onPointerLeave={() => move()} onPointerMove={event => {
        if (paused || event.pointerType !== 'mouse' || reduced) return
        const bounds = event.currentTarget.getBoundingClientRect()
        move(((event.clientX - bounds.left) / bounds.width - .5) * 10, ((event.clientY - bounds.top) / bounds.height - .5) * 8)
      }}>
        <div className="desk-art" ref={art}>
          <img src={scenes[theme].image} alt="" width={1536} height={1024} fetchPriority="high" />
          <DeskAnimation theme={theme} rain={rain} paused={paused} toggle={() => setPaused(!paused)} />
          {(['monitors', 'phone', 'server', 'window', 'books', 'tea'] as const).map(key =>
            <button key={key} className={'object ' + key} aria-haspopup="dialog" onClick={() => open(key)}>
              <span dir="auto">{names[key]}</span>
            </button>
          )}
          <Cat />
        </div>
        <button className="desk-help" dir={lang === 'ar' ? 'rtl' : 'ltr'} onClick={() => open('search')}>
          <MousePointerClick size={18} />{t('Explore the desk', 'Explorer le bureau', 'استكشف المكتب')}
          <kbd className="kbd" dir="ltr">Ctrl K</kbd>
        </button>
      </div>
    </section>
  )
}
