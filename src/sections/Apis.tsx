import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { PixelIcon } from '../components/PixelIcon.tsx'
import { profile } from '../data/profile.ts'
import type { ApifyStoreState } from '../hooks/useApifyStore.ts'
import { useMediaQuery } from '../hooks/useMediaQuery.ts'
import { useLang } from '../i18n.ts'
import { localizeActor } from './apis/catalog.ts'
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
  const { lang, t } = useLang()
  const [filter, setFilter] = useState<Filter>('All')
  const [openSlug, setOpenSlug] = useState<string | null>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  const ordered = useMemo(() => featuredFirst(store.actors).map(actor => localizeActor(actor, lang)), [store.actors, lang])
  const options = useMemo(() => countByCategory(store.actors), [store.actors])
  const visible = filter === 'All' ? ordered : ordered.filter((actor) => actor.category === filter)
  const phone = useMediaQuery('(max-width: 640px)')
  const [expanded, setExpanded] = useState(false)
  const clipped = phone && !expanded && visible.length > PHONE_PREVIEW + 1
  const shown = clipped ? visible.slice(0, PHONE_PREVIEW) : visible
  const selected = openSlug ? (ordered.find((actor) => actor.slug === openSlug) ?? null) : null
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
        <header className="apis-intro">
          <div>
            <h2 id="apis-title" className="section-title">
              <PixelIcon name="data" />{t('Data APIs', 'API de données', 'واجهات البيانات')}
            </h2>
            <p className="apis-case">
              {t(
                'Google Trends compares five search terms at a time. I built an Apify tool that puts up to 500 on one scale, so you can compare seasonal demand across a product catalog.',
                'Google Trends limite la comparaison à cinq recherches à la fois. J’ai créé un outil sur Apify qui place jusqu’à 500 mots-clés sur une même échelle pour comparer la demande saisonnière dans tout un catalogue.',
                'تتيح خدمة Google Trends مقارنة خمس عبارات بحث في كل مرة. طوّرت أداة على Apify تقارن حتى 500 كلمة مفتاحية على مقياس واحد لتتبّع تغيّر الطلب على المنتجات من موسم إلى آخر.',
              )}
            </p>
            <p className="section-lead">
              {t(
                'Choose a tool below to see its pricing, watch a demo or copy an example for cURL, JavaScript, Python or MCP.',
                'Choisissez un outil pour consulter ses tarifs, voir une démo ou copier un exemple en cURL, JavaScript, Python ou MCP.',
                'اختر أداة للاطّلاع على أسعارها أو مشاهدة عرض توضيحي أو نسخ مثال لاستخدامها مع cURL أو JavaScript أو Python أو MCP.',
              )}
            </p>
          </div>
          <img src="/desk/factory.webp" alt="" loading="lazy" decoding="async" width={640} height={326} />
        </header>
        <LivePanel status={store.status} summary={store.summary} hasStats={hasStats} />

        <motion.div className="apis-toolbar" {...riseInView(0.15)}>
          <CategoryFilter options={options} value={filter} onChange={setFilter} controls={GRID_ID} />
          <p className="apis-showing" aria-live="polite">
            {t(
              `Showing ${shown.length} of ${store.actors.length}`,
              `${shown.length} sur ${store.actors.length}`,
              `يُعرض ${shown.length} من أصل ${store.actors.length}`,
            )}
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
              {t(`Show all ${visible.length} Actors`, `Voir les ${visible.length} outils`, `عرض كل الأدوات (${visible.length})`)} <ChevronDown size={16} aria-hidden="true" />
            </button>
          </div>
        ) : null}

        <div className="apis-cta">
          <a className="directory-return" href="/apify-data/">{t('Free datasets and guides', 'Jeux de données et guides', 'عينات مجانية وأدلة')}</a>
          <a href="#projects" className="directory-return">↑ {t('Project directory', 'Répertoire des projets', 'دليل المشاريع')}</a>
          <a className="btn btn-primary" href={profile.links.apify} target="_blank" rel="noreferrer">
            {t('Apify Store', 'Boutique Apify', 'متجر Apify')} <ArrowUpRight size={16} aria-hidden="true" />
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
