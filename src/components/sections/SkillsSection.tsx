'use client'

import { SKILLS_DATA } from '@/lib/data'
import { Reveal, SectionLabel } from '@/components/ui/Editorial'

const GROUPS = [
  { key: 'frontend', label: 'Frontend' },
  { key: 'languages', label: 'Languages' },
  { key: 'corecs', label: 'Core CS' },
  { key: 'tools', label: 'Tools & Cloud' },
] as const

export default function SkillsSection() {
  return (
    <section id="skills" className="pb-24 pt-8 md:pb-32">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <SectionLabel index="02" title="Skills" />

        <Reveal className="mt-14">
          <h2 className="font-display text-[clamp(3rem,8vw,8rem)] leading-[0.9] tracking-tight">
            Tools of the <em className="text-accent">trade</em>
          </h2>
        </Reveal>

        <div className="mt-16">
          {GROUPS.map((group, i) => (
            <Reveal key={group.key} delay={i * 0.05}>
              <div className="grid gap-4 border-t border-rule py-8 md:grid-cols-12">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted md:col-span-3">
                  {String(i + 1).padStart(2, '0')} — {group.label}
                </p>
                <p className="font-display text-3xl leading-snug md:col-span-9 md:text-5xl md:leading-[1.15]">
                  {SKILLS_DATA[group.key].map((skill, j, arr) => (
                    <span key={skill.name}>
                      <span className="transition-colors duration-200 hover:text-accent">{skill.name}</span>
                      {j < arr.length - 1 && <span className="mx-3 text-muted">/</span>}
                    </span>
                  ))}
                </p>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-rule" />
        </div>
      </div>
    </section>
  )
}