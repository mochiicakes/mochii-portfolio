import { afterEach, describe, expect, it, vi } from 'vitest'
import { GET } from './recently-played.js'

afterEach(() => {
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

describe('GET /api/recently-played', () => {
  it('does not reveal why it failed', async () => {
    vi.stubEnv('SPOTIFY_CLIENT_ID', '')
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const body = await (await GET()).json()
    expect(body).toEqual({ tracks: [], reason: 'unavailable' })
    expect(JSON.stringify(body)).not.toMatch(/env|spotify/i)
  })
})
