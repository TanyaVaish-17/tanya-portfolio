'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function LoadingScreen() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return Math.min(100, prev + Math.floor(Math.random() * 12) + 6)
      })
    }, 100)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[9999] flex flex-col justify-between bg-ink p-6 text-paper md:p-10"
    >
      <div className="font-mono text-[11px] uppercase tracking-[0.2em]">Portfolio — 2026</div>
      <div className="overflow-hidden">
        <motion.h1
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(4rem,16vw,14rem)] italic leading-[0.9]"
        >
          Tanya Vaish
        </motion.h1>
      </div>
      <div className="flex items-end justify-between font-mono text-[11px] uppercase tracking-[0.2em]">
        <span>Frontend / Full-Stack</span>
        <span className="font-display text-6xl not-italic">{count}</span>
      </div>
    </motion.div>
  )
}