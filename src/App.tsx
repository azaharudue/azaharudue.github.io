import { useEffect, useState } from 'react'
import { usePortfolioContent, type Locale } from '@/data/content'
import { filterPublicContent, isAdminRoute } from '@/lib/admin'
import { AdminPanel } from '@/components/AdminPanel'
import { SkipLink, SiteHeader, SiteFooter } from '@/components/SiteChrome'
import { Hero } from '@/components/Hero'
import { About, Capabilities, Experience, Education, Certifications, Projects, ProjectShowcase, Skills, Contact } from '@/components/Sections'

const LANGUAGE_KEY = 'portfolio_language'

export default function App() {
  const [locale, setLocale] = useState<Locale>(() =>
    window.localStorage.getItem(LANGUAGE_KEY) === 'de' ? 'de' : 'en',
  )
  const [admin, setAdmin] = useState(isAdminRoute)

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  useEffect(() => {
    const onHashChange = () => setAdmin(isAdminRoute())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const toggleLanguage = () => {
    const next: Locale = locale === 'en' ? 'de' : 'en'
    window.localStorage.setItem(LANGUAGE_KEY, next)
    setLocale(next)
  }

  const raw = usePortfolioContent(locale)

  if (admin) return <AdminPanel />

  const content = filterPublicContent(raw)
  const labels = content.labels

  return (
    <>
      <SkipLink label={labels.skipLink} />
      <SiteHeader
        name={content.hero.name}
        role={content.hero.role}
        company={content.hero.company}
        locale={locale}
        languageLabel={labels.languageLabel}
        darkThemeLabel={labels.darkThemeLabel}
        lightThemeLabel={labels.lightThemeLabel}
        navLabels={{
          about: content.about.title,
          aboutShort: labels.navAboutShort,
          experience: labels.experienceTitle,
          projects: labels.projectsTitle,
          projectsShort: labels.navProjectsShort,
          contact: content.contact.title,
        }}
        onLanguageToggle={toggleLanguage}
      />
      <main id="main" tabIndex={-1}>
        {content.hero.name && <Hero content={content.hero} labels={labels} />}
        {content.about.title && <About content={content.about} labels={labels} />}
        {content.capabilities.length > 0 && <Capabilities items={content.capabilities} labels={labels} />}
        {content.experience.length > 0 && <Experience items={content.experience} labels={labels} />}
        {content.education.length > 0 && <Education items={content.education} labels={labels} />}
        {content.certifications.length > 0 && <Certifications items={content.certifications} labels={labels} />}
        {content.projects.length > 0 && <Projects items={content.projects} labels={labels} />}
        {content.showcaseProjects.length > 0 && <ProjectShowcase items={content.showcaseProjects} labels={labels} />}
        {content.skills.length > 0 && <Skills groups={content.skills} labels={labels} />}
        {content.contact.title && <Contact content={content.contact} labels={labels} />}
      </main>
      {content.contact.footer && <SiteFooter text={content.contact.footer} />}
    </>
  )
}
