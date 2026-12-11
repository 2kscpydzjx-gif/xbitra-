import { ArrowRight, ChartNoAxesCombined, ChevronDown, GraduationCap, Layers, UsersRound } from 'lucide-react'
import { faqs, highlights, navigation } from './content'
import { About, Learning, Mentor, References, SectionHeading } from './components/Learning'
import { Plans } from './components/Plans'
import { Brand, SiteHeader } from './components/SiteHeader'

function Hero() {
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
          sizes="(max-width: 1536px) 100vw, 1536px"
          alt=""
          width="1536"
          height="700"
          fetchPriority="high"
        />
      </picture>
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="hero-label">Online škola tradingu <ChartNoAxesCombined aria-hidden="true" /></p>
          <h1 id="hero-title">Naučte se obchodovat <span>s jistotou</span></h1>
          <p className="hero-description">Online škola tradingu Xbitra vám pomůže pochopit trhy, strategie i řízení rizika krok za krokem, prakticky a srozumitelně.</p>
          <div className="hero-buttons flex flex-wrap items-center gap-4">
            <a className="button button-primary" href="#plany">Získat přístup <ArrowRight aria-hidden="true" /></a>
            <a className="button button-outline" href="#kurzy">Zjistit více</a>
          </div>
          <ul className="hero-perks flex flex-wrap gap-x-6 gap-y-3">
            <li><GraduationCap aria-hidden="true" /> Praktické lekce</li>
            <li><UsersRound aria-hidden="true" /> Podpora komunity</li>
            <li><Layers aria-hidden="true" /> Pro různé úrovně zkušeností</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

function Highlights() {
  return (
    <div className="highlights">
      <ul className="surface highlights-grid grid grid-cols-2 lg:grid-cols-4" aria-label="Přednosti výuky" aria-describedby="highlights-note">
        {highlights.map(({ icon: Icon, title, detail }) => (
          <li key={title}>
            <Icon aria-hidden="true" />
            <div><strong>{title}</strong><p>{detail}</p></div>
          </li>
        ))}
      </ul>
      <p className="sample-note" id="highlights-note">Ukázkové údaje z návrhu · čekají na ověření</p>
    </div>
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
          <details className="surface faq-item" key={question} name="faq">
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
      <div className="shell footer-grid grid gap-7 sm:grid-cols-3">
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
          <a href="#plany">Studijní plány</a>
        </nav>
      </div>
    </footer>
  )
}

export function App() {
  return (
    <div id="uvod">
      <a className="skip-link" href="#obsah">Přeskočit na obsah</a>
      <SiteHeader />
      <main id="obsah">
        <Hero />
        <div className="shell content">
          <Highlights />
          <Learning />
          <Mentor />
          <About />
          <References />
          <Plans />
          <Faq />
          <section className="surface final-cta" aria-labelledby="cta-title">
            <div>
              <h2 id="cta-title">Začněte s tradingem <span>ještě dnes</span></h2>
              <p>Vyberte si plán a seznamte se s tématy, která vás v kurzu čekají.</p>
            </div>
            <a className="button button-primary" href="#plany">Vybrat plán <ArrowRight aria-hidden="true" /></a>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
