import { useEffect, useState, type PointerEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useLang } from '../../i18n.ts'
import type { ActorWithStats } from '../../data/types.ts'
import { useFinePointer } from '../../hooks/useMediaQuery.ts'
import { runsLabel } from './catalog.ts'
import { CardMedia } from './CardMedia.tsx'
import './card.css'

/** Hover must rest this long before the preview loads, so passing over a card costs nothing. */
const HOVER_INTENT_MS = 200

type ActorCardProps = {
  actor: ActorWithStats
  /** Pause previews while the dialog covers the grid. */
  suspended?: boolean
  onOpen: (slug: string, opener: HTMLElement) => void
}

/**
 * The title is the card's one button; its ::after stretches over the whole card,
 * so the entire card is clickable without nesting a heading inside a button.
 */
export function ActorCard({ actor, suspended = false, onOpen }: ActorCardProps) {
  const { lang, t } = useLang()
  const finePointer = useFinePointer()
  const [hovered, setHovered] = useState(false)
  const [intent, setIntent] = useState(false)
  const [focused, setFocused] = useState(false)
  const previewActive = !suspended && finePointer && (hovered || focused)

  // Hover intent: the cursor has to rest on the card; scrolling cancels the wait.
  useEffect(() => {
    if (!intent) return
    const cancel = () => setIntent(false)
    const timer = window.setTimeout(() => {
      setHovered(true)
      setIntent(false)
    }, HOVER_INTENT_MS)
    window.addEventListener('scroll', cancel, { passive: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', cancel)
    }
  }, [intent])

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return
    if (!hovered && !intent) setIntent(true)
  }
  const onPointerEnter = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'mouse') setIntent(true)
  }
  const onPointerLeave = () => {
    setIntent(false)
    setHovered(false)
  }

  const runs = actor.stats?.runs

  return (
    <article
      className="apis-card"
      onPointerMove={onPointerMove}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <CardMedia actor={actor} active={previewActive} />
      <div>
        <h3 className="apis-card-title">
          <button
            type="button"
            className="apis-card-open"
            aria-haspopup="dialog"
            onClick={(event) => onOpen(actor.slug, event.currentTarget)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          >
            {actor.title}
            <span className="sr-only">{t(': details and API examples', ' — détails et exemples d’API', '، التفاصيل وأمثلة استخدام الواجهة')}</span>
          </button>
        </h3>
        <p>{actor.tagline}</p>
      </div>
      <div className="apis-price">
        {actor.priceLabel}
        {runs !== undefined && <p>{runsLabel(runs, lang)}</p>}
      </div>
      <ArrowUpRight aria-hidden="true" />
    </article>
  )
}
