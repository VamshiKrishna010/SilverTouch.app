import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import BottomNav from './components/BottomNav.jsx'
import Call from './screens/Call.jsx'
import Emergency from './screens/Emergency.jsx'
import Family from './screens/Family.jsx'
import Home from './screens/Home.jsx'
import Medications from './screens/Medications.jsx'
import Settings from './screens/Settings.jsx'
import Welcome from './screens/Welcome.jsx'

const textScale = {
  small: 1,
  medium: 1.08,
  large: 1.12,
  extra: 1.26,
}

function AppShell() {
  const location = useLocation()
  const [textSize, setTextSize] = useState('large')
  const [highContrast, setHighContrast] = useState(false)
  const [voiceReadouts, setVoiceReadouts] = useState(true)
  const [vibration, setVibration] = useState(true)
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30000)
    return () => window.clearInterval(timer)
  }, [])

  const settings = useMemo(
    () => ({
      textSize,
      setTextSize,
      highContrast,
      setHighContrast,
      voiceReadouts,
      setVoiceReadouts,
      vibration,
      setVibration,
    }),
    [textSize, highContrast, voiceReadouts, vibration],
  )

  const showBottomNav = location.pathname !== '/welcome'
  const statusTime = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })

  return (
    <div className="min-h-screen bg-[#e7e9ec] p-0 sm:flex sm:items-center sm:justify-center sm:p-4">
      <div
        className={`senior-app flex h-screen w-full flex-col overflow-hidden sm:h-[860px] sm:max-h-[calc(100vh-2rem)] sm:max-w-[414px] sm:rounded-[40px] sm:border-[8px] sm:border-[#1a1a1a] sm:shadow-2xl ${
          highContrast ? 'high-contrast' : ''
        }`}
        style={{ '--app-font-scale': textScale[textSize] }}
      >
        <header className="grid min-h-[42px] shrink-0 grid-cols-3 items-center bg-[#1a1a1a] px-5 py-2 text-[0.78em] font-bold text-white">
          <span className="min-w-0 truncate text-left">{statusTime}</span>
          <span className="min-w-0 truncate text-center">SilverTouch</span>
          <span aria-hidden="true" className="min-w-0 truncate text-right">
            LTE
          </span>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <Routes location={location} key={location.pathname}>
            <Route path="/welcome" element={<Welcome />} />
            <Route path="/" element={<Home now={now} />} />
            <Route path="/emergency" element={<Emergency />} />
            <Route path="/medications" element={<Medications />} />
            <Route path="/family" element={<Family />} />
            <Route path="/call" element={<Call />} />
            <Route path="/settings" element={<Settings settings={settings} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        {showBottomNav ? <BottomNav /> : null}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}
