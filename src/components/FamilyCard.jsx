import { MessageCircle, Phone } from 'lucide-react'
import BigButton from './BigButton.jsx'

export default function FamilyCard({ person }) {
  const callPerson = () => window.alert(`Calling ${person.name}...`)
  const messagePerson = () => window.alert(`Opening message to ${person.name}...`)

  return (
    <article className="rounded-3xl border-2 border-[var(--app-border)] bg-[var(--app-surface)] p-5 shadow-sm">
      <div className="flex items-center gap-4">
        <img
          alt={`${person.name}, ${person.relation}`}
          className="h-24 w-24 shrink-0 rounded-full border-4 border-[var(--app-primary)] object-cover"
          src={person.img}
        />
        <div className="min-w-0 text-left">
          <h2 className="text-[1.22em] font-bold leading-tight text-[var(--app-text)]">{person.name}</h2>
          <p className="text-[0.88em] font-semibold text-[var(--app-muted)]">{person.relation}</p>
          <p className="text-[0.82em] font-bold text-[var(--app-muted)]">{person.phone}</p>
        </div>
      </div>
      <div className="mt-5 grid gap-3">
        <BigButton color="green" icon={Phone} onClick={callPerson}>
          Call
        </BigButton>
        <BigButton color="blue" icon={MessageCircle} onClick={messagePerson}>
          Message
        </BigButton>
      </div>
    </article>
  )
}
