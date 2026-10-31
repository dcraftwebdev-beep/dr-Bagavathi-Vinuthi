import PageHeader from '../../components/PageHeader/PageHeader.jsx'
import CtaBand from '../../components/CtaBand/CtaBand.jsx'
import ConditionsSection from '../Home/Components/Conditions/Conditions.jsx'
import WhyChoose from '../Home/Components/WhyChoose/WhyChoose.jsx'
import usePageMeta from '../../lib/usePageMeta.js'

export default function Conditions() {
  usePageMeta(
    'Conditions We Treat | Dr. M. Bagavathi Vinuthi',
    'Frequent urination, urinary leakage, recurrent UTIs and kidney stones: symptoms, causes and care options.',
  )

  return (
    <>
      <PageHeader
        label="Conditions we treat"
        title="Understanding your symptoms is the first step."
        text="Learn what common urinary symptoms can mean, how they are assessed and what treatment can look like."
        image={{
          src: '/images/banner-conditions-2000.webp',
          srcSet: '/images/banner-conditions-800.webp 800w, /images/banner-conditions-1000.webp 1000w, /images/banner-conditions-2000.webp 2000w',
          width: 2000,
          height: 750,
          alt: 'Couple looking concerned while thinking about urinary health',
        }}
      />
      <ConditionsSection showHead={false} />
      <WhyChoose />
      <div style={{ height: 'var(--section-y)' }} />
      <CtaBand
        title="Concerned about a symptom?"
        text="Professional evaluation can help you understand what is happening and what to do next."
      />
    </>
  )
}
