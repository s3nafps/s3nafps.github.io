import { PixelIcon } from '../components/PixelIcon.tsx'
import { useEffect, useRef, useState, type RefObject } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, Clock, Copy, Download, Github, Linkedin, MapPin, Webhook, type LucideIcon } from 'lucide-react'
import { profile } from '../data/profile.ts'
import { EASE_OUT } from '../components/motion/ease.ts'
import { useLang } from '../i18n.ts'
import './contact.css'

type ContactLink = { label: string; detail: string; href: string; icon: LucideIcon; download?: boolean }

const bareUrl = (url: string) => url.replace(/^https?:\/\//, '')

const LINKS: ContactLink[] = [
  { label: 'LinkedIn', detail: new URL(profile.links.linkedin).pathname.slice(1), href: profile.links.linkedin, icon: Linkedin },
  { label: 'GitHub', detail: bareUrl(profile.links.github), href: profile.links.github, icon: Github },
  { label: 'Apify', detail: bareUrl(profile.links.apify), href: profile.links.apify, icon: Webhook },
  { label: 'Download CV', detail: 'PDF', href: profile.links.cv, icon: Download, download: true },
]

export function Contact() {
  const { t } = useLang()
  const emailRef = useRef<HTMLSpanElement>(null)

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container contact-inner">
        <p className="contact-status">{t(profile.status, 'Disponible pour un poste en administration systèmes ou cloud', 'متاح للعمل في إدارة الأنظمة والحوسبة السحابية')}</p>
        <h2 id="contact-title" className="section-title contact-title"><PixelIcon name="mail" />{t('Contact', 'Contact', 'تواصل معي')}</h2>
        <div className="contact-email-row">
          <a className="contact-email" href={`mailto:${profile.email}`}>
            <span ref={emailRef} className="contact-email-text" dir="ltr">{profile.email}</span>
            <ArrowUpRight className="contact-email-arrow" size={28} strokeWidth={1.75} aria-hidden="true" />
          </a>
          <CopyEmail email={profile.email} fallbackTarget={emailRef} />
        </div>
        <ul className="contact-links">
          {LINKS.map((link) => (
            <li key={link.label}><LinkTile link={link} /></li>
          ))}
        </ul>
        <div className="contact-meta">
          <span><MapPin size={14} aria-hidden="true" /> {t(profile.location, 'Alger, Algérie', 'الجزائر العاصمة، الجزائر')}</span>
          <LocalTime />
        </div>
      </div>
      <img className="coast" src="/desk/algiers.webp" alt="" width="2172" height="724" loading="lazy" />
    </section>
  )
}

function LinkTile({ link }: { link: ContactLink }) {
  const { t } = useLang()
  const Icon = link.icon
  const external = !link.download
  return (
    <a
      className="contact-link"
      href={link.href}
      download={link.download || undefined}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
    >
      <span className="contact-link-icon">
        <Icon size={18} aria-hidden="true" />
      </span>
      <span className="contact-link-text">
        <span className="contact-link-label">{link.download ? t(link.label, 'Télécharger le CV', 'تحميل السيرة الذاتية') : link.label}</span>
        <span className="contact-link-detail"><bdi dir="ltr">{link.detail}</bdi></span>
      </span>
      {external ? (
        <ArrowUpRight className="contact-link-arrow" size={17} aria-hidden="true" />
      ) : (
        <Download className="contact-link-arrow contact-link-arrow--down" size={16} aria-hidden="true" />
      )}
      {external ? <span className="sr-only"> ({t('opens in a new tab', 's’ouvre dans un nouvel onglet', 'يفتح في علامة تبويب جديدة')})</span> : null}
    </a>
  )
}

type CopyState = 'idle' | 'copied' | 'failed'

/** Copies the address; if the clipboard is unavailable, selects it and explains how to copy by hand. */
function CopyEmail({ email, fallbackTarget }: { email: string; fallbackTarget: RefObject<HTMLElement | null> }) {
  const { t } = useLang()
  const [state, setState] = useState<CopyState>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const settle = (next: CopyState) => {
    setState(next)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), next === 'copied' ? 2200 : 4000)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      settle('copied')
    } catch {
      const target = fallbackTarget.current
      const selection = window.getSelection()
      if (target && selection) selection.selectAllChildren(target)
      settle('failed')
    }
  }

  // Touch screens have no copy shortcut to point at.
  const shortcut = /Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘C' : 'Ctrl+C'
  const hint = window.matchMedia('(pointer: coarse)').matches
    ? t('Selected, long-press to copy', 'Adresse sélectionnée. Appuyez longuement pour la copier.', 'تم تحديد العنوان. اضغط مطولًا لنسخه.')
    : t(`Selected, press ${shortcut} to copy`, `Adresse sélectionnée. Appuyez sur ${shortcut} pour la copier.`, `تم تحديد العنوان. اضغط على \u2066${shortcut}\u2069 لنسخه.`)
  const message = state === 'copied'
    ? t('Email copied to clipboard', 'Adresse copiée dans le presse-papiers', 'تم نسخ عنوان البريد الإلكتروني إلى الحافظة')
    : state === 'failed' ? hint : ''

  return (
    <span className="contact-copy-wrap">
      <button type="button" className="btn btn-ghost contact-copy" onClick={copy} data-state={state}>
        <span className="contact-copy-icon" aria-hidden="true">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={state === 'copied' ? 'check' : 'copy'}
              initial={{ opacity: 0, scale: 0.4, rotate: -45 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.4, rotate: 45 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
            >
              {state === 'copied' ? <Check size={16} strokeWidth={2.4} /> : <Copy size={16} />}
            </motion.span>
          </AnimatePresence>
        </span>
        {state === 'copied' ? t('Copied', 'Copiée', 'تم النسخ') : t('Copy email', 'Copier l’adresse', 'نسخ البريد الإلكتروني')}
      </button>

      <AnimatePresence>
        {state !== 'idle' ? (
          <motion.span
            key={state}
            className="contact-toast"
            data-tone={state}
            aria-hidden="true"
            initial={{ opacity: 0, y: 10, scale: 0.92, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -8, scale: 0.96, filter: 'blur(4px)' }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
          >
            {state === 'copied' ? <Check size={14} strokeWidth={2.4} aria-hidden="true" /> : null}
            {message}
          </motion.span>
        ) : null}
      </AnimatePresence>
      <span className="sr-only" role="status">
        {message}
      </span>
    </span>
  )
}

function LocalTime() {
  const { t } = useLang()
  const [now, setNow] = useState(() => new Date())
  const localTime = new Intl.DateTimeFormat(t('en-GB', 'fr-FR', 'ar-DZ'), {
    timeZone: 'Africa/Algiers', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  })

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30_000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <span>
      <Clock size={14} aria-hidden="true" />
      <time dateTime={now.toISOString()} dir="ltr">{localTime.format(now)}</time> {t('local time', 'heure locale', 'بالتوقيت المحلي')}
    </span>
  )
}
