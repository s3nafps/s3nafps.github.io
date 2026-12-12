import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { PixelIcon } from '../components/PixelIcon.tsx'
import { profile } from '../data/profile.ts'
import type { ApifyStoreState } from '../hooks/useApifyStore.ts'
import { useMediaQuery } from '../hooks/useMediaQuery.ts'
import { ActorDialog } from './apis/ActorDialog.tsx'
import { ActorGrid } from './apis/ActorGrid.tsx'
import { CategoryFilter } from './apis/CategoryFilter.tsx'
import { LivePanel } from './apis/LivePanel.tsx'
import { useModalLock } from './apis/modal.ts'
import { countByCategory, featuredFirst, riseInView, type CategoryFilter as Filter } from './apis/shared.ts'
import './apis.css'

const GRID_ID = 'apis-grid'
/** On phones the grid starts with this many cards and a "Show all" button. */
const PHONE_PREVIEW = 6

export function Apis({ store }: { store: ApifyStoreState }) {
  const [filter, setFilter] = useState<Filter>('All')
  const [openSlug, setOpenSlug] = useState<string | null>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  const ordered = useMemo(() => featuredFirst(store.actors), [store.actors])
  const options = useMemo(() => countByCategory(store.actors), [store.actors])
  const visible = filter === 'All' ? ordered : ordered.filter((actor) => actor.category === filter)
  const phone = useMediaQuery('(max-width: 640px)')
  const [expanded, setExpanded] = useState(false)
  const clipped = phone && !expanded && visible.length > PHONE_PREVIEW + 1
  const shown = clipped ? visible.slice(0, PHONE_PREVIEW) : visible
  const selected = openSlug ? (store.actors.find((actor) => actor.slug === openSlug) ?? null) : null
  const hasStats = store.actors.some((actor) => actor.stats)

  useModalLock(selected !== null, openerRef)

  function openActor(slug: string, opener: HTMLElement) {
    // Keep the opener mounted if a landscape phone rotates while the dialog is open.
    if (shown.findIndex(actor => actor.slug === slug) >= PHONE_PREVIEW) setExpanded(true)
    openerRef.current = opener
    setOpenSlug(slug)
  }
  const closeActor = useCallback(() => setOpenSlug(null), [])

  // After "Show all", continue keyboard focus at the first newly revealed card.
  const revealFocus = useRef(false)
  useEffect(() => {
    if (!expanded || !revealFocus.current) return
    revealFocus.current = false
    document.querySelectorAll<HTMLElement>(`#${GRID_ID} .apis-card-open`)[PHONE_PREVIEW]?.focus({ preventScroll: true })
  }, [expanded])

  return (
    <section id="apis" className="section apis" aria-labelledby="apis-title">
      <div className="container">
        <h2 id="apis-title" className="section-title"><PixelIcon name="data" />Data APIs</h2>
        <p className="section-lead">
          I publish these tools on Apify. Pick one to see its pricing, watch a demo or copy an example for cURL, JavaScript, Python or MCP.
        </p>
        <LivePanel status={store.status} summary={store.summary} hasStats={hasStats} />

        <motion.div className="apis-toolbar" {...riseInView(0.15)}>
          <CategoryFilter options={options} value={filter} onChange={setFilter} controls={GRID_ID} />
          <p className="apis-showing" aria-live="polite">
            Showing {shown.length} of {store.actors.length}
          </p>
        </motion.div>

        <ActorGrid id={GRID_ID} actors={shown} suspended={selected !== null} onOpen={openActor} />

        {clipped ? (
          <div className="apis-more">
            <button
              type="button"
              className="btn btn-ghost"
              aria-controls={GRID_ID}
              aria-expanded="false"
              onClick={() => {
                revealFocus.current = true
                setExpanded(true)
              }}
            >
              Show all {visible.length} Actors <ChevronDown size={16} aria-hidden="true" />
            </button>
          </div>
        ) : null}

        <div className="apis-cta">
          <a href="#projects" className="directory-return">↑ Project directory</a>
          <a className="btn btn-primary" href={profile.links.apify} target="_blank" rel="noreferrer">
            Apify Store <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      {createPortal(
        <AnimatePresence>{selected ? <ActorDialog key={selected.slug} actor={selected} onClose={closeActor} /> : null}</AnimatePresence>,
        document.body,
      )}
    </section>
  )
}
