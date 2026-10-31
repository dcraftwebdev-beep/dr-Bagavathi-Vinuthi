import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Scrolls to the top on page change, or to the #hash target when there is one.
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const lenis = window.__lenis
    const timer = setTimeout(() => {
      const target = hash ? document.querySelector(hash) : null
      if (target) {
        if (lenis) lenis.scrollTo(target, { offset: -16, duration: 1.1 })
        else target.scrollIntoView({ behavior: 'smooth' })
      } else if (lenis) {
        lenis.scrollTo(0, { immediate: true })
      } else {
        window.scrollTo(0, 0)
      }
    }, hash ? 250 : 0)
    return () => clearTimeout(timer)
  }, [pathname, hash])

  return null
}
