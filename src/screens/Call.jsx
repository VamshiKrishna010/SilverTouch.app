import { Delete, Phone } from 'lucide-react'
import { useState } from 'react'
import BigButton from '../components/BigButton.jsx'
import Screen from '../components/Screen.jsx'
import { family } from '../data/mockData.js'

const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#']

export default function Call() {
  const [number, setNumber] = useState('')
  const recentContacts = family.slice(0, 2)

  const callNumber = () => {
    window.alert(number ? `Calling ${number}...` : 'Please enter a number first.')
  }

  return (
    <Screen className="pb-7">
      <h1 className="text-[1.55em] font-bold leading-tight text-[var(--app-text)]">Phone Call</h1>

      <section className="mt-3 rounded-3xl border-2 border-[var(--app-border)] bg-[var(--app-surface)] p-4">
        <p className="text-[0.82em] font-bold text-[var(--app-muted)]">Number to call</p>
        <div className="mt-2 min-h-[56px] rounded-2xl bg-[var(--app-surface-strong)] px-4 py-2 text-center text-[1.42em] font-bold leading-tight text-[var(--app-text)]">
          {number || 'Enter number'}
        </div>
      </section>

      <section className="mt-4">
        <h2 className="text-[1.05em] font-bold text-[var(--app-text)]">Recently Dialed</h2>
        <div className="mt-2 grid gap-2">
          {recentContacts.map((person) => (
            <button
              className="focus-ring press-feedback flex min-h-[60px] items-center justify-between rounded-2xl border-2 border-[var(--app-border)] bg-[var(--app-surface)] px-4 text-left"
              key={person.id}
              onClick={() => setNumber(person.phone)}
              type="button"
            >
              <span>
                <span className="block text-[0.95em] font-bold text-[var(--app-text)]">{person.name}</span>
                <span className="block text-[0.75em] font-semibold text-[var(--app-muted)]">{person.phone}</span>
              </span>
              <Phone aria-hidden="true" className="h-8 w-8 text-[var(--app-success)]" strokeWidth={2.8} />
            </button>
          ))}
        </div>
      </section>

      <section aria-label="Number pad" className="mt-4 grid grid-cols-3 gap-2">
        {keys.map((key) => (
          <button
            className="focus-ring press-feedback min-h-[64px] rounded-2xl border-2 border-[var(--app-border)] bg-[var(--app-surface)] text-[1.35em] font-bold text-[var(--app-text)] shadow-sm"
            key={key}
            onClick={() => setNumber((current) => `${current}${key}`)}
            type="button"
          >
            {key}
          </button>
        ))}
      </section>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <BigButton color="green" icon={Phone} onClick={callNumber}>
          Call
        </BigButton>
        <BigButton color="red" icon={Delete} onClick={() => setNumber((current) => current.slice(0, -1))}>
          Backspace
        </BigButton>
      </div>
    </Screen>
  )
}
