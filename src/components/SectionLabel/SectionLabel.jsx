import Reveal from '../Reveal/Reveal.jsx'
import styles from './SectionLabel.module.css'

export default function SectionLabel({ children, light = false, className = '' }) {
  return (
    <Reveal as="p" y={12} className={`${styles.label} ${light ? styles.light : ''} ${className}`}>
      {children}
    </Reveal>
  )
}
