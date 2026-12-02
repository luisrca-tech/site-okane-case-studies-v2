import Header from '@/components/site/layout/header'
import type { ItemCase } from '@/lib/site/colecoes/case'

export default function SecaoSh({ item }: { item: ItemCase }) {
  return <Header item={item} />
}
