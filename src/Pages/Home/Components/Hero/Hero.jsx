import { useState } from 'react'
import { ArrowUpRight, Droplets, HeartPulse, Stethoscope, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { hero } from '../../../../data/site.js'
import styles from './Hero.module.css'

const credits = [Stethoscope, Droplets, HeartPulse]

export default function Hero() {
  const [value, setValue] = useState(1)

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.frame}>
        <img
          className={styles.photo}
          src="/images/hero-doctor-2400.webp"
          srcSet="/images/hero-doctor-800.webp 800w, /images/hero-doctor-1000.webp 1000w, /images/hero-doctor-2400.webp 2400w"
          sizes="100vw"
          width="2409"
          height="869"
          alt={hero.photoAlt}
          fetchPriority="high"
          decoding="async"
        />
        <div className={styles.shade} aria-hidden="true" />

        <div className={styles.main}>
          <p className={`${styles.trust} ${styles.rise}`} style={{ '--d': '0.1s' }}>
            <span className={styles.stack} aria-hidden="true">
              {credits.map((Icon, i) => (
                <span key={i} className={styles.stackItem}>
                  <Icon size={18} />
                </span>
              ))}
            </span>
            <span>{hero.trust}</span>
          </p>

          <h1 id="hero-title" className={styles.title}>
            {hero.titleLines.map((line, i) => (
              <span key={line} className={styles.lineMask}>
                <span className={`${styles.line} ${styles.lineUp}`} style={{ '--d': `${0.15 + i * 0.1}s` }}>
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <div className={`${styles.cta} ${styles.rise}`} style={{ '--d': '0.4s' }}>
            <Link to="/services" className={styles.explore}>
              <span>{hero.secondary}</span>
              <span className={styles.exploreIcon} aria-hidden="true">
                <ArrowUpRight size={20} />
              </span>
            </Link>
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={`${styles.about} ${styles.rise}`} style={{ '--d': '0.55s' }}>
            <h2 className={styles.aboutTitle}>{hero.bottomTitle}</h2>
            <p className={styles.aboutText}>{hero.text}</p>
          </div>

          <div className={`${styles.cards} ${styles.rise}`} style={{ '--d': '0.65s' }}>
            <div className={styles.glass}>
              <p className={styles.glassLabel}>{hero.stat.label}</p>
              <p className={styles.glassValue}>{hero.stat.value}</p>
              <p className={styles.glassText}>{hero.stat.text}</p>
            </div>

            <div className={`${styles.glass} ${styles.values}`} role="radiogroup" aria-label={hero.valuesLabel}>
              {hero.values.map((label, i) => {
                const selected = i === value
                return (
                  <div key={label} className={styles.valueRow}>
                    {i % 2 === 0 ? (
                      <span className={styles.dot} aria-hidden="true">
                        <X size={14} />
                      </span>
                    ) : null}
                    <button
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      className={`${styles.chip} ${selected ? styles.chipOn : ''}`}
                      onClick={() => setValue(i)}
                    >
                      {label}
                    </button>
                    {i % 2 === 1 ? (
                      <span className={styles.dot} aria-hidden="true">
                        <X size={14} />
                      </span>
                    ) : null}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
