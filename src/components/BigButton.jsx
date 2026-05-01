import { Link } from 'react-router-dom'

const variants = {
  blue: 'bg-[var(--app-primary)] text-white',
  red: 'bg-[var(--app-danger)] text-white',
  green: 'bg-[var(--app-success)] text-white',
  purple: 'bg-[var(--app-purple)] text-white',
  gray: 'border-2 border-[var(--app-border)] bg-[var(--app-surface)] text-[var(--app-text)]',
  dark: 'bg-[#1a1a1a] text-white',
}

export default function BigButton({
  children,
  icon: Icon,
  color = 'blue',
  className = '',
  to,
  type = 'button',
  ...props
}) {
  const content = (
    <>
      {Icon ? <Icon aria-hidden="true" className="h-[1.35em] w-[1.35em] shrink-0" strokeWidth={2.7} /> : null}
      <span>{children}</span>
    </>
  )
  const classes = `focus-ring press-feedback flex min-h-[64px] w-full min-w-0 items-center justify-center gap-3 rounded-2xl px-5 py-4 text-center text-[1.22em] font-bold leading-tight shadow-sm ${variants[color]} ${className}`

  if (to) {
    return (
      <Link className={classes} to={to} {...props}>
        {content}
      </Link>
    )
  }

  return (
    <button className={classes} type={type} {...props}>
      {content}
    </button>
  )
}
