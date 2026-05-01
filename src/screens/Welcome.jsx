import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BigButton from '../components/BigButton.jsx'

const slides = [
  {
    title: 'Welcome to SilverTouch',
    body: 'Your simple phone helper for calls, medicine, and family.',
  },
  {
    title: 'Big buttons. Easy to read.',
    body: 'Every screen uses clear text, strong contrast, and simple choices.',
  },
  {
    title: "Let's get started",
    body: 'The Home screen keeps your most important actions close.',
  },
]

export default function Welcome() {
  const [slide, setSlide] = useState(0)
  const navigate = useNavigate()
  const current = slides[slide]
  const isLast = slide === slides.length - 1

  const next = () => {
    if (isLast) {
      navigate('/')
      return
    }
    setSlide((value) => value + 1)
  }

  return (
    <main className="screen-panel flex min-h-full flex-col px-5 py-7">
      <section className="flex flex-1 flex-col justify-center rounded-3xl bg-[var(--app-surface-strong)] p-6 text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[var(--app-primary)] text-white">
          <CheckCircle2 aria-hidden="true" className="h-14 w-14" strokeWidth={2.8} />
        </div>
        <h1 className="mt-6 text-[1.72em] font-bold leading-tight text-[var(--app-text)]">{current.title}</h1>
        <p className="mt-4 text-[1em] font-semibold leading-relaxed text-[var(--app-muted)]">{current.body}</p>
        <div className="mt-8 flex justify-center gap-3">
          {slides.map((item, index) => (
            <span
              aria-label={`Slide ${index + 1}${index === slide ? ' selected' : ''}`}
              className={`h-4 w-4 rounded-full ${index === slide ? 'bg-[var(--app-primary)]' : 'bg-[var(--app-border)]'}`}
              key={item.title}
            />
          ))}
        </div>
      </section>

      <div className="mt-6 grid gap-4">
        <BigButton color="blue" icon={ArrowRight} onClick={next}>
          {isLast ? 'Start' : 'Next'}
        </BigButton>
        <BigButton color="gray" onClick={() => navigate('/')}>
          Skip
        </BigButton>
      </div>
    </main>
  )
}
