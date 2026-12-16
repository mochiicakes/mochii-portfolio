import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// vercel.json allows the inline script in index.html by its hash. If that
// script changes, the browser blocks it in production; this test catches it
// first. Fix: put the new hash (printed below) in vercel.json's script-src.
describe('Content-Security-Policy', () => {
  const html = readFileSync('index.html', 'utf8')
  const vercel = JSON.parse(readFileSync('vercel.json', 'utf8')) as {
    headers: { headers: { key: string; value: string }[] }[]
  }
  const csp = vercel.headers.flatMap((h) => h.headers).find((h) => h.key === 'Content-Security-Policy')?.value ?? ''

  it('allows every inline script in index.html by hash', () => {
    const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1])
    expect(scripts.length).toBeGreaterThan(0)
    for (const body of scripts) {
      const hash = `'sha256-${createHash('sha256').update(body).digest('base64')}'`
      expect(csp, `missing ${hash} in vercel.json script-src`).toContain(hash)
    }
  })

  it('blocks framing, plugins and unlisted scripts', () => {
    expect(csp).toContain("frame-ancestors 'none'")
    expect(csp).toContain("object-src 'none'")
    expect(csp).not.toMatch(/script-src[^;]*'unsafe-(inline|eval)'/)
  })
})
