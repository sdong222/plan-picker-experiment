import './Badge.css'

/** Small label. Variants: neutral, accent, success. */
export default function Badge({ variant = 'neutral', className = '', children, ...rest }) {
  return (
    <span className={['badge', `badge--${variant}`, className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </span>
  )
}
