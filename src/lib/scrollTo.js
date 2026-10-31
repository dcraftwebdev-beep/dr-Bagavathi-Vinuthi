export function scrollToHash(hash, offset = 0) {
  const target = hash === '#top' ? 0 : document.querySelector(hash)
  if (target === null) return
  const lenis = window.__lenis
  if (lenis) {
    lenis.scrollTo(target, { offset, duration: 1.2 })
  } else if (target === 0) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } else {
    target.scrollIntoView({ behavior: 'smooth' })
  }
}
