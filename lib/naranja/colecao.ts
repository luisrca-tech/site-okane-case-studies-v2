/**
 * Collections (ADR-033). The pipeline extracts every item of a collection from the reference into
 * `lib/site/colecoes/<id>.ts` and generates `app/<base>/[slug]/page.tsx`, which renders the item
 * root (`RaizDoItem`) and the template's section components, each with `{ item }` as its prop.
 * A section component renders item content only from `item.campos`: no item text in code.
 */
export type Imagem = { src: string; alt: string }
export type Link = { href: string; texto: string }

/** Root element of the item as in the reference: tag and React props (`id`, `className`, `data-*`). */
export type RaizItem = { tag: string; props: Record<string, string> }

export type ItemColecao<C> = {
  slug: string
  titulo: string
  ordem: number
  rota: string
  raiz: RaizItem
  campos: C
}

/** `generateStaticParams` of a collection route: one page per item. */
export const paramsDosItens = (itens: readonly { slug: string }[]) =>
  itens.map(({ slug }) => ({ slug }))

export function itemPorSlug<T extends { slug: string }>(itens: readonly T[], slug: string): T | null {
  return itens.find((i) => i.slug === slug) ?? null
}
