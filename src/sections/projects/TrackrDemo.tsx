import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Check, ChevronLeft, RotateCcw, X } from 'lucide-react'
import { useLang } from '../../i18n.ts'
import './trackr-demo.css'

// Fictional nominations and the other two members’ yes counts. The visitor owns this list.
const films = [
  { title: 'Port Soleil', poster: 'harbor', yes: 2 },
  { title: 'Night Line', poster: 'night', yes: 1 },
  { title: 'Dune Road', poster: 'dunes', yes: 2 },
]
type Film = typeof films[number]
type Party = { film: Film; time: string }
const groupSize = 3

function tomorrowEvening() {
  const date = new Date()
  date.setDate(date.getDate() + 1)
  date.setHours(20, 0, 0, 0)
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16)
}

export function TrackrDemo() {
  const { t, lang } = useLang()
  const reduced = useReducedMotion()
  const [votes, setVotes] = useState<Record<string, boolean>>({})
  const [review, setReview] = useState(false)
  const [party, setParty] = useState<Party>()
  const [editing, setEditing] = useState<Film>()
  const [invalidTime, setInvalidTime] = useState(false)
  const [lastVote, setLastVote] = useState<Film>()
  const heading = useRef<HTMLDivElement>(null)
  const next = films.find(film => !(film.title in votes))
  const yes = (film: Film) => film.yes + Number(!!votes[film.title])
  const matched = t('Everyone’s in!', 'Tous partants !', 'الجميع موافق!')
  const tally = (count: number) => count === groupSize ? matched : t(
    `${count} of ${groupSize} voted yes`, `${count} oui sur ${groupSize}`, `وافق ${count} من أصل ${groupSize}`,
  )
  function vote(film: Film, picked: boolean) {
    setVotes(current => ({ ...current, [film.title]: picked }))
    setLastVote(film)
    if (!review && Object.keys(votes).length === films.length - 1) heading.current?.focus({ preventScroll: true })
  }
  function showResults(show: boolean) {
    setReview(show)
    setEditing(undefined)
    setInvalidTime(false)
    setLastVote(undefined)
    heading.current?.focus({ preventScroll: true })
  }

  return (
    <div className="trackr-demo" role="group" aria-label={t('Movie Night demo', 'Démo de soirée ciné', 'تجربة سهرة الأفلام')}>
      <div className="night-title" tabIndex={-1} ref={heading}>
        <strong>{t('Movie Night', 'Soirée ciné', 'سهرة الأفلام')}</strong>
        <button type="button" aria-label={t('Restart demo', 'Recommencer la démo', 'إعادة التجربة')}
          onClick={() => { setVotes({}); setParty(undefined); showResults(false) }}>
          <RotateCcw aria-hidden="true" size={17} />
        </button>
      </div>
      <p className="night-context">
        {t('Sample list · You and two friends', 'Liste fictive · Vous et deux amis', 'قائمة تجريبية · أنت وصديقان')}
      </p>
      {editing ? (
        <form className="night-plan" onSubmit={event => {
          event.preventDefault()
          const time = String(new FormData(event.currentTarget).get('time'))
          if (!(Date.parse(time) > Date.now())) return setInvalidTime(true)
          setParty({ film: editing, time })
          showResults(true)
        }}>
          <strong dir="ltr">{editing.title}</strong>
          <label>
            {t('Local date and time', 'Date et heure locales', 'التاريخ والتوقيت المحلي')}
            <input name="time" type="datetime-local" required defaultValue={party?.time ?? tomorrowEvening()}
              onChange={() => setInvalidTime(false)} />
          </label>
          {invalidTime && <p role="alert">{t('Choose a future time.', 'Choisissez une date future.', 'اختر موعدًا في المستقبل.')}</p>}
          <p>{t('Demo only. No invitations will be sent.', 'Démo locale. Aucun envoi d’invitation.', 'تجربة محلية فقط. لن نرسل أي دعوات.')}</p>
          <button className="night-primary" type="submit">{t('Save time', 'Enregistrer', 'حفظ الموعد')}</button>
          <button type="button" onClick={() => showResults(true)}>{t('Back to votes', 'Retour aux votes', 'العودة إلى الأصوات')}</button>
        </form>
      ) : next && !review ? (
        <>
          <p className="night-instructions">{t('Swipe left to pass, right for yes.', 'À gauche pour passer, à droite pour oui.', 'اسحب يسارًا للتخطي أو يمينًا للموافقة.')}</p>
          <motion.div key={next.title} className="night-poster"
            initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.55} dragMomentum={false}
            onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 72) vote(next, info.offset.x > 0) }}>
            <img src={`/previews/trackr/${next.poster}.svg`} width="120" height="166" alt="" draggable="false" />
            <strong dir="ltr">{next.title}</strong>
          </motion.div>
          <div className="night-actions" dir="ltr">
            <button type="button" onClick={() => vote(next, false)}><X size={17} aria-hidden="true" />{t('Pass', 'Passer', 'تخطّ')}</button>
            <button type="button" className="night-primary" onClick={() => vote(next, true)}><Check size={17} aria-hidden="true" />{t('Yes', 'Oui', 'نعم')}</button>
          </div>
          <p className="night-feedback" role="status">
            {lastVote ? <><bdi>{lastVote.title}</bdi> · {tally(yes(lastVote))}</> : t('A match needs all three yes votes.', 'Il faut trois oui pour un accord.', 'يتطلب التوافق موافقة الجميع.')}
            <span className="sr-only">{next.title}</span>
          </p>
          <button type="button" className="night-results" onClick={() => showResults(true)}>
            {t('Review votes & schedule', 'Votes et horaire', 'الأصوات والموعد')} · {Object.keys(votes).length}/{films.length}
          </button>
        </>
      ) : (
        <div className="night-review">
          {party && (
            <div className="night-party">
              <p role="status">
                <bdi>{party.film.title}</bdi> · {new Date(party.time).toLocaleString(lang, { dateStyle: 'medium', timeStyle: 'short' })}
              </p>
              <button type="button" onClick={() => setParty(undefined)}>{t('Cancel event', 'Annuler la soirée', 'إلغاء السهرة')}</button>
            </div>
          )}
          <ul>
            {[...films].sort((a, b) => yes(b) - yes(a)).map(film => (
              <li key={film.title}>
                <strong><bdi>{film.title}</bdi></strong>
                <span aria-live="polite">{tally(yes(film))}</span>
                <div>
                  <button type="button" onClick={() => vote(film, !votes[film.title])}>
                    {votes[film.title] ? t('Change to pass', 'Passer', 'تغيير إلى تخطّ') : t('Vote yes', 'Voter oui', 'صوّت بنعم')}
                    <span className="sr-only"> {film.title}</span>
                  </button>
                  <button type="button" onClick={() => { setEditing(film); heading.current?.focus({ preventScroll: true }) }}>
                    {party ? t('Replace event', 'Remplacer', 'تعديل السهرة') : t('Schedule', 'Planifier', 'حدّد موعدًا')}
                    <span className="sr-only"> {film.title}</span>
                  </button>
                </div>
              </li>
            ))}
          </ul>
          {next && <button type="button" className="night-results" onClick={() => showResults(false)}>
            <ChevronLeft size={16} aria-hidden="true" />{t('Keep voting', 'Continuer à voter', 'متابعة التصويت')}
          </button>}
        </div>
      )}
    </div>
  )
}
