import { render, screen, fireEvent } from '@testing-library/react'
import Nav from './Nav'

jest.mock('next/link', () => ({ children, href }: { children: React.ReactNode; href: string }) => (
  <a href={href}>{children}</a>
))

jest.mock('@/config/site', () => ({
  siteConfig: { name: 'Test Artist', instagram: '', email: '', emailSubject: '', tagline: '' },
}))

describe('Nav', () => {
  it('renders the site name', () => {
    render(<Nav />)
    expect(screen.getByText('Test Artist')).toBeInTheDocument()
  })

  it('renders all navigation links', () => {
    render(<Nav />)
    expect(screen.getByRole('link', { name: /paintings/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /clothing/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /about/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /contact/i })).toBeInTheDocument()
  })

  it('mobile menu button toggles aria-label', () => {
    render(<Nav />)
    const toggle = screen.getByRole('button', { name: /open menu/i })
    fireEvent.click(toggle)
    expect(screen.getByRole('button', { name: /close menu/i })).toBeInTheDocument()
  })
})
