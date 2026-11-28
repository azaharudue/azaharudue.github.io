import { useState, useEffect } from 'react'
import heroImg from '@/assets/hero.png'
import contentData from '@/data/content.json'

type Hero = { title: string; subtitle: string; avatar?: string }
type Experience = { title: string; subtitle?: string; description: string; tags?: string[] }
type Project = { title: string; description: string; tags?: string[]; href?: string }
type Contact = {
  title: string
  socialLinks: { github?: string; linkedin?: string; twitter?: string }
  footer: string
}
type PortfolioContent = {
  hero: Hero
  experience: Experience[]
  projects: Project[]
  contact: Contact
}

const BUNDLED_CONTENT = contentData as PortfolioContent

const DEFAULT_CONTENT: PortfolioContent = {
  hero: {
    title: 'Portfolio',
    subtitle: 'Full-Stack AI Engineer building intelligent applications with modern web technologies.',
  },
  experience: [],
  projects: [],
  contact: {
    title: 'Contact',
    socialLinks: {},
    footer: 'Built with React + Vite + TypeScript',
  },
}

// Content is bundled at build time so it works on GitHub Pages at any base path.
// An admin override saved in localStorage takes precedence at runtime.
function usePortfolioContent(): PortfolioContent {
  const [override, setOverride] = useState<Partial<PortfolioContent> | null>(null)

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem('portfolio_admin_override')
      if (stored) setOverride(JSON.parse(stored) as Partial<PortfolioContent>)
    } catch (error) {
      console.error('Failed to load admin override:', error)
    }
  }, [])

  const base = BUNDLED_CONTENT ?? DEFAULT_CONTENT

  return {
    hero: override?.hero ?? base.hero ?? DEFAULT_CONTENT.hero,
    experience: override?.experience ?? base.experience ?? DEFAULT_CONTENT.experience,
    projects: override?.projects ?? base.projects ?? DEFAULT_CONTENT.projects,
    contact: override?.contact ?? base.contact ?? DEFAULT_CONTENT.contact,
  }
}

export default function App() {
  const { hero, experience, projects, contact } = usePortfolioContent()

  return (
    <main className="min-h-screen bg-background p-4 md:p-8">
      {hero.title && (
        <section className="mb-12 md:mb-20">
          <div className="max-w-6xl mx-auto text-center">
            <div className="relative mb-6">
              <img
                src={heroImg}
                alt={hero.title}
                className="w-auto max-w-48 mx-auto rounded-xl border border-border/50"
              />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">
              {hero.title}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              {hero.subtitle}
            </p>
          </div>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-12 md:mb-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Experience</h2>
            <div className="space-y-4">
              {experience.map((exp, idx) => (
                <div key={idx} className="rounded-lg border border-border/50 bg-card p-6">
                  <h3 className="text-xl font-medium mb-2">{exp.title}</h3>
                  {exp.subtitle && (
                    <p className="text-sm font-medium text-muted-foreground mb-1">{exp.subtitle}</p>
                  )}
                  <p className="text-muted-foreground">{exp.description}</p>
                  {exp.tags && exp.tags.length > 0 && (
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground mt-3">
                      {exp.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {projects.length > 0 && (
        <section className="mb-12 md:mb-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Projects</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((proj, idx) => (
                <div key={idx} className="rounded-lg border border-border/50 bg-card p-6 hover:bg-accent/10 transition-colors">
                  <h3 className="text-lg font-medium mb-2">{proj.title}</h3>
                  <p className="text-muted-foreground line-clamp-2 mb-4">{proj.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {proj.tags?.map((tag) => (
                      <span key={tag} className="text-xs font-medium uppercase tracking-wider text-muted/60 rounded bg-muted/20 px-2 py-1">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {contact.title && (
        <section className="mb-12 md:mb-20 border-t pt-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">{contact.title}</h2>
            <div className="flex gap-3">
              {contact.socialLinks.github && (
                <a
                  href={`https://github.com/${contact.socialLinks.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-primary hover:text-primary/90"
                >
                  GitHub
                </a>
              )}
              {contact.socialLinks.linkedin && (
                <a
                  href={`https://linkedin.com/in/${contact.socialLinks.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-primary hover:text-primary/90"
                >
                  LinkedIn
                </a>
              )}
              {contact.socialLinks.twitter && (
                <a
                  href={`https://x.com/${contact.socialLinks.twitter}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-primary hover:text-primary/90"
                >
                  X
                </a>
              )}
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              {contact.footer}
            </p>
          </div>
        </section>
      )}
    </main>
  )
}
