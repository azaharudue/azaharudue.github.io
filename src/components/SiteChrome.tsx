import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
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
      <nav aria-label="Primary" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-5 py-3 sm:flex-nowrap sm:px-8 sm:py-4">
        <a href="#top" className="flex min-w-0 items-center gap-3 rounded-sm">
          <img src="/favicon.svg" alt="" className="h-9 w-9 shrink-0 rounded-lg" />
          <span className="hidden text-sm font-semibold tracking-tight sm:inline">{name}</span>
          <span className="hidden text-xs text-muted lg:inline">{role} · {company}</span>
        </a>
        <ul className="flex w-full min-w-0 items-center justify-between gap-0 font-mono text-[11px] uppercase tracking-wider text-muted sm:w-auto sm:justify-end sm:gap-3 sm:text-xs lg:gap-5">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="inline-flex min-h-9 items-center rounded-sm px-1 transition-colors hover:text-lilac sm:px-2">
                <span className="lg:hidden">{link.short}</span>
                <span className="hidden lg:inline">{link.label}</span>
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={onLanguageToggle}
              aria-label={languageLabel}
              title={languageLabel}
              className="inline-flex min-h-9 items-center rounded-md border border-line px-2.5 font-semibold text-text transition-colors hover:border-lilac hover:text-lilac"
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
      <div className="mx-auto max-w-6xl font-mono text-xs hyphens-auto text-muted">{text}</div>
    </footer>
  )
}
