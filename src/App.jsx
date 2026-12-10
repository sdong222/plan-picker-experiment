import { useState } from 'react'
import PricingControl from './variants/PricingControl.jsx'
import PricingVariant from './variants/PricingVariant.jsx'
import { PLANS } from './data/plans.js'
import './App.css'

// Temporary until the shell lands: ?arm=variant shows arm B.
const showVariant = new URLSearchParams(window.location.search).get('arm') === 'variant'

export default function App() {
  const [selected, setSelected] = useState(null)
  const plan = PLANS.find((p) => p.id === selected)
  const Arm = showVariant ? PricingVariant : PricingControl

  return (
    <main className="app">
      <Arm onSelect={setSelected} />
      <p className="app__status" role="status">
        {plan ? `${plan.name} selected. Prototype only: nothing is charged.` : ''}
      </p>
    </main>
  )
}
