'use client'

import { SOCIAL_LINKS, NAV_ITEMS } from '@/lib/data'

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-[1500px] px-6 pt-16 md:px-10">
        <div className="grid gap-10 border-b border-paper/20 pb-12 md:grid-cols-12">
          <p className="max-w-sm text-sm leading-relaxed text-paper/70 md:col-span-5">
            Building modern web experiences with care and precision. Open to internships and collaborations.
          </p>

          <ul className="space-y-2 font-mono text-xs uppercase tracking-[0.18em] md:col-span-3">
            {NAV_ITEMS.map(item => (
              <li key={item.href}>
                <button
                  onClick={() => document.getElementById(item.href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' })}
                  className="link-underline"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <ul className="space-y-2 font-mono text-xs uppercase tracking-[0.18em] md:col-span-4">
            <li>
              <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="link-underline">
                GitHub ↗
              </a>
            </li>
            <li>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={`mailto:${SOCIAL_LINKS.email}`} className="link-underline">
                Email ↗
              </a>
            </li>
            <li className="pt-4 text-paper/60">Learning: DSA & System Design</li>
          </ul>
        </div>

        <p className="select-none whitespace-nowrap pb-12 pt-6 font-display text-[clamp(4rem,19vw,19rem)] italic leading-[0.85] tracking-tight">
          Tanya Vaish
        </p>

        <div className="flex flex-col justify-between gap-2 border-t border-paper/20 py-6 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/60 sm:flex-row">
          <span>Built with Next.js, TypeScript & Framer Motion</span>
          <span>© {new Date().getFullYear()} Tanya Vaish</span>
        </div>
      </div>
    </footer>
  )
}