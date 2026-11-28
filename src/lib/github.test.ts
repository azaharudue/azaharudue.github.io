import { describe, it, expect, vi, afterEach } from 'vitest'
import { putFile } from './github'

describe('putFile', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('surfaces a 403 as a permission problem', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      status: 403,
      json: async () => ({ message: 'Resource not accessible by integration' }),
    }))

    await expect(putFile('token', 'src/data/content.json', 'YQ==', 'sha', 'msg'))
      .rejects.toThrow(/Contents: write/)
  })
})
