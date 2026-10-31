import { useEffect } from 'react'

// Smooth wheel scrolling is only useful with a mouse, so touch devices never download or run it.
export default function useLenis() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    if (window.matchMedia('(pointer: coarse)').matches) return undefined

    let frame = 0
    let lenis = null
    let cancelled = false

    const start = () =>
      import('lenis').then(({ default: Lenis }) => {
        if (cancelled) return
        lenis = new Lenis({
          duration: 1.1,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 0.9,
        })
        window.__lenis = lenis
        frame = requestAnimationFrame(function raf(time) {
          lenis.raf(time)
          frame = requestAnimationFrame(raf)
        })
      })

    const idle = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 1))
    const handle = idle(start)

    return () => {
      cancelled = true
      if (window.cancelIdleCallback) window.cancelIdleCallback(handle)
      cancelAnimationFrame(frame)
      lenis?.destroy()
      window.__lenis = null
    }
  }, [])
}
