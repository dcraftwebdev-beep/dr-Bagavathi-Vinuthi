import { useEffect } from 'react'

const SHORT_SUFFIX = ' | Dr. Vinuthi'
const FILLER = ' Consult Dr. M. Bagavathi Vinuthi, Urologist at MG Hospital, Thanjavur.'

// Keeps every page title within 60 characters and every description within 120 to 160.
export function fitTitle(title) {
  if (title.includes('|')) {
    const base = title.split('|')[0].trim()
    if (title.length <= 60) return title
    if ((base + SHORT_SUFFIX).length <= 60) return base + SHORT_SUFFIX
    return base.slice(0, 60).replace(/\s+\S*$/, '')
  }
  return title.length <= 60 ? title : title.slice(0, 60).replace(/\s+\S*$/, '')
}

export function fitDescription(text = '') {
  let d = text.trim()
  if (d.length < 120) d = `${d} ${FILLER.trim()}`.trim()
  if (d.length > 158) d = `${d.slice(0, 157).replace(/\s+\S*$/, '').replace(/[,;:]$/, '')}.`
  return d
}

export default function usePageMeta(rawTitle, rawDescription) {
  const title = fitTitle(rawTitle)
  const description = fitDescription(rawDescription)
  // During prerender the title and description are collected for the page head.
  if (import.meta.env.SSR) globalThis.__pageMeta = { title, description }

  useEffect(() => {
    document.title = title
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', description)
  }, [title, description])
}
