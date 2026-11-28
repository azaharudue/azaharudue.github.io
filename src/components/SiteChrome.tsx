import portrait from '@/assets/portrait.jpg'

type HeaderProps = {
  name: string
  role: string
  company: string
}

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only rounded-md bg-lilac px-4 py-2 font-mono text-xs font-semibold text-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-60"
    >
      Skip to content
    </a>
  )
}

export function SiteHeader({ name, role, company }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-ink/85 backdrop-blur-md">
      <nav aria-label="Primary" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-3 rounded-sm">
          <img
            src={portrait}
            alt=""
            className="h-9 w-9 rounded-lg border border-violet/40 object-cover"
          />
          <span className="text-sm font-semibold tracking-tight">{name}</span>
          <span className="hidden text-xs text-muted lg:inline">{role} · {company}</span>
        </a>
        <ul className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-muted sm:gap-5 sm:text-xs">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="rounded-sm transition-colors hover:text-lilac">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export function SiteFooter({ text }: { text: string }) {
  return (
    <footer className="mt-24 border-t border-line/70 px-5 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl font-mono text-[11px] text-muted">{text}</div>
    </footer>
  )
}
