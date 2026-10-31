import { useEffect, useRef, useState } from 'react'
import { m } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Art from '../../../../components/Art/Art.jsx'
import Button from '../../../../components/Button/Button.jsx'
import Reveal from '../../../../components/Reveal/Reveal.jsx'
import SectionLabel from '../../../../components/SectionLabel/SectionLabel.jsx'
import { journey } from '../../../../data/site.js'
import styles from './Journey.module.css'

const GAP = 16

export default function Journey() {
  const viewport = useRef(null)
  const [index, setIndex] = useState(0)
  const [width, setWidth] = useState(0)
  const steps = journey.steps
  const last = steps.length - 1

  useEffect(() => {
    const el = viewport.current
    if (!el) return undefined
    const measure = () => setWidth(el.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const goTo = (next) => setIndex(Math.max(0, Math.min(last, next)))

  const onDragEnd = (_, info) => {
    const threshold = width * 0.18
    if (info.offset.x < -threshold || info.velocity.x < -500) goTo(index + 1)
    else if (info.offset.x > threshold || info.velocity.x > 500) goTo(index - 1)
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') goTo(index + 1)
    if (event.key === 'ArrowLeft') goTo(index - 1)
  }

  return (
    <section id="journey" className={styles.section} aria-labelledby="journey-title">
      <div className={styles.container}>
        <div className={styles.head}>
          <div className={styles.headText}>
            <SectionLabel>{journey.label}</SectionLabel>
            <Reveal as="h2" id="journey-title" className={styles.heading}>
              {journey.title}
            </Reveal>
          </div>
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.arrow}
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
              aria-label={journey.prev}
            >
              <ArrowLeft size={20} />
            </button>
            <button
              type="button"
              className={styles.arrow}
              onClick={() => goTo(index + 1)}
              disabled={index === last}
              aria-label={journey.next}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        <Reveal>
          <div
            ref={viewport}
            className={styles.viewport}
            role="region"
            aria-roledescription="carousel"
            aria-label="Care journey steps"
            tabIndex={0}
            onKeyDown={onKeyDown}
          >
            <m.ul
              className={styles.track}
              drag="x"
              dragConstraints={{ left: -(width + GAP) * last, right: 0 }}
              dragElastic={0.08}
              onDragEnd={onDragEnd}
              animate={{ x: -index * (width + GAP) }}
              transition={{ type: 'spring', stiffness: 130, damping: 24 }}
            >
              {steps.map((step, i) => (
                <li
                  key={step.author}
                  className={styles.slide}
                  style={{ width: width || undefined, marginRight: GAP }}
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${steps.length}`}
                  aria-hidden={i === index ? undefined : true}
                >
                  <article className={styles.card}>
                    <div className={styles.left}>
                      <div className={styles.quoteBlock}>
                        <p className={styles.stepNo}>
                          Step {String(i + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
                        </p>
                        <h3 className={styles.statement}>{step.statement}</h3>
                        <div className={styles.author}>
                          <span className={styles.authorTile}>{String(i + 1).padStart(2, '0')}</span>
                          <span className={styles.authorInfo}>
                            <span>{step.author}</span>
                            <span>{step.authorSub}</span>
                          </span>
                        </div>
                      </div>
                      <div className={styles.art}>
                        <Art name={step.art} tone={i} />
                      </div>
                    </div>

                    <div className={styles.right}>
                      <div className={styles.rightTop}>
                        <p className={styles.stepLabel}>Step {i + 1}</p>
                        <p className={styles.chip}>{step.chip}</p>
                      </div>
                      <h4 className={styles.title}>{step.title}</h4>
                      <div className={styles.blocks}>
                        {step.blocks.map((block) => (
                          <div key={block.heading} className={styles.block}>
                            <p className={styles.blockHeading}>{block.heading}</p>
                            <p className={styles.blockText}>{block.text}</p>
                          </div>
                        ))}
                      </div>
                      <Button variant="green" full to="/contact" tabIndex={i === index ? 0 : -1}>
                        {journey.cta}
                      </Button>
                    </div>
                  </article>
                </li>
              ))}
            </m.ul>
          </div>
        </Reveal>

        <div className={styles.dots} role="group" aria-label="Choose step">
          {steps.map((step, i) => (
            <button
              key={step.author}
              type="button"
              className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
              aria-label={`Go to step ${i + 1}: ${step.author}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
