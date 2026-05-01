import { HelpCircle, MessageCircle, Vibrate } from 'lucide-react'
import { useState } from 'react'
import BigButton from '../components/BigButton.jsx'
import ConfirmModal from '../components/ConfirmModal.jsx'
import Screen from '../components/Screen.jsx'

const textOptions = [
  { id: 'small', label: 'Small' },
  { id: 'medium', label: 'Medium' },
  { id: 'large', label: 'Large' },
  { id: 'extra', label: 'Extra Large' },
]

function ToggleRow({ label, description, checked, onChange, icon: Icon }) {
  return (
    <div className="rounded-3xl border-2 border-[var(--app-border)] bg-[var(--app-surface)] p-5">
      <div className="flex items-center gap-4">
        <Icon aria-hidden="true" className="h-10 w-10 shrink-0 text-[var(--app-primary)]" strokeWidth={2.8} />
        <div className="min-w-0 flex-1">
          <h2 className="text-[1em] font-bold leading-tight text-[var(--app-text)]">{label}</h2>
          <p className="text-[0.78em] font-semibold leading-snug text-[var(--app-muted)]">{description}</p>
        </div>
        <button
          aria-pressed={checked}
          className={`focus-ring press-feedback flex min-h-[58px] min-w-[112px] items-center justify-center rounded-2xl px-4 text-[0.85em] font-bold ${
            checked
              ? 'bg-[var(--app-success)] text-white'
              : 'border-2 border-[var(--app-border)] bg-[var(--app-surface-strong)] text-[var(--app-text)]'
          }`}
          onClick={onChange}
          type="button"
        >
          {checked ? 'On' : 'Off'}
        </button>
      </div>
    </div>
  )
}

export default function Settings({ settings }) {
  const [showHelp, setShowHelp] = useState(false)

  return (
    <Screen className="pb-7">
      <h1 className="text-[1.55em] font-bold leading-tight text-[var(--app-text)]">Settings</h1>
      <p className="mt-2 text-[0.92em] font-semibold text-[var(--app-muted)]">
        Adjust the app for easier reading and feedback.
      </p>

      <section className="mt-5 rounded-3xl border-2 border-[var(--app-border)] bg-[var(--app-surface)] p-5">
        <h2 className="text-[1.05em] font-bold text-[var(--app-text)]">Text Size</h2>
        <div className="mt-4 grid gap-3">
          {textOptions.map((option) => (
            <button
              aria-pressed={settings.textSize === option.id}
              className={`focus-ring press-feedback min-h-[64px] rounded-2xl px-4 text-left text-[0.95em] font-bold ${
                settings.textSize === option.id
                  ? 'bg-[var(--app-primary)] text-white'
                  : 'border-2 border-[var(--app-border)] bg-[var(--app-surface-strong)] text-[var(--app-text)]'
              }`}
              key={option.id}
              onClick={() => settings.setTextSize(option.id)}
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>
      </section>

      <section className="mt-5 grid gap-4">
        <ToggleRow
          checked={settings.highContrast}
          description="Use stronger black and white contrast."
          icon={HelpCircle}
          label="High Contrast Mode"
          onChange={() => settings.setHighContrast((current) => !current)}
        />
        <ToggleRow
          checked={settings.voiceReadouts}
          description="Read important messages out loud."
          icon={MessageCircle}
          label="Voice Readouts"
          onChange={() => settings.setVoiceReadouts((current) => !current)}
        />
        <ToggleRow
          checked={settings.vibration}
          description="Use vibration for tap feedback."
          icon={Vibrate}
          label="Vibration"
          onChange={() => settings.setVibration((current) => !current)}
        />
      </section>

      <div className="mt-5">
        <BigButton color="blue" icon={HelpCircle} onClick={() => setShowHelp(true)}>
          Help
        </BigButton>
      </div>

      {showHelp ? (
        <ConfirmModal
          cancelText="Close"
          confirmText="Got It"
          message="Use the large buttons at the bottom to move between Home, Meds, Family, and Settings. The red Emergency card on Home is for urgent help."
          onCancel={() => setShowHelp(false)}
          onConfirm={() => setShowHelp(false)}
          title="How to Use SilverTouch"
        />
      ) : null}
    </Screen>
  )
}
