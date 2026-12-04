'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { SOCIAL_LINKS } from '@/lib/data'
import { Reveal, SectionLabel } from '@/components/ui/Editorial'

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault()
    setSending(true)
    await new Promise(res => setTimeout(res, 1800))
    setSending(false)
    setSubmitted(true)
    setFormState({ name: '', email: '', subject: '', message: '' })
  }

  const CONTACTS = [
    { label: 'Email', value: SOCIAL_LINKS.email, href: `mailto:${SOCIAL_LINKS.email}` },
    { label: 'GitHub', value: 'TanyaVaish-17', href: SOCIAL_LINKS.github },
    { label: 'LinkedIn', value: 'tanya-vaish07', href: SOCIAL_LINKS.linkedin },
    { label: 'Phone', value: SOCIAL_LINKS.phone, href: `tel:${SOCIAL_LINKS.phone}` },
    { label: 'Location', value: 'Ghaziabad, UP, India', href: '' },
  ]

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <SectionLabel index="06" title="Contact" />

        <Reveal className="mt-14">
          <h2 className="font-display text-[clamp(3.5rem,11vw,11rem)] leading-[0.88] tracking-tight">
            Let’s build something <em className="text-accent">good</em> together.
          </h2>
        </Reveal>

        <Reveal className="mt-10">
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            data-cursor="Write"
            className="link-underline inline-block break-all font-display text-[clamp(1.5rem,4vw,3.5rem)]"
          >
            {SOCIAL_LINKS.email}
          </a>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
            Actively seeking frontend developer internships and full-stack roles. Response time: within 24 hours.
          </p>
        </Reveal>

        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ul>
              {CONTACTS.map(contact => {
                const content = (
                  <>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{contact.label}</span>
                    <span className="flex items-center gap-2 text-base">
                      {contact.value}
                      {contact.href && <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
                    </span>
                  </>
                )
                return (
                  <li key={contact.label} className="border-t border-rule">
                    {contact.href ? (
                      <a
                        href={contact.href}
                        target={contact.href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-4 py-4 transition-colors duration-200 hover:text-accent"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center justify-between gap-4 py-4">{content}</div>
                    )}
                  </li>
                )
              })}
              <li className="border-t border-rule" />
            </ul>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-10">
                <h3 className="font-display text-5xl">Message sent.</h3>
                <p className="mt-4 text-muted">Thanks for reaching out. I’ll get back to you within 24 hours.</p>
                <button onClick={() => setSubmitted(false)} className="link-underline mt-8 font-mono text-xs uppercase tracking-[0.18em]">
                  Send another message
                </button>
              </motion.div>
            ) : (
              <div className="space-y-8">
                <div className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <label className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Name</label>
                    <input name="name" value={formState.name} onChange={handleChange} placeholder="Your name" className="field" />
                  </div>
                  <div>
                    <label className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Email</label>
                    <input name="email" type="email" value={formState.email} onChange={handleChange} placeholder="your@email.com" className="field" />
                  </div>
                </div>

                <div>
                  <label className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Subject</label>
                  <input name="subject" value={formState.subject} onChange={handleChange} placeholder="Internship opportunity / Collaboration / Just saying hi" className="field" />
                </div>

                <div>
                  <label className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Message</label>
                  <textarea name="message" value={formState.message} onChange={handleChange} rows={4} placeholder="Hi Tanya, I’d love to discuss..." className="field resize-none" />
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={sending || !formState.name || !formState.email || !formState.message}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 text-sm font-medium text-paper transition-colors duration-300 hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {sending ? 'Sending...' : 'Send message'}
                  {!sending && <ArrowUpRight size={16} />}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}