import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import type { CSSProperties, MouseEvent } from 'react'
import { FILTERS, MILESTONES, PROFILE, PROJECTS, SKILLS } from './data'
import type { Filter, Project } from './data'
import {
  scrollToSection,
  setScrollStopped,
  useActiveSection,
  useCursor,
  useLocomotive,
  usePhotoTilt,
  useReveals,
  useScrollProgress,
} from './hooks'
import Preloader from './components/Preloader'
import Split from './components/Split'

const Background = lazy(() => import('./three/Background'))
const Keyboard = lazy(() => import('./three/Keyboard'))
const ProjectCanvas = lazy(() => import('./three/ProjectCanvas'))

const NAV_LINKS = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Milestones', '#milestones'],
  ['Contact', '#contact'],
] as const

const SECTION_IDS = ['top', 'about', 'skills', 'projects', 'milestones', 'contact']

/* ── small line icons ───────────────────────────────────────── */
function ArrowIcon() {
  return (
    <svg className="icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function GithubIcon() {
  return (
    <svg className="icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 .8a7.2 7.2 0 0 0-2.28 14.03c.36.07.49-.15.49-.34v-1.23c-2 .43-2.43-.85-2.43-.85-.33-.83-.8-1.05-.8-1.05-.66-.45.05-.44.05-.44.72.05 1.11.75 1.11.75.64 1.1 1.69.79 2.1.6.07-.47.25-.79.46-.97-1.6-.18-3.28-.8-3.28-3.56 0-.79.28-1.43.74-1.93-.07-.18-.32-.91.07-1.9 0 0 .6-.19 1.97.74a6.9 6.9 0 0 1 3.6 0c1.36-.93 1.96-.74 1.96-.74.4.99.15 1.72.08 1.9.46.5.74 1.14.74 1.93 0 2.77-1.69 3.38-3.29 3.56.26.22.48.65.48 1.32v1.96c0 .19.13.42.5.34A7.2 7.2 0 0 0 8 .8Z" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg className="icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M6 3h7v7M13 3 7 9M11 9.5V13H3V5h3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg className="icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg className="icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      {open ? (
        <path d="M4 4l12 12M16 4 4 16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      ) : (
        <path d="M3 6h14M3 10h14M3 14h9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      )}
    </svg>
  )
}

/* ── hero ───────────────────────────────────────────────────── */
function Hero() {
  const [photoOk, setPhotoOk] = useState(true)
  const photoTilt = usePhotoTilt<HTMLDivElement>()
  const go = (e: MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault()
    scrollToSection(hash)
  }

  return (
    <section className="hero" id="top">
      <div className="hero-text">
        <p className="eyebrow hero-eyebrow" data-reveal>
          <span className="status-dot" aria-hidden="true" />
          {PROFILE.role}
        </p>
        <h1>
          <Split text="Building" />{' '}
          <span className="hand hero-hand">
            Intelligent
            <svg className="hand-stroke" viewBox="0 0 240 14" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 10C54 3 132 1.5 238 6.5" />
            </svg>
          </span>
          <br />
          <Split text="products for the real world." />
        </h1>
        <p className="lede" data-reveal>
          {PROFILE.tagline}
        </p>
        <div className="cta" data-reveal>
          <a className="btn" href="#projects" onClick={(e) => go(e, '#projects')} data-magnetic>
            Explore projects
            <ArrowIcon />
          </a>
          <a className="btn ghost" href={PROFILE.github} target="_blank" rel="noreferrer" data-magnetic>
            <GithubIcon />
            GitHub
          </a>
        </div>
        <a className="scroll-cue" href="#about" onClick={(e) => go(e, '#about')} aria-label="Scroll to about section">
          <span className="scroll-cue__line" aria-hidden="true" />
          Scroll to explore
        </a>
      </div>
      <div className="photo-wrap" ref={photoTilt} data-scroll data-scroll-speed="-1.5">
        <div className="ring" />
        <div className="ring r2" />
        <div className="photo-stamp" aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <defs>
              <path id="stamp-path" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
            </defs>
            <text>
              <textPath href="#stamp-path">AI / ML ✦ FULL-STACK ✦ PRODUCT ✦</textPath>
            </text>
            <circle cx="60" cy="60" r="2.4" />
          </svg>
        </div>
        <div className="hero-photo">
          {photoOk ? (
            <img
              src={PROFILE.photo}
              alt={`${PROFILE.name} portrait`}
              width={960}
              height={1120}
              fetchPriority="high"
              onError={() => setPhotoOk(false)}
            />
          ) : (
            <div className="photo-fallback">P</div>
          )}
        </div>
        <span className="chip c1">🧠 AI / ML</span>
        <span className="chip c2">⚡ Full-Stack</span>
        <span className="chip c3">🏆 3 Hackathons</span>
      </div>
      <div className="big-name" data-scroll data-scroll-speed="2" aria-hidden="true">
        PRERNA
      </div>
    </section>
  )
}

/* ── the existing strip — untouched ─────────────────────────── */
function Marquee() {
  const row = [...SKILLS, ...SKILLS]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">
        {row.map((k, i) => (
          <span key={i}>
            {k.name} <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ── about ──────────────────────────────────────────────────── */
function About() {
  return (
    <section className="about" id="about">
      <div className="shell">
        <div className="section-head">
          <p className="eyebrow">About</p>
          <span className="section-no">01 / 05</span>
        </div>
        <div className="about-grid">
          <div className="about-title">
            <Split as="h2" text="I turn real-world problems into usable digital experiences." />
          </div>
          <div className="about-copy">
            <p className="lede" data-reveal>
              I work where AI, agriculture and accessible product design meet, learning in public and building with equal parts curiosity and care.
              From a sugarcane disease classifier to a solar-flare early-warning console, I like projects where the software has to matter.
            </p>
            <div className="stats">
              {[
                [PROJECTS.length + '+', 'Projects shipped'],
                ['3', 'Hackathon builds'],
                [String(SKILLS.length), 'Tools & skills'],
              ].map(([n, l]) => (
                <div key={l} data-reveal>
                  <b>{n}</b>
                  <span>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── toolkit ────────────────────────────────────────────────── */
function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="shell">
        <div className="section-head section-head--dark">
          <p className="eyebrow">Toolkit</p>
          <span className="section-no">02 / 05</span>
        </div>
        <div className="skills-head">
          <h2>
            <Split text="My" /> <span className="hand">Toolkit.</span>
          </h2>
          <p className="skills-note" data-reveal>
            An interactive keyboard of the tools I reach for — hover or tap a key to see where I have used it.
          </p>
        </div>
        <Suspense fallback={<div className="keyboard" />}>
          <Keyboard />
        </Suspense>
      </div>
    </section>
  )
}

/* ── projects ───────────────────────────────────────────────── */
function ProjectArtwork({ project }: { project: Project }) {
  return (
    <div className={`artwork artwork--${project.art ?? 'signal'}`} aria-hidden="true">
      <span className="artwork__grid" />
      <span className="artwork__halo" />
      <svg className="artwork__motif" viewBox="0 0 400 260" fill="none">
        {project.art === 'leaf' && (
          <>
            <path
              d="M198 232c3-54 22-100 60-138 23-23 52-38 82-44-6 60-25 110-57 141-24 23-52 36-85 41Z"
              stroke="currentColor"
              strokeWidth="1.4"
              opacity=".75"
            />
            <path d="M201 230c31-46 63-82 108-127M224 194l-4-26M247 168l22 3M266 147l-5-27M287 127l24 2M253 161l-20 20M276 140l-21 18" stroke="currentColor" strokeWidth="1.1" opacity=".5" />
            <circle cx="119" cy="184" r="3" fill="currentColor" />
            <circle cx="326" cy="70" r="3" fill="currentColor" />
          </>
        )}
        {project.art === 'signal' && (
          <>
            <path d="M70 188h260" stroke="currentColor" strokeWidth="1.2" opacity=".4" />
            {[
              [96, 64],
              [128, 92],
              [160, 76],
              [192, 118],
              [224, 88],
              [256, 148],
              [288, 122],
            ].map(([x, h]) => (
              <rect key={x} x={x} y={188 - h} width="10" height={h} rx="5" fill="currentColor" opacity=".55" />
            ))}
            <circle cx="106" cy="60" r="4" fill="currentColor" />
            <circle cx="301" cy="122" r="4" fill="currentColor" />
            <path d="M70 48c35 0 35 28 70 28s35-28 70-28 35 28 70 28 35-28 50-28" stroke="currentColor" strokeWidth="1.2" opacity=".45" />
          </>
        )}
        {project.art === 'wave' && (
          <>
            <path d="M60 130c22 0 22-52 44-52s22 104 44 104 22-104 44-104 22 104 44 104 22-104 44-104 22 52 44 52" stroke="currentColor" strokeWidth="1.6" opacity=".75" />
            <path d="M60 166c22 0 22-26 44-26s22 52 44 52 22-52 44-52 22 52 44 52 22-52 44-52 22 26 44 26" stroke="currentColor" strokeWidth="1.1" opacity=".35" />
            <circle cx="104" cy="78" r="4" fill="currentColor" />
            <circle cx="280" cy="182" r="4" fill="currentColor" />
          </>
        )}
      </svg>
      <span className="artwork__mark">{project.title.slice(0, 2).toUpperCase()}</span>
      <span className="artwork__label">{project.kicker}</span>
    </div>
  )
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: (p: Project) => void }) {
  return (
    <article className="p-card" style={{ '--accent': project.accent } as CSSProperties}>
      <button
        type="button"
        className="p-card__preview"
        onClick={() => onOpen(project)}
        aria-label={`Open ${project.title} details and 3D preview`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt ?? `${project.title} preview`}
            loading="lazy"
            decoding="async"
            style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
          />
        ) : (
          <ProjectArtwork project={project} />
        )}
        <span className="p-card__shade" />
        <span className="p-card__topline">
          <span className="p-card__category">{project.category}</span>
          <span className="p-card__index">{String(index + 1).padStart(2, '0')}</span>
        </span>
        <span className="p-card__cue">
          <i aria-hidden="true" />
          3D preview
          <ArrowIcon />
        </span>
      </button>

      <div className="p-card__body">
        <div className="p-card__meta">
          <span>{project.role}</span>
          <span aria-hidden="true">·</span>
          <span>{project.kicker.split(' · ')[0]}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="p-card__desc">{project.description}</p>
        <ul className="tags" aria-label={`${project.title} technologies`}>
          {project.tags.slice(0, 4).map((t) => (
            <li key={t}>{t}</li>
          ))}
          {project.tags.length > 4 && <li className="tag-more">+{project.tags.length - 4}</li>}
        </ul>
        <div className="p-card__links">
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" aria-label={`${project.title} source code on GitHub`}>
              <GithubIcon />
              Source
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" aria-label={`${project.title} live demo`}>
              <ExternalIcon />
              Live demo
            </a>
          )}
          <button type="button" className="p-card__more" onClick={() => onOpen(project)}>
            Case notes
            <ArrowIcon />
          </button>
        </div>
      </div>
    </article>
  )
}

function Projects({ onOpen }: { onOpen: (p: Project) => void }) {
  const [filter, setFilter] = useState<Filter>('All work')
  const visible = useMemo(
    () => (filter === 'All work' ? PROJECTS : PROJECTS.filter((p) => p.filters.includes(filter))),
    [filter],
  )

  return (
    <section className="projects" id="projects">
      <div className="shell">
        <div className="section-head">
          <p className="eyebrow">Selected work</p>
          <span className="section-no">03 / 05</span>
        </div>
        <div className="projects-head">
          <h2>
            <Split text="Projects that" /> <span className="hand">matter.</span>
          </h2>
          <p className="lede" data-reveal>
            A focused collection of AI, fintech and agri-tech builds — made to solve problems that affect real people.
          </p>
        </div>

        <div className="project-tools">
          <div className="filters" role="group" aria-label="Filter projects by focus">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={filter === f ? 'is-active' : ''}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <span className="project-count" aria-live="polite">
            {String(visible.length).padStart(2, '0')} {visible.length === 1 ? 'project' : 'projects'}
          </span>
        </div>

        <div className="project-grid">
          {visible.map((p, i) => (
            <ProjectCard key={`${filter}-${p.title}`} project={p} index={i} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 3D project preview modal ───────────────────────────────── */
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    setScrollStopped(true)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      setScrollStopped(false)
      previous?.focus()
    }
  }, [onClose])

  return (
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal__panel" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" ref={panelRef}>
        <button type="button" className="modal__close" ref={closeRef} onClick={onClose} aria-label="Close project details">
          <CloseIcon />
        </button>

        <div className="modal__visual">
          <Suspense fallback={<div className="modal__loading">Preparing 3D preview…</div>}>
            <ProjectCanvas project={project} />
          </Suspense>
          <p className="modal__hint">
            <span aria-hidden="true" />
            Move your cursor over the card to tilt it
          </p>
        </div>

        <div className="modal__body">
          <p className="eyebrow">{project.kicker}</p>
          <h3 id="project-modal-title">{project.title}</h3>
          <p className="modal__desc">{project.description}</p>

          <ul className="modal__features">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <ul className="tags" aria-label={`${project.title} technologies`}>
            {project.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>

          <dl className="modal__meta">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>{project.category}</dd>
            </div>
          </dl>

          <div className="cta">
            {project.repo && (
              <a className="btn" href={project.repo} target="_blank" rel="noreferrer">
                <GithubIcon />
                Source code
              </a>
            )}
            {project.live && (
              <a className="btn ghost" href={project.live} target="_blank" rel="noreferrer">
                <ExternalIcon />
                Live demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── milestones ─────────────────────────────────────────────── */
function Milestones() {
  return (
    <section className="milestones" id="milestones">
      <div className="shell">
        <div className="section-head">
          <p className="eyebrow">Milestones</p>
          <span className="section-no">04 / 05</span>
        </div>
        <div className="milestones-head">
          <h2>
            <Split text="Hackathons &" /> <span className="hand">recognition.</span>
          </h2>
          <p className="lede" data-reveal>
            A few moments where the work was tested, questioned and pushed further.
          </p>
        </div>
        <ol className="milestone-list">
          {MILESTONES.map((m, i) => (
            <li key={m.title} data-reveal>
              <span className="milestone-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="year">{m.year}</span>
              <h4>{m.title}</h4>
              <p>{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ── contact ────────────────────────────────────────────────── */
function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="shell">
        <div className="section-head section-head--dark">
          <p className="eyebrow">Contact</p>
          <span className="section-no">05 / 05</span>
        </div>
        <div className="contact-grid">
          <div>
            <h2>
              <Split text="Let's build" /> <span className="hand">Reality.</span>
            </h2>
            <p className="lede contact-lede" data-reveal>
              {PROFILE.tagline}
            </p>
          </div>
          <div className="contact-links">
            <div className="cta" data-reveal>
              {PROFILE.email && (
                <a className="btn" href={`mailto:${PROFILE.email}`} data-magnetic>
                  Email me
                  <ArrowIcon />
                </a>
              )}
              <a className="btn" href={PROFILE.linkedin} target="_blank" rel="noreferrer" data-magnetic>
                LinkedIn
                <ExternalIcon />
              </a>
              <a className="btn ghost" href={PROFILE.github} target="_blank" rel="noreferrer" data-magnetic>
                <GithubIcon />
                GitHub
              </a>
            </div>
            <a className="back-to-top" href="#top" onClick={(e) => { e.preventDefault(); scrollToSection('#top', 0) }}>
              Back to top
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
        <footer className="footer">
          <span>© {new Date().getFullYear()} Prerna</span>
          <span>Designed &amp; built with care</span>
        </footer>
      </div>
    </section>
  )
}

/* ── persistent profile photo in the fixed nav ─────────────── */
function Logo({ onClick }: { onClick: (e: MouseEvent<HTMLAnchorElement>) => void }) {
  return (
    <a href="#top" className="logo" onClick={onClick} aria-label="Prerna — back to top">
      <span className="logo-photo">
        <img src={PROFILE.photo} alt="" width={112} height={112} />
      </span>
      <span className="logo-name">
        Prerna<span className="logo-dot" aria-hidden="true">.</span>
      </span>
    </a>
  )
}

/* ── always-on portrait tab ─────────────────────────────────── */
function ProfileDock() {
  return (
    <a
      className="profile-dock"
      href="#top"
      onClick={(e) => {
        e.preventDefault()
        scrollToSection('#top', 0)
      }}
      aria-label="Prerna — back to top"
    >
      <span className="profile-dock__photo">
        <img src={PROFILE.photo} alt="Prerna" width={112} height={112} />
        <i className="profile-dock__status" aria-hidden="true" />
      </span>
      <span className="profile-dock__tip" aria-hidden="true">
        Prerna · Back to top
      </span>
    </a>
  )
}

/* ── navigation ─────────────────────────────────────────────── */
function Nav({ active }: { active: string }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    setScrollStopped(true)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      setScrollStopped(false)
    }
  }, [open])

  const go = (e: MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault()
    setOpen(false)
    scrollToSection(hash)
  }

  return (
    <nav className="nav" aria-label="Primary">
      <div className="nav-inner">
        <Logo onClick={(e) => go(e, '#top')} />
        <div className="nav-links">
          {NAV_LINKS.map(([label, hash]) => (
            <a
              key={hash}
              href={hash}
              className={active === hash.slice(1) ? 'is-active' : ''}
              aria-current={active === hash.slice(1) ? 'page' : undefined}
              onClick={(e) => go(e, hash)}
            >
              {label}
            </a>
          ))}
        </div>
        <a className="nav-cta" href="#contact" onClick={(e) => go(e, '#contact')}>
          Let's talk
          <ArrowIcon />
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <MenuIcon open={open} />
        </button>
      </div>

      {open && (
        <div className="mobile-menu" id="mobile-menu">
          <div className="mobile-menu__top">
            <Logo
              onClick={(e) => {
                e.preventDefault()
                setOpen(false)
                scrollToSection('#top', 0)
              }}
            />
            <span className="mobile-menu__label">Menu</span>
          </div>
          <div className="mobile-menu__links">
            {NAV_LINKS.map(([label, hash], i) => (
              <a key={hash} href={hash} onClick={(e) => go(e, hash)}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {label}
                <ArrowIcon />
              </a>
            ))}
          </div>
          <div className="mobile-menu__foot">
            <a href={PROFILE.github} target="_blank" rel="noreferrer">
              <GithubIcon />
              GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
              <ExternalIcon />
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

/* ── app ────────────────────────────────────────────────────── */
export default function App() {
  const [ready, setReady] = useState(false)
  const [selected, setSelected] = useState<Project | null>(null)
  const active = useActiveSection(SECTION_IDS)
  const progress = useScrollProgress<HTMLSpanElement>()
  const done = useCallback(() => setReady(true), [])
  useLocomotive(ready)
  useReveals(ready)
  useCursor(ready)

  useEffect(() => {
    if (!ready) return
    gsap.from('.hero-photo', { clipPath: 'inset(100% 0 0 0)', duration: 1.4, ease: 'power4.out' })
    gsap.from('.big-name', { opacity: 0, y: 60, duration: 1.2, ease: 'power3.out' })
  }, [ready])

  return (
    <>
      {!ready && <Preloader onDone={done} />}
      <Suspense fallback={null}>
        <Background />
      </Suspense>
      <a className="skip-link" href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('#projects') }}>
        Skip to content
      </a>
      <div className="cursor-ring" />
      <div className="cursor-dot" />
      <div className="scroll-progress" aria-hidden="true">
        <span ref={progress} />
      </div>
      <Nav active={active} />
      <ProfileDock />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects onOpen={setSelected} />
        <Milestones />
        <Contact />
      </main>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </>
  )
}
