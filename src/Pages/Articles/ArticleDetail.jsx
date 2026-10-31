import { useParams } from 'react-router-dom'
import DetailLayout from '../../components/DetailLayout/DetailLayout.jsx'
import usePageMeta from '../../lib/usePageMeta.js'
import { articleDetails, serviceDisclaimer } from '../../data/details.js'
import NotFound from '../NotFound/NotFound.jsx'

const wordCount = (article) =>
  [article.lead, ...article.sections.flatMap((s) => [s.title, s.text ?? '', ...(s.list ?? [])])]
    .join(' ')
    .split(/\s+/).length

export default function ArticleDetail() {
  const { slug } = useParams()
  const index = articleDetails.findIndex((a) => a.slug === slug)
  const article = articleDetails[index]
  usePageMeta(article ? `${article.title} | Dr. M. Bagavathi Vinuthi` : 'Page not found', article?.lead)

  if (!article) return <NotFound />

  const minutes = Math.max(2, Math.round(wordCount(article) / 200))
  const related = [1, 2].map((step) => articleDetails[(index + step) % articleDetails.length])

  return (
    <DetailLayout
      backTo="/articles"
      backLabel="Back to Articles"
      tag={article.tag}
      title={article.title}
      lead={article.lead}
      meta={`${minutes} min read`}
      art={article.art}
      sections={article.sections}
      disclaimer={serviceDisclaimer}
      cta={{
        title: 'Have symptoms that concern you?',
        text: 'Professional evaluation can help you understand your symptoms and available treatment options.',
        label: 'Book an Appointment',
      }}
      relatedTitle="More articles"
      related={related.map((r) => ({ to: `/articles/${r.slug}`, title: r.title, text: r.lead, art: r.art }))}
    />
  )
}
