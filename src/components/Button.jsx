import './Button.css'

/**
 * A real <button>. Variants: primary, secondary, ghost. Sizes: md, sm.
 * `disabled` and any other native attribute pass straight through.
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  children,
  ...rest
}) {
  const classes = ['btn', `btn--${variant}`, `btn--${size}`, className]
    .filter(Boolean)
    .join(' ')

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  )
}
