import { useState } from 'react'
import enContent from './content.json'
import deContent from './content.de.json'

export type Audience = 'public' | 'onlyme'

export type HeroContent = {
  audience?: Audience
  name: string
  role: string
  company: string
  location: string
  eyebrow: string
  tagline: string
  primaryCta: string
  secondaryCta: string
}

export type Labels = {
  aboutEyebrow: string
  aboutFocusTitle: string
  experienceTitle: string
  experienceEyebrow: string
  educationTitle: string
  educationEyebrow: string
  certificationsTitle: string
  certificationsEyebrow: string
  verifyLabel: string
  projectsTitle: string
  projectsEyebrow: string
  projectsShowcaseTitle: string
  projectsShowcaseEyebrow: string
  projectStatusConcept: string
  viewProjectLabel: string
  skillsTitle: string
  skillsEyebrow: string
  contactEyebrow: string
  capabilitiesEyebrow: string
  capabilitiesTitle: string
  flowTitle: string
  flowEyebrow: string
  flowInput: string
  flowProcess: string
  flowOutput: string
  flowDelivery: string
  emailLabel: string
  formName: string
  formEmail: string
  formMessage: string
  formSubmit: string
  formHint: string
  errorName: string
  errorEmail: string
  errorMessage: string
  errorNoEmail: string
  mailSubjectPrefix: string
  languageLabel: string
  navAboutShort: string
  navProjectsShort: string
  skipLink: string
  darkThemeLabel: string
  lightThemeLabel: string
}

export type Certification = {
  audience?: Audience
  title: string
  issuer: string
  icon: 'microsoft' | 'anthropic' | 'credly' | 'award'
  url: string
}

export type ShowcaseProject = {
  audience?: Audience
  title: string
  description: string
  tags: string[]
  status: string
  url: string
  icon: 'workflow' | 'shield' | 'brain'
}

export type Capability = {
  audience?: Audience
  title: string
  description: string
  icon: 'workflow' | 'brain' | 'shield' | 'code'
}

export type AboutContent = {
  audience?: Audience
  title: string
  paragraphs: string[]
  focus: string[]
}

export type ExperienceItem = {
  audience?: Audience
  role: string
  company: string
  period: string
  location: string
  description: string
  tags: string[]
}

export type EducationItem = {
  audience?: Audience
  degree: string
  school: string
  period: string
}

export type ProjectItem = {
  audience?: Audience
  title: string
  description: string
  tags: string[]
}

export type SkillGroup = {
  audience?: Audience
  title: string
  items: string[]
}

export type ContactContent = {
  audience?: Audience
  title: string
  description: string
  email: string
  socialLinks: { github?: string; linkedin?: string }
  footer: string
}

export type PortfolioContent = {
  hero: HeroContent
  capabilities: Capability[]
  labels: Labels
  about: AboutContent
  experience: ExperienceItem[]
  education: EducationItem[]
  certifications: Certification[]
  projects: ProjectItem[]
  showcaseProjects: ShowcaseProject[]
  skills: SkillGroup[]
  contact: ContactContent
}

export type Locale = 'en' | 'de'

export const contentByLocale: Record<Locale, PortfolioContent> = {
  en: enContent as PortfolioContent,
  de: deContent as PortfolioContent,
}

const OVERRIDE_KEY = 'portfolio_admin_override'

export function usePortfolioContent(locale: Locale): PortfolioContent {
  const [override] = useState<Partial<PortfolioContent> | null>(() => {
    try {
      const stored = window.localStorage.getItem(OVERRIDE_KEY)
      return stored ? JSON.parse(stored) as Partial<PortfolioContent> : null
    } catch (error) {
      console.error('Invalid admin override:', error)
      return null
    }
  })

  const base = contentByLocale[locale]

  return {
    hero: override?.hero ?? base.hero,
    capabilities: override?.capabilities ?? base.capabilities,
    labels: override?.labels ?? base.labels,
    about: override?.about ?? base.about,
    experience: override?.experience ?? base.experience,
    education: override?.education ?? base.education,
    certifications: override?.certifications ?? base.certifications,
    projects: override?.projects ?? base.projects,
    showcaseProjects: override?.showcaseProjects ?? base.showcaseProjects,
    skills: override?.skills ?? base.skills,
    contact: override?.contact ?? base.contact,
  }
}
