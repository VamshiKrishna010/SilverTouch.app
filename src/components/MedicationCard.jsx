import { CheckCircle2, Circle, Pill } from 'lucide-react'
import BigButton from './BigButton.jsx'

const colorClasses = {
  blue: 'bg-blue-100 text-[var(--app-primary)]',
  green: 'bg-green-100 text-[var(--app-success)]',
  amber: 'bg-amber-100 text-[var(--app-amber)]',
  red: 'bg-red-100 text-[var(--app-danger)]',
}

export default function MedicationCard({ medication, onToggle }) {
  return (
    <article className="rounded-3xl border-2 border-[var(--app-border)] bg-[var(--app-surface)] p-5 shadow-sm">
      <div className="flex items-start gap-4">
        <div
          className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${colorClasses[medication.color]}`}
        >
          <Pill aria-hidden="true" className="h-9 w-9" strokeWidth={2.8} />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-[1.18em] font-bold leading-tight text-[var(--app-text)]">{medication.name}</h2>
          <p className="mt-1 text-[0.92em] font-bold text-[var(--app-muted)]">Take at {medication.time}</p>
        </div>
      </div>
      <div className="mt-5">
        <BigButton
          color={medication.taken ? 'gray' : 'green'}
          icon={medication.taken ? CheckCircle2 : Circle}
          onClick={onToggle}
        >
          {medication.taken ? 'Taken' : 'Mark as Taken'}
        </BigButton>
      </div>
    </article>
  )
}
