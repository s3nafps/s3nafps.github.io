import { Check, Download, Github, Film } from 'lucide-react'
import { Magnetic } from '../../components/motion/Magnetic.tsx'
import { localizedTrackr, trackrVersion } from '../../data/projects.ts'
import { useLang } from '../../i18n.ts'
import { FEATURE_ICONS, repoPath } from './content.ts'
import { PhoneFan } from './PhoneFan.tsx'
import { TrackrDemo } from './TrackrDemo.tsx'
import { TrackrIcon } from './TrackrIcon.tsx'
import './trackr.css'

const icons = Object.values(FEATURE_ICONS)

export function TrackrShowcase() {
  const { t } = useLang()
  const trackr = localizedTrackr(t)
  return (
    <article id={`project-${trackr.slug}`} tabIndex={-1} className="proj-trackr" aria-labelledby="proj-trackr-title">
      <div className="proj-trackr-main">
        <div>
          <div className="proj-trackr-brand">
            <span className="proj-trackr-icon"><TrackrIcon /></span>
            <div className="proj-trackr-id">
              <h3 id="proj-trackr-title" className="proj-trackr-name" dir="ltr">{trackr.title}</h3>
              <span className="proj-trackr-repo" dir="ltr">
                <Github size={12} aria-hidden="true" /> {repoPath(trackr.repo)}
              </span>
            </div>
          </div>
          <p className="proj-trackr-tagline">{trackr.tagline}</p>
          <p className="proj-trackr-desc">{trackr.description}</p>
          <ul className="proj-trackr-highlights">
            {trackr.highlights.map(highlight => (
              <li key={highlight}>
                <Check size={16} strokeWidth={2.5} aria-hidden="true" />
                {highlight}
              </li>
            ))}
          </ul>
          <ul className="chip-list proj-trackr-stack" aria-label={t('Built with', 'Technologies', 'التقنيات')}>
            {trackr.stack.map(item => <li key={item} className="chip" dir="ltr">{item}</li>)}
          </ul>
          <div className="proj-trackr-actions">
            <Magnetic>
              <a className="btn btn-primary" href={trackr.release} target="_blank" rel="noreferrer">
                <Download size={16} aria-hidden="true" />
                {t('Download APK', 'Télécharger l’APK', 'تنزيل ملف APK')}
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-ghost" href={trackr.repo} target="_blank" rel="noreferrer">
                <Github size={16} aria-hidden="true" />
                {t('View source', 'Code source', 'الشيفرة المصدرية')}
              </a>
            </Magnetic>
          </div>
          <p className="proj-trackr-note">
            <a href={`${trackr.repo}/releases/tag/${trackrVersion}`} target="_blank" rel="noreferrer">
              {t('Release notes', 'Notes de version', 'ملاحظات الإصدار')} <bdi>{trackrVersion}</bdi>
            </a> · <bdi>Android 8.0+</bdi>
            <br />
            {t(
              'During testing, only approved Google accounts can sign in.',
              'Pendant les tests, la connexion est réservée aux comptes Google autorisés.',
              'خلال الاختبار يقتصر تسجيل الدخول على حسابات Google المعتمدة.',
            )}
          </p>
        </div>
        <PhoneFan shots={trackr.screenshots} />
      </div>

      <div className="proj-trackr-main proj-trackr-night">
        <div>
          <img className="proj-trackr-art" src="/desk/cinema.webp" width="628" height="354" loading="lazy" alt="" />
          <h4>{t('Try Movie Night', 'Essayez la soirée ciné', 'جرّب سهرة الأفلام')}</h4>
          <p className="proj-trackr-desc">{t(
            'Two friends have already voted on three films. Swipe through the posters to see where you agree. As the list owner, you can schedule one film and change the plan later.',
            'Deux amis se sont déjà prononcés sur trois films. Faites défiler les affiches pour trouver un choix unanime. La liste vous appartient, vous pouvez donc programmer une séance et la modifier ensuite.',
            'صوّت صديقان على ثلاثة أفلام. اسحب الملصقات لتعرف على أيها تتفقون. بصفتك صاحب القائمة يمكنك تحديد موعد لفيلم واحد وتغيير الخطة لاحقًا.',
          )}</p>
          <p className="proj-trackr-desc">{t(
            'Trackr saves personal progress in Room and syncs it through WorkManager when the phone reconnects. Group votes live in Supabase, where only list members can see them.',
            'Trackr enregistre la progression dans Room. WorkManager la synchronise au retour du réseau. Supabase réserve l’accès aux votes aux membres de la liste.',
            'يحفظ Trackr تقدّم المشاهدة في Room ويزامنه عبر WorkManager عند عودة الاتصال. تُحفظ الأصوات في Supabase ولا يراها إلا أعضاء القائمة.',
          )}</p>
        </div>
        <TrackrDemo />
      </div>
      <details className="proj-trackr-details">
        <summary>{t('More Trackr features', 'Autres fonctions de Trackr', 'ميزات أخرى في Trackr')}</summary>
        <ul className="proj-features">
          {trackr.features.map((feature, i) => {
            const Icon = icons[i] ?? Film
            return (
              <li key={feature.title} className="proj-feature">
                <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                <h4 className="proj-feature-title">{feature.title}</h4>
                <p className="proj-feature-copy">{feature.copy}</p>
              </li>
            )
          })}
        </ul>
      </details>
      <a href="#projects" className="directory-return">{t('↑ Project directory', '↑ Répertoire des projets', '↑ دليل المشاريع')}</a>
    </article>
  )
}
