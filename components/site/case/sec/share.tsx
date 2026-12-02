'use client'

import { useSyncExternalStore, type ReactNode } from 'react'

const noop = () => () => {}

export default function Share({ itens }: { itens: { nome: string; icone: ReactNode }[] }) {
  const url = useSyncExternalStore(
    noop,
    () => window.location.href,
    () => '',
  )
  const u = encodeURIComponent(url)
  const hrefs: Record<string, string> = {
    Facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
    LinkedIn: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
    X: `https://twitter.com/intent/tweet?url=${u}`,
    Email: `mailto:?body=${u}`,
  }
  return (
    <>
      {itens.map((i) => (
        <a
          key={i.nome}
          href={url ? hrefs[i.nome] : '/'}
          aria-label={i.nome}
          {...(i.nome === 'Email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
        >
          {i.icone}
        </a>
      ))}
    </>
  )
}
