import { Stethoscope } from 'lucide-react'
import styles from './PageHeader.module.css'

export default function PageHeader({ label, title, text, image, children }) {
  return (
    <section className={styles.wrap} aria-labelledby="page-title">
      <div className={styles.frame}>
        {image ? null : <div className={styles.bg} aria-hidden="true" />}
        {image ? (
          <>
            <img
              className={styles.photo}
              src={image.src}
              srcSet={image.srcSet}
              sizes="100vw"
              width={image.width}
              height={image.height}
              alt={image.alt}
              fetchPriority="high"
              decoding="async"
            />
            <div className={styles.shade} aria-hidden="true" />
          </>
        ) : null}
        <p className={`${styles.badge} ${styles.rise}`} style={{ '--d': '0.1s' }}>
          <Stethoscope size={20} aria-hidden="true" />
          <span>{label}</span>
        </p>
        <h1 id="page-title" className={`${styles.title} ${styles.rise}`} style={{ '--d': '0.18s' }}>
          {title}
        </h1>
        {text ? (
          <p className={`${styles.text} ${styles.rise}`} style={{ '--d': '0.28s' }}>
            {text}
          </p>
        ) : null}
        {children ? (
          <div className={`${styles.actions} ${styles.rise}`} style={{ '--d': '0.38s' }}>
            {children}
          </div>
        ) : null}
      </div>
    </section>
  )
}
