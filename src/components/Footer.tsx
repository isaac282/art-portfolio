import { siteConfig } from '@/config/site'

export default function Footer() {
  const mailHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(siteConfig.emailSubject)}`

  return (
    <footer className="border-t border-foreground/10 px-6 py-10 mt-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-foreground/50 tracking-widest uppercase">
        <span>© {new Date().getFullYear()} {siteConfig.name}</span>
        <div className="flex gap-8">
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            Instagram
          </a>
          <a href={mailHref} className="hover:text-accent transition-colors">
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
