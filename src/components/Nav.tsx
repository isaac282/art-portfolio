'use client'

import { useState } from 'react'
import Link from 'next/link'
import { siteConfig } from '@/config/site'

const links = [
  { href: '/paintings', label: 'Paintings' },
  { href: '/clothing', label: 'Clothing' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="bg-background border-b border-foreground/10 px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/" className="font-serif text-lg tracking-wide hover:text-accent transition-colors">
          {siteConfig.name}
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-8 text-xs tracking-widest uppercase">
          {links.map(l => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-accent transition-colors">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground p-1"
          onClick={() => setOpen(o => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <span className="text-2xl leading-none">{open ? '×' : '☰'}</span>
        </button>
      </div>

      {/* Mobile overlay */}
      {open && (
        <ul className="md:hidden flex flex-col items-center gap-6 py-10 text-xs tracking-widest uppercase">
          {links.map(l => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setOpen(false)} className="hover:text-accent transition-colors">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
