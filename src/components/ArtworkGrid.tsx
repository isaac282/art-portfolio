import ArtworkCard from './ArtworkCard'
import type { ArtworkItem } from '@/types/artwork'

export default function ArtworkGrid({ items }: { items: ArtworkItem[] }) {
  if (items.length === 0) {
    return (
      <div className="py-24 text-center text-foreground/40 tracking-widest uppercase text-sm">
        No pieces yet
      </div>
    )
  }

  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 px-6 py-12 max-w-6xl mx-auto">
      {items.map(item => (
        <ArtworkCard key={item.id} item={item} />
      ))}
    </div>
  )
}
