import type { ItemCase } from '@/lib/site/colecoes/case'
import './sec-2.css'

export default function SecaoSec2({ item }: { item: ItemCase }) {
  const s = item.campos.sec[1]
  const stats = [
    [s.stats_stat_1_b, s.stats_stat_1_span],
    [s.stats_stat_2_b, s.stats_stat_2_span],
    [s.stats_stat_3_b, s.stats_stat_3_span],
    [s.stats_stat_4_b, s.stats_stat_4_span],
  ].filter(([b]) => b)
  return (
    <section className="sec wrap stats-sec">
      <div className="chap-h">
        <p className="lbl">{s.chap_h_lbl}</p>
        <h3>{s.chap_h_h3}</h3>
        <span className="cnt">{s.chap_h_cnt}</span>
      </div>
      <div className="stats" data-n={stats.length}>
        {stats.map(([b, span], i) => (
          <div className="stat" key={i}>
            <b>{b}</b>
            <span>{span}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
