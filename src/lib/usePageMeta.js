import { useEffect } from 'react'

export default function usePageMeta(title, description) {
  // During prerender the title and description are collected for the page head.
  if (import.meta.env.SSR) globalThis.__pageMeta = { title, description }

  useEffect(() => {
    document.title = title
    const meta = document.querySelector('meta[name="description"]')
    if (meta && description) meta.setAttribute('content', description)
  }, [title, description])
}
