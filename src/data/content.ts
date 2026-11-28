import { useState } from 'react'
import rawContent from './content.json'

export type HeroContent = {
  name: string
  role: string
  company: string
  location: string
  eyebrow: string
  tagline: string
  primaryCta: string
  secondaryCta: string
}

export type AboutContent = {
  title: string
  paragraphs: string[]
  focus: string[]
}

export type ExperienceItem = {
  role: string
  company: string
  period: string
  location: string
  description: string
  tags: string[]
}

export type EducationItem = {
  degree: string
  school: string
  period: string
}

export type ProjectItem = {
  title: string
  description: string
  tags: string[]
}

export type SkillGroup = {
  title: string
  items: string[]
}

export type ContactContent = {
  title: string
  description: string
  socialLinks: { github?: string; linkedin?: string }
  footer: string
}

export type PortfolioContent = {
  hero: HeroContent
  about: AboutContent
  experience: ExperienceItem[]
  education: EducationItem[]
  projects: ProjectItem[]
  skills: SkillGroup[]
  contact: ContactContent
}

export const bundledContent = rawContent as PortfolioContent

const OVERRIDE_KEY = 'portfolio_admin_override'

export function usePortfolioContent(): PortfolioContent {
  const [override] = useState<Partial<PortfolioContent> | null>(() => {
    try {
      const stored = window.localStorage.getItem(OVERRIDE_KEY)
      return stored ? JSON.parse(stored) as Partial<PortfolioContent> : null
    } catch (error) {
      console.error('Invalid admin override:', error)
      return null
    }
  })

  return {
    hero: override?.hero ?? bundledContent.hero,
    about: override?.about ?? bundledContent.about,
    experience: override?.experience ?? bundledContent.experience,
    education: override?.education ?? bundledContent.education,
    projects: override?.projects ?? bundledContent.projects,
    skills: override?.skills ?? bundledContent.skills,
    contact: override?.contact ?? bundledContent.contact,
  }
}
