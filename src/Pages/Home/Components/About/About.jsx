import { useEffect, useRef, useState } from 'react'
import { animate, m, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Reveal from '../../../../components/Reveal/Reveal.jsx'
import SectionLabel from '../../../../components/SectionLabel/SectionLabel.jsx'
import { about } from '../../../../data/site.js'
import styles from './About.module.css'

function Word({ children, progress, range }) {
  const reduce = useReducedMotion()
  const color = useTransform(progress, range, reduce ? ['#0a1824', '#0a1824'] : ['#647588', '#0a1824'])
  return (
    <m.span className={styles.word} style={{ color }}>
      {children}
    </m.span>
  )
}

function WordReveal({ text }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 88%', 'end 55%'] })
  const words = text.split(' ')

  return (
    <h2 ref={ref} className={styles.statement}>
      {words.map((word, i) => {
        const start = i / words.length
        const end = start + 1 / words.length
        return (
          <Word key={`${word}-${i}`} progress={scrollYProgress} range={[start, end]}>
            {word}
          </Word>
        )
      })}
    </h2>
  )
}

function Counter({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(reduce ? value : 0)

  useEffect(() => {
    if (!inView || reduce) return undefined
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduce, value])

  return (
    <span ref={ref} aria-label={String(value)}>
      {display}
    </span>
  )
}

export default function About() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className={styles.container}>
        <div className={styles.head}>
          <SectionLabel>{about.label}</SectionLabel>
          <div id="about-title">
            <WordReveal text={about.statement} />
          </div>
        </div>

        <Reveal className={styles.panel}>
          <div className={styles.stats}>
            {about.stats.map((stat, i) => (
              <m.div
                key={stat.text}
                className={styles.stat}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className={styles.statValue}>
                  {typeof stat.value === 'number' ? <Counter value={stat.value} /> : stat.value}
                </p>
                <p className={styles.statText}>{stat.text}</p>
              </m.div>
            ))}
          </div>

          <div className={styles.bio}>
            <div className={styles.bioTop}>
              <div>
                <p className={styles.kicker}>{about.kicker}</p>
                <h3 className={styles.bioTitle}>{about.title}</h3>
              </div>
              <div className={styles.assoc}>
                <p className={styles.assocLabel}>{about.associated.label}</p>
                <p className={styles.assocName}>{about.associated.name}</p>
              </div>
            </div>

            <div className={styles.copy}>
              {about.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>

            <blockquote className={styles.quote}>
              <p>{about.quote}</p>
            </blockquote>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
