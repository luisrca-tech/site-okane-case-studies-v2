import type { ItemCase } from '@/lib/site/colecoes/case'
import Link from 'next/link'
import './sec.css'
import Share from './share'

// Os dados achatam o <ul> do investimento em texto corrido; recompõe os itens
// na troca minúscula→Maiúscula, só quando o trecho já tem mais de uma palavra.
function itensDaLista(texto: string) {
  const out: string[] = []
  let atual = ''
  for (let i = 0; i < texto.length; i++) {
    const ch = texto[i]
    if (i > 0 && /[A-Z]/.test(ch) && /[a-z0-9]/.test(texto[i - 1]) && atual.includes(' ')) {
      out.push(atual)
      atual = ''
    }
    atual += ch
  }
  if (atual) out.push(atual)
  return out
}

const ICONES = [
  <svg key="f" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.2V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6z" /></svg>,
  <svg key="l" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.4 2.6 4.4 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21h-4z" /></svg>,
  <svg key="x" width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 3h3.2l-7 8 8.3 10h-6.5l-5-6.2L4.8 21H1.6l7.5-8.6L1.2 3h6.6l4.6 5.7zm-1.1 16h1.8L6.7 4.9H4.8z" /></svg>,
  <svg key="e" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="M3.5 6l8.5 7 8.5-7" /></svg>,
]
const NOMES = ['Facebook', 'LinkedIn', 'X', 'Email']

export default function SecaoSec({ item }: { item: ItemCase }) {
  const s = item.campos.sec[0]
  const dd5 = s.ov_ov_l_dl_div_5_dd ?? ''
  const [pre, lista] = dd5.split('See list')
  const par = s.iv_s_p ?? ''
  const vir = par.indexOf(', ')
  const nome = vir >= 0 ? par.slice(0, vir) : par
  const resto = vir >= 0 ? par.slice(vir) : ''
  const linhas = [
    [s.ov_ov_l_dl_div_1_dt, s.ov_ov_l_dl_div_1_dd],
    [s.ov_ov_l_dl_div_2_dt, s.ov_ov_l_dl_div_2_dd],
    [s.ov_ov_l_dl_div_3_dt, s.ov_ov_l_dl_div_3_dd],
    [s.ov_ov_l_dl_div_4_dt, s.ov_ov_l_dl_div_4_dd],
  ]
  const shares = [
    s.ov_ov_l_share_share_i_a_1,
    s.ov_ov_l_share_share_i_a_2,
    s.ov_ov_l_share_share_i_a_3,
    s.ov_ov_l_share_share_i_a_4,
  ]

  return (
    <section className="sec s2 wrap">
      <nav className="crumbs2" aria-label="Breadcrumb">
        <Link href="/">{s.crumbs2_a_1?.texto}</Link>
        <span>{s.crumbs2_span}</span>
        <Link href="/">{s.crumbs2_a_2?.texto}</Link>
      </nav>
      <div className="ov">
        <div className="ov-l">
          <dl>
            {linhas.map(([dt, dd]) => (
              <div key={dt}>
                <dt>{dt}</dt>
                <dd>{dd}</dd>
              </div>
            ))}
            <div>
              <dt>{s.ov_ov_l_dl_div_5_dt}</dt>
              <dd>
                {pre}
                {lista !== undefined && (
                  <details>
                    <summary>See list</summary>
                    <ul>
                      {itensDaLista(lista).map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </details>
                )}
              </dd>
            </div>
          </dl>
          <div className="share">
            <p className="lbl">{s.ov_ov_l_share_lbl}</p>
            <div className="share-i">
              <Share itens={shares.map((_, i) => ({ nome: NOMES[i], icone: ICONES[i] }))} />
            </div>
          </div>
        </div>
        <div className="ov-r">
          <h2>{s.ov_ov_r_h2}</h2>
          <p>{s.ov_ov_r_p_1}</p>
          {s.ov_ov_r_p_2 && <p>{s.ov_ov_r_p_2}</p>}
          {s.ov_ov_r_p_3 && <p>{s.ov_ov_r_p_3}</p>}
        </div>
      </div>
      <div className="iv-s">
        <span className="av">{s.iv_s_av}</span>
        <p>
          <b>{nome}</b>
          {resto}
        </p>
        <span className="iv-s-m">{s.iv_s_iv_s_m}</span>
      </div>
    </section>
  )
}
