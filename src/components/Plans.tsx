import { ArrowRight, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { plans, type Plan } from '../content'
import { CheckList, SectionHeading } from './Learning'

function enrollmentUrl(): string | undefined {
  const value = import.meta.env.VITE_ENROLLMENT_URL
  if (!value) return

  try {
    const url = new URL(value)
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href
  } catch {
    return undefined
  }
}

export function Plans() {
  const [selectedPlan, setSelectedPlan] = useState<Plan>()
  const dialog = useRef<HTMLDialogElement>(null)
  const signupUrl = enrollmentUrl()

  return (
    <section className="section" id="plany" aria-labelledby="plany-title" aria-describedby="preview-note">
      <SectionHeading id="plany-title">Vyberte si svůj plán</SectionHeading>
      <p className="section-intro">Získejte přístup ke znalostem, nástrojům a podpoře, která vás posune vpřed.</p>
      <div className="plan-grid grid gap-5 md:grid-cols-3">
        {plans.map(plan => (
          <article className={`surface plan-card${plan.featured ? ' plan-featured' : ''}`} key={plan.id} data-reveal="">
            {plan.featured && <span className="plan-badge">Doporučujeme</span>}
            <div className="plan-heading">
              <plan.icon aria-hidden="true" />
              <div>
                <h3>{plan.title}</h3>
                <p>{plan.description}</p>
              </div>
            </div>
            <CheckList items={plan.features} />
            <div className="plan-bottom">
              <p className="plan-price">{plan.price}</p>
              <button
                className={`button ${plan.featured ? 'button-primary' : 'button-outline'}`}
                type="button"
                aria-haspopup="dialog"
                onClick={() => {
                  flushSync(() => setSelectedPlan(plan))
                  dialog.current?.showModal()
                }}
              >
                Získat plán {plan.title} <ArrowRight aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="surface signup-dialog"
        aria-labelledby="signup-title"
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        <div className="dialog-content">
          <form method="dialog" className="dialog-close-form">
            <button type="submit" className="dialog-close" aria-label="Zavřít"><X aria-hidden="true" /></button>
          </form>
          <h2 id="signup-title">Plán {selectedPlan?.title}</h2>
          {selectedPlan && <CheckList items={selectedPlan.features} />}
          <p>
            {signupUrl
              ? 'Aktuální cenu a podmínky najdete v registraci.'
              : 'Registrace zatím není otevřena. Podmínky potvrdíme před jejím spuštěním.'}
          </p>
          {signupUrl && <a className="button button-primary" href={signupUrl}>Přejít k registraci <ArrowRight aria-hidden="true" /></a>}
        </div>
      </dialog>
    </section>
  )
}
