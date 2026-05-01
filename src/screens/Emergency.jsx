import { Ambulance, Home, Phone } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BigButton from '../components/BigButton.jsx'
import ConfirmModal from '../components/ConfirmModal.jsx'
import Screen from '../components/Screen.jsx'
import { family } from '../data/mockData.js'

export default function Emergency() {
  const [showConfirm, setShowConfirm] = useState(false)
  const navigate = useNavigate()
  const emergencyContacts = family.slice(0, 3)

  const confirmEmergencyCall = () => {
    setShowConfirm(false)
    window.alert('Calling 911...')
  }

  return (
    <Screen className="flex flex-col gap-6 pb-7">
      <section className="text-center">
        <h1 className="text-[1.55em] font-bold leading-tight text-[var(--app-text)]">Emergency Help</h1>
        <p className="mt-2 text-[0.95em] font-semibold text-[var(--app-muted)]">
          Choose emergency services or call family.
        </p>
      </section>

      <BigButton className="min-h-[120px] text-[1.55em]" color="red" icon={Ambulance} onClick={() => setShowConfirm(true)}>
        CALL 911
      </BigButton>

      <section className="grid gap-4">
        <h2 className="text-[1.12em] font-bold leading-tight text-[var(--app-text)]">Call Family Member</h2>
        {emergencyContacts.map((person) => (
          <button
            className="focus-ring press-feedback flex min-h-[86px] items-center gap-4 rounded-3xl border-2 border-[var(--app-border)] bg-[var(--app-surface)] p-4 text-left shadow-sm"
            key={person.id}
            onClick={() => window.alert(`Calling ${person.name}...`)}
            type="button"
          >
            <img
              alt={`${person.name}, ${person.relation}`}
              className="h-16 w-16 rounded-full border-4 border-[var(--app-primary)] object-cover"
              src={person.img}
            />
            <span className="min-w-0 flex-1">
              <span className="block text-[1.05em] font-bold leading-tight text-[var(--app-text)]">{person.name}</span>
              <span className="block text-[0.82em] font-semibold text-[var(--app-muted)]">{person.relation}</span>
            </span>
            <Phone aria-hidden="true" className="h-9 w-9 text-[var(--app-success)]" strokeWidth={2.8} />
          </button>
        ))}
      </section>

      <div className="mt-auto">
        <BigButton color="gray" icon={Home} onClick={() => navigate('/')}>
          Cancel
        </BigButton>
      </div>

      {showConfirm ? (
        <ConfirmModal
          cancelText="Cancel"
          confirmText="Yes, Call 911"
          message="This is a mock prototype. No real phone call will be made."
          onCancel={() => setShowConfirm(false)}
          onConfirm={confirmEmergencyCall}
          title="Are you sure?"
        />
      ) : null}
    </Screen>
  )
}
