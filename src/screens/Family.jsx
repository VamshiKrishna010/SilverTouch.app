import FamilyCard from '../components/FamilyCard.jsx'
import Screen from '../components/Screen.jsx'
import { family } from '../data/mockData.js'

export default function Family() {
  return (
    <Screen className="pb-7">
      <h1 className="text-[1.55em] font-bold leading-tight text-[var(--app-text)]">Family Contacts</h1>
      <p className="mt-2 text-[0.92em] font-semibold text-[var(--app-muted)]">
        Tap call or message to reach someone you trust.
      </p>
      <section className="mt-5 grid gap-5">
        {family.map((person) => (
          <FamilyCard key={person.id} person={person} />
        ))}
      </section>
    </Screen>
  )
}
