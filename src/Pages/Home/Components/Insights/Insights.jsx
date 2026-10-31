import { Link } from 'react-router-dom'
import Art from '../../../../components/Art/Art.jsx'
import Button from '../../../../components/Button/Button.jsx'
import Reveal from '../../../../components/Reveal/Reveal.jsx'
import SectionLabel from '../../../../components/SectionLabel/SectionLabel.jsx'
import { insights } from '../../../../data/site.js'
import styles from './Insights.module.css'

export default function Insights({ showAll = true, showHead = true }) {
  return (
    <section id="insights" className={styles.section} aria-labelledby="insights-title">
      <div className={styles.container}>
        {showHead ? (
          <div className={styles.head}>
            <SectionLabel>{insights.label}</SectionLabel>
            <Reveal as="h2" id="insights-title" className={styles.heading}>
              {insights.title}
            </Reveal>
            <Reveal as="p" delay={0.1} className={styles.intro}>
              {insights.text}
            </Reveal>
          </div>
        ) : (
          <h2 id="insights-title" className="srOnly">
            {insights.title}
          </h2>
        )}

        <ul className={styles.panel}>
          {insights.items.map((item, i) => {
            const feature = i % 2 === 1
            return (
              <Reveal as="li" key={item.title} delay={i * 0.1} className={styles.cell}>
                <article className={`${styles.card} ${feature ? styles.feature : ''}`}>
                  <div className={styles.image}>
                    <Art name={item.art} tone={i} />
                  </div>
                  <div className={styles.info}>
                    <p className={styles.tag}>{item.tag}</p>
                    <h3 className={styles.title}>
                      <Link to={`/articles/${item.slug}`} className={styles.titleLink}>
                        {item.title}
                      </Link>
                    </h3>
                    <p className={styles.text}>{item.text}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </ul>

        {showAll ? (
          <Reveal className={styles.more}>
            <Button variant="green" to="/articles">
              View all Articles
            </Button>
          </Reveal>
        ) : null}
      </div>
    </section>
  )
}
