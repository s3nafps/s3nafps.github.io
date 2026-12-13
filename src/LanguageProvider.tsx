import { useLayoutEffect, useState, type ReactNode } from 'react'
import { Locale, type Language } from './i18n.ts'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('portfolio-language')
      if (saved === 'ar' || saved === 'fr') return saved
    } catch { /* Use English if storage is disabled. */ }
    return 'en'
  })
  useLayoutEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try { localStorage.setItem('portfolio-language', lang) } catch { /* session only */ }
  }, [lang])
  return (
    <Locale.Provider value={{ lang, setLang, t: (en, fr, ar) => ({ en, fr, ar })[lang] }}>
      {children}
    </Locale.Provider>
  )
}
