import Button from '../Button/Button.jsx'
import Reveal from '../Reveal/Reveal.jsx'
import styles from './CtaBand.module.css'

export default function CtaBand({ title, text, cta = 'Book an Appointment', to = '/contact' }) {
  return (
    <section className={styles.wrap} aria-labelledby="cta-title">
      <Reveal className={styles.band}>
        <div className={styles.copy}>
          <h2 id="cta-title" className={styles.title}>
            {title}
          </h2>
          {text ? <p className={styles.text}>{text}</p> : null}
        </div>
        <Button variant="white" to={to}>
          {cta}
        </Button>
      </Reveal>
    </section>
  )
}
