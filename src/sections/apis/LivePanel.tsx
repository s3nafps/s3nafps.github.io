import { useMemo, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useLang } from '../../i18n.ts'
import { CountUp } from '../../components/motion/CountUp.tsx'
import type { StoreStatus } from '../../hooks/useApifyStore.ts'
import { STORE_URL, type StoreSummary } from '../../lib/apify.ts'
import { lastRunLabel } from './catalog.ts'
import { ENDPOINT_PATH, STATUS_TONE, riseInView } from './shared.ts'
import './console.css'

type LivePanelProps = {
  status: StoreStatus
  summary: StoreSummary
  /** True once at least one Actor carries live stats. */
  hasStats: boolean
}

/** Cross-fades its content whenever `swapKey` changes. */
function Swap({ swapKey, children }: { swapKey: string; children: ReactNode }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={swapKey}
        className="apis-swap"
        initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
        transition={{ duration: 0.32 }}
      >
        {children}
      </motion.span>
    </AnimatePresence>
  )
}

/** Slim glass "console" strip fed by the public Apify Store API. */
export function LivePanel({ status, summary, hasStats }: LivePanelProps) {
  const { lang, t } = useLang()
  const lastRun = lastRunLabel(summary.lastRunAt, lang)
  const locale = t('en-US', 'fr', 'ar-DZ')
  const format = useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format, [locale])
  const statusCopy = {
    loading: t('Connecting to api.apify.com…', 'Connexion à api.apify.com…', 'جارٍ الاتصال بموقع api.apify.com…'),
    live: t('Live from the Apify Store API', 'En direct de l’API Apify Store', 'بيانات مباشرة من متجر Apify'),
    offline: t('Offline snapshot', 'Version hors ligne', 'نسخة محفوظة دون اتصال'),
  }

  return (
    <motion.div className="apis-console" data-status={status} {...riseInView(0.1)}>
      <div className="apis-console-status" role="status">
        <span className="live-dot" data-tone={STATUS_TONE[status]} />
        <Swap swapKey={status}>{statusCopy[status]}</Swap>
      </div>

      <dl className="apis-console-stats">
        <div className="apis-console-stat">
          <dt>{t('Actors', 'Outils', 'الأدوات')}</dt>
          <dd>
            <CountUp format={format} value={summary.actorCount} duration={1.2} />
          </dd>
        </div>
        <div className="apis-console-stat">
          <dt>{t('Total runs', 'Exécutions', 'إجمالي مرات التشغيل')}</dt>
          <dd>
            <Swap swapKey={hasStats ? 'live' : 'none'}>{hasStats ? <CountUp format={format} value={summary.totalRuns} /> : '—'}</Swap>
          </dd>
        </div>
        <div className="apis-console-stat">
          <dt>{t('Last run', 'Dernière exécution', 'آخر تشغيل')}</dt>
          <dd>
            <Swap swapKey={lastRun || 'none'}>{lastRun || '—'}</Swap>
          </dd>
        </div>
      </dl>

      <a className="apis-endpoint" href={STORE_URL} target="_blank" rel="noreferrer">
        <span className="apis-endpoint-method">GET</span>
        <span className="apis-endpoint-path" dir="ltr">{ENDPOINT_PATH}</span>
        <ArrowUpRight size={14} aria-hidden="true" />
        <span className="sr-only">{t('(raw JSON, opens in a new tab)', '(JSON brut, s’ouvre dans un nouvel onglet)', '(بيانات JSON خام، تُفتح في علامة تبويب جديدة)')}</span>
      </a>
    </motion.div>
  )
}
