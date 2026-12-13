import { useEffect, useLayoutEffect, useState } from 'react'

export const scenes = {
  morning: { image: '/desk/morning.webp', color: '#ffebcf' },
  light: { image: '/desk/day.webp', color: '#b7eddd' },
  sunset: { image: '/desk/sunset.webp', color: '#ffc19e' },
  dark: { image: '/desk/night.webp', color: '#102338' },
}
export type Theme = keyof typeof scenes
type Preference = Theme | 'auto'

function localScene(): Theme {
  const hour = Number(new Intl.DateTimeFormat('en', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Africa/Algiers' }).format())
  if (hour < 6 || hour >= 20) return 'dark'
  if (hour < 11) return 'morning'
  return hour < 17 ? 'light' : 'sunset'
}

function readPreference(): Preference {
  try {
    const saved = localStorage.getItem('portfolio-theme')
    if (saved && Object.hasOwn(scenes, saved)) return saved as Theme
  } catch { /* No persistent storage. */ }
  return 'auto'
}

export function useTheme() {
  const [preference, setPreference] = useState(readPreference)
  const [current, setCurrent] = useState(localScene)
  const theme = preference === 'auto' ? current : preference
  useEffect(() => {
    const refresh = () => setCurrent(localScene())
    const timer = window.setInterval(refresh, 60000)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme === 'dark' ? 'dark' : 'light'
    document.documentElement.dataset.scene = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', scenes[theme].color)
    try { localStorage.setItem('portfolio-theme', preference) } catch { /* session only */ }
  }, [theme, preference])
  return { theme, preference, setPreference }
}
