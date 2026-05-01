import { BellRing } from 'lucide-react'
import { useState } from 'react'
import MedicationCard from '../components/MedicationCard.jsx'
import Screen from '../components/Screen.jsx'
import { medications as medicationData } from '../data/mockData.js'

export default function Medications() {
  const [medications, setMedications] = useState(medicationData)

  const toggleMedication = (id) => {
    setMedications((current) =>
      current.map((medication) =>
        medication.id === id ? { ...medication, taken: !medication.taken } : medication,
      ),
    )
  }

  return (
    <Screen className="pb-7">
      <h1 className="text-[1.55em] font-bold leading-tight text-[var(--app-text)]">Today's Medications</h1>
      <div className="mt-4 flex items-center gap-3 rounded-3xl border-2 border-[var(--app-success)] bg-green-50 p-4 text-[var(--app-success)]">
        <BellRing aria-hidden="true" className="h-9 w-9 shrink-0" strokeWidth={2.8} />
        <p className="text-[0.95em] font-bold leading-tight">Reminder set for every medication today.</p>
      </div>
      <section className="mt-5 grid gap-5">
        {medications.map((medication) => (
          <MedicationCard
            key={medication.id}
            medication={medication}
            onToggle={() => toggleMedication(medication.id)}
          />
        ))}
      </section>
    </Screen>
  )
}
