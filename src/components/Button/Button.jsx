import { Link } from 'react-router-dom'
import styles from './Button.module.css'

// variant: 'white' | 'green' | 'ghost'
export default function Button({
  children,
  variant = 'white',
  icon = null,
  href,
  to,
  onClick,
  type = 'button',
  full = false,
  disabled = false,
  className = '',
  ...rest
}) {
  const classes = [styles.button, styles[variant], full ? styles.full : '', className]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {icon ? <span className={styles.icon}>{icon}</span> : null}
      <span className={styles.roll}>
        <span className={styles.rollText}>{children}</span>
        <span className={`${styles.rollText} ${styles.rollClone}`} aria-hidden="true">
          {children}
        </span>
      </span>
    </>
  )

  if (to) {
    return (
      <Link className={classes} to={to} onClick={onClick} {...rest}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a className={classes} href={href} onClick={onClick} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button className={classes} type={type} onClick={onClick} disabled={disabled} {...rest}>
      {content}
    </button>
  )
}
