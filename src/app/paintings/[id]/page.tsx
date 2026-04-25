import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getById, allArtwork } from '@/lib/artwork'
import { siteConfig } from '@/config/site'

export function generateStaticParams() {
  return allArtwork
    .filter(item => item.category === 'painting')
    .map(item => ({ id: item.id }))
}

export default function PaintingDetail({ params }: { params: { id: string } }) {
  const item = getById(params.id)
  if (!item || item.category !== 'painting') notFound()

  const enquireHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(`Enquiry: ${item.title}`)}`

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 md:flex gap-16 items-start">
      <div className="flex-1 relative bg-foreground/5" style={{ aspectRatio: '3/4' }}>
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover"
          priority
        />
      </div>
      <div className="md:w-72 pt-8 md:pt-0 flex flex-col">
        <h1 className="font-serif text-3xl mb-3">{item.title}</h1>
        <p className="text-foreground/60 text-sm leading-relaxed mb-3">{item.description}</p>
        <span
          className={`text-xs tracking-widest uppercase mb-10 ${
            item.available ? 'text-accent' : 'text-foreground/30'
          }`}
        >
          {item.available ? 'Available' : 'Sold'}
        </span>
        {item.available && (
          <a
            href={enquireHref}
            className="bg-foreground text-background px-8 py-3 text-xs tracking-widest uppercase text-center hover:bg-accent transition-colors mb-6"
          >
            Enquire
          </a>
        )}
        <Link
          href="/paintings"
          className="text-xs tracking-widest uppercase underline underline-offset-4 hover:text-accent transition-colors"
        >
          ← All Paintings
        </Link>
      </div>
    </div>
  )
}
