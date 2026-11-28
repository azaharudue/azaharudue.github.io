import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import portrait from '@/assets/portrait.jpg'
import type { Locale } from '@/data/content'

type Theme = 'light' | 'dark'

type ThemeToggleProps = {
  darkLabel: string
  lightLabel: string
}

function ThemeToggle({ darkLabel, lightLabel }: ThemeToggleProps) {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  )

  const toggle = () => {
    const next: Theme = theme === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    window.localStorage.setItem('portfolio_theme', next)
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      next === 'dark' ? '#0a0b14' : '#f7f7f5',
    )
    setTheme(next)
  }

  const label = theme === 'light' ? darkLabel : lightLabel

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="grid h-9 w-9 place-items-center rounded-lg border border-line text-muted transition-colors hover:text-violet"
    >
      {theme === 'light'
        ? <Moon aria-hidden="true" size={16} />
        : <Sun aria-hidden="true" size={16} />}
    </button>
  )
}

type HeaderProps = {
  name: string
  role: string
  company: string
  locale: Locale
  languageLabel: string
  darkThemeLabel: string
  lightThemeLabel: string
  navLabels: {
    about: string
    aboutShort: string
    experience: string
    projects: string
    projectsShort: string
    contact: string
  }
  onLanguageToggle: () => void
}

export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#main"
      className="sr-only rounded-md bg-lilac px-4 py-2 font-mono text-xs font-semibold text-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-60"
    >
      {label}
    </a>
  )
}

export function SiteHeader({
  name,
  role,
  company,
  locale,
  languageLabel,
  darkThemeLabel,
  lightThemeLabel,
  navLabels,
  onLanguageToggle,
}: HeaderProps) {
  const navLinks = [
    { href: '#about', label: navLabels.about, short: navLabels.aboutShort },
    { href: '#experience', label: navLabels.experience, short: navLabels.experience },
    { href: '#projects', label: navLabels.projects, short: navLabels.projectsShort },
    { href: '#contact', label: navLabels.contact, short: navLabels.contact },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-ink/85 backdrop-blur-md">
      <nav aria-label="Primary" className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-3 rounded-sm">
          <img src={portrait} alt="" className="h-9 w-9 rounded-lg border border-violet/40 object-cover" />
          <span className="text-sm font-semibold tracking-tight">{name}</span>
          <span className="hidden text-xs text-muted lg:inline">{role} · {company}</span>
        </a>
        <ul className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted sm:gap-5 sm:text-xs">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="rounded-sm transition-colors hover:text-lilac">
                <span className="sm:hidden">{link.short}</span>
                <span className="hidden sm:inline">{link.label}</span>
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={onLanguageToggle}
              aria-label={languageLabel}
              title={languageLabel}
              className="rounded-md border border-line px-2 py-1 font-semibold text-text transition-colors hover:border-lilac hover:text-lilac"
            >
              {locale === 'en' ? 'DE' : 'EN'}
            </button>
          </li>
          <li>
            <ThemeToggle darkLabel={darkThemeLabel} lightLabel={lightThemeLabel} />
          </li>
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
