import { useEffect, useState, type MouseEvent } from 'react'
import { navItems } from '../data/navigation'
import { profile } from '../data/profile'
import { useActiveStage } from '../hooks/useActiveStage'
import { scrollToId } from '../hooks/useSmoothScroll'
import { ThemeToggle } from './ThemeToggle'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const stage = useActiveStage()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    scrollToId(id)
  }

  const initials = profile.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || open ? 'glass border-x-0 border-t-0' : 'border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
      >
        <a
          href="#hero"
          onClick={go('hero')}
          className="font-display text-fg flex items-center gap-2 text-lg font-bold"
          aria-label={`${profile.name} – back to top`}
        >
          <span className="bg-accent text-on-accent flex h-8 w-8 items-center justify-center rounded-lg text-sm">
            {initials}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <div className="flex items-center gap-2">
          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map((item, i) => {
              const active = stage === i + 1
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={go(item.id)}
                    aria-current={active ? 'true' : undefined}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      active ? 'text-accent' : 'text-muted hover:text-fg'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
          <ThemeToggle />
          <button
            type="button"
            className="border-line text-fg flex h-10 w-10 items-center justify-center rounded-full border md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      <ul id="mobile-menu" hidden={!open} className="mx-auto max-w-6xl px-6 pb-4 md:hidden">
        {navItems.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={go(item.id)}
              className="text-fg hover:text-accent block py-3 text-lg font-medium"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  )
}
