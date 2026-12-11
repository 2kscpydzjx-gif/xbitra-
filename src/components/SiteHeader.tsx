import { ArrowRight, Menu, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { navigation } from '../content'

export function Brand() {
  return (
    <a className="brand inline-flex items-center gap-2" href="#uvod" aria-label="Xbitra – úvod">
      <span className="brand-mark" aria-hidden="true" />
      <span>Xbitra</span>
    </a>
  )
}

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  return (
    <header
      className="site-header"
      onKeyDown={event => {
        if (event.key === 'Escape' && isOpen) {
          setIsOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <div className="shell header-inner flex items-center justify-between">
        <Brand />
        <nav id="hlavni-menu" className="main-nav" aria-label="Hlavní navigace" data-open={isOpen}>
          {navigation.map(item => (
            <a key={item.href} href={item.href} onClick={() => setIsOpen(false)}>{item.label}</a>
          ))}
          <a className="button button-primary mobile-cta" href="#plany" onClick={() => setIsOpen(false)}>
            Začít nyní <ArrowRight aria-hidden="true" />
          </a>
        </nav>
        <a className="button button-primary header-cta" href="#plany">
          Začít nyní <ArrowRight aria-hidden="true" />
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-label={isOpen ? 'Zavřít menu' : 'Otevřít menu'}
          aria-controls="hlavni-menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}
