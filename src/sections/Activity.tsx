import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { PixelIcon } from '../components/PixelIcon.tsx'
import { certifications } from '../data/experience.ts'
import { profile } from '../data/profile.ts'
import { repoProjects, trackr } from '../data/projects.ts'
import type { ApifyStoreState } from '../hooks/useApifyStore.ts'
import { useLang } from '../i18n.ts'
import { actorStoreUrl } from '../lib/apify.ts'
import { loadFeed, sources, type Entry, type Feed } from './activity/github.ts'
import './activity.css'

function DateStamp({ date }: { date: string }) {
  const { lang } = useLang()
  const format = new Intl.DateTimeFormat(lang, { dateStyle: 'medium' })
  return <time dateTime={date}>{format.format(Date.parse(date))}</time>
}

function GithubList({ feed, title }: { feed: Feed; title: string }) {
  const { t } = useLang()
  const [rows, setRows] = useState<Entry[] | null>()
  useEffect(() => {
    let active = true
    loadFeed(feed).then(
      entries => { if (active) setRows(entries) },
      () => { if (active) setRows(null) },
    )
    return () => { active = false }
  }, [feed])

  return (
    <div>
      <h3>
        <a href={sources[feed]} target="_blank" rel="noreferrer">
          {title} <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </h3>
      {rows?.length ? (
        <ul>
          {rows.map(row => (
            <li key={row.path}>
              <a className="activity-row" href={`https://github.com/${row.path}`} target="_blank" rel="noreferrer">
                <span>
                  <strong><bdi>{row.title}</bdi></strong>
                  {row.detail && <small><bdi dir="ltr">{row.detail}</bdi></small>}
                </span>
                {feed === 'repos' ? (
                  <span className="activity-push">
                    <small>{t('Last push', 'Dernier envoi', 'آخر تحديث')}</small>
                    <DateStamp date={row.date} />
                  </span>
                ) : <DateStamp date={row.date} />}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <>
          {feed === 'commits' && (
            <p className="activity-note" role="status">
              {rows === undefined ? t('Checking GitHub…', 'Consultation de GitHub…', 'جارٍ الاتصال بـ GitHub…')
                : rows === null ? t('GitHub feed unavailable.', 'Flux GitHub indisponible.', 'تعذّر تحميل نشاط GitHub.')
                : t('No recent entries.', 'Aucune activité récente.', 'لا يوجد نشاط حديث.')}
            </p>
          )}
          {feed === 'repos' && (
            <ul>{[trackr, ...repoProjects].map(project => (
              <li key={project.slug}>
                <a className="activity-row" href={project.repo} target="_blank" rel="noreferrer">{project.title}</a>
              </li>
            ))}</ul>
          )}
          {feed === 'releases' && (
            <a className="activity-row" href={trackr.release} target="_blank" rel="noreferrer">
              {t('Latest Trackr release', 'Dernière version de Trackr', 'أحدث إصدار من Trackr')}
            </a>
          )}
        </>
      )}
    </div>
  )
}

function StoreActivity({ store }: { store: ApifyStoreState }) {
  const { lang, t } = useLang()
  const counts = new Intl.NumberFormat(lang)
  const latest = store.actors.find(actor => actor.stats?.lastRunAt === store.summary.lastRunAt)
  const lastRun = store.summary.lastRunAt
  const hasStats = store.status === 'live' && store.actors.some(actor => actor.stats)
  return (
    <div>
      <h3>
        <a href={profile.links.apify} target="_blank" rel="noreferrer">
          Apify Store <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </h3>
      <dl className="activity-stats">
        <div>
          <dt>{store.summary.actorCount === 1 ? t('Actor', 'Outil', 'أداة') : t('Actors', 'Outils', 'أداة')}</dt>
          <dd>{counts.format(store.summary.actorCount)}</dd>
        </div>
        {hasStats ? (
          <div>
            <dt>{t('Total runs', 'Exécutions', 'مرات التشغيل')}</dt>
            <dd>{counts.format(store.summary.totalRuns)}</dd>
          </div>
        ) : null}
      </dl>
      {!hasStats && <p className="activity-note">
        {store.status === 'loading' ? t('Checking Apify…', 'Consultation d’Apify…', 'جارٍ الاتصال بـ Apify…')
          : t('Catalog only. Run data unavailable.', 'Catalogue seul. Exécutions indisponibles.', 'تتوفر قائمة الأدوات فقط. بيانات التشغيل غير متاحة.')}
      </p>}
      {hasStats && latest && lastRun && Number.isFinite(Date.parse(lastRun)) && (
        <a className="activity-row" href={actorStoreUrl(latest.slug)} target="_blank" rel="noreferrer">
          <span>
            <small>{t('Last run', 'Dernière exécution', 'آخر تشغيل')}</small>
            <strong><bdi>{latest.title}</bdi></strong>
          </span>
          <DateStamp date={lastRun} />
        </a>
      )}
    </div>
  )
}

export function Activity({ store }: { store: ApifyStoreState }) {
  const { t } = useLang()
  return (
    <section id="activity" className="section container activity" aria-labelledby="activity-title">
      <h2 className="section-title" id="activity-title">
        <PixelIcon name="monitor" />{t('Recent activity', 'Activité récente', 'النشاط الأخير')}
      </h2>
      <div className="activity-columns">
        <div>
          <GithubList feed="commits" title={t('GitHub commits', 'Commits GitHub', 'تعديلات GitHub')} />
          <GithubList feed="repos" title={t('Public repositories', 'Dépôts publics', 'المستودعات العامة')} />
        </div>
        <div>
          <GithubList feed="releases" title={t('Recent releases', 'Dernières versions', 'أحدث الإصدارات')} />
          <StoreActivity store={store} />
          <div>
            <h3>{t('Learning & certification', 'Formation et certification', 'التعلّم والشهادات')}</h3>
            <a className="activity-row" href="#project-gcp-landing-zone">
              <span>
                <small>{t('Current practice', 'En pratique', 'ما أتدرّب عليه حاليًا')}</small>
                <strong>{t('Private GKE clusters with Terraform', 'Clusters GKE privés avec Terraform', 'إنشاء مجموعات GKE خاصة باستخدام Terraform')}</strong>
              </span>
              <PixelIcon name="cloud" />
            </a>
            {certifications.map(cert => (
              <a className="activity-row" key={cert.title} href={profile.links.cv} target="_blank" rel="noreferrer">
                <span>
                  <small>{t('Certification on my CV', 'Certification sur mon CV', 'الشهادة في سيرتي الذاتية')}</small>
                  <strong><bdi>{cert.title}</bdi></strong>
                </span>
                <span>{cert.year}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
