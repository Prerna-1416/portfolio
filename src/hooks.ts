import { useEffect, useState } from 'react'
import gsap from 'gsap'
import LocomotiveScroll from 'locomotive-scroll'

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

let locomotive: LocomotiveScroll | null = null
let scrollLocks = 0

/** Locomotive Scroll v5: smooth scroll + data-scroll-speed parallax. */
export function useLocomotive(enabled: boolean) {
  useEffect(() => {
    if (!enabled || reducedMotion()) return
    const loco = new LocomotiveScroll({
      lenisOptions: { lerp: 0.085, smoothWheel: true },
    })
    locomotive = loco
    return () => {
      if (locomotive === loco) locomotive = null
      loco.destroy()
    }
  }, [enabled])
}

/** Anchor scrolling that works with Locomotive Scroll, with a native fallback. */
export function scrollToSection(selector: string, offset = -86) {
  const el = document.querySelector<HTMLElement>(selector)
  if (!el) return
  if (locomotive) {
    locomotive.scrollTo(el, { offset, duration: 1.15 })
  } else {
    el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' })
  }
}

/** Pause/resume smooth scrolling while a menu or dialog is open. Reference-counted. */
export function setScrollStopped(stopped: boolean) {
  if (stopped) {
    scrollLocks += 1
    locomotive?.stop()
  } else {
    scrollLocks = Math.max(0, scrollLocks - 1)
    if (scrollLocks === 0) locomotive?.start()
  }
  document.documentElement.classList.toggle('is-scroll-locked', scrollLocks > 0)
}

/**
 * Reveals [data-reveal] and split [data-split] elements as they enter the viewport.
 * IntersectionObserver keeps content reliable even when filters change page height.
 */
export function useReveals(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal], [data-split]')
    if (!('IntersectionObserver' in window) || reducedMotion()) {
      targets.forEach((el) => el.classList.add('is-inview'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-inview')
          io.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
    )
    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [enabled])
}

/** Highlights the section currently crossing the middle of the viewport. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
    if (!elements.length) return
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: [0, 0.2, 0.5, 0.8, 1] },
    )
    elements.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])

  return active
}

/** Dot + ring cursor and magnetic [data-magnetic] elements (fine pointers only). */
export function useCursor(enabled: boolean) {
  useEffect(() => {
    if (!enabled || reducedMotion() || !window.matchMedia('(pointer: fine)').matches) return
    const dot = document.querySelector<HTMLElement>('.cursor-dot')
    const ring = document.querySelector<HTMLElement>('.cursor-ring')
    if (!dot || !ring) return
    document.body.classList.add('has-cursor')
    const dx = gsap.quickTo(dot, 'x', { duration: 0.1 })
    const dy = gsap.quickTo(dot, 'y', { duration: 0.1 })
    const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' })
    const ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' })
    const move = (e: PointerEvent) => {
      dx(e.clientX)
      dy(e.clientY)
      rx(e.clientX)
      ry(e.clientY)
      const t = e.target as HTMLElement
      ring.classList.toggle('big', !!t.closest('a,button,[data-magnetic],canvas'))
    }
    window.addEventListener('pointermove', move)

    const cleanups: (() => void)[] = []
    document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
      const mx = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' })
      const my = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' })
      const m = (e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        const cx = r.left + r.width / 2
        const cy = r.top + r.height / 2
        mx(Math.max(-8, Math.min(8, (e.clientX - cx) * 0.25)))
        my(Math.max(-8, Math.min(8, (e.clientY - cy) * 0.25)))
      }
      const l = () => {
        mx(0)
        my(0)
      }
      el.addEventListener('pointermove', m)
      el.addEventListener('pointerleave', l)
      cleanups.push(() => {
        el.removeEventListener('pointermove', m)
        el.removeEventListener('pointerleave', l)
      })
    })
    return () => {
      window.removeEventListener('pointermove', move)
      cleanups.forEach((c) => c())
      document.body.classList.remove('has-cursor')
    }
  }, [enabled])
}
