import { useEffect, useState, type FormEvent } from 'react'
import type { Locale, PortfolioContent } from '@/data/content'
import { clearToken, decodeContent, encodeContent, getToken, setToken } from '@/lib/admin'
import { getFile, putFile } from '@/lib/github'

const FILES: Record<Locale, string> = {
  en: 'src/data/content.json',
  de: 'src/data/content.de.json',
}

type EditorProps = {
  value: any
  onChange: (next: any) => void
}

function Editor({ value, onChange }: EditorProps) {
  if (typeof value === 'string') {
    return (
      <textarea
        value={value}
        rows={value.length > 120 ? 4 : 2}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded-lg border border-line bg-panel px-3 py-2 text-sm text-text focus:border-violet focus-visible:ring-2 focus-visible:ring-lilac focus-visible:ring-offset-2 focus-visible:ring-offset-panel"
      />
    )
  }

  if (Array.isArray(value)) {
    if (value.every((item) => typeof item === 'string')) {
      return (
        <textarea
          value={value.join('\n')}
          rows={3}
          onChange={(event) => onChange(event.target.value.split('\n'))}
          className="mt-1 w-full rounded-lg border border-line bg-panel px-3 py-2 text-sm text-text focus:border-violet focus-visible:ring-2 focus-visible:ring-lilac focus-visible:ring-offset-2 focus-visible:ring-offset-panel"
        />
      )
    }
    const seed = value[0]
      ? Object.fromEntries(Object.keys(value[0]).map((key) => [key, typeof value[0][key] === 'string' ? '' : value[0][key]]))
      : {}
    return (
      <div className="mt-2 space-y-4">
        {value.map((item, index) => (
          <div key={index} className="rounded-lg border border-line bg-panel/60 p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted">Block {index + 1}</span>
              <button
                type="button"
                onClick={() => onChange(value.filter((_, i) => i !== index))}
                className="rounded border border-line px-2 py-1 font-mono text-[11px] text-muted hover:border-lilac hover:text-lilac"
              >
                Remove
              </button>
            </div>
            <Editor value={item} onChange={(next) => onChange(value.map((v, i) => (i === index ? next : v)))} />
          </div>
        ))}
        <button
          type="button"
          onClick={() => onChange([...value, seed])}
          className="rounded-lg border border-line px-3 py-2 text-xs font-semibold text-text hover:border-lilac hover:text-lilac"
        >
          + Add block
        </button>
      </div>
    )
  }

  if (value && typeof value === 'object') {
    return (
      <div className="mt-2 space-y-4">
        {Object.entries(value).map(([key, val]) => (
          <div key={key}>
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted">{key}</p>
            {key === 'audience' ? (
              <select
                value={String(val ?? 'public')}
                onChange={(event) => onChange({ ...value, [key]: event.target.value })}
                className="mt-1 rounded-lg border border-line bg-panel px-3 py-2 text-sm text-text focus:border-violet focus-visible:ring-2 focus-visible:ring-lilac focus-visible:ring-offset-2 focus-visible:ring-offset-panel"
              >
                <option value="public">public</option>
                <option value="onlyme">onlyme</option>
              </select>
            ) : (
              <Editor value={val} onChange={(next) => onChange({ ...value, [key]: next })} />
            )}
          </div>
        ))}
      </div>
    )
  }

  return null
}

export function AdminPanel() {
  const [token, setTokenState] = useState<string | null>(() => getToken())
  const [tokenInput, setTokenInput] = useState('')
  const [drafts, setDrafts] = useState<Partial<Record<Locale, PortfolioContent>>>({})
  const [shas, setShas] = useState<Partial<Record<Locale, string>>>({})
  const [locale, setLocale] = useState<Locale>('en')
  const [section, setSection] = useState('hero')
  const [status, setStatus] = useState('')

  useEffect(() => {
    if (!token) return
    let active = true
    const load = async () => {
      try {
        const nextDrafts: Partial<Record<Locale, PortfolioContent>> = {}
        const nextShas: Partial<Record<Locale, string>> = {}
        for (const key of ['en', 'de'] as Locale[]) {
          const file = await getFile(token, FILES[key])
          nextDrafts[key] = JSON.parse(decodeContent(file.content)) as PortfolioContent
          nextShas[key] = file.sha
        }
        if (active) {
          setDrafts(nextDrafts)
          setShas(nextShas)
          setStatus('Loaded. Edit a block, then save to publish.')
        }
      } catch (error) {
        if (active) setStatus(`Load failed (${error instanceof Error ? error.message : 'unknown error'})`)
      }
    }
    load()
    return () => { active = false }
  }, [token])

  const login = (event: FormEvent) => {
    event.preventDefault()
    setToken(tokenInput.trim())
    setTokenState(tokenInput.trim())
  }

  const logout = () => {
    clearToken()
    setTokenState(null)
    setDrafts({})
  }

  const save = async () => {
    if (!token || !drafts[locale] || !shas[locale]) return
    setStatus('Saving…')
    try {
      const json = JSON.stringify(drafts[locale], null, 2)
      await putFile(token, FILES[locale], encodeContent(`${json}\n`), shas[locale], `Update ${locale} portfolio content from admin panel`)
      setStatus(`Saved ${locale}. Publishing to ahcheck.info…`)
    } catch (error) {
      setStatus(`Save failed (${error instanceof Error ? error.message : 'unknown error'})`)
    }
  }

  const draft = drafts[locale]

  if (!token) {
    return (
      <main id="main" className="mx-auto max-w-xl px-5 py-20">
        <h1 className="font-display text-3xl font-bold">Admin</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Sign in with a fine-grained GitHub token that has Contents: write on this repository only.
          The token is kept in this tab's session storage, is never written to disk, and is cleared when you sign out.
        </p>
        <form onSubmit={login} className="mt-8 space-y-4">
          <label htmlFor="admin-token" className="block font-mono text-[11px] uppercase tracking-widest text-muted">
            GitHub token
          </label>
          <input
            id="admin-token"
            type="password"
            autoComplete="off"
            value={tokenInput}
            onChange={(event) => setTokenInput(event.target.value)}
            className="w-full rounded-lg border border-line bg-panel px-4 py-3 text-sm text-text focus:border-violet focus-visible:ring-2 focus-visible:ring-lilac focus-visible:ring-offset-2 focus-visible:ring-offset-panel"
          />
          <button type="submit" className="btn-primary px-5 py-3 text-sm">Sign in</button>
        </form>
        <p className="mt-6 font-mono text-[11px] text-muted">
          <a className="underline hover:text-lilac" href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener noreferrer">Create a fine-grained token</a>
          {' · '}
          <a className="underline hover:text-lilac" href="#/">Back to site</a>
        </p>
      </main>
    )
  }

  return (
    <main id="main" className="mx-auto max-w-4xl px-5 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-3xl font-bold">Admin</h1>
        <div className="flex gap-2">
          <a href="#/" className="rounded-lg border border-line px-3 py-2 text-xs font-semibold text-text">View site</a>
          <button type="button" onClick={logout} className="rounded-lg border border-line px-3 py-2 text-xs font-semibold text-text">Sign out</button>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {(['en', 'de'] as Locale[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => { setLocale(key); setSection('hero') }}
            className={`rounded-lg px-4 py-2 text-xs font-semibold ${locale === key ? 'btn-primary' : 'border border-line text-text'}`}
          >
            {key.toUpperCase()}
          </button>
        ))}
      </div>

      {draft ? (
        <>
          <div className="mt-6 flex flex-wrap gap-2">
            {Object.keys(draft).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setSection(key)}
                className={`rounded-md px-3 py-1 font-mono text-[11px] ${section === key ? 'bg-violet/15 text-lilac' : 'border border-line text-muted'}`}
              >
                {key}
              </button>
            ))}
          </div>
          <section className="mt-6 rounded-xl border border-line bg-panel/60 p-6">
            <Editor
              value={(draft as any)[section]}
              onChange={(next) => setDrafts({ ...drafts, [locale]: { ...draft, [section]: next } })}
            />
          </section>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button type="button" onClick={save} className="btn-primary px-5 py-3 text-sm">Save &amp; publish</button>
            <p role="status" aria-live="polite" className="font-mono text-[11px] text-muted">{status}</p>
          </div>
        </>
      ) : (
        <p className="mt-8 text-sm text-muted">{status || 'Loading content…'}</p>
      )}
    </main>
  )
}
