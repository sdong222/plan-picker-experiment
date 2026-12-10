import { useState } from 'react'
import PricingControl from './variants/PricingControl.jsx'
import { PLANS } from './data/plans.js'
import './App.css'

export default function App() {
  const [selected, setSelected] = useState(null)
  const plan = PLANS.find((p) => p.id === selected)

  return (
    <main className="app">
      <PricingControl onSelect={setSelected} />
      <p className="app__status" role="status">
        {plan ? `${plan.name} selected. Prototype only: nothing is charged.` : ''}
      </p>
    </main>
  )
}
