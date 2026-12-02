'use client'

import { Fragment, useEffect, useRef } from 'react'
import type { ItemCase } from '@/lib/site/colecoes/case'
import './wrap.css'

type Chap = ItemCase['campos']['wrap_iv_body_chap'][number]
type Mod = ItemCase['campos']['wrap_iv_body_mod'][number]
type Cel = { n: string; span: number; ar: string }

const PLANO = 'cmcmQcmmcmm'

const MIDIA: Cel[][][] = [
  [[{ n: 'a2', span: 6, ar: '16/9' }, { n: 'a3', span: 6, ar: '16/9' }]],
  [[{ n: 'a6', span: 6, ar: '16/9' }, { n: 'a9', span: 6, ar: '16/9' }]],
  [[{ n: 'a7', span: 12, ar: '16/9' }]],
  [
    [{ n: 'a1', span: 6, ar: '16/9' }, { n: 'a4', span: 6, ar: '16/9' }],
    [{ n: 'a5', span: 6, ar: '16/9' }, { n: 'a8', span: 6, ar: '16/9' }],
  ],
  [],
  [
    [{ n: 'kitchen', span: 7, ar: '1400/787' }, { n: 'bath', span: 5, ar: '1000/747' }],
    [{ n: 'bedroom', span: 8, ar: '1400/781' }, { n: 'gym', span: 4, ar: '1200/1200' }],
  ],
]

function cartoes(c: Chap) {
  const r = c as Record<string, string>
  const out: { qn: string; p: string }[] = []
  for (let i = 1; r[`qa_a_qa_a_l_qa_a_stick_deck_rcard_${i}_p`]; i++)
    out.push({ qn: r[`qa_a_qa_a_l_qa_a_stick_deck_rcard_${i}_qn`], p: r[`qa_a_qa_a_l_qa_a_stick_deck_rcard_${i}_p`] })
  return out
}

function respostas(c: Chap) {
  const r = c as Record<string, string>
  const out: { q: string; spk: string; ps: string[] }[] = []
  for (let i = 1; r[`qa_a_qa_a_r_qa_a_ans_${i}_qa_a_q`]; i++) {
    const k = `qa_a_qa_a_r_qa_a_ans_${i}_`
    const ps: string[] = []
    if (r[`${k}p`]) ps.push(r[`${k}p`])
    for (let j = 1; r[`${k}p_${j}`]; j++) ps.push(r[`${k}p_${j}`])
    out.push({ q: r[`${k}qa_a_q`], spk: r[`${k}spk`], ps })
  }
  return out
}

function Capitulo({ c }: { c: Chap }) {
  const cards = cartoes(c)
  const ans = respostas(c)
  return (
    <section className="chap">
      <div className="chap-h">
        <p className="lbl">{c.chap_h_lbl}</p>
        <h3>{c.chap_h_h3}</h3>
        <span className="cnt">{c.chap_h_cnt}</span>
      </div>
      <div className="qa-a">
        <div className="qa-a-l">
          <div className="qa-a-stick">
            <div className="deck">
              {cards.map((k, i) => (
                <div key={i} className={`rcard ${i === 0 ? 's-cur' : i === 1 ? 's-next' : 's-far'}`} data-i={i}>
                  <span className="qn">{k.qn}</span>
                  <p>{k.p}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="qa-a-r">
          {ans.map((a, i) => {
            const sp = a.q.indexOf(' ')
            return (
              <div key={i} className={`qa-a-ans${i === 0 ? ' is-on' : ''}`}>
                <p className="qa-a-q">
                  <span className="qn">{a.q.slice(0, sp)}</span> {a.q.slice(sp + 1)}
                </p>
                <span className="spk">{a.spk}</span>
                {a.ps.map((t, j) => (
                  <p key={j}>{t}</p>
                ))}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Celula({ slug, rotulo, c }: { slug: string; rotulo: string; c: Cel }) {
  return (
    <div
      className={`ph im-${slug}-${c.n}`}
      role="img"
      aria-label={`${slug} ${rotulo}`}
      style={{ gridColumn: `span ${c.span}`, aspectRatio: c.ar }}
    />
  )
}

function Modulo({ m, i, slug }: { m: Mod; i: number; slug: string }) {
  const lnk = m.mod_h_mod_t_lnk
  let txt = m.mod_h_mod_t ?? ''
  if (lnk && txt.endsWith(lnk.texto)) txt = txt.slice(0, -lnk.texto.length)
  const corte = txt.search(/[.?!]”?\s/)
  const negrito = m.mod_h_mod_t_b ?? (corte >= 0 ? txt.slice(0, corte + 1 + (txt[corte + 1] === '”' ? 1 : 0)) : txt)
  const resto = m.mod_h_mod_t_b ? '' : txt.slice(negrito.length)
  const midia = MIDIA[i] ?? []
  const legendas = [m.g_cols_cell_1_figcaption, m.g_cols_cell_2_figcaption, m.g_cols_cell_3_figcaption].filter(
    (l): l is string => !!l,
  )
  const rotulo = m.mod_h_lbl
  return (
    <section className="mod">
      <div className="mod-h">
        <p className="lbl">{m.mod_h_lbl}</p>
        <p className="mod-t">
          <b>{negrito}</b>
          {resto}
          {lnk && (
            <a href={lnk.href} className="lnk lnk-b">
              {lnk.texto}
              <svg className="out" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z" />
              </svg>
            </a>
          )}
        </p>
      </div>
      {m.g_full_vlbl ? (
        <div className="g-full video">
          <div className={`ph im-${slug}-living`} role="img" aria-label={`${slug} ${rotulo}`} style={{ aspectRatio: '1600/900' }} />
          <span className="play" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
          </span>
          <span className="vlbl">{m.g_full_vlbl}</span>
        </div>
      ) : legendas.length > 0 ? (
        <div className="g-cols" style={{ gridTemplateColumns: 'repeat(12,minmax(0,1fr))' }}>
          {legendas.map((l, j) => (
            <figure key={j} style={{ gridColumn: 'span 4', margin: 0 }}>
              <div className={`ph im-${slug}-a${j + 1}`} role="img" aria-label={`${slug} ${l}`} style={{ aspectRatio: '16/9' }} />
              <figcaption className="lbl" style={{ marginTop: 12 }}>
                {l}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : m.browser_bbar_span ? (
        <div className="browser">
          <div className="bbar">
            <span className="lbl">{m.browser_bbar_span}</span>
          </div>
          <div className={`ph im-${slug}-a1`} role="img" aria-label={`${slug} ${rotulo}`} style={{ aspectRatio: '16/9' }} />
        </div>
      ) : (
        <>
          {i === 5 && (
            <div className="g-full">
              <div className={`ph im-${slug}-ext`} role="img" aria-label={`${slug} ${rotulo}`} style={{ aspectRatio: '2000/1116' }} />
            </div>
          )}
          {midia.map((linha, j) => (
            <div key={j} className="g-cols" style={{ gridTemplateColumns: 'repeat(12,minmax(0,1fr))' }}>
              {linha.map((c) => (
                <Celula key={c.n} slug={slug} rotulo={rotulo} c={c} />
              ))}
            </div>
          ))}
        </>
      )}
    </section>
  )
}

function atualizar(raiz: HTMLElement) {
  const mob = window.matchMedia('(max-width:1040px)').matches
  raiz.querySelectorAll<HTMLElement>('.qa-a').forEach((w) => {
    const ans = w.querySelectorAll<HTMLElement>('.qa-a-ans')
    const cards = w.querySelectorAll<HTMLElement>('.rcard')
    let a = 0
    let f = 0
    const HALF = mob ? 34 : 41
    const line =
      (mob
        ? Math.max(w.querySelector('.qa-a-l')!.getBoundingClientRect().bottom + 60, window.innerHeight * 0.45)
        : w.querySelector('.qa-a-stick')!.getBoundingClientRect().top + 0.5) + HALF
    const D = mob ? 110 : 220
    ans.forEach((el, i) => {
      const t = el.getBoundingClientRect().top
      if (mob ? t < line : t <= line) a = i
      if (i > 0) f += Math.min(1, Math.max(0, 1 - (t - line) / D))
    })
    ans.forEach((el, i) => el.classList.toggle('is-on', i === a))
    cards.forEach((c, i) => {
      const cls = i === a ? 's-cur' : i === a - 1 ? 's-past' : i === a + 1 ? 's-next' : 's-far'
      c.classList.remove('s-cur', 's-past', 's-next', 's-far')
      c.classList.add(cls)
      const d = Math.max(-1.2, Math.min(1.2, i - f))
      const ad = Math.min(1, Math.abs(d))
      c.style.transition = 'none'
      c.style.transform = mob
        ? `translateY(${(30 * d).toFixed(2)}px) rotateX(${(-60 * d).toFixed(2)}deg) scale(${(1 - 0.06 * ad).toFixed(3)})`
        : `translateY(${(92 * d).toFixed(2)}px) rotateX(${(-42 * d).toFixed(2)}deg) scale(${(1 - 0.1 * ad).toFixed(3)})`
      c.style.setProperty('opacity', (1 - ad).toFixed(3), 'important')
      c.style.zIndex = String(Math.round(10 - ad * 10))
    })
  })
}

function medirQh(raiz: HTMLElement) {
  raiz.querySelectorAll<HTMLElement>('.qa-a').forEach((w) => {
    const st = w.querySelector<HTMLElement>('.qa-a-stick')
    if (st && st.offsetHeight) w.style.setProperty('--qh', st.offsetHeight + 'px')
  })
}

export default function SecaoWrap({ item }: { item: ItemCase }) {
  const ref = useRef<HTMLDivElement>(null)
  const c = item.campos

  useEffect(() => {
    const raiz = ref.current
    if (!raiz) return
    const on = () => atualizar(raiz)
    const resize = () => {
      medirQh(raiz)
      on()
    }
    medirQh(raiz)
    on()
    window.addEventListener('scroll', on, { passive: true })
    document.addEventListener('scroll', on, { passive: true, capture: true })
    window.addEventListener('resize', resize)
    window.addEventListener('load', resize)
    let last = ''
    let raf = 0
    const loop = () => {
      const a = raiz.querySelector('.qa-a-ans')
      const k = a ? Math.round(a.getBoundingClientRect().top) + ':' + window.innerHeight : ''
      if (k !== last) {
        last = k
        on()
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', on)
      document.removeEventListener('scroll', on, { capture: true })
      window.removeEventListener('resize', resize)
      window.removeEventListener('load', resize)
    }
  }, [])

  const chaps = c.wrap_iv_body_chap
  const mods = c.wrap_iv_body_mod
  let ci = 0
  let mi = 0
  const blocos: React.ReactNode[] = []
  for (const t of PLANO) {
    if (t === 'c' && ci < chaps.length) blocos.push(<Capitulo key={`c${ci}`} c={chaps[ci++]} />)
    else if (t === 'm' && mi < mods.length) {
      blocos.push(<Modulo key={`m${mi}`} m={mods[mi]} i={mi} slug={item.slug} />)
      mi++
    }
    else if (t === 'Q')
      blocos.push(
        <section key="pq" className="pq-sec">
          <figure className="pq">
            <div className="pq-top">
              <span>{c.wrap_iv_body_pq_sec_pq_pq_top_span}</span>
            </div>
            <div className="pq-body">
              <blockquote>{c.wrap_iv_body_pq_sec_pq_pq_body_blockquote}</blockquote>
              <figcaption>
                <span className="pq-av" aria-hidden="true">
                  {c.wrap_iv_body_pq_sec_pq_pq_body_figcaption_pq_av}
                </span>
                <span className="pq-who">
                  <b>{c.wrap_iv_body_pq_sec_pq_pq_body_figcaption_pq_who_b}</b>
                  <em>{c.wrap_iv_body_pq_sec_pq_pq_body_figcaption_pq_who_em}</em>
                </span>
              </figcaption>
            </div>
          </figure>
        </section>,
      )
  }
  while (ci < chaps.length) blocos.push(<Capitulo key={`c${ci}`} c={chaps[ci++]} />)
  while (mi < mods.length) {
    blocos.push(<Modulo key={`m${mi}`} m={mods[mi]} i={mi} slug={item.slug} />)
    mi++
  }

  return (
    <div className="wrap iv" ref={ref}>
      <div className="iv-body">
        {blocos.map((b, i) => (
          <Fragment key={i}>{b}</Fragment>
        ))}
        <p className="signoff">{c.wrap_iv_body_signoff}</p>
      </div>
    </div>
  )
}
