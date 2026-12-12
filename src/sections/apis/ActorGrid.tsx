import type { ActorWithStats } from '../../data/types.ts'
import { ActorCard } from './ActorCard.tsx'

type ActorGridProps = {
  id: string
  actors: ActorWithStats[]
  suspended: boolean
  onOpen: (slug: string, opener: HTMLElement) => void
}

export function ActorGrid({ id, actors, suspended, onOpen }: ActorGridProps) {
  return (
    <ul id={id} className="apis-list">
      {actors.map(actor => (
        <li key={actor.slug}>
          <ActorCard actor={actor} suspended={suspended} onOpen={onOpen} />
        </li>
      ))}
    </ul>
  )
}
