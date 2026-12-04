'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import { PROJECTS, SOCIAL_LINKS } from '@/lib/data'

const pad = (n: number) => String(n).padStart(2, '0')

export default function ProjectsSection() {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index))
        })
      },
      { rootMargin: '-45% 0px -45% 0px' }
    )
    refs.current.forEach(el => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const theme = PROJECTS[active].theme

  const style = {
    backgroundColor: theme.bg,
    color: theme.ink,
    transition: 'background-color 700ms ease, color 700ms ease',
    '--bgc': theme.bg,
    '--ink': theme.ink,
    '--accent': theme.accent,
    '--muted': `color-mix(in srgb, ${theme.ink} 70%, transparent)`,
    '--rule': `color-mix(in srgb, ${theme.ink} 24%, transparent)`,
  } as React.CSSProperties

  return (
    <section id="projects" style={style}>
      <div className="mx-auto max-w-[1500px] px-6 pb-24 pt-24 md:px-10 md:pt-32">
        <div className="flex items-center justify-between border-b border-rule pb-3 font-mono text-[11px] uppercase tracking-[0.2em]">
          <span>(03) Selected Work</span>
          <span style={{ color: 'var(--muted)' }}>
            {pad(active + 1)} / {pad(PROJECTS.length)}
          </span>
        </div>

        <h2 className="mt-14 font-display text-[clamp(3.5rem,11vw,11rem)] leading-[0.88] tracking-tight">
          Selected <em style={{ color: 'var(--accent)' }}>work</em>
          <sup className="ml-3 align-top font-mono text-base tracking-normal md:text-xl">({pad(PROJECTS.length)})</sup>
        </h2>

        <div className="mt-20">
          {PROJECTS.map((project, i) => (
            <article
              key={project.id}
              ref={el => {
                refs.current[i] = el
              }}
              data-index={i}
              className="grid gap-10 border-t border-rule py-16 lg:grid-cols-12 lg:gap-16 lg:py-24"
            >
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-28">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>
                    {pad(i + 1)} / {pad(PROJECTS.length)} — {project.tag}
                  </p>

                  <h3 className="mt-6 break-words font-display text-[clamp(3rem,6.2vw,6.5rem)] leading-[0.92] tracking-tight">
                    {project.title}
                  </h3>

                  <p className="mt-6 max-w-md text-base leading-relaxed md:text-lg" style={{ color: 'var(--muted)' }}>
                    {project.description}
                  </p>

                  <ul className="mt-8 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-wider">
                    {project.techStack.map((tech, j) => (
                      <li key={tech}>
                        {tech}
                        {j < project.techStack.length - 1 && <span className="ml-3" style={{ color: 'var(--accent)' }}>/</span>}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-10 flex flex-wrap gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="Visit"
                        className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-transform duration-300 hover:-translate-y-0.5"
                        style={{ background: 'var(--accent)', color: 'var(--bgc)' }}
                      >
                        Live site <ArrowUpRight size={16} />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-current px-6 py-3 text-sm font-medium transition-transform duration-300 hover:-translate-y-0.5"
                      >
                        <Github size={16} /> Source
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-10 lg:col-span-7">
                {project.images.map((src, j) => (
                  <motion.figure
                    key={src}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="overflow-hidden rounded-md border border-rule bg-white shadow-[10px_10px_0_0_var(--accent)]">
                      <img src={src} alt={`${project.title} screenshot ${j + 1}`} loading="lazy" className="block w-full" />
                    </div>
                    <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>
                      Fig. {pad(j + 1)} — {project.title}
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
            </article>
          ))}
          <div className="border-t border-rule" />
        </div>

        <div className="mt-10 flex justify-end">
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em]"
          >
            More on GitHub <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}