import NextLink from 'next/link'
import type { ComponentProps } from 'react'
import { MobileMenu } from '@/components/naranja/MobileMenu'
import type { ItemCase } from '@/lib/site/colecoes/case'
import { Solido } from './Solido'
import { Wordmark } from './Wordmark'

function Link({ href, ...r }: ComponentProps<typeof NextLink>) {
  return <NextLink href={href === '#' ? '/case/riva' : href} {...r} />
}

const SETA = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M11.06 5.73L8 8.78 4.94 5.73 4 6.67l4 4 4-4z" />
  </svg>
)

const TEM_SETA = new Set(['Solutions', 'Resources', 'Shop'])

const ICONES = [
  <svg key="a" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2m0 9c2.7 0 5.8 1.29 6 2v1H6v-.99c.2-.72 3.3-2.01 6-2.01m0-11C9.79 4 8 5.79 8 8s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 9c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4z" />
  </svg>,
  <svg key="b" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6-2c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2zm6 16H6V8h2v2c0 .55.45 1 1 1s1-.45 1-1V8h4v2c0 .55.45 1 1 1s1-.45 1-1V8h2v12z" />
  </svg>,
]
const ROTULOS_ICONES = ['Account', 'Cart']

export default function Header({ item }: { item: ItemCase }) {
  const c = item.campos
  const nav = c.sh_sh_nav.map((n) => n.link)
  const icones = c.sh_sh_r_ic.slice(0, 2).map((i) => i.link)
  return (
    <header className="sh">
      <Solido />
      <Link href="/" className="sh-logo" aria-label="Okane Marketing home">
        <Wordmark />
      </Link>
      <nav className="sh-nav" aria-label="Main">
        {nav.map((l, i) => (
          <Link
            key={l.texto}
            href={l.href}
            aria-current={i === nav.length - 1 ? 'page' : undefined}
          >
            {l.texto}
            {TEM_SETA.has(l.texto) ? <> {SETA}</> : null}
          </Link>
        ))}
      </nav>
      <div className="sh-r">
        {icones.map((l, i) => (
          <Link key={ROTULOS_ICONES[i]} href={l.href} className="ic" aria-label={ROTULOS_ICONES[i]}>
            {ICONES[i]}
          </Link>
        ))}
        <Link href={c.sh_sh_r_btn.href} className="btn btn-y sh-cta">
          {c.sh_sh_r_btn.texto}
        </Link>
        <MobileMenu
          className="ic"
          links={nav.map((l) => ({
            href: l.href === '#' ? '/case/riva' : l.href,
            rotulo: l.texto,
          }))}
        />
      </div>
    </header>
  )
}
