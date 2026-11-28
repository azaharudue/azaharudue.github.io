import { describe, it, expect, beforeEach } from 'vitest'
import { filterPublicContent, isAdminRoute, encodeContent, decodeContent, getToken, setToken, clearToken } from './admin'
import { contentByLocale } from '../data/content'

describe('admin utilities', () => {
  beforeEach(() => {
    window.location.hash = ''
    window.sessionStorage.clear()
  })

  it('hides onlyme blocks from public content', () => {
    const base = contentByLocale.en
    const filtered = filterPublicContent({
      ...base,
      experience: [
        { ...base.experience[0], audience: 'onlyme' },
        { ...base.experience[1], audience: 'public' },
      ],
      projects: [{ ...base.projects[0], audience: 'onlyme' }],
      capabilities: [{ ...base.capabilities[0], audience: 'onlyme' }, base.capabilities[1]],
      about: { ...base.about, audience: 'onlyme' },
    })

    expect(filtered.experience).toHaveLength(1)
    expect(filtered.experience[0].company).toBe(base.experience[1].company)
    expect(filtered.projects).toHaveLength(0)
    expect(filtered.capabilities).toHaveLength(1)
    expect(filtered.about.title).toBe('')
  })

  it('detects the admin hash route', () => {
    expect(isAdminRoute()).toBe(false)
    window.location.hash = '#/admin'
    expect(isAdminRoute()).toBe(true)
  })

  it('round-trips unicode through base64 content encoding', () => {
    const text = 'Über mich — KI & GenAI · β'
    expect(decodeContent(encodeContent(text))).toBe(text)
  })

  it('keeps the token in session storage only', () => {
    setToken('secret-token')
    expect(getToken()).toBe('secret-token')
    expect(window.localStorage.getItem('portfolio_admin_token')).toBeNull()
    clearToken()
    expect(getToken()).toBeNull()
  })
})
