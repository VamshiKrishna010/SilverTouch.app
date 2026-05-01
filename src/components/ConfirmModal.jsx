import { AlertTriangle } from 'lucide-react'
import BigButton from './BigButton.jsx'

export default function ConfirmModal({ title, message, confirmText, cancelText = 'Cancel', onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-5" role="presentation">
      <section
        aria-modal="true"
        className="w-full max-w-sm rounded-3xl border-4 border-[var(--app-danger)] bg-[var(--app-surface)] p-6 text-center shadow-2xl"
        role="dialog"
      >
        <AlertTriangle
          aria-hidden="true"
          className="mx-auto mb-4 h-16 w-16 text-[var(--app-danger)]"
          strokeWidth={2.8}
        />
        <h2 className="text-[1.45em] font-bold leading-tight text-[var(--app-text)]">{title}</h2>
        <p className="mt-3 text-[1em] font-semibold leading-relaxed text-[var(--app-muted)]">{message}</p>
        <div className="mt-6 grid gap-4">
          <BigButton color="red" onClick={onConfirm}>
            {confirmText}
          </BigButton>
          <BigButton color="gray" onClick={onCancel}>
            {cancelText}
          </BigButton>
        </div>
      </section>
    </div>
  )
}
