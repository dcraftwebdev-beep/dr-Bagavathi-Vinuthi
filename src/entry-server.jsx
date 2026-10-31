import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import { articleDetails, conditionDetails, serviceDetails } from './data/details.js'

export const routes = [
  '/',
  '/about',
  '/services',
  ...Object.keys(serviceDetails).map((slug) => `/services/${slug}`),
  '/conditions',
  ...conditionDetails.map((c) => `/conditions/${c.slug}`),
  '/articles',
  ...articleDetails.map((a) => `/articles/${a.slug}`),
  '/contact',
]

export function render(url) {
  globalThis.__pageMeta = null
  const html = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
  return { html, meta: globalThis.__pageMeta }
}
