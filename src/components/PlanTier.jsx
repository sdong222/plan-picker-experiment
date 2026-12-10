import { useId } from 'react'
import Badge from './Badge.jsx'
import Button from './Button.jsx'
import Card from './Card.jsx'
import './PlanTier.css'

/**
 * One plan: name, price, student limit, feature list, CTA.
 * `recommended` adds the accent border, a badge and a primary CTA.
 */
export default function PlanTier({
  name,
  price,
  limit,
  summary,
  features = [],
  ctaLabel,
  onSelect,
  recommended = false,
  headingLevel = 3,
}) {
  const headingId = useId()
  const Heading = `h${headingLevel}`

  return (
    <Card
      as="article"
      elevated={recommended}
      aria-labelledby={headingId}
      className={['plan-tier', recommended && 'plan-tier--recommended'].filter(Boolean).join(' ')}
    >
      <header className="plan-tier__header">
        <Heading id={headingId} className="plan-tier__name">
          {name}
        </Heading>
        {recommended && <Badge variant="accent">Recommended</Badge>}
      </header>

      <p className="plan-tier__price">
        <span className="plan-tier__amount">${price}</span>
        <span className="plan-tier__period" aria-hidden="true">/mo</span>
        <span className="visually-hidden"> per month</span>
      </p>

      {limit && <p className="plan-tier__limit">{limit}</p>}
      {summary && <p className="plan-tier__summary">{summary}</p>}

      <ul className="plan-tier__features">
        {features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      <Button
        className="plan-tier__cta"
        variant={recommended ? 'primary' : 'secondary'}
        onClick={onSelect}
      >
        {ctaLabel ?? `Choose ${name}`}
      </Button>
    </Card>
  )
}
