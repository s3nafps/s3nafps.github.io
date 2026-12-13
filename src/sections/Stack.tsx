import { stackRows } from '../data/profile.ts'
import { useLang } from '../i18n.ts'
import './stack.css'

/** Static index of the tools behind the day job and the side projects. */
export function Stack() {
  const { t } = useLang()
  const labels = [t('Systems', 'Systèmes', 'الأنظمة'), t('Build', 'Développement', 'التطوير')]
  return (
    <section id="stack" className="stack" aria-labelledby="stack-title">
      <div className="container stack-sheet">
        <h2 id="stack-title" className="stack-title">
          {t('Tools I use', 'Mes outils', 'الأدوات التي أستخدمها')}
        </h2>
        {stackRows.map((row, index) => (
          <div className="stack-row" key={labels[index]}>
            <p className="stack-label">{labels[index]}</p>
            <ul className="stack-list">
              {row.map(item => (
                <li key={item}><bdi>{item === 'Group Policy' ? t(item, 'Stratégie de groupe', 'سياسة المجموعة') : item}</bdi></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
