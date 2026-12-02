'use client'

import { useEffect, useRef } from 'react'
import type { ItemCase } from '@/lib/site/colecoes/case'
import './ctx.css'

function alvos() {
  const d = document
  return [
    d.querySelector('.s2'),
    ...Array.from(d.querySelectorAll('.chap')),
    d.querySelector('.stats-sec'),
    d.querySelector('.shop-band'),
  ] as (Element | null)[]
}

export default function SecaoCtx({ item }: { item: ItemCase }) {
  const ref = useRef<HTMLDivElement>(null)
  const c = item.campos
  const links = [c.ctx_ctx_in_ctx_nav_on, ...c.ctx_ctx_in_ctx_nav.map((e) => e.link)]

  useEffect(() => {
    const upd = () => {
      const el = ref.current
      if (!el) return
      const h = document.querySelector('.sh') as HTMLElement | null
      const hero = document.querySelector('.hero')
      const hh = h ? h.offsetHeight : 0
      const sy = window.pageYOffset
      const heroBottom = hero ? hero.getBoundingClientRect().bottom : window.innerHeight - sy
      const nw = document.querySelector('.next-wrap')
      const nt = nw ? nw.getBoundingClientRect().top : 1e9
      const on = (hero ? heroBottom <= hh + 1 : sy > 0) && nt > window.innerHeight * 0.97
      el.classList.toggle('on', on)
      el.setAttribute('aria-hidden', on ? 'false' : 'true')
      if (!on) return
      const probe = window.innerHeight * 0.4
      let idx = 0
      alvos().forEach((t, i) => {
        if (t && t.getBoundingClientRect().top <= probe) idx = i
      })
      const nav = el.querySelector('.ctx-nav') as HTMLElement
      nav.querySelectorAll('a').forEach((a, i) => {
        const o = i === idx
        if (a.classList.contains('on') !== o) {
          a.classList.toggle('on', o)
          if (o) {
            a.setAttribute('aria-current', 'location')
            if (nav.scrollWidth > nav.clientWidth + 2)
              nav.scrollTo({ left: Math.max(0, a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2), behavior: 'smooth' })
          } else a.removeAttribute('aria-current')
        }
      })
      const hb = heroBottom
      const wt = nw ? nw.getBoundingClientRect().top : hb + window.innerHeight * 3
      const total = Math.max(1, wt - hb - window.innerHeight)
      const pos = Math.min(1, Math.max(0, (0 - hb) / total))
      el.style.setProperty('--cp', pos.toFixed(3))
    }
    const de = document.documentElement
    const semHero = !document.querySelector('.hero')
    if (semHero) de.style.minHeight = '300vh'
    upd()
    window.addEventListener('scroll', upd, { passive: true })
    document.addEventListener('scroll', upd, { passive: true, capture: true })
    window.addEventListener('resize', upd)
    let last = ''
    let raf = 0
    const loop = () => {
      const k = Math.round(window.pageYOffset) + ':' + window.innerHeight
      if (k !== last) {
        last = k
        upd()
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      if (semHero) de.style.removeProperty('min-height')
      window.removeEventListener('scroll', upd)
      document.removeEventListener('scroll', upd, { capture: true })
      window.removeEventListener('resize', upd)
    }
  }, [])

  const ir = (e: React.MouseEvent, i: number) => {
    e.preventDefault()
    const t = alvos()[i]
    if (!t) return
    const hh = (document.querySelector('.sh') as HTMLElement | null)?.offsetHeight ?? 0
    const sp = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sp')) || 80
    const off = i === 0 ? Math.max(0, hh - sp) : hh + 24
    const y = t.getBoundingClientRect().top + window.pageYOffset - off
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
  }

  return (
    <div className="ctx" aria-hidden="true" ref={ref}>
      <div className="ctx-in wrap">
        <nav className="ctx-nav" aria-label="Chapters">
          {links.map((l, i) => (
            <a key={i} href={l.href} className={i === 0 ? 'on' : ''} onClick={(e) => ir(e, i)}>
              {l.texto}
            </a>
          ))}
        </nav>
      </div>
      <i className="ctx-bar">
        <b />
      </i>
    </div>
  )
}
