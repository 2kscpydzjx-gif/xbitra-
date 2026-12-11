import { useEffect, useRef } from 'react'

export function useScrollReveal() {
  const page = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!page.current || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const pending = Array.from(page.current.querySelectorAll('[data-reveal]')).filter(
      element => element.getBoundingClientRect().top >= window.innerHeight,
    )

    const revealThreshold = 0.1
    const observer = new IntersectionObserver(entries => {
      for (const { target, intersectionRatio } of entries) {
        if (intersectionRatio < revealThreshold) continue

        target.classList.remove('reveal-pending')
        if (!target.matches(':focus-within, :target')) target.classList.add('reveal-enter')
        observer.unobserve(target)
      }
    }, { rootMargin: '0px 0px -24px', threshold: revealThreshold })

    for (const element of pending) {
      element.classList.add('reveal-pending')
      observer.observe(element)
    }

    return () => {
      observer.disconnect()
      for (const element of pending) element.classList.remove('reveal-pending', 'reveal-enter')
    }
  }, [])

  return page
}
