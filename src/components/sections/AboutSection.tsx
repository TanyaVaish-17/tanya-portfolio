'use client'

import { Reveal, SectionLabel } from '@/components/ui/Editorial'

const TRAITS = [
  { title: 'Fast Learner', desc: 'Adapt quickly to new technologies and frameworks' },
  { title: 'Design-Aware', desc: 'Obsessed with clean UX and pixel-perfect interfaces' },
  { title: 'Problem Solver', desc: 'Break complex problems into elegant solutions' },
  { title: 'Builder Mindset', desc: 'Ship fast, iterate faster, always improving' },
]

const JOURNEY = [
  { year: '2024', title: 'Started B.Tech CSE', desc: 'Began exploring programming, DSA and web development' },
  { year: '2025', title: 'Built Real Projects', desc: 'Developed AI legal assistant, golf platform and portfolio projects' },
  { year: '2026', title: 'Leadership Programs', desc: 'Selected for Harvard Aspire Leaders and McKinsey Forward' },
  { year: 'Future', title: 'Startup Vision', desc: 'Building technology that solves real-world problems at scale' },
]

const INTERESTS = ['React', 'Full Stack', 'AI Integration', 'AWS', 'Startups']

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <SectionLabel index="01" title="About" />

        <Reveal className="mt-14 max-w-5xl">
          <p className="font-display text-[clamp(2rem,4.6vw,4.5rem)] leading-[1.08] tracking-tight">
            I’m a Computer Science student passionate about building products that combine{' '}
            <em className="text-accent">technology, design and real-world impact.</em> My journey started with web
            development and has grown into full-stack applications, AI integration and startup innovation.
          </p>
        </Reveal>

        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">How I work</p>
            <ul>
              {TRAITS.map((trait, i) => (
                <Reveal key={trait.title} delay={i * 0.06}>
                  <li className="grid grid-cols-[3rem_1fr] border-t border-rule py-5">
                    <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="font-display text-3xl">{trait.title}</h3>
                      <p className="mt-1 text-sm text-muted">{trait.desc}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
              <li className="border-t border-rule" />
            </ul>
          </div>

          <div className="lg:col-span-7">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Journey</p>
            <ul>
              {JOURNEY.map((item, i) => (
                <Reveal key={item.year} delay={i * 0.06}>
                  <li className="grid gap-2 border-t border-rule py-5 sm:grid-cols-[8rem_1fr]">
                    <span className="font-mono text-sm text-accent">{item.year}</span>
                    <div>
                      <h3 className="font-display text-3xl">{item.title}</h3>
                      <p className="mt-1 max-w-lg text-sm text-muted">{item.desc}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
              <li className="border-t border-rule" />
            </ul>

            <div className="mt-8 flex flex-wrap gap-2">
              {INTERESTS.map(tag => (
                <span
                  key={tag}
                  className="rounded-full border border-ink px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest transition-colors duration-300 hover:bg-ink hover:text-paper"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}