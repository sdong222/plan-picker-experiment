import { useState } from 'react'
import Badge from '../components/Badge.jsx'
import Button from '../components/Button.jsx'
import ComparisonRow from '../components/ComparisonRow.jsx'
import { COMPARISON, PLANS } from '../data/plans.js'
import { recommendTier } from './recommendTier.js'
import './PricingVariant.css'

function parseCount(raw) {
  if (raw.trim() === '') return null
  const n = Number(raw)
  return Number.isFinite(n) ? n : NaN
}

function recommendationMessage(raw) {
  const count = parseCount(raw)
  if (count === null) return 'Enter your student count to see which plan fits.'
  const planId = recommendTier(count)
  if (!planId) return 'Enter a whole number of students, 1 or more.'
  const plan = PLANS.find((p) => p.id === planId)
  return `Recommended for ${count} ${count === 1 ? 'student' : 'students'}: ${plan.name}, $${plan.price} per month.`
}

/**
 * Variant (arm B): asks for roster size, recommends a tier, and shows
 * every feature across all three tiers in one matrix.
 */
export default function PricingVariant({ onSelect }) {
  const [raw, setRaw] = useState('')
  const recommendedId = recommendTier(parseCount(raw))
  const highlightIndex = PLANS.findIndex((p) => p.id === recommendedId)

  return (
    <section className="pricing-variant" aria-labelledby="variant-heading">
      <header className="pricing-variant__header">
        <h2 id="variant-heading" className="pricing-variant__title">
          Choose a plan
        </h2>
        <p className="pricing-variant__lede">
          Tell us your roster size and we will point you to the plan that fits. You can still pick
          any plan.
        </p>
      </header>

      <div className="pricing-variant__roster">
        <label htmlFor="student-count" className="pricing-variant__label">
          How many students do you teach?
        </label>
        <input
          id="student-count"
          className="pricing-variant__input"
          type="number"
          inputMode="numeric"
          min="1"
          step="1"
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          aria-describedby="student-count-result"
        />
        <p
          id="student-count-result"
          className={[
            'pricing-variant__result',
            recommendedId && 'pricing-variant__result--active',
          ]
            .filter(Boolean)
            .join(' ')}
          aria-live="polite"
        >
          {recommendationMessage(raw)}
        </p>
      </div>

      <div
        className="pricing-variant__scroll"
        role="region"
        aria-labelledby="matrix-caption"
        tabIndex={0}
      >
        <table className="pricing-variant__matrix">
          <caption id="matrix-caption" className="visually-hidden">
            Plan comparison: every feature across Solo, Studio and Academy
          </caption>
          <thead>
            <tr>
              <td className="pricing-variant__corner" />
              {PLANS.map((plan, i) => (
                <th
                  key={plan.id}
                  scope="col"
                  className={[
                    'pricing-variant__plan',
                    i === highlightIndex && 'pricing-variant__plan--highlight',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <span className="pricing-variant__plan-name">{plan.name}</span>
                  <span className="pricing-variant__plan-price">
                    ${plan.price}
                    <span aria-hidden="true">/mo</span>
                    <span className="visually-hidden"> per month</span>
                  </span>
                  {i === highlightIndex && <Badge variant="accent">Recommended</Badge>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARISON.map((row) => (
              <ComparisonRow
                key={row.feature}
                feature={row.feature}
                values={row.values}
                highlightIndex={highlightIndex}
              />
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td className="pricing-variant__corner" />
              {PLANS.map((plan, i) => (
                <td
                  key={plan.id}
                  className={[
                    'pricing-variant__cta',
                    i === highlightIndex && 'pricing-variant__cta--highlight',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <Button
                    size="sm"
                    variant={i === highlightIndex ? 'primary' : 'secondary'}
                    onClick={() => onSelect?.(plan.id)}
                  >
                    Choose {plan.name}
                  </Button>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  )
}
