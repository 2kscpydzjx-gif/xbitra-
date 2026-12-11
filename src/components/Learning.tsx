import type { ReactNode } from 'react'
import { ArrowRight, Check, CircleCheck, Quote, Star, UserRound } from 'lucide-react'
import { benefits, reviewSamples, steps, topics } from '../content'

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
          src="./media/mentor-illustration.webp"
          alt="Ilustrační portrét u obchodních monitorů"
          width="960"
          height="640"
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
      <figure className="market-art">
        <img
          src="./media/market-panel.webp"
          alt=""
          width="1280"
          height="568"
          loading="lazy"
          decoding="async"
        />
        <figcaption>Ilustrační graf se vzorovými údaji</figcaption>
      </figure>
    </section>
  )
}

export function References() {
  return (
    <section className="section" id="reference" aria-labelledby="reference-title" aria-describedby="reference-note">
      <SectionHeading id="reference-title">Co říkají naši studenti</SectionHeading>
      <p className="sample-note" id="reference-note">Ukázkové reference z návrhu · čekají na ověření</p>
      <div className="grid gap-5 md:grid-cols-3">
        {reviewSamples.map(({ name, quote }) => (
          <figure className="surface reference-card" key={name}>
            <Quote className="reference-quote" aria-hidden="true" />
            <blockquote><p>„{quote}“</p></blockquote>
            <figcaption>
              <span className="reference-avatar" aria-hidden="true"><UserRound /></span>
              <span className="reference-name">{name}</span>
              <span className="reference-rating" role="img" aria-label="Ukázkové hodnocení 5 z 5">
                {[1, 2, 3, 4, 5].map(star => <Star key={star} aria-hidden="true" />)}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
