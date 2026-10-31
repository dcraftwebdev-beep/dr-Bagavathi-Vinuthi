import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import Button from '../../../../components/Button/Button.jsx'
import Reveal from '../../../../components/Reveal/Reveal.jsx'
import { doctor, footer } from '../../../../data/site.js'
import styles from './Footer.module.css'

export default function Footer() {
  const toTop = (event) => {
    event.preventDefault()
    if (window.__lenis) window.__lenis.scrollTo(0)
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.frame}>
        <div className={styles.bg} aria-hidden="true" />

        <div className={styles.top}>
          <Reveal className={styles.about}>
            <p className={styles.lead}>{footer.text}</p>
            <div className={styles.cta}>
              <h2 className={styles.ctaTitle}>{footer.ctaTitle}</h2>
              <Button variant="white" to="/contact">
                {footer.cta}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} as="nav" aria-label="Footer" className={styles.nav}>
            <h3 className={styles.navTitle}>{footer.navTitle}</h3>
            <ul className={styles.navList}>
              {footer.nav.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={styles.navLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <ul className={styles.cards}>
          {footer.cards.map((card, i) => (
            <Reveal as="li" key={card.title} delay={i * 0.1} className={styles.card}>
              <p className={styles.cardTitle}>{card.title}</p>
              {card.lines.map((line) => (
                <p key={line} className={styles.cardLine}>
                  {line}
                </p>
              ))}
            </Reveal>
          ))}
        </ul>

        <div className={styles.giantWrap} aria-hidden="true">
          <p className={styles.giant}>{doctor.short}</p>
        </div>

        <div className={styles.bottom}>
          <p>{footer.copyright}</p>
          <a href="#main" className={styles.topLink} onClick={toTop}>
            <span>{footer.top}</span>
            <ArrowUp size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
