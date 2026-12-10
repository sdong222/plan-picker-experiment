import './ComparisonRow.css'

function CellValue({ value }) {
  if (value === true) {
    return (
      <>
        <span className="comparison-row__mark comparison-row__mark--yes" aria-hidden="true">✓</span>
        <span className="visually-hidden">Included</span>
      </>
    )
  }
  if (value === false) {
    return (
      <>
        <span className="comparison-row__mark comparison-row__mark--no" aria-hidden="true">–</span>
        <span className="visually-hidden">Not included</span>
      </>
    )
  }
  return <span className="comparison-row__text">{value}</span>
}

/**
 * One feature across every tier, as a table row.
 * `values` holds one entry per tier: true, false, or a short string.
 * `highlightIndex` marks the recommended tier's column.
 */
export default function ComparisonRow({ feature, values, highlightIndex = -1 }) {
  return (
    <tr className="comparison-row">
      <th scope="row" className="comparison-row__feature">
        {feature}
      </th>
      {values.map((value, i) => (
        <td
          key={i}
          className={[
            'comparison-row__cell',
            i === highlightIndex && 'comparison-row__cell--highlight',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <CellValue value={value} />
        </td>
      ))}
    </tr>
  )
}
