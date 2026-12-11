import type { CSSProperties } from 'react'

const values = [67, 70, 66, 60, 63, 57, 61, 55, 50, 52, 45, 49, 53, 46, 38, 41, 34, 39, 32, 34, 26, 30, 21, 24, 17, 23, 13, 16, 8, 12, 7, 4]

export function MarketChart({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`market-chart ${className}`}>
      {values.slice(1).map((close, index) => {
        const open = values[index]
        const style = {
          '--top': `${Math.min(open, close)}%`,
          '--height': `${Math.abs(open - close) + 2}%`,
        } as CSSProperties

        return <span key={index} className={close > open ? 'candle is-down' : 'candle'} style={style} />
      })}
    </div>
  )
}
