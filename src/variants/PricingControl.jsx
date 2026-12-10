import PlanTier from '../components/PlanTier.jsx'
import { PLANS } from '../data/plans.js'
import './PricingControl.css'

/**
 * Control (arm A): three plan cards, conventional layout.
 * Lists features and leaves the roster-to-tier mapping to the reader.
 */
export default function PricingControl({ onSelect }) {
  return (
    <section className="pricing-control" aria-labelledby="control-heading">
      <header className="pricing-control__header">
        <h2 id="control-heading" className="pricing-control__title">
          Choose a plan
        </h2>
        <p className="pricing-control__lede">
          Every plan includes scheduling, invoicing and practice logs. Change plans any time.
        </p>
      </header>

      <ul className="pricing-control__grid">
        {PLANS.map((plan) => (
          <li key={plan.id}>
            <PlanTier
              name={plan.name}
              price={plan.price}
              limit={plan.limit}
              summary={plan.summary}
              features={plan.features}
              onSelect={() => onSelect?.(plan.id)}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
