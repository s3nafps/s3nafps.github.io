import { useLang } from '../../i18n.ts'
import { useRef, type CSSProperties } from 'react'
import { useInView } from 'motion/react'
import { VPS_EDGE, VPS_SERVICES } from './content.ts'
import './visuals.css'

/** Columns of the service grid on a wide card; the wave runs diagonally across it. */
const COLUMNS = 3

type ServiceProps = {
  service: { name: string; role: string }
  /** Position in the wave (0 = first to light up). */
  step: number
  edge?: boolean
}

function Service({ service, step, edge = false }: ServiceProps) {
  const { t } = useLang()
  const roles: Record<string, [string, string]> = {
    caddy: ['proxy inverse · TLS', 'وكيل عكسي · TLS'],
    'uptime-kuma': ['disponibilité', 'التوافر'],
    prometheus: ['métriques', 'المقاييس'],
    alertmanager: ['alertes', 'التنبيهات'],
    grafana: ['tableaux de bord', 'لوحات المتابعة'],
    loki: ['journaux', 'السجلات'],
    alloy: ['collecteur', 'جمع البيانات'],
    'node-exporter': ['métriques hôte', 'مقاييس الخادم'],
    cadvisor: ['conteneurs', 'مقاييس الحاويات'],
    'blackbox-exporter': ['sondes', 'الفحوصات'],
  }
  const Tag = edge ? 'div' : 'li'
  return (
    <Tag className={`proj-svc${edge ? ' proj-svc--edge' : ''}`} style={{ '--step': step } as CSSProperties}>
      <span className="proj-svc-dot" />
      <span className="proj-svc-name">{service.name}</span>
      <span className="proj-svc-role">{t(service.role, ...roles[service.name])}</span>
    </Tag>
  )
}

/**
 * VPS Platform: an illustrative service board. Only caddy faces the internet on 80/443;
 * the rest run behind it. Dots boot one by one, then a health wave ripples across.
 */
export function ServiceBoard() {
  const { t } = useLang()
  const ref = useRef<HTMLElement>(null)
  const booted = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const active = useInView(ref)
  const total = VPS_SERVICES.length + 1

  return (
    <figure
      ref={ref}
      className="proj-visual proj-board"
      data-booted={booted ? '' : undefined}
      data-active={active ? '' : undefined}
    >
      <div className="proj-board-ui" aria-hidden="true">
        <div className="proj-board-head">
          <span className="proj-board-title">
            <span className="proj-board-glyph" /> docker compose
          </span>
          <span className="proj-board-count">{total} {t('services', 'services', 'خدمات')}</span>
        </div>

        <div className="proj-board-edge">
          <span className="proj-board-ports">
            <span>:80</span>
            <span>:443</span>
          </span>
          <span className="proj-board-wire" />
          <Service service={VPS_EDGE} step={0} edge />
        </div>

        <p className="proj-board-zone">
          <span>{t('internal', 'interne', 'داخلي')}</span>
        </p>

        <ul className="proj-board-grid">
          {VPS_SERVICES.map((service, index) => (
            <Service
              key={service.name}
              service={service}
              step={1 + Math.floor(index / COLUMNS) + (index % COLUMNS)}
            />
          ))}
        </ul>
      </div>
      <figcaption className="sr-only">
        {t('Only Caddy exposes ports 80 and 443. Internal services include', 'Seul Caddy expose les ports 80 et 443. Services internes', 'ينشر Caddy وحده المنفذين 80 و443. من الخدمات الداخلية')}
        {' '}{VPS_SERVICES.map((service) => service.name).join(', ')}.
      </figcaption>
    </figure>
  )
}
