import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { m, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import Art from '../../../../components/Art/Art.jsx'
import Button from '../../../../components/Button/Button.jsx'
import Reveal from '../../../../components/Reveal/Reveal.jsx'
import SectionLabel from '../../../../components/SectionLabel/SectionLabel.jsx'
import { specialties } from '../../../../data/site.js'
import styles from './Specialties.module.css'

function Card({ item, index, total }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, index === total - 1 ? 1 : 0.94])
  const number = String(index + 1).padStart(2, '0')

  return (
    <div ref={ref} className={styles.sticky} style={{ '--i': index }}>
      <m.article className={styles.card} style={{ scale }} aria-labelledby={`spec-${item.id}`}>
        <div className={styles.media}>
          <Art name={item.art} tone={index} className={styles.art} />
        </div>

        <div className={styles.body}>
          <div className={styles.info}>
            <div className={styles.step}>
              <span className={styles.number}>{number}</span>
              <Button variant="green" to={`/services/${item.id}`} className={styles.cardBtn}>
                {specialties.cardCta}
                <span className="srOnly"> for {item.title}</span>
              </Button>
            </div>
            <h3 id={`spec-${item.id}`} className={styles.title}>
              {item.title}
            </h3>
            <p className={styles.text}>{item.text}</p>

            <h4 className={styles.offerTitle}>{specialties.offerHeading}</h4>
            <ul className={styles.offers}>
              {item.tags.map((tag) => (
                <li key={tag} className={styles.offer}>
                  <Check size={14} aria-hidden="true" />
                  {tag}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </m.article>
    </div>
  )
}

export default function Specialties({ showLink = true, showHead = true }) {
  return (
    <section id="specialties" className={styles.section} aria-labelledby="specialties-title">
      <div className={styles.container}>
        {showHead ? (
        <div className={styles.head}>
          <div className={styles.headText}>
            <SectionLabel>{specialties.label}</SectionLabel>
            <Reveal as="h2" id="specialties-title" className={styles.heading}>
              {specialties.title}
            </Reveal>
          </div>
          {showLink ? (
            <Reveal delay={0.1}>
              <Link to="/services" className={styles.link}>
              <span>{specialties.cta}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            </Reveal>
          ) : null}
        </div>
        ) : (
          <h2 id="specialties-title" className="srOnly">
            {specialties.title}
          </h2>
        )}

        <div className={styles.stack}>
          {specialties.items.map((item, i) => (
            <Card key={item.id} item={item} index={i} total={specialties.items.length} />
          ))}
        </div>
      </div>
    </section>
  )
}
