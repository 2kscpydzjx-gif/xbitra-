import type { ReactNode } from 'react'
import { ArrowRight, Check, CircleCheck, Quote } from 'lucide-react'
import { benefits, steps, topics } from '../content'
import { MarketChart } from './MarketChart'

export function SectionHeading({ children, id }: { children: ReactNode; id?: string }) {
  return <h2 className="section-heading" id={id}>{children}</h2>
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list">
      {items.map(item => <li key={item}><Check aria-hidden="true" />{item}</li>)}
    </ul>
  )
}

export function Learning() {
  return (
    <>
      <section className="section" id="kurzy" aria-labelledby="kurzy-title">
        <SectionHeading id="kurzy-title">Co získáte v kurzu</SectionHeading>
        <div className="topic-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map(({ icon: Icon, title, detail }) => (
            <article className="surface topic-card" key={title}>
              <Icon className="topic-icon" aria-hidden="true" />
              <h3>{title}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section" aria-labelledby="vyuka-title">
        <SectionHeading id="vyuka-title">Jak probíhá výuka</SectionHeading>
        <ol className="step-grid grid gap-5 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, detail }, index) => (
            <li className="step" key={title}>
              <Icon className="step-icon" aria-hidden="true" />
              <div>
                <h3>{index + 1}. {title}</h3>
                <p>{detail}</p>
              </div>
              {index < steps.length - 1 && <ArrowRight className="step-arrow" aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}

export function Mentor() {
  return (
    <section className="section surface mentor" id="mentor" aria-labelledby="mentor-title">
      <figure className="mentor-photo">
        <img
          src={`${import.meta.env.BASE_URL}media/mentor-illustration.webp`}
          alt="Ilustrační portrét u obchodních monitorů"
          width="850"
          height="567"
          loading="lazy"
          decoding="async"
        />
        <figcaption>Ilustrační fotografie</figcaption>
      </figure>
      <div className="mentor-copy">
        <h2 id="mentor-title">Seznamte se s mentorem</h2>
        <p>Mentoring propojuje teorii s praxí. Nad konkrétními příklady si projdete obchodní plán, řízení rizika i to, jak zpětně vyhodnotit vlastní rozhodnutí.</p>
        <ul className="mentor-list">
          {['Rozbor konkrétních obchodních situací', 'Prostor pro otázky k probírané látce', 'Důraz na praxi a disciplínu'].map(item => (
            <li key={item}><CircleCheck aria-hidden="true" />{item}</li>
          ))}
        </ul>
        <p className="content-note">Profil mentora doplníme po schválení.</p>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section className="section about grid items-center gap-6 md:grid-cols-2" id="o-nas" aria-labelledby="o-nas-title">
      <div>
        <SectionHeading id="o-nas-title">Proč právě Xbitra</SectionHeading>
        <CheckList items={benefits} />
      </div>
      <div className="market-art">
        <div className="market-screen" aria-hidden="true">
          <MarketChart />
          <div className="market-sidebar">
            <strong>Přehled trhů</strong>
            <span><i className="coin bitcoin">₿</i> Bitcoin</span>
            <span><i className="coin ether">Ξ</i> Ethereum</span>
            <span><i className="coin index">↗</i> Indexy</span>
          </div>
        </div>
        <span className="market-label">Ilustrační graf</span>
      </div>
    </section>
  )
}

export function References() {
  return (
    <section className="section" id="reference" aria-labelledby="reference-title">
      <SectionHeading id="reference-title">Co říkají naši studenti</SectionHeading>
      <div className="surface reference-card flex items-center gap-4">
        <Quote aria-hidden="true" />
        <p>Reference studentů zveřejníme po získání jejich souhlasu.</p>
      </div>
    </section>
  )
}
