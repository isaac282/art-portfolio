import Image from 'next/image'
import Link from 'next/link'
import { siteConfig } from '@/config/site'
import { getByCategory } from '@/lib/artwork'

export default function Home() {
  const featured = getByCategory('painting')[0]

  return (
    <>
      {/* Hero */}
      <section className="relative h-screen max-h-[900px] overflow-hidden bg-foreground/10">
        {featured && (
          <Image
            src={featured.image}
            alt={featured.title}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-foreground/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
          <h1 className="font-serif text-5xl md:text-7xl tracking-wide mb-4">
            {siteConfig.name}
          </h1>
          <p className="text-sm md:text-base font-light tracking-[0.3em] uppercase mb-12 opacity-80">
            {siteConfig.tagline}
          </p>
          <div className="flex gap-4 flex-wrap justify-center">
            <Link
              href="/paintings"
              className="border border-white px-10 py-3 text-xs tracking-widest uppercase hover:bg-white hover:text-foreground transition-colors"
            >
              Paintings
            </Link>
            <Link
              href="/clothing"
              className="border border-white px-10 py-3 text-xs tracking-widest uppercase hover:bg-white hover:text-foreground transition-colors"
            >
              Clothing
            </Link>
          </div>
        </div>
      </section>

      {/* About teaser */}
      <section className="max-w-xl mx-auto px-6 py-20 text-center">
        <h2 className="font-serif text-3xl mb-6">About the Artist</h2>
        <p className="text-foreground/60 leading-relaxed mb-8">
          Original paintings and wearable art, made by hand. Each piece is one of a kind.
          Get in touch to enquire about any work.
        </p>
        <Link
          href="/about"
          className="text-xs tracking-widest uppercase underline underline-offset-4 hover:text-accent transition-colors"
        >
          Read More
        </Link>
      </section>
    </>
  )
}
