import { ArrowRight, X } from 'lucide-react'
import { useRef, useState, type FormEvent, type RefObject } from 'react'

const fields = [
  { name: 'lastName', label: 'Příjmení', type: 'text', autoComplete: 'family-name', maxLength: 100 },
  { name: 'firstName', label: 'Jméno', type: 'text', autoComplete: 'given-name', maxLength: 100 },
  { name: 'age', label: 'Věk', type: 'number', inputMode: 'numeric', min: 1, max: 130 },
  { name: 'phone', label: 'Telefonní číslo', type: 'tel', autoComplete: 'tel', maxLength: 32 },
  { name: 'email', label: 'E-mailová adresa', type: 'email', autoComplete: 'email', maxLength: 254 },
] as const

type Field = (typeof fields)[number]['name']
type Errors = Partial<Record<Field, string>>

function getApplicationEndpoint() {
  try {
    const url = new URL(import.meta.env.VITE_APPLICATION_ENDPOINT ?? '')
    if (url.protocol === 'https:') return url.href
  } catch {
    return undefined
  }
}

function getError(name: Field, input: HTMLInputElement) {
  const value = input.value.trim()
  if (name === 'lastName' && !value) return 'Zadejte příjmení.'
  if (name === 'firstName' && !value) return 'Zadejte jméno.'
  if (name === 'age' && !input.validity.valid) return 'Zadejte věk jako celé číslo od 1 do 130.'
  if (name === 'phone' && (!/^\+?[\d\s().-]+$/.test(value) || !/^\d{7,15}$/.test(value.replace(/\D/g, '')))) {
    return 'Zadejte platné telefonní číslo, například +420 123 456 789.'
  }
  if (name === 'email' && !input.validity.valid) return 'Zadejte platnou e-mailovou adresu.'
}

export function ApplicationButton({ onOpen }: { onOpen: () => void }) {
  return (
    <button className="button button-primary" type="button" aria-haspopup="dialog" aria-controls="application-dialog" onClick={onOpen}>
      Podat přihlášku <ArrowRight aria-hidden="true" />
    </button>
  )
}

export function ApplicationDialog({ dialog }: { dialog: RefObject<HTMLDialogElement | null> }) {
  const form = useRef<HTMLFormElement>(null)
  const request = useRef<AbortController | null>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'checked' | 'sending' | 'sent' | 'error'>('idle')
  const endpoint = getApplicationEndpoint()

  function reset() {
    request.current?.abort()
    request.current = null
    form.current?.reset()
    setErrors({})
    setStatus('idle')
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (request.current || status === 'sent') return

    const elements = event.currentTarget.elements
    const nextErrors: Errors = {}
    let firstInvalid: HTMLInputElement | undefined

    for (const { name } of fields) {
      const input = elements.namedItem(name) as HTMLInputElement
      const error = getError(name, input)
      if (error) {
        nextErrors[name] = error
        firstInvalid ??= input
      }
    }

    setErrors(nextErrors)
    if (firstInvalid) {
      setStatus('idle')
      firstInvalid.focus()
      return
    }

    if (!endpoint) {
      setStatus('checked')
      return
    }

    const payload = Object.fromEntries(fields.map(({ name }) => {
      const value = (elements.namedItem(name) as HTMLInputElement).value.trim()
      return [name, name === 'age' ? Number(value) : value]
    }))
    const controller = new AbortController()
    request.current = controller
    setStatus('sending')
    const timeout = window.setTimeout(() => controller.abort(), 12000)

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload),
        headers: { 'Content-Type': 'application/json' },
        credentials: 'omit',
        redirect: 'error',
        referrerPolicy: 'no-referrer',
        signal: controller.signal,
      })
      if (request.current !== controller) return
      if (response.ok) {
        form.current?.reset()
        setStatus('sent')
      } else {
        setStatus('error')
      }
    } catch {
      if (request.current === controller) setStatus('error')
    } finally {
      window.clearTimeout(timeout)
      if (request.current === controller) request.current = null
    }
  }

  return (
    <dialog
      ref={dialog}
      id="application-dialog"
      className="surface signup-dialog application-dialog"
      aria-labelledby="application-title"
      aria-describedby="application-description"
      onClose={reset}
    >
      <div className="dialog-content">
        <button type="button" className="dialog-close application-close" aria-label="Zavřít" onClick={() => dialog.current?.close()}>
          <X aria-hidden="true" />
        </button>
        <h2 id="application-title">Přihláška do kurzu Xbitra</h2>
        <p id="application-description">
          {endpoint ? 'Vyplňte kontaktní údaje, abychom se vám mohli ozvat ohledně kurzu.' : 'Formulář si můžete vyzkoušet. Přihlášky zatím nepřijímáme.'}
        </p>
        <form className="application-form" ref={form} method="dialog" noValidate onSubmit={submit}>
          <fieldset className="application-fields" disabled={status === 'sending' || status === 'sent'}>
            {fields.map(({ name, label, ...attributes }) => {
              const id = `application-${name}`
              return (
                <div className={`application-field${name === 'email' ? ' application-field-wide' : ''}`} key={name}>
                  <label htmlFor={id}>{label}</label>
                  <input
                    {...attributes}
                    id={id}
                    name={name}
                    required
                    aria-invalid={errors[name] ? true : undefined}
                    aria-describedby={errors[name] ? `${id}-error` : undefined}
                    onChange={() => {
                      if (errors[name]) setErrors(previous => ({ ...previous, [name]: undefined }))
                      if (status === 'checked' || status === 'error') setStatus('idle')
                    }}
                  />
                  {errors[name] && <span className="application-error" id={`${id}-error`}>{errors[name]}</span>}
                </div>
              )
            })}
          </fieldset>
          <button className="button button-primary" type="submit" disabled={status === 'sending' || status === 'sent'}>
            {status === 'sending' ? 'Odesílám…' : endpoint ? 'Odeslat přihlášku' : 'Zkontrolovat údaje'}
            <ArrowRight aria-hidden="true" />
          </button>
          <div className={`application-status${status === 'error' ? ' application-error' : ''}`} role="status">
            {status === 'checked' && 'Údaje jsou vyplněné správně.'}
            {status === 'sent' && 'Přihláška byla odeslána.'}
            {status === 'error' && 'Přihlášku se nepodařilo odeslat. Zkuste to prosím znovu.'}
          </div>
        </form>
      </div>
    </dialog>
  )
}
