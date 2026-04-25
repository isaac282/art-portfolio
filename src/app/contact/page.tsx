import { siteConfig } from '@/config/site'

export const metadata = { title: 'Contact — Artist Portfolio' }

export default function ContactPage() {
  const mailHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(siteConfig.emailSubject)}`

  return (
    <div className="max-w-xl mx-auto px-6 py-20 text-center">
      <h1 className="font-serif text-4xl md:text-5xl mb-4">Get in Touch</h1>
      <p className="text-foreground/60 leading-relaxed mb-14 text-sm tracking-wide">
        Interested in a piece or want to enquire about an order?<br />
        Reach out via Instagram or email.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href={siteConfig.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-foreground px-12 py-3 text-xs tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors"
        >
          Instagram
        </a>
        <a
          href={mailHref}
          className="border border-foreground px-12 py-3 text-xs tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors"
        >
          Email
        </a>
      </div>
    </div>
  )
}
