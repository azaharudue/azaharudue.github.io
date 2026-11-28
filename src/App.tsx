import { useEffect, useState } from 'react'
import { usePortfolioContent, type Locale } from '@/data/content'
import { SkipLink, SiteHeader, SiteFooter } from '@/components/SiteChrome'
import { Hero } from '@/components/Hero'
import { About, Experience, Education, Projects, Skills, Contact } from '@/components/Sections'

const LANGUAGE_KEY = 'portfolio_language'

export default function App() {
  const [locale, setLocale] = useState<Locale>(() =>
    window.localStorage.getItem(LANGUAGE_KEY) === 'de' ? 'de' : 'en',
  )

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const content = usePortfolioContent(locale)
  const labels = content.labels

  const toggleLanguage = () => {
    const next: Locale = locale === 'en' ? 'de' : 'en'
    window.localStorage.setItem(LANGUAGE_KEY, next)
    setLocale(next)
  }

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
        <Hero content={content.hero} capabilities={content.capabilities} labels={labels} />
        <About content={content.about} labels={labels} />
        <Experience items={content.experience} labels={labels} />
        <Education items={content.education} labels={labels} />
        <Projects items={content.projects} labels={labels} />
        <Skills groups={content.skills} labels={labels} />
        <Contact content={content.contact} labels={labels} />
      </main>
      <SiteFooter text={content.contact.footer} />
    </>
  )
}
