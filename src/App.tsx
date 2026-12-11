import {
  ChartNoAxesCombined, ChevronDown, GraduationCap, Instagram, Layers, Linkedin, Youtube,
} from 'lucide-react'
import { useRef } from 'react'
import { faqs, highlights, navigation, Students } from './content'
import { ApplicationButton, ApplicationDialog } from './components/ApplicationDialog'
import { About, Learning, Mentor, References, SectionHeading } from './components/Learning'
import { Plans } from './components/Plans'
import { Brand, SiteHeader } from './components/SiteHeader'
import { useScrollReveal } from './useScrollReveal'

function Hero({ onApplicationOpen }: { onApplicationOpen: () => void }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <picture className="hero-image">
        <source
          media="(max-width: 767px)"
          srcSet="./media/trading-desk-mobile-600.webp 600w, ./media/trading-desk-mobile-1010.webp 1010w"
          sizes="100vw"
          width="1010"
          height="680"
        />
        <img
          src="./media/trading-desk-1536.webp"
          srcSet="./media/trading-desk-1000.webp 1000w, ./media/trading-desk-1536.webp 1536w"
          sizes="(max-width: 1023px) 100vw, (max-width: 1670px) 92vw, 1536px"
          alt=""
          width="1536"
          height="700"
          fetchPriority="high"
        />
      </picture>
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="hero-label">Online škola tradingu <ChartNoAxesCombined aria-hidden="true" /></p>
          <h1 id="hero-title">
            <span className="hero-title-line">Naučte se obchodovat</span>{' '}
            <span className="hero-title-line hero-title-accent">s jistotou</span>
          </h1>
          <p className="hero-description">Online škola tradingu Xbitra vám pomůže pochopit trhy, strategii i řízení rizika — krok za krokem, prakticky a srozumitelně.</p>
          <div className="hero-buttons flex flex-wrap items-center gap-4">
            <ApplicationButton onOpen={onApplicationOpen} />
            <a className="button button-outline" href="#kurzy">Zjistit více</a>
          </div>
          <ul className="hero-perks flex flex-wrap gap-x-6 gap-y-3">
            <li><GraduationCap aria-hidden="true" /> Praktické lekce</li>
            <li><Students aria-hidden="true" /> Podpora komunity</li>
            <li><Layers aria-hidden="true" /> <span>Strategie pro začátečníky<br />i pokročilé</span></li>
          </ul>
        </div>
      </div>
    </section>
  )
}

function Highlights() {
  return (
    <ul className="surface highlights highlights-grid grid grid-cols-2 lg:grid-cols-4" aria-label="Přednosti výuky" aria-describedby="preview-note" data-reveal="">
      {highlights.map(({ icon: Icon, title, detail }) => (
        <li key={title}>
          <Icon aria-hidden="true" />
          <div><strong>{title}</strong><p>{detail}</p></div>
        </li>
      ))}
    </ul>
  )
}

function Faq() {
  return (
    <section className="section faq grid gap-5 md:grid-cols-[1fr_2fr]" id="faq" aria-labelledby="faq-title">
      <div className="faq-heading">
        <SectionHeading id="faq-title">Často kladené otázky</SectionHeading>
      </div>
      <div className="faq-list">
        {faqs.map(({ question, answer }) => (
          <details className="surface faq-item" key={question} name="faq" data-reveal="">
            <summary>{question}<ChevronDown aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid grid grid-cols-2 gap-7 md:grid-cols-[1.35fr_1fr_1fr_1fr]" data-reveal="">
        <div>
          <Brand />
          <p>Online škola tradingu</p>
        </div>
        <nav aria-label="Rychlé odkazy">
          <h2>Rychlé odkazy</h2>
          {navigation.slice(0, 3).map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <nav aria-label="Informace">
          <h2>Informace</h2>
          {navigation.slice(3).map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
          <span>Kontakt</span>
        </nav>
        <div>
          <h2>Sledujte nás</h2>
          <ul className="footer-socials" aria-label="Sociální sítě">
            <li aria-label="YouTube"><Youtube aria-hidden="true" /></li>
            <li aria-label="Instagram"><Instagram aria-hidden="true" /></li>
            <li aria-label="LinkedIn"><Linkedin aria-hidden="true" /></li>
          </ul>
        </div>
      </div>
      <div className="shell">
        <p className="preview-note" id="preview-note">Náhled webu. Statistiky, reference, ceny a portfolio jsou ukázkové. Portrét je ilustrační.</p>
      </div>
    </footer>
  )
}

export function App() {
  const page = useScrollReveal()
  const application = useRef<HTMLDialogElement>(null)
  const openApplication = () => application.current?.showModal()

  return (
    <div id="uvod" ref={page}>
      <a className="skip-link" href="#obsah">Přeskočit na obsah</a>
      <SiteHeader />
      <main id="obsah">
        <Hero onApplicationOpen={openApplication} />
        <div className="shell content">
          <Highlights />
          <Learning />
          <Mentor />
          <About />
          <References />
          <Plans />
          <Faq />
          <section className="surface final-cta" aria-labelledby="cta-title" data-reveal="">
            <div>
              <h2 id="cta-title">Začněte svou trading cestu <span>ještě dnes</span></h2>
              <p>Získejte přístup ke studijním materiálům, praktickým strategiím a podpoře mentora.</p>
            </div>
            <ApplicationButton onOpen={openApplication} />
          </section>
        </div>
      </main>
      <Footer />
      <ApplicationDialog dialog={application} />
    </div>
  )
}
