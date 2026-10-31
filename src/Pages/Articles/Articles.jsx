import PageHeader from '../../components/PageHeader/PageHeader.jsx'
import CtaBand from '../../components/CtaBand/CtaBand.jsx'
import Insights from '../Home/Components/Insights/Insights.jsx'
import usePageMeta from '../../lib/usePageMeta.js'
import { insights } from '../../data/site.js'

export default function Articles() {
  usePageMeta('Urology Insights | Dr. M. Bagavathi Vinuthi', insights.text)

  return (
    <>
      <PageHeader label="Urology insights" title="Understanding Your Urinary Health" text={insights.text}
        image={{
          src: '/images/banner-articles-2000.webp',
          srcSet: '/images/banner-articles-1000.webp 1000w, /images/banner-articles-2000.webp 1672w',
          width: 1672,
          height: 941,
          alt: 'Smiling couple standing together beside a kidney and bladder illustration',
        }}
      />
      <Insights showHead={false} showAll={false} />
      <CtaBand title="Have a question about your symptoms?" text="Our team can help you decide the right next step." />
    </>
  )
}
