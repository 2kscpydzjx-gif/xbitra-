import { useEffect, useRef, useState } from 'react'
import { highlights } from '../content'

const wholeNumber = new Intl.NumberFormat('cs-CZ', { maximumFractionDigits: 0 })
const decimal = new Intl.NumberFormat('cs-CZ', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const countDuration = 1500

export function Highlights() {
  const list = useRef<HTMLUListElement>(null)
  const [progress, setProgress] = useState(1)

  useEffect(() => {
    const element = list.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!element || motion.matches || !('IntersectionObserver' in window)) return

    let frame: number | undefined
    let start: number | undefined
    const visibilityThreshold = 0.25
    const observer = new IntersectionObserver(entries => {
      if (motion.matches || !entries.some(entry => entry.intersectionRatio >= visibilityThreshold)) return
      observer.disconnect()
      frame = window.requestAnimationFrame(tick)
    }, { threshold: visibilityThreshold })

    function tick(now: number) {
      start ??= now
      const elapsed = Math.min((now - start) / countDuration, 1)
      setProgress(1 - (1 - elapsed) ** 2)
      if (elapsed < 1) frame = window.requestAnimationFrame(tick)
    }

    function stop() {
      observer.disconnect()
      if (frame !== undefined) window.cancelAnimationFrame(frame)
    }

    function onMotionChange(event: MediaQueryListEvent) {
      if (!event.matches) return
      stop()
      setProgress(1)
    }

    setProgress(0)
    observer.observe(element)
    motion.addEventListener('change', onMotionChange)
    return () => {
      stop()
      motion.removeEventListener('change', onMotionChange)
    }
  }, [])

  return (
    <ul ref={list} className="surface highlights highlights-grid grid grid-cols-2 lg:grid-cols-4" aria-label="Přednosti výuky" aria-describedby="preview-note" data-reveal="">
      {highlights.map(({ icon: Icon, count, title, detail }) => {
        const format = Number.isInteger(count?.value) ? wholeNumber : decimal
        const final = count ? format.format(count.value) + count.suffix : title
        return (
          <li key={detail}>
            <Icon aria-hidden="true" />
            <div>
              <strong>
                {count ? (
                  <>
                    <span className="sr-only">{final}</span>
                    <span className="stat-counter" aria-hidden="true" data-final={final}>
                      <span>{format.format(count.value * progress) + count.suffix}</span>
                    </span>
                  </>
                ) : final}
              </strong>
              <p>{detail}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
