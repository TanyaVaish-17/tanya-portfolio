'use client'

import { ExternalLink } from 'lucide-react'
import { EDUCATION, CERTIFICATIONS } from '@/lib/data'
import { Reveal, SectionLabel } from '@/components/ui/Editorial'

export default function EducationSection() {
  return (
    <section id="education" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <SectionLabel index="04" title="Background" />

        <Reveal className="mt-14">
          <h2 className="font-display text-[clamp(3rem,8vw,8rem)] leading-[0.9] tracking-tight">
            Education & <em className="text-accent">certifications</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Academic journey</p>
            <ul>
              {EDUCATION.map((edu, i) => (
                <Reveal key={edu.institution + edu.degree} delay={i * 0.06}>
                  <li className="border-t border-rule py-6">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-3xl leading-tight">{edu.degree}</h3>
                      {edu.type === 'current' && (
                        <span className="flex-shrink-0 rounded-full bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-paper">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-base">{edu.institution}</p>
                    <div className="mt-3 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-muted">
                      <span>{edu.duration}</span>
                      <span className="text-ink">{edu.score}</span>
                    </div>
                  </li>
                </Reveal>
              ))}
              <li className="border-t border-rule" />
            </ul>
          </div>

          <div>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Certifications</p>
            <ul>
              {CERTIFICATIONS.map((cert, i) => (
                <Reveal key={cert.title} delay={i * 0.05}>
                  <li className="group grid grid-cols-[1fr_auto] items-start gap-4 border-t border-rule py-5">
                    <div>
                      <h3 className="text-lg font-medium leading-snug transition-colors duration-200 group-hover:text-accent">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
                    </div>
                    <div className="flex items-center gap-3 font-mono text-xs text-muted">
                      <span>{cert.year}</span>
                      {cert.link && cert.link !== '#' && (
                        <a href={cert.link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${cert.title}`} className="text-ink hover:text-accent">
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </li>
                </Reveal>
              ))}
              <li className="border-t border-rule" />
            </ul>

            <Reveal className="mt-10 border border-ink p-6 shadow-[8px_8px_0_0_var(--accent)]">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Position of responsibility</p>
              <h3 className="mt-3 font-display text-3xl">Technical Coordinator</h3>
              <p className="mt-1 text-sm font-medium">ZenYukti Club · 2024 – Present</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Contributed to official website, organized technical seminars by prominent tech personalities, and helped build a B.Tech student community for knowledge sharing and daily technical practice.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}