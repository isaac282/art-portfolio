import { siteConfig } from '@/config/site'

export const metadata = { title: 'About — Artist Portfolio' }

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="font-serif text-4xl md:text-5xl mb-12">{siteConfig.name}</h1>

      {/* Artist photo placeholder — replace div with <Image> once you have a photo */}
      <div className="w-full aspect-[4/5] bg-foreground/10 mb-12 flex items-center justify-center text-foreground/25 text-xs tracking-widest uppercase">
        Artist Photo
      </div>

      <div className="space-y-6 text-foreground/70 leading-relaxed">
        <p className="font-serif text-xl text-foreground">
          Artist bio goes here — replace this with your own words.
        </p>
        <p>
          Add more about your practice, inspiration, and background here. Tell visitors who you are,
          what drives your work, and what makes your art unique.
        </p>
        <p>
          To update this text, edit <code className="text-accent text-sm">src/app/about/page.tsx</code>.
        </p>
      </div>
    </div>
  )
}
