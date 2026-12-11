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
          src="./media/mentor-illustration-960.webp"
          srcSet="./media/mentor-illustration-640.webp 640w, ./media/mentor-illustration-960.webp 960w, ./media/mentor-illustration-1536.webp 1536w"
          sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1440px) 40vw, 580px"
          alt="Ilustrační portrét u obchodních monitorů"
          width="1536"
          height="1024"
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
    <section className="section about" id="o-nas" aria-labelledby="o-nas-title">
      <div className="about-copy">
        <SectionHeading id="o-nas-title">Proč právě Xbitra</SectionHeading>
        <CheckList items={benefits} />
      </div>
      <figure className="market-art">
        <picture>
          <source
            media="(max-width: 899px)"
            srcSet="./media/market-panel-mobile-850.webp 850w, ./media/market-panel-mobile-1380.webp 1380w"
            sizes="(max-width: 652px) calc(100vw - 2rem), 620px"
            width="1380"
            height="624"
          />
          <img
            src="./media/market-panel-2172.webp"
            srcSet="./media/market-panel-1200.webp 1200w, ./media/market-panel-2172.webp 2172w"
            sizes="(max-width: 1442px) 91.5vw, 1320px"
            alt=""
            width="2172"
            height="624"
            loading="lazy"
            decoding="async"
          />
        </picture>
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
