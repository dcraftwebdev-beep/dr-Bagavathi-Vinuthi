import { BookOpenCheck, HeartHandshake, MessagesSquare, Stethoscope } from 'lucide-react'
import Reveal from '../../../../components/Reveal/Reveal.jsx'
import SectionLabel from '../../../../components/SectionLabel/SectionLabel.jsx'
import { why } from '../../../../data/site.js'
import styles from './WhyChoose.module.css'

const icons = {
  heart: HeartHandshake,
  book: BookOpenCheck,
  chat: MessagesSquare,
  stethoscope: Stethoscope,
}

export default function WhyChoose() {
  return (
    <section id="why" className={styles.section} aria-labelledby="why-title">
      <div className={styles.container}>
        <div className={styles.head}>
          <SectionLabel>{why.label}</SectionLabel>
          <Reveal as="h2" id="why-title" className={styles.heading}>
            {why.title}
          </Reveal>
        </div>

        <ul className={styles.panel}>
          {why.items.map((item, i) => {
            const Icon = icons[item.icon]
            return (
              <Reveal as="li" key={item.title} delay={i * 0.1} className={styles.card}>
                <span className={styles.icon}>
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.text}>{item.text}</p>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
