import { Ambulance, Phone, Pill, Users } from 'lucide-react'
import ActionCard from '../components/ActionCard.jsx'
import Screen from '../components/Screen.jsx'
import { userName } from '../data/mockData.js'

const actions = [
  {
    to: '/emergency',
    title: 'Emergency',
    subtitle: 'Get help now',
    color: 'red',
    icon: Ambulance,
  },
  {
    to: '/medications',
    title: 'Medications',
    subtitle: 'Today tasks',
    color: 'blue',
    icon: Pill,
  },
  {
    to: '/family',
    title: 'Family',
    subtitle: 'Call loved ones',
    color: 'green',
    icon: Users,
  },
  {
    to: '/call',
    title: 'Call',
    subtitle: 'Dial a number',
    color: 'purple',
    icon: Phone,
  },
]

export default function Home({ now }) {
  const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  const date = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })

  return (
    <Screen className="pb-7">
      <section className="rounded-3xl bg-[var(--app-surface-strong)] p-5">
        <p className="text-[0.92em] font-bold text-[var(--app-muted)]">{date}</p>
        <h1 className="mt-2 text-[1.65em] font-bold leading-tight text-[var(--app-text)]">
          Good morning, {userName}
        </h1>
        <p className="mt-3 text-[1.45em] font-bold leading-tight text-[var(--app-primary)]">{time}</p>
      </section>

      <section aria-label="Main actions" className="mt-6 grid grid-cols-2 gap-4">
        {actions.map((action) => (
          <ActionCard key={action.to} {...action} />
        ))}
      </section>
    </Screen>
  )
}
