'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = '',
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-center justify-between border-b border-rule pb-3 font-mono text-[11px] uppercase tracking-[0.2em]">
      <span>
        ({index}) {title}
      </span>
      <span className="text-muted">Tanya Vaish — 2026</span>
    </div>
  )
}

export function Marquee({
  items,
  reverse = false,
  className = '',
}: {
  items: string[]
  reverse?: boolean
  className?: string
}) {
  const row = [...items, ...items]
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className={`inline-flex ${reverse ? 'animate-marquee-rev' : 'animate-marquee'}`}>
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="inline-flex items-center">
            <span className="px-6">{item}</span>
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}