import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, CloudRain, Search, X } from 'lucide-react'
import { profile } from '../data/profile.ts'
import { trackrVersion } from '../data/projects.ts'
import { scenes, type Theme, type useTheme } from '../hooks/useTheme.ts'
import { useLang } from '../i18n.ts'
import { Education } from './Experience.tsx'
import { panelNames, type OpenPanel, type Panel } from './panels.ts'
import { artwork, useDirectory } from './projects/directory.ts'
import { TrackrDemo } from './projects/TrackrDemo.tsx'
import { ServiceBoard } from './projects/ServiceBoard.tsx'
import { LandingZoneDiagram } from './projects/LandingZoneDiagram.tsx'
import './dialog.css'

type Settings = ReturnType<typeof useTheme> & { rain: boolean; toggleRain: () => void }
type Props = { panel: Panel; open: OpenPanel; close: () => void; settings: Settings }

function Explorer({ open, all }: { open: OpenPanel; all: boolean }) {
  const { t } = useLang()
  const { entries } = useDirectory()
  const [query, setQuery] = useState('')
  const names = panelNames(t)
  const sections = [
    ['projects', t('All projects', 'Tous les projets', 'كل المشاريع')],
    ['activity', t('Recent activity', 'Activité récente', 'النشاط الأخير')],
    ['capabilities', t('Skills', 'Compétences', 'المهارات')],
    ['stack', t('Tools', 'Outils', 'الأدوات')],
    ['experience', t('Experience', 'Expérience', 'الخبرة')],
    ['education', names.books],
    ['contact', t('Contact', 'Contact', 'تواصل معي')],
  ]
  const matches = (text: string) => text.toLowerCase().includes(query.trim().toLowerCase())
  const projects = entries.filter(p => matches([p.title, p.indexLabel, ...p.stack].join(' ')))
  const links = all ? sections.filter(([id, text]) => matches(id + ' ' + text)) : []
  const objects = all ? (['monitors', 'phone', 'server', 'window', 'tea', 'portrait'] as const)
    .filter(key => matches(names[key] + ' ' + key)) : []
  const placeholder = t('Find a project or tool…', 'Trouver un projet ou un outil…', 'ابحث عن مشروع أو أداة…')
  return (
    <div className="explorer" onKeyDown={event => {
      const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('input,a,button'))
      const index = items.indexOf(event.target as HTMLElement)
      if (event.key === 'Enter' && index === 0 && !event.nativeEvent.isComposing) {
        event.preventDefault()
        items[1]?.click()
      } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault()
        items[(index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus()
      }
    }}>
      <label><Search size={19} /><input type="search" aria-label={placeholder} placeholder={placeholder} value={query} onChange={e => setQuery(e.target.value)} /></label>
      {projects.map(p =>
        <a className="explorer-entry" href={p.href} key={p.slug}>
          <img src={artwork(p.slug)} width="76" height="45" alt="" />
          <span><strong>{p.title}</strong><small>{p.indexLabel}</small></span>
          <ArrowUpRight size={18} />
        </a>
      )}
      {links.length + objects.length > 0 && <div className="quick-links">
        {objects.map(key => <button key={key} onClick={() => open(key)}>{names[key]}</button>)}
        {links.map(([id, text]) => <a key={id} href={'#' + id}>{text} ↓</a>)}
      </div>}
      {!projects.length && !objects.length && !links.length && <p role="status">{t('No matches', 'Aucun résultat', 'لا توجد نتائج')}</p>}
    </div>
  )
}

function WindowSettings({ settings }: { settings: Settings }) {
  const { t } = useLang()
  const labels = {
    morning: t('Morning', 'Matin', 'الصباح'),
    light: t('Afternoon', 'Après-midi', 'الظهيرة'),
    sunset: t('Sunset', 'Crépuscule', 'الغروب'),
    dark: t('Midnight', 'Minuit', 'منتصف الليل'),
  }
  return (
    <>
      <div className="scenes">
        {(Object.keys(scenes) as Theme[]).map(key => (
          <button key={key} aria-pressed={settings.preference === key} onClick={() => settings.setPreference(key)}>
            <img src={scenes[key].image} alt="" width="180" height="120" />
            {labels[key]}
          </button>
        ))}
      </div>
      <div className="desk-switches">
        <button aria-pressed={settings.preference === 'auto'} onClick={() => settings.setPreference('auto')}>
          {t('Follow Algiers time', 'Heure d’Alger', 'حسب توقيت الجزائر')}
        </button>
        <button aria-pressed={settings.rain} onClick={settings.toggleRain}>
          <CloudRain size={17} /> {t('Rain', 'Pluie', 'مطر')}
        </button>
      </div>
    </>
  )
}

function Architecture() {
  const { t } = useLang()
  const { repos } = useDirectory()
  const [cloud, setCloud] = useState(false)
  const project = repos.find(item => item.slug === (cloud ? 'gcp-landing-zone' : 'vps-platform'))!
  return (
    <>
      <div className="desk-switches">
        <button aria-pressed={!cloud} onClick={() => setCloud(false)}>VPS Platform</button>
        <button aria-pressed={cloud} onClick={() => setCloud(true)}>GCP Landing Zone</button>
      </div>
      <div className="diagram" dir="ltr">{cloud ? <LandingZoneDiagram /> : <ServiceBoard />}</div>
      <p>{project.description}</p>
      <a className="directory-return" href={'#project-' + project.slug}>{t('Full project', 'Voir le projet', 'عرض المشروع')} ↓</a>
    </>
  )
}

function Tea() {
  const { t } = useLang()
  const [sips, setSips] = useState(0)
  return (
    <div className="tea-time">
      <svg width="150" height="134" viewBox="0 0 30 27" shapeRendering="crispEdges" aria-hidden="true">
        <path d="M8 4H22V22H8Z" fill="#ffeed5" stroke="#13223d" strokeWidth="2" />
        <rect x="9" width="12" y={7 + sips * 5} height={15 - sips * 5} fill="#b8441b" />
        <path d="M9 5H11V19H9Z" opacity=".6" fill="#fff"/>
        <path fill="#13223d" d="M2 23H28V25H2Z"/>
      </svg>
      <p aria-live="polite">{sips === 3 ? t('Back to the terminal.', 'Retour au terminal.', 'نعود إلى الطرفية.') :
        t('Mint tea, three sips. The scripts can wait.', 'Un thé à la menthe en trois gorgées. Les scripts attendront.', 'شاي بالنعناع في ثلاث رشفات. يمكن للبرامج أن تنتظر.')}</p>
      <button className="btn btn-primary" onClick={() => setSips((sips + 1) % 4)}>
        {sips === 3 ? t('Refill', 'Remplir', 'املأ الكأس') : t('Take a sip', 'Boire une gorgée', 'خذ رشفة')}
      </button>
    </div>
  )
}

export function DeskDialog({ panel, open, close, settings }: Props) {
  const { t } = useLang()
  const modal = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = modal.current!
    dialog.showModal()
    dialog.querySelector<HTMLInputElement>('input[type=search]')?.focus()
    return () => dialog.close()
  }, [panel])
  return (
    <dialog className="desk-dialog" data-panel={panel} ref={modal} aria-labelledby="desk-title"
      onCancel={event => { event.preventDefault(); close() }}
      onClick={event => {
        const target = event.target as HTMLElement
        if (target === modal.current) close()
        if (target.closest('a[href^="#"]') && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
          // Release the browser's inert background before it focuses the fragment.
          event.currentTarget.close()
          close()
        }
      }}>
      <div className="dialog-shell">
        <header>
          <h2 id="desk-title">{panel === 'phone' ? 'Trackr ' + trackrVersion : panelNames(t)[panel]}</h2>
          <button className="icon-btn" aria-label={t('Close', 'Fermer', 'إغلاق')} onClick={close}><X /></button>
        </header>
        <div className="dialog-body" key={panel}>
          {(panel === 'search' || panel === 'monitors') && <Explorer open={open} all={panel === 'search'} />}
          {panel === 'books' && <Education />}
          {panel === 'phone' && <>
            <TrackrDemo />
            <a className="directory-return" href="#project-trackr">{t('More about Trackr', 'Découvrir Trackr', 'المزيد عن Trackr')} ↓</a>
          </>}
          {panel === 'server' && <Architecture />}
          {panel === 'window' && <WindowSettings settings={settings} />}
          {panel === 'tea' && <Tea />}
          {panel === 'portrait' && <div className="bio">
            <img src="/desk/portrait.webp" width="215" height="215" alt="Mohamed Senator" />
            <h3>{profile.name}</h3>
            <p>{t('I work in Algiers, keeping Windows systems and networks running. ADHealthCheck started with a task I was tired of doing by hand every week.',
              'À Alger, je veille au bon fonctionnement des systèmes Windows et des réseaux. ADHealthCheck vient d’une tâche manuelle que je répétais chaque semaine.',
              'أعمل في الجزائر العاصمة على تشغيل أنظمة Windows والشبكات. بدأ مشروع ADHealthCheck من مهمة يدوية كنت أكررها كل أسبوع.')}</p>
            <div className="quick-links">
              <a href="#project-adhealthcheck">ADHealthCheck ↓</a>
              <a href="#experience">{t('Experience', 'Expérience', 'الخبرة')} ↓</a>
              <a href={profile.links.github}>GitHub ↗</a>
              <a href={profile.links.linkedin}>LinkedIn ↗</a>
              <a href="#contact">{t('Contact', 'Contact', 'تواصل معي')} ↓</a>
            </div>
          </div>}
        </div>
      </div>
    </dialog>
  )
}
