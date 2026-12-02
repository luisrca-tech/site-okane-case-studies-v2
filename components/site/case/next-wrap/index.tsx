'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { PageRunway } from '@/components/naranja/PageRunway'
import { itens, rotas, type ItemCase } from '@/lib/site/colecoes/case'
import './next-wrap.css'

export default function SecaoNextWrap({ item }: { item: ItemCase }) {
  const ref = useRef<HTMLDivElement>(null)
  const i = itens.findIndex((x) => x.slug === item.slug)
  const prox = itens[(i + 1) % itens.length]
  const n = String(((i + 1) % itens.length) + 1).padStart(2, '0')
  const total = String(itens.length).padStart(2, '0')

  useEffect(() => {
    const w = ref.current
    if (!w) return
    const upd = () => {
      const run = w.offsetHeight - window.innerHeight
      if (run <= 0) return
      const p = Math.min(1, Math.max(0, -w.getBoundingClientRect().top / run))
      w.style.setProperty('--np', p.toFixed(3))
    }
    upd()
    window.addEventListener('scroll', upd, { passive: true })
    window.addEventListener('resize', upd)
    return () => {
      window.removeEventListener('scroll', upd)
      window.removeEventListener('resize', upd)
    }
  }, [])

  const nome = prox.campos.hero_hero_txt_hero_l_h1

  return (
    <div ref={ref} className="next-wrap" data-next={n} style={{ '--np': '0.000' } as React.CSSProperties}>
      <Link href={prox.rota} className="next">
        <div className={`hero-bg ph im-${prox.slug}-ext`} role="img" aria-label={nome} />
        <div className="hero-shade" />
        <div className="hero-txt wrap">
          <div className="hero-l">
            <p className="nx-eb">{`Up next · Case ${n} / ${total}`}</p>
            <h2>{nome}</h2>
          </div>
          <p className="hero-cap">{prox.campos.hero_hero_txt_hero_cap}</p>
        </div>
        <div className="next-hint wrap">
          <span className="nx-k">Keep scrolling</span>
          <i className="next-bar"><b /></i>
          <span className="nx-go">Open case <em>→</em></span>
        </div>
      </Link>
      <PageRunway ordem={rotas} loop rotulo={`Up next: ${nome}`} className="sr-only" />
    </div>
  )
}
