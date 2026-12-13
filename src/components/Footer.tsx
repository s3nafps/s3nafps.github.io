import { useEffect, useState } from 'react'
import { profile } from '../data/profile.ts'
import { useLang } from '../i18n.ts'
import './footer.css'

function readVisits() {
  try {
    const key = 'portfolio-visits'
    const previous = Number(localStorage.getItem(key)) || 0
    if (sessionStorage.getItem(key)) return previous
    sessionStorage.setItem(key, 'counted')
    localStorage.setItem(key, String(previous + 1))
    return previous + 1
  } catch { return null }
}

export function Footer() {
  const { t } = useLang()
  const [visits, setVisits] = useState<number | null>(null)
  useEffect(() => setVisits(readVisits()), [])
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        {visits !== null && <small>{t('Your visits on this device', 'Vos visites sur cet appareil', 'زياراتك على هذا الجهاز')} · {visits}</small>}
        <a href="#top">{t('Back to the desk', 'Retour au bureau', 'العودة إلى المكتب')} ↑</a>
      </div>
    </footer>
  )
}
