import { useParams } from 'react-router-dom'
import DetailLayout from '../../components/DetailLayout/DetailLayout.jsx'
import usePageMeta from '../../lib/usePageMeta.js'
import { conditionDetails, serviceDisclaimer } from '../../data/details.js'
import NotFound from '../NotFound/NotFound.jsx'

export default function ConditionDetail() {
  const { slug } = useParams()
  const index = conditionDetails.findIndex((c) => c.slug === slug)
  const item = conditionDetails[index]
  usePageMeta(item ? `${item.title} | Dr. M. Bagavathi Vinuthi` : 'Page not found', item?.lead)

  if (!item) return <NotFound />

  const related = [1, 2].map((step) => conditionDetails[(index + step) % conditionDetails.length])

  return (
    <DetailLayout
      backTo="/conditions"
      backLabel="Back to Conditions"
      title={item.title}
      lead={item.lead}
      art={item.art}
      sections={item.sections}
      glance={item.glance}
      disclaimer={serviceDisclaimer}
      cta={{
        title: 'See if this approach is right for you',
        text: 'Share your symptoms and our team will help you take the next step.',
        label: 'Book an Appointment',
      }}
      relatedTitle="Other conditions"
      related={related.map((r) => ({ to: `/conditions/${r.slug}`, title: r.title, text: r.lead, art: r.art }))}
    />
  )
}
