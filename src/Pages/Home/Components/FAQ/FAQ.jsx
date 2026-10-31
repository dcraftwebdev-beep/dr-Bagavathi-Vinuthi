import { useRef, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { Plus } from 'lucide-react'
import Reveal from '../../../../components/Reveal/Reveal.jsx'
import SectionLabel from '../../../../components/SectionLabel/SectionLabel.jsx'
import { faq } from '../../../../data/site.js'
import styles from './FAQ.module.css'

export default function FAQ() {
  const [group, setGroup] = useState(0)
  const [open, setOpen] = useState(0)
  const tabRefs = useRef([])
  const current = faq.groups[group]

  const select = (i) => {
    setGroup(i)
    setOpen(0)
  }

  const onTabKey = (event, i) => {
    const count = faq.groups.length
    let next = null
    if (event.key === 'ArrowRight') next = (i + 1) % count
    if (event.key === 'ArrowLeft') next = (i - 1 + count) % count
    if (next === null) return
    event.preventDefault()
    select(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-title">
      <div className={styles.container}>
        <div className={styles.head}>
          <SectionLabel>{faq.label}</SectionLabel>
          <Reveal as="h2" id="faq-title" className={styles.heading}>
            {faq.title}
          </Reveal>
        </div>

        <Reveal className={styles.panel}>
          <div className={styles.tabs} role="tablist" aria-label="FAQ categories">
            {faq.groups.map((item, i) => (
              <button
                key={item.name}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                type="button"
                role="tab"
                id={`faq-tab-${i}`}
                aria-selected={i === group}
                aria-controls="faq-panel"
                tabIndex={i === group ? 0 : -1}
                className={`${styles.tab} ${i === group ? styles.tabActive : ''}`}
                onClick={() => select(i)}
                onKeyDown={(e) => onTabKey(e, i)}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div id="faq-panel" role="tabpanel" aria-labelledby={`faq-tab-${group}`} className={styles.list}>
            <AnimatePresence mode="wait" initial={false}>
              <m.ul
                key={group}
                className={styles.items}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {current.items.map((item, i) => {
                  const isOpen = open === i
                  return (
                    <li key={item.q} className={styles.item}>
                      <h3 className={styles.question}>
                        <button
                          type="button"
                          className={styles.trigger}
                          aria-expanded={isOpen}
                          aria-controls={`faq-answer-${group}-${i}`}
                          onClick={() => setOpen(isOpen ? -1 : i)}
                        >
                          <span>{item.q}</span>
                          <span className={`${styles.plus} ${isOpen ? styles.plusOpen : ''}`} aria-hidden="true">
                            <Plus size={18} />
                          </span>
                        </button>
                      </h3>
                      <AnimatePresence initial={false}>
                        {isOpen ? (
                          <m.div
                            id={`faq-answer-${group}-${i}`}
                            role="region"
                            className={styles.answerWrap}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <p className={styles.answer}>{item.a}</p>
                          </m.div>
                        ) : null}
                      </AnimatePresence>
                    </li>
                  )
                })}
              </m.ul>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
