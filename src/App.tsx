import { useState, useEffect } from 'react'
import heroImg from '@/assets/hero.png'

const DEFAULT_HERO = {
  title: 'Portfolio',
  subtitle: 'Full-Stack AI Engineer building intelligent applications with modern web technologies.',
}

const DEFAULT_EXPERIENCE: readonly [] = []

const DEFAULT_PROJECTS: readonly [] = []

const DEFAULT_CONTACT = {
  title: 'Contact',
  socialLinks: { github: '', linkedin: '', twitter: '' },
  footer: 'Built with React + Vite + TypeScript + shadcn/ui',
}

// Load content from JSON, with optional override from localStorage for admin edits
const DEFAULT_CONTENT_URL = '/data/content.json'

function usePortfolioContent() {
  const [rawContent, setRawContent] = useState<any>({
    hero: DEFAULT_HERO,
    experience: DEFAULT_EXPERIENCE,
    projects: DEFAULT_PROJECTS,
    contact: DEFAULT_CONTACT,
  })

  const [overrideContent, setOverrideContent] = useState<any>(null)

  useEffect(() => {
    const loadContent = async () => {
      const storedOverride = typeof window !== 'undefined'
        ? localStorage.getItem('portfolio_admin_override')
        : null

      if (storedOverride) {
        try { setOverrideContent(JSON.parse(storedOverride)) } catch (e) { console.error(e) }
      }

      try {
        const response = await fetch(DEFAULT_CONTENT_URL + '?' + new Date().getTime())
        const defaultData = await response.json()
        setRawContent({
          hero: defaultData.hero || DEFAULT_HERO,
          experience: defaultData.experience || DEFAULT_EXPERIENCE,
          projects: defaultData.projects || DEFAULT_PROJECTS,
          contact: defaultData.contact || DEFAULT_CONTACT,
        })
      } catch (e) {
        console.error('Failed to load content from JSON, using defaults:', e)
      }
    }

    loadContent()
  }, [])

  // Merge: admin override > JSON content > defaults
  const getValue = (override: any, source: any, fallback: any) => override ?? source ?? fallback

  return {
    hero: getValue(overrideContent?.hero, rawContent.hero, DEFAULT_HERO),
    experience: getValue(overrideContent?.experience, rawContent.experience, DEFAULT_EXPERIENCE),
    projects: getValue(overrideContent?.projects, rawContent.projects, DEFAULT_PROJECTS),
    contact: getValue(overrideContent?.contact, rawContent.contact, DEFAULT_CONTACT),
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
              {experience.map((exp: any, idx: number) => (
                <div key={idx} className="rounded-lg border border-border/50 bg-card p-6">
                  <h3 className="text-xl font-medium mb-2">{exp.title}</h3>
                  <p className="text-muted-foreground">{exp.description}</p>
                  {exp.tags?.length && (
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      {exp.tags.map((tag: string) => (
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
              {projects.map((proj: any, idx: number) => (
                <div key={idx} className="rounded-lg border border-border/50 bg-card p-6 hover:bg-accent/10 transition-colors">
                  <h3 className="text-lg font-medium mb-2">{proj.title}</h3>
                  <p className="text-muted-foreground line-clamp-2 mb-4">{proj.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {proj.tags?.map((tag: string) => (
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