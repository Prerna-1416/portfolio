import type { ElementType } from 'react'

/** Splits text into per-character spans for GSAP reveals. */
export default function Split({ text, as: Tag = 'span', className }: { text: string; as?: ElementType; className?: string }) {
  return (
    <Tag className={className} data-split aria-label={text}>
      {text.split(' ').map((w, wi, arr) => (
        <span className="word" key={wi} aria-hidden="true">
          {[...w].map((c, ci) => (
            <span className="ch-wrap" key={ci}>
              <span className="ch" style={{ transitionDelay: `${(wi * 5 + ci) * 22}ms` }}>{c}</span>
            </span>
          ))}
          {wi < arr.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  )
}
