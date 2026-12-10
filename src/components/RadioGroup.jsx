import { useId } from 'react'
import './RadioGroup.css'

/**
 * A segmented control built from real radio inputs in a fieldset.
 * Arrow keys move between options, as native radios do. The inputs are
 * visually hidden, not removed, so they keep their semantics.
 */
export default function RadioGroup({ legend, name, options, value, onChange }) {
  const baseId = useId()

  return (
    <fieldset className="radio-group">
      <legend className="radio-group__legend">{legend}</legend>
      <div className="radio-group__options">
        {options.map((option) => {
          const id = `${baseId}-${option.value}`
          return (
            <div key={option.value} className="radio-group__option">
              <input
                id={id}
                className="radio-group__input visually-hidden"
                type="radio"
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
              />
              <label htmlFor={id} className="radio-group__label">
                {option.label}
              </label>
            </div>
          )
        })}
      </div>
    </fieldset>
  )
}
