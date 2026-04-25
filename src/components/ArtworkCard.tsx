import Image from 'next/image'
import Link from 'next/link'
import type { ArtworkItem } from '@/types/artwork'

export default function ArtworkCard({ item }: { item: ArtworkItem }) {
  const href = item.category === 'clothing' ? `/clothing/${item.id}` : `/paintings/${item.id}`
  const aspectRatio = item.category === 'clothing' ? '1/1' : '3/4'

  return (
    <Link href={href} className="group block break-inside-avoid mb-6">
      <div className="relative overflow-hidden bg-foreground/5" style={{ aspectRatio }}>
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <h3 className="font-serif text-base leading-snug">{item.title}</h3>
        <span
          className={`text-xs tracking-widest uppercase shrink-0 mt-0.5 ${
            item.available ? 'text-accent' : 'text-foreground/30'
          }`}
        >
          {item.available ? 'Available' : 'Sold'}
        </span>
      </div>
    </Link>
  )
}
