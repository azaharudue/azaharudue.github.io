import { useState } from 'react'
import { Globe, Moon, Sun } from 'lucide-react'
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
      className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-panel-2 hover:text-lilac"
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
    <header className="sticky top-0 z-50 border-b border-line/70 bg-ink/80 backdrop-blur-xl">
      <nav aria-label="Primary" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-3 sm:flex-nowrap sm:px-8 sm:py-4">
        <a href="#top" className="flex min-w-0 items-center gap-3 rounded-sm">
          <img src="/favicon.svg" alt="" className="h-10 w-10 shrink-0 rounded-xl" />
          <span className="flex min-w-0 flex-col">
            <span className="truncate font-display text-sm font-semibold tracking-tight text-text">{name}</span>
            <span className="hidden truncate text-[11px] text-muted sm:block">{role} · {company}</span>
          </span>
        </a>

        <div className="order-3 flex w-full min-w-0 items-center gap-1 overflow-x-auto pb-1 sm:order-none sm:w-auto sm:gap-5 sm:overflow-visible sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative inline-flex min-h-10 shrink-0 items-center whitespace-nowrap px-1.5 text-[11px] font-medium uppercase tracking-[.06em] text-muted transition-colors hover:text-lilac sm:px-0 sm:text-xs sm:tracking-[.1em] after:absolute after:bottom-1 after:left-1.5 after:h-px after:w-0 after:bg-lilac after:transition-all after:duration-200 sm:after:left-0 group-hover:after:w-[calc(100%-0.75rem)] sm:group-hover:after:w-full"
            >
              <span className="lg:hidden">{link.short}</span>
              <span className="hidden lg:inline">{link.label}</span>
            </a>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-1 rounded-full border border-line bg-panel/60 p-1">
          <button
            type="button"
            onClick={onLanguageToggle}
            aria-label={languageLabel}
            title={languageLabel}
            className="inline-flex h-9 min-w-10 items-center justify-center gap-1.5 rounded-full px-2.5 text-xs font-semibold text-text transition-colors hover:bg-panel-2 hover:text-lilac"
          >
            <Globe aria-hidden={true} size={14} />
            {locale === 'en' ? 'DE' : 'EN'}
          </button>
          <span aria-hidden="true" className="h-5 w-px bg-line" />
          <ThemeToggle darkLabel={darkThemeLabel} lightLabel={lightThemeLabel} />
        </div>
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
