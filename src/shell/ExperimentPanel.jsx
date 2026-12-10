import Badge from '../components/Badge.jsx'
import Card from '../components/Card.jsx'
import { getSection, title } from '../experiment/readHypothesis.js'
import './ExperimentPanel.css'

const SHOWN = ['Hypothesis', 'Primary metric', 'Decision rule']

function Blocks({ blocks }) {
  return blocks.map((block, i) =>
    block.type === 'list' ? (
      <ul key={i}>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    ) : (
      <p key={i}>{block.text}</p>
    ),
  )
}

export default function ExperimentPanel() {
  return (
    <Card as="section" className="experiment-panel" aria-labelledby="experiment-heading">
      <header className="experiment-panel__header">
        <h2 id="experiment-heading" className="experiment-panel__title">
          {title}
        </h2>
        <Badge variant="neutral">Prototype, not launched</Badge>
      </header>
      <div className="experiment-panel__grid">
        {SHOWN.map((heading) => (
          <div key={heading} className="experiment-panel__section">
            <h3 className="experiment-panel__heading">{heading}</h3>
            <Blocks blocks={getSection(heading)} />
          </div>
        ))}
      </div>
      <p className="experiment-panel__source">
        Read from <code>src/experiment/hypothesis.md</code>, written before the variant was built.
      </p>
    </Card>
  )
}
