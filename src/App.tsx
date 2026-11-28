import { usePortfolioContent } from '@/data/content'
import { SkipLink, SiteHeader, SiteFooter } from '@/components/SiteChrome'
import { Hero } from '@/components/Hero'
import { About, Experience, Education, Projects, Skills, Contact } from '@/components/Sections'

export default function App() {
  const content = usePortfolioContent()

  return (
    <>
      <SkipLink />
      <SiteHeader name={content.hero.name} role={content.hero.role} company={content.hero.company} />
      <main id="main" tabIndex={-1}>
        <Hero content={content.hero} />
        <About content={content.about} />
        <Experience items={content.experience} />
        <Education items={content.education} />
        <Projects items={content.projects} />
        <Skills groups={content.skills} />
        <Contact content={content.contact} />
      </main>
      <SiteFooter text={content.contact.footer} />
    </>
  )
}
