'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { NAV_ITEMS } from '@/lib/data'

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const ids = NAV_ITEMS.map(item => item.href.replace('#', ''))
    const onScroll = () => {
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    document.getElementById(href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 text-white mix-blend-difference">
        <div className="flex items-center justify-between px-6 py-5 font-mono text-[11px] uppercase tracking-[0.18em] md:px-10">
          <button onClick={() => go('#home')} className="font-medium">
            Tanya Vaish
          </button>

          <nav className="hidden items-center gap-6 lg:flex">
            {NAV_ITEMS.map(item => {
              const isActive = active === item.href.replace('#', '')
              return (
                <button
                  key={item.href}
                  onClick={() => go(item.href)}
                  className={`link-underline transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}
                >
                  {isActive ? '● ' : ''}
                  {item.label}
                </button>
              )
            })}
          </nav>

          <div className="flex items-center gap-5">
            <button onClick={() => go('#contact')} className="link-underline hidden md:inline">
              Say hello ↗
            </button>
            <button onClick={() => setOpen(prev => !prev)} className="lg:hidden" aria-label="Toggle menu">
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-paper px-6"
          >
            {NAV_ITEMS.map((item, i) => (
              <button
                key={item.href}
                onClick={() => go(item.href)}
                className="flex items-baseline gap-4 border-b border-rule py-3 text-left"
              >
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-display text-5xl">{item.label}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}