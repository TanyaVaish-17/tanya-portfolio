'use client'

import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState(false)
  const [label, setLabel] = useState('')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let mouseX = 0
    let mouseY = 0
    let x = 0
    let y = 0
    let frame = 0

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      setVisible(true)
    }

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const labelled = target.closest('[data-cursor]') as HTMLElement | null
      setLabel(labelled?.dataset.cursor ?? '')
      setHover(!!target.closest('a, button, input, textarea, [role="button"]'))
    }

    const tick = () => {
      x += (mouseX - x) * 0.2
      y += (mouseY - y) * 0.2
      if (ref.current) {
        ref.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      }
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', handleMove)
    window.addEventListener('mouseover', handleOver)
    frame = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseover', handleOver)
      cancelAnimationFrame(frame)
    }
  }, [])

  const size = label ? 84 : hover ? 44 : 14

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[120] hidden items-center justify-center rounded-full bg-white font-mono text-[11px] uppercase tracking-widest text-black mix-blend-difference md:flex"
      style={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        transition: 'width 0.3s ease, height 0.3s ease, opacity 0.3s ease',
      }}
    >
      {label}
    </div>
  )
}