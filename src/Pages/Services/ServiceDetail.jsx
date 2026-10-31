import { useParams } from 'react-router-dom'
import DetailLayout from '../../components/DetailLayout/DetailLayout.jsx'
import usePageMeta from '../../lib/usePageMeta.js'
import { serviceDetails, serviceDisclaimer } from '../../data/details.js'
import { specialties } from '../../data/site.js'
import NotFound from '../NotFound/NotFound.jsx'

export default function ServiceDetail() {
  const { slug } = useParams()
  const index = specialties.items.findIndex((item) => item.id === slug)
  const item = specialties.items[index]
  const detail = serviceDetails[slug]
  usePageMeta(item ? `${item.title} | Dr. M. Bagavathi Vinuthi` : 'Page not found', detail?.lead)

  if (!item || !detail) return <NotFound />

  const related = [1, 2].map((step) => specialties.items[(index + step) % specialties.items.length])

  return (
    <DetailLayout
      backTo="/services"
      backLabel="Back to Specialties"
      title={item.title}
      lead={detail.lead}
      art={item.art}
      sections={detail.sections}
      disclaimer={serviceDisclaimer}
      cta={{
        title: 'Not sure if this applies to you?',
        text: 'Describe your symptoms and our team will help you understand whether this care approach is appropriate.',
        label: 'Book an Appointment',
      }}
      relatedTitle="More services"
      related={related.map((r) => ({ to: `/services/${r.id}`, title: r.title, text: r.text, art: r.art }))}
    />
  )
}
