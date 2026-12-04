'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, FileText, X } from 'lucide-react'
import { TYPING_STRINGS, SOCIAL_LINKS, SKILLS_DATA } from '@/lib/data'
import { Marquee } from '@/components/ui/Editorial'

function ResumeModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[999] flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-ink/80" />
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex w-full max-w-3xl flex-col overflow-hidden border border-ink bg-paper shadow-[10px_10px_0_0_var(--accent)]"
        style={{ maxHeight: '90vh' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex flex-shrink-0 items-center justify-between border-b border-ink px-5 py-3">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
            <FileText size={14} />
            TANYA_VAISH_RESUME.pdf
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/resume.pdf"
              download="TANYA_VAISH_RESUME.pdf"
              className="flex items-center gap-1.5 bg-ink px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-paper transition-colors hover:bg-accent"
              onClick={e => e.stopPropagation()}
            >
              <Download size={12} />
              Download
            </a>
            <button onClick={onClose} aria-label="Close preview">
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="flex-1 bg-white" style={{ minHeight: '75vh' }}>
          <iframe src="/resume.pdf" className="h-full w-full" style={{ minHeight: '75vh', border: 'none' }} title="Tanya Vaish Resume" />
        </div>
      </motion.div>
    </motion.div>
  )
}

function RoleRotator() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIndex(i => (i + 1) % TYPING_STRINGS.length), 2400)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative h-9 overflow-hidden font-display text-3xl italic md:text-4xl">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 top-0 whitespace-nowrap"
        >
          {TYPING_STRINGS[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}

export default function HeroSection() {
  const [showResume, setShowResume] = useState(false)
  const mx = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 20 })
  const xA = useTransform(sx, [-1, 1], [-26, 26])
  const xB = useTransform(sx, [-1, 1], [30, -30])

  useEffect(() => {
    const onMove = (e: MouseEvent) => mx.set((e.clientX / window.innerWidth) * 2 - 1)
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [mx])

  const marqueeItems = [
    ...SKILLS_DATA.frontend.map(s => s.name),
    ...SKILLS_DATA.languages.map(s => s.name),
    ...SKILLS_DATA.tools.map(s => s.name),
  ]

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="mx-auto flex min-h-screen max-w-[1500px] flex-col justify-between px-6 pb-10 pt-28 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-3 font-mono text-[11px] uppercase tracking-[0.2em]">
          <span>Portfolio / 2026</span>
          <span className="hidden sm:inline">Ghaziabad, India</span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Open to internships
          </span>
        </div>

        <div className="relative py-10">
          <h1 className="font-display text-[clamp(5rem,19vw,18rem)] leading-[0.8] tracking-[-0.03em]">
            <motion.span style={{ x: xA }} className="block">
              Tanya
            </motion.span>
            <motion.span style={{ x: xB }} className="block italic text-accent">
              Vaish<span className="text-ink">.</span>
            </motion.span>
          </h1>

          <div className="absolute bottom-6 right-0 hidden h-40 w-40 md:block lg:h-48 lg:w-48">
            <svg viewBox="0 0 200 200" className="h-full w-full animate-spin-slow">
              <defs>
                <path id="badge-circle" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
              </defs>
              <text className="fill-ink font-mono text-[13px] uppercase">
                <textPath href="#badge-circle" textLength="495" lengthAdjust="spacing">
                  Open to internships • Open to internships •
                </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-paper">
                <ArrowDown size={22} />
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 border-t border-rule pt-6 md:grid-cols-12">
          <p className="max-w-md text-base leading-relaxed md:col-span-5 md:text-lg">
            B.Tech Computer Science student at KIET, Ghaziabad, designing and building web products with React,
            Next.js and AI. One commit at a time.
          </p>

          <div className="md:col-span-3">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Currently</p>
            <RoleRotator />
          </div>

          <div className="flex flex-wrap items-start gap-x-6 gap-y-3 font-mono text-xs uppercase tracking-[0.18em] md:col-span-4 md:justify-end">
            <button onClick={() => setShowResume(true)} data-cursor="Open" className="link-underline flex items-center gap-1.5">
              Resume <ArrowUpRight size={14} />
            </button>
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="link-underline flex items-center gap-1.5">
              GitHub <ArrowUpRight size={14} />
            </a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline flex items-center gap-1.5">
              LinkedIn <ArrowUpRight size={14} />
            </a>
            <a href={`mailto:${SOCIAL_LINKS.email}`} className="link-underline flex items-center gap-1.5">
              Email <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>

      <Marquee
        items={marqueeItems}
        className="border-y border-ink bg-ink py-4 font-display text-3xl italic text-paper md:text-4xl"
      />

      <AnimatePresence>{showResume && <ResumeModal onClose={() => setShowResume(false)} />}</AnimatePresence>
    </section>
  )
}