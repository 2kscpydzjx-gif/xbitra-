import { useEffect, useRef } from 'react'

export function useScrollReveal() {
  const page = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!page.current || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const pending = Array.from(page.current.querySelectorAll('[data-reveal]')).filter(
      element => element.getBoundingClientRect().top >= window.innerHeight,
    )

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue

        target.classList.remove('reveal-pending')
        if (!target.matches(':focus-within, :target')) target.classList.add('reveal-enter')
        observer.unobserve(target)
      }
    })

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
