import { useEffect } from 'react'

/** Fades in every `.reveal` element as it scrolls into view. */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/** Returns window scroll Y, updated on animation frames. */
export function useScrollY(onChange: (y: number) => void) {
  useEffect(() => {
    let raf = 0
    const tick = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => onChange(window.scrollY))
    }
    tick()
    window.addEventListener('scroll', tick, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', tick)
    }
  }, [onChange])
}
