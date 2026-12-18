import { useRef, useState, type FormEvent } from 'react'
import { SectionHeading } from '../components/SectionHeading'
import { contact } from '../data/contact'
import { useReveal } from '../hooks/useReveal'

type Status = 'idle' | 'sending' | 'success' | 'error'

const field =
  'bg-surface/70 border-line text-fg placeholder:text-muted focus:border-accent w-full rounded-xl border px-4 py-3 text-base transition-colors focus:outline-none focus-visible:outline-none'

export function Contact() {
  const root = useRef<HTMLElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  useReveal(root)

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('company')) return // honeypot – bots fill hidden fields

    const name = String(data.get('name') ?? '')
    const email = String(data.get('email') ?? '')
    const message = String(data.get('message') ?? '')

    if (!contact.formspreeId) {
      // No backend configured → open the visitor's mail client.
      const subject = encodeURIComponent(`Portfolio message from ${name}`)
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`)
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
      setStatus('success')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${contact.formspreeId}`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
      ref={root}
      aria-labelledby="contact-title"
      className="relative flex min-h-svh items-end py-28 lg:items-center"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact"
          title="Let’s build something together"
          className="text-center [&>p]:mx-auto"
        />
        <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="glass self-start rounded-3xl p-6 sm:p-8" data-reveal>
            <p className="text-muted mb-6 leading-relaxed">
              Have a project, role or idea in mind? Send a message or reach out directly.
            </p>
            <a
              href={`mailto:${contact.email}`}
              className="text-accent mb-6 block text-lg font-semibold break-all underline-offset-4 hover:underline"
            >
              {contact.email}
            </a>
            <ul className="flex flex-wrap gap-3">
              {contact.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-line hover:border-accent hover:text-accent inline-block rounded-full border px-5 py-2 text-sm font-medium transition-colors"
                  >
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form
            onSubmit={onSubmit}
            className="glass space-y-5 rounded-3xl p-6 sm:p-8"
            data-reveal
            data-delay="0.1"
          >
            {/* Honeypot */}
            <div aria-hidden="true" className="absolute left-[-9999px]">
              <label>
                Company
                <input type="text" name="company" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                className={field}
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className={field}
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className={`${field} resize-y`}
                placeholder="Tell me about your project…"
              />
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="bg-accent text-on-accent rounded-full px-8 py-3 font-semibold transition-transform hover:scale-105 disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
              <p role="status" aria-live="polite" className="text-sm">
                {status === 'success' && (
                  <span className="text-accent">
                    {contact.formspreeId
                      ? 'Thanks! Your message was sent.'
                      : 'Opening your email app…'}
                  </span>
                )}
                {status === 'error' && (
                  <span className="text-red-500">
                    Something went wrong. Please email me directly.
                  </span>
                )}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
