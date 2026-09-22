import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav } from '../data/content'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = nav.map((n) => document.querySelector(n.href))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    )
    sections.forEach((s) => s && observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const handleLinkClick = () => setOpen(false)

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-ink/90 backdrop-blur-md border-b border-ink-line' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="container max-w-content flex items-center justify-between h-16 md:h-20">
        <a href="#home" className="font-mono text-lg text-text-dark tracking-tight">
          <span className="text-amber">&lt;</span>RY<span className="text-amber">/&gt;</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {nav.map((item) => {
            const id = item.href.replace('#', '')
            const isActive = active === id
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`text-sm transition-colors ${
                    isActive ? 'text-amber' : 'text-text-darkmuted hover:text-text-dark'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center rounded-full border border-ink-line px-5 py-2 text-sm text-text-dark hover:border-amber hover:text-amber transition-colors"
        >
          Let&rsquo;s talk
        </a>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="md:hidden text-text-dark p-2 -mr-2"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-ink border-t border-ink-line">
          <ul className="container max-w-content py-4 flex flex-col gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="block py-2.5 text-text-darkmuted hover:text-amber transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
