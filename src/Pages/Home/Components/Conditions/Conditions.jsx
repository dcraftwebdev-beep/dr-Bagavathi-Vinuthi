import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Art from '../../../../components/Art/Art.jsx'
import Reveal from '../../../../components/Reveal/Reveal.jsx'
import SectionLabel from '../../../../components/SectionLabel/SectionLabel.jsx'
import { conditions } from '../../../../data/site.js'
import styles from './Conditions.module.css'

const DURATION = 7000

export default function Conditions({ showHead = true }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const hoverTimer = useRef(null)
  const items = conditions.items

  const hoverOpen = (i) => (event) => {
    if (event.pointerType !== 'mouse') return
    clearTimeout(hoverTimer.current)
    hoverTimer.current = setTimeout(() => setActive(i), 110)
  }

  const hoverCancel = () => clearTimeout(hoverTimer.current)

  useEffect(() => {
    if (paused || reduce) return undefined
    const timer = setTimeout(() => setActive((i) => (i + 1) % items.length), DURATION)
    return () => clearTimeout(timer)
  }, [active, paused, reduce, items.length])

  return (
    <section id="conditions" className={styles.section} aria-labelledby="conditions-title">
      <div className={styles.wrapper}>
        <div className={styles.container}>
          {showHead ? (
          <div className={styles.head}>
            <SectionLabel light>{conditions.label}</SectionLabel>
            <Reveal as="h2" id="conditions-title" className={styles.heading}>
              {conditions.title}
            </Reveal>
          </div>
          ) : (
            <h2 id="conditions-title" className="srOnly">
              {conditions.title}
            </h2>
          )}

          <Reveal
            className={styles.body}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div className={styles.image}>
              <AnimatePresence initial={false}>
                <m.div
                  key={active}
                  className={styles.imageLayer}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Art name={items[active].art} tone={active} />
                </m.div>
              </AnimatePresence>
            </div>

            <ul className={styles.list}>
              {items.map((item, i) => {
                const isActive = i === active
                return (
                  <li
                    key={item.title}
                    className={`${styles.row} ${isActive ? styles.rowActive : ''}`}
                    onPointerEnter={hoverOpen(i)}
                    onPointerLeave={hoverCancel}
                  >
                    <h3 className={styles.rowHeading}>
                      <button
                        type="button"
                        className={styles.trigger}
                        aria-expanded={isActive}
                        aria-controls={`condition-${i}`}
                        onClick={() => setActive(i)}
                      >
                        <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
                        <span className={styles.rowTitle}>{item.title}</span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isActive ? (
                        <m.div
                          id={`condition-${i}`}
                          className={styles.panel}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <div className={styles.panelInner}>
                            <p className={styles.text}>{item.text}</p>
                            <Link to={`/conditions/${item.slug}`} className={styles.cta}>
                              <span>
                                {conditions.cta}
                                <span className="srOnly"> for {item.title}</span>
                              </span>
                              <ArrowUpRight size={18} aria-hidden="true" />
                            </Link>
                          </div>
                        </m.div>
                      ) : null}
                    </AnimatePresence>
                    {isActive && !reduce ? (
                      <span className={styles.progressTrack} aria-hidden="true">
                        <span
                          key={`${active}-${paused}`}
                          className={styles.progress}
                          style={{
                            animationDuration: `${DURATION}ms`,
                            animationPlayState: paused ? 'paused' : 'running',
                          }}
                        />
                      </span>
                    ) : null}
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
