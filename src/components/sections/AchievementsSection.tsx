'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { ACHIEVEMENTS, STATS } from '@/lib/data'
import { Reveal, SectionLabel } from '@/components/ui/Editorial'

function AnimatedCounter({ value, suffix = '', decimals = 0 }: { value: number; suffix?: string; decimals?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    const steps = 60
    const increment = value / steps
    let current = 0
    let step = 0
    const timer = setInterval(() => {
      step++
      current += increment
      if (step >= steps) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(parseFloat(current.toFixed(decimals)))
      }
    }, 2000 / steps)
    return () => clearInterval(timer)
  }, [isInView, value, decimals])

  return (
    <span ref={ref}>
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}
      {suffix}
    </span>
  )
}

const PLATFORMS = ['LeetCode', 'CodeChef', 'Coding Ninjas']

export default function AchievementsSection() {
  return (
    <section id="achievements" className="bg-ink py-24 text-paper md:py-32" style={{ '--rule': 'rgba(242,237,227,0.22)', '--muted': 'rgba(242,237,227,0.62)' } as React.CSSProperties}>
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="flex items-center justify-between border-b border-rule pb-3 font-mono text-[11px] uppercase tracking-[0.2em]">
          <span>(05) Milestones</span>
          <span className="text-muted">Tanya Vaish — 2026</span>
        </div>

        <Reveal className="mt-14">
          <h2 className="font-display text-[clamp(3rem,8vw,8rem)] leading-[0.9] tracking-tight">
            Achievements & <em className="text-accent">recognition</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 border-l border-t border-rule lg:grid-cols-4">
          {STATS.map(stat => (
            <div key={stat.label} className="border-b border-r border-rule p-6 md:p-8">
              <div className="font-display text-6xl leading-none md:text-8xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} decimals={stat.value % 1 !== 0 ? 2 : 0} />
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{stat.label}</p>
            </div>
          ))}
        </div>

        <ul className="mt-20">
          {ACHIEVEMENTS.map((achievement, i) => (
            <Reveal key={achievement.title} delay={0.03 * (i % 4)}>
              <li className="grid gap-3 border-t border-rule py-7 md:grid-cols-12 md:gap-8">
                <span className="font-mono text-xs uppercase tracking-widest text-muted md:col-span-2">
                  {achievement.year ?? '—'}
                </span>
                <h3 className="font-display text-3xl leading-tight md:col-span-5 md:text-4xl">{achievement.title}</h3>
                <p className="text-sm leading-relaxed text-muted md:col-span-5">{achievement.description}</p>
              </li>
            </Reveal>
          ))}
          <li className="border-t border-rule" />
        </ul>

        <Reveal className="mt-14 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Consistently solving algorithmic problems across platforms to sharpen problem-solving skills and prepare for technical interviews.
          </p>
          <div className="flex flex-wrap gap-2">
            {PLATFORMS.map(platform => (
              <span key={platform} className="rounded-full border border-paper px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest">
                {platform}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}