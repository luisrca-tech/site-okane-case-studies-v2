'use client'

import { useEffect, useRef, useState } from 'react'
import { DragRail } from '@/components/naranja/DragRail'
import type { ItemCase } from '@/lib/site/colecoes/case'
import './sec-3.css'

const CHAVES = ['ext', 'kitchen', 'living', 'ad', 'booklet-sq', 'ohb-cover', 'fp102', 'web', 'a1', 'a2']
const TAG: Record<string, string> = { 'Perfect Renders': 'tag-renders', 'Blueprint Studio': 'tag-blueprint', HomePages: 'tag-homepages' }

const Plus = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
    <path d="M8 3v10M3 8h10" />
  </svg>
)

const Check = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 8.5l3.5 3.5L13 4.5" />
  </svg>
)

export default function SecaoSec3({ item }: { item: ItemCase }) {
  const s = item.campos.sec[2] as Record<string, any>
  const raiz = useRef<HTMLDivElement>(null)
  const cards: { tag: string; nome: string; preco: string }[] = []
  for (let i = 1; s[`wrap_shop_rail_sc_${i}_sc_row_div_h5`]; i++)
    cards.push({
      tag: s[`wrap_shop_rail_sc_${i}_sc_img_tag`],
      nome: s[`wrap_shop_rail_sc_${i}_sc_row_div_h5`],
      preco: s[`wrap_shop_rail_sc_${i}_sc_row_div_price`],
    })
  const btn = s.wrap_sec_h_btn
  const [added, setAdded] = useState<Record<number, boolean>>({})

  useEffect(() => {
    const w = raiz.current
    const r = w?.querySelector<HTMLElement>('.shop-rail')
    if (!w || !r) return
    const prog = w.querySelector<HTMLElement>('.shop-prog i')!
    const bs = w.querySelectorAll<HTMLButtonElement>('.sa')
    const upd = () => {
      if (!r.clientWidth) return
      const max = r.scrollWidth - r.clientWidth
      const vis = r.scrollWidth ? r.clientWidth / r.scrollWidth : 1
      prog.style.width = vis * 100 + '%'
      prog.style.left = (max > 0 ? (r.scrollLeft / max) * (100 - vis * 100) : 0) + '%'
      bs[0].disabled = r.scrollLeft <= 1
      bs[1].disabled = r.scrollLeft >= max - 1
    }
    upd()
    r.addEventListener('scroll', upd, { passive: true })
    window.addEventListener('resize', upd)
    return () => {
      r.removeEventListener('scroll', upd)
      window.removeEventListener('resize', upd)
    }
  }, [cards.length])

  const nav = (d: number) => {
    const r = raiz.current!.querySelector<HTMLElement>('.shop-rail')!
    const c = r.querySelector<HTMLElement>('.sc')!
    const g = parseFloat(getComputedStyle(r).columnGap) || 32
    const w = c.offsetWidth + g
    const per = Math.max(1, Math.round((r.clientWidth + g) / w))
    r.scrollBy({ left: d * per * w, behavior: 'smooth' })
  }

  return (
    <section className="sec shop-band">
      <div className="wrap" ref={raiz}>
        <div className="sec-h">
          <h2 className="serif-l">{s.wrap_sec_h_serif_l}</h2>
          <p>{s.wrap_sec_h_p}</p>
          <a
            href={btn.href}
            className="btn btn-y push"
            onClick={(e) => {
              e.preventDefault()
              setAdded(Object.fromEntries(cards.map((_, i) => [i, true])))
            }}
          >
            {cards.length > 0 && cards.every((_, i) => added[i]) ? 'Added to cart' : btn.texto}
          </a>
        </div>
        <DragRail rotulo="Products from this project" className="shop-rail">
          {cards.map((c, i) => (
            <article className="sc" key={i}>
              <div className="sc-img">
                <div className={`ph im-${item.slug}-${CHAVES[i]}`} role="img" aria-label={c.nome} style={{ aspectRatio: '554/560' }} />
                {c.nome.toLowerCase().includes('video') && (
                  <span className="rc-play" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>
                  </span>
                )}
                <span className={`tag ${TAG[c.tag] ?? ''}`}>{c.tag}</span>
              </div>
              <div className="sc-row">
                <div>
                  <h5>{c.nome}</h5>
                  <span className="price">{c.preco}</span>
                </div>
                <button
                  className="sq"
                  aria-label={`Add ${c.nome} to cart`}
                  aria-pressed={!!added[i]}
                  onClick={() => setAdded((a) => ({ ...a, [i]: !a[i] }))}
                >
                  {added[i] ? <Check /> : <Plus />}
                </button>
              </div>
            </article>
          ))}
        </DragRail>
        <div className="shop-ft">
          <div className="shop-prog" aria-hidden="true"><i style={{ width: '12%', left: '0%' }} /></div>
          <div className="shop-arr">
            <button className="sa" onClick={() => nav(-1)} aria-label="Previous products" disabled>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 8H2M6.5 3.5L2 8l4.5 4.5" /></svg>
            </button>
            <button className="sa" onClick={() => nav(1)} aria-label="Next products">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 8h12M9.5 3.5L14 8l-4.5 4.5" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
