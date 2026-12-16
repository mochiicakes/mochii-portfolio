import { describe, expect, it } from 'vitest'
import { youtubeId } from './youtube'

describe('youtubeId', () => {
  it.each([
    'https://youtu.be/bXfBJvP_Th0',
    'https://youtu.be/bXfBJvP_Th0?si=abc123',
    'https://www.youtube.com/watch?v=bXfBJvP_Th0',
    'https://www.youtube.com/watch?feature=share&v=bXfBJvP_Th0&t=10',
    'https://youtube.com/shorts/bXfBJvP_Th0',
    'https://www.youtube-nocookie.com/embed/bXfBJvP_Th0',
    ' bXfBJvP_Th0 ',
  ])('reads the id from %s', (link) => {
    expect(youtubeId(link)).toBe('bXfBJvP_Th0')
  })
})
