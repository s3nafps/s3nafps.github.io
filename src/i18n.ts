import { createContext, useContext } from 'react'

export type Language = 'en' | 'fr' | 'ar'
type LanguageContext = {
  lang: Language
  setLang: (lang: Language) => void
  t: (en: string, fr: string, ar: string) => string
}

export const Locale = createContext<LanguageContext | null>(null)

export function useLang() {
  const context = useContext(Locale)
  if (!context) throw new Error('LanguageProvider missing')
  return context
}
