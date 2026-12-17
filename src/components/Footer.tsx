import { profile } from '../data/profile'
import { scrollToId } from '../hooks/useSmoothScroll'

export function Footer() {
  return (
    <footer className="border-line relative z-10 border-t py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm sm:flex-row">
        <p className="text-muted">
          © {new Date().getFullYear()} {profile.name}. Built with React, Three.js &amp; GSAP.
        </p>
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault()
            scrollToId('hero')
          }}
          className="text-fg hover:text-accent font-medium transition-colors"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
