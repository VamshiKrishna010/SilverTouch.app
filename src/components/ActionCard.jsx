import { Link } from 'react-router-dom'

const variants = {
  red: 'bg-[var(--app-danger)] text-white',
  blue: 'bg-[var(--app-primary)] text-white',
  green: 'bg-[var(--app-success)] text-white',
  purple: 'bg-[var(--app-purple)] text-white',
}

export default function ActionCard({ to, icon: Icon, title, subtitle, color }) {
  return (
    <Link
      className={`focus-ring press-feedback flex min-h-[158px] min-w-0 flex-col items-center justify-center rounded-3xl p-4 text-center shadow-md ${variants[color]}`}
      to={to}
    >
      <Icon aria-hidden="true" className="mb-3 h-[2.1em] w-[2.1em]" strokeWidth={2.6} />
      <span className="max-w-full break-words text-[1.08em] font-bold leading-tight">{title}</span>
      <span className="mt-1 text-[0.72em] font-semibold leading-snug opacity-95">{subtitle}</span>
    </Link>
  )
}
