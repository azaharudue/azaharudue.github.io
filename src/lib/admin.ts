import type { PortfolioContent } from '@/data/content'

export type Audience = 'public' | 'onlyme'

const TOKEN_KEY = 'portfolio_admin_token'

export function isAdminRoute(): boolean {
  return window.location.hash === '#/admin'
}

export function getToken(): string | null {
  return window.sessionStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string): void {
  window.sessionStorage.setItem(TOKEN_KEY, token)
}

export function clearToken(): void {
  window.sessionStorage.removeItem(TOKEN_KEY)
}

export function encodeContent(text: string): string {
  return btoa(unescape(encodeURIComponent(text)))
}

export function decodeContent(base64: string): string {
  return decodeURIComponent(escape(atob(base64)))
}

function isPublic(block: { audience?: Audience }): boolean {
  return block.audience !== 'onlyme'
}

export function filterPublicContent(content: PortfolioContent): PortfolioContent {
  return {
    ...content,
    hero: isPublic(content.hero)
      ? content.hero
      : { ...content.hero, name: '', tagline: '', primaryCta: '', secondaryCta: '' },
    capabilities: content.capabilities.filter(isPublic),
    about: isPublic(content.about)
      ? content.about
      : { ...content.about, title: '', paragraphs: [], focus: [] },
    experience: content.experience.filter(isPublic),
    education: content.education.filter(isPublic),
    certifications: content.certifications.filter(isPublic),
    projects: content.projects.filter(isPublic),
    showcaseProjects: content.showcaseProjects.filter(isPublic),
    skills: content.skills.filter(isPublic),
    contact: isPublic(content.contact)
      ? content.contact
      : { ...content.contact, title: '', description: '', socialLinks: {} },
  }
}
