import PageHeader from '../../components/PageHeader/PageHeader.jsx'
import CtaBand from '../../components/CtaBand/CtaBand.jsx'
import Insights from '../Home/Components/Insights/Insights.jsx'
import usePageMeta from '../../lib/usePageMeta.js'
import { insights } from '../../data/site.js'
import styles from './Articles.module.css'

export default function Articles() {
  usePageMeta('Urology Insights | Dr. M. Bagavathi Vinuthi', insights.text)

  return (
    <>
      <PageHeader label="Urology insights" title="Understanding Your Urinary Health" text={insights.text}
        image={{
          src: '/images/banner-articles-2000.webp',
          srcSet: '/images/banner-articles-800.webp 800w, /images/banner-articles-1000.webp 1000w, /images/banner-articles-2000.webp 1672w',
          width: 1672,
          height: 941,
          alt: 'Smiling couple standing together beside a kidney and bladder illustration',
        }}
      />
      <Insights showHead={false} showAll={false} />
      <section className={styles.note} aria-labelledby="how-title">
        <h2 id="how-title" className={styles.noteTitle}>How to use these articles</h2>
        <p>
          Each article explains a common urinary concern in plain language: what causes it, which symptoms matter, what simple
          steps may help and when it is time to see a doctor. They are written to help you prepare for a consultation, not to
          replace one.
        </p>
        <p>
          If you notice blood in the urine, fever with flank pain, or you cannot pass urine, seek medical attention promptly
          instead of waiting. For symptoms that keep returning, a personalised evaluation with Dr. M. Bagavathi Vinuthi at MG
          Hospital, Thanjavur can find the cause and guide treatment.
        </p>
      </section>
      <CtaBand title="Have a question about your symptoms?" text="Our team can help you decide the right next step." />
    </>
  )
}
