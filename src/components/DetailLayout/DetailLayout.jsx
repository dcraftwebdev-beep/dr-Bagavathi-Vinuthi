import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import Art from '../Art/Art.jsx'
import Button from '../Button/Button.jsx'
import CtaBand from '../CtaBand/CtaBand.jsx'
import Reveal from '../Reveal/Reveal.jsx'
import { scrollToHash } from '../../lib/scrollTo.js'
import styles from './DetailLayout.module.css'

export default function DetailLayout({
  backTo,
  backLabel,
  tag,
  title,
  lead,
  meta,
  art,
  sections,
  glance,
  cta,
  disclaimer,
  relatedTitle,
  related = [],
}) {
  const jump = (event, id) => {
    event.preventDefault()
    scrollToHash(`#${id}`, -110)
  }

  return (
    <>
      <article className={styles.page}>
        <header className={styles.top}>
          <Link to={backTo} className={styles.back}>
            <ArrowLeft size={18} aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>
          {tag ? <p className={styles.tag}>{tag}</p> : null}
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.lead}>{lead}</p>
          {meta ? <p className={styles.meta}>{meta}</p> : null}
        </header>

        <div className={styles.banner}>
          <Art name={art} priority />
        </div>

        <div className={styles.body}>
          <aside className={styles.aside}>
            <nav className={styles.toc} aria-label="On this page">
              <p className={styles.tocTitle}>On this page</p>
              <ul>
                {sections.map((section, i) => (
                  <li key={section.title}>
                    <a href={`#sec-${i}`} className={styles.tocLink} onClick={(e) => jump(e, `sec-${i}`)}>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {glance ? (
              <dl className={styles.glance}>
                <p className={styles.tocTitle}>At a glance</p>
                {glance.map(([label, value]) => (
                  <div key={label} className={styles.glanceRow}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </aside>

          <div className={styles.content}>
            {sections.map((section, i) => (
              <Reveal as="section" key={section.title} id={`sec-${i}`} className={styles.section} y={20}>
                <h2 className={styles.h2}>{section.title}</h2>
                {section.text ? <p className={styles.p}>{section.text}</p> : null}
                {section.list ? (
                  <ul className={styles.list}>
                    {section.list.map((item) => (
                      <li key={item} className={styles.item}>
                        <span className={styles.check} aria-hidden="true">
                          <Check size={14} />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Reveal>
            ))}

            {disclaimer ? (
              <p className={styles.disclaimer}>
                <strong>Disclaimer.</strong> {disclaimer}
              </p>
            ) : null}
          </div>
        </div>
      </article>

      {cta ? <CtaBand title={cta.title} text={cta.text} cta={cta.label} /> : null}

      {related.length > 0 ? (
        <section className={styles.related} aria-labelledby="related-title">
          <div className={styles.relatedInner}>
            <h2 id="related-title" className={styles.relatedTitle}>
              {relatedTitle}
            </h2>
            <ul className={styles.relatedGrid}>
              {related.map((item) => (
                <li key={item.to} className={styles.relatedCard}>
                  <div className={styles.relatedArt}>
                    <Art name={item.art} tone={1} />
                  </div>
                  <div className={styles.relatedInfo}>
                    <h3 className={styles.relatedName}>
                      <Link to={item.to} className={styles.relatedLink}>
                        {item.title}
                      </Link>
                    </h3>
                    <p className={styles.relatedText}>{item.text}</p>
                    <span className={styles.relatedGo} aria-hidden="true">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            <div className={styles.relatedBtn}>
              <Button variant="green" to={backTo}>
                {backLabel}
              </Button>
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
