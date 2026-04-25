import { render, screen, fireEvent } from '@testing-library/react'
import Nav from './Nav'

jest.mock('next/link', () => {
  const MockLink = ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  )
  MockLink.displayName = 'MockLink'
  return MockLink
})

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
    expect(screen.getAllByRole('link', { name: /paintings/i })).toHaveLength(1)
    expect(screen.getAllByRole('link', { name: /clothing/i })).toHaveLength(1)
    expect(screen.getAllByRole('link', { name: /about/i })).toHaveLength(1)
    expect(screen.getAllByRole('link', { name: /contact/i })).toHaveLength(1)
  })

  it('mobile menu button toggles aria-label', () => {
    render(<Nav />)
    const toggle = screen.getByRole('button', { name: /open menu/i })
    fireEvent.click(toggle)
    expect(screen.getByRole('button', { name: /close menu/i })).toBeInTheDocument()
  })
})
