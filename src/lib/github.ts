const REPO = 'azaharudue/azaharudue.github.io'
const API = 'https://api.github.com'

export type RemoteFile = { content: string; sha: string }

const headers = (token: string) => ({
  Authorization: `Bearer ${token}`,
  Accept: 'application/vnd.github+json',
})

export async function getFile(token: string, path: string): Promise<RemoteFile> {
  const response = await fetch(`${API}/repos/${REPO}/contents/${path}?ref=main`, {
    headers: headers(token),
  })
  if (!response.ok) throw new Error(`Read failed (${response.status})`)
  const data = await response.json()
  return { content: String(data.content).replace(/\n/g, ''), sha: data.sha }
}

export async function putFile(
  token: string,
  path: string,
  content: string,
  sha: string,
  message: string,
): Promise<void> {
  const response = await fetch(`${API}/repos/${REPO}/contents/${path}`, {
    method: 'PUT',
    headers: { ...headers(token), 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, content, sha, branch: 'main' }),
  })
  if (!response.ok) throw new Error(`Save failed (${response.status})`)
}
