import { Home, Pill, Settings, Users } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/medications', label: 'Meds', icon: Pill },
  { to: '/family', label: 'Family', icon: Users },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function BottomNav() {
  return (
    <nav
      aria-label="Main navigation"
      className="grid shrink-0 grid-cols-4 gap-2 border-t-2 border-[var(--app-border)] bg-[var(--app-surface)] px-3 py-3"
    >
      {navItems.map(({ to, label, icon: Icon }) => (
        <NavLink
          className={({ isActive }) =>
            `focus-ring press-feedback flex min-h-[74px] min-w-0 flex-col items-center justify-center gap-1 rounded-2xl px-1 text-[0.64em] font-bold leading-tight ${
              isActive
                ? 'bg-[var(--app-primary)] text-white'
                : 'bg-[var(--app-surface-strong)] text-[var(--app-text)]'
            }`
          }
          end={to === '/'}
          key={to}
          to={to}
        >
          <Icon aria-hidden="true" className="h-[1.4em] w-[1.4em]" strokeWidth={2.8} />
          <span className="max-w-full break-words text-center">{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
