import { useEffect, useState } from 'react'
import RadioGroup from './components/RadioGroup.jsx'
import ExperimentPanel from './shell/ExperimentPanel.jsx'
import PricingControl from './variants/PricingControl.jsx'
import PricingVariant from './variants/PricingVariant.jsx'
import { PLANS } from './data/plans.js'
import './App.css'

const ARMS = [
  { value: 'control', label: 'A: Control, three cards' },
  { value: 'variant', label: 'B: Variant, roster + matrix' },
]

const THEMES = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
]

// ?arm=variant and ?theme=dark make shareable links to a given state.
const params = new URLSearchParams(window.location.search)
const initialArm = params.get('arm') === 'variant' ? 'variant' : 'control'
const initialTheme = ['light', 'dark'].includes(params.get('theme')) ? params.get('theme') : 'system'

function syncUrl(key, value, fallback) {
  const url = new URL(window.location.href)
  if (value === fallback) url.searchParams.delete(key)
  else url.searchParams.set(key, value)
  window.history.replaceState(null, '', url)
}

export default function App() {
  const [arm, setArm] = useState(initialArm)
  const [theme, setTheme] = useState(initialTheme)
  const [selected, setSelected] = useState(null)

  // The theme toggle only sets data-theme on :root. Everything else is
  // the semantic token layer remapping itself.
  useEffect(() => {
    const root = document.documentElement
    if (theme === 'system') root.removeAttribute('data-theme')
    else root.setAttribute('data-theme', theme)
    syncUrl('theme', theme, 'system')
  }, [theme])

  useEffect(() => syncUrl('arm', arm, 'control'), [arm])

  function changeArm(next) {
    setArm(next)
    setSelected(null)
  }

  const plan = PLANS.find((p) => p.id === selected)
  const Arm = arm === 'variant' ? PricingVariant : PricingControl

  return (
    <div className="app">
      <header className="app__bar">
        <p className="app__brand">
          Cadence <span className="app__brand-note">plans page, experiment 01</span>
        </p>
        <div className="app__toggles">
          <RadioGroup legend="Arm" name="arm" options={ARMS} value={arm} onChange={changeArm} />
          <RadioGroup legend="Theme" name="theme" options={THEMES} value={theme} onChange={setTheme} />
        </div>
      </header>

      <main className="app__main">
        <h1 className="visually-hidden">Cadence plans page experiment</h1>
        <ExperimentPanel />
        <Arm key={arm} onSelect={setSelected} />
        <p className="app__status" role="status">
          {plan ? `${plan.name} selected. Prototype only: nothing is charged.` : ''}
        </p>
      </main>
    </div>
  )
}
