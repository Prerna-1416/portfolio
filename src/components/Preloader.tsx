import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { reducedMotion } from '../hooks'

export default function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const [pct, setPct] = useState(0)

  useEffect(() => {
    if (reducedMotion()) {
      onDone()
      return
    }
    const state = { v: 0 }
    const loaded = new Promise<void>((r) =>
      document.readyState === 'complete' ? r() : window.addEventListener('load', () => r(), { once: true }),
    )
    const ready = Promise.all([document.fonts.ready, loaded])
    let done = false
    const tween = gsap.to(state, { v: 90, duration: 1.6, ease: 'power2.out', onUpdate: () => setPct(Math.round(state.v)) })
    const finish = () => {
      if (done) return
      done = true
      tween.kill()
      gsap.to(state, {
        v: 100,
        duration: 0.5,
        onUpdate: () => setPct(Math.round(state.v)),
        onComplete: () => {
          gsap.to(root.current, { yPercent: -100, duration: 1, ease: 'power4.inOut', onComplete: onDone })
        },
      })
    }
    ready.then(finish)
    const failsafe = setTimeout(finish, 4500)
    return () => clearTimeout(failsafe)
  }, [onDone])

  return (
    <div className="preloader" ref={root}>
      <div className="pre-word">
        {[...'PRERNA'].map((c, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.08}s` }}>
            {c}
          </span>
        ))}
      </div>
      <div className="pre-bar">
        <i style={{ transform: `scaleX(${pct / 100})` }} />
      </div>
      <div className="pre-count">{String(pct).padStart(3, '0')}</div>
    </div>
  )
}
