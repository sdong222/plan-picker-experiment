import './Card.css'

/** Surface container. `elevated` adds a shadow. `as` sets the element. */
export default function Card({
  as: Tag = 'div',
  elevated = false,
  className = '',
  children,
  ...rest
}) {
  const classes = ['card', elevated && 'card--elevated', className]
    .filter(Boolean)
    .join(' ')

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  )
}
