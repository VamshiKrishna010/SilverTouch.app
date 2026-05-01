export default function Screen({ children, className = '' }) {
  return <main className={`screen-panel min-h-full px-5 py-6 ${className}`}>{children}</main>
}
