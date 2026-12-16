import { useState, type MouseEvent } from 'react'
import { content } from '../content'
import { youtubeId } from '../lib/youtube'

/**
 * The introductory video, under the Around Tech header. It shows YouTube's
 * still with a play mark, and loads the player in the page only when pressed,
 * so the page does not pay for YouTube up front. Without JavaScript the still
 * links to the video on YouTube.
 */
export function IntroVideo() {
  const v = content.introVideo
  const id = youtubeId(v.youtube)
  const [playing, setPlaying] = useState(false)
  const play = (e: MouseEvent) => {
    e.preventDefault()
    setPlaying(true)
  }
  return (
    <figure className="intro-video">
      <div className="intro-video-frame pane">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
            title={v.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <a className="intro-video-cover" href={`https://www.youtube.com/watch?v=${id}`} onClick={play}>
            {/* The full-size 16:9 still; the small one is 4:3 with black bars, so it
                looks blurred and cropped. Not every video has the full size. */}
            <img
              src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
              onError={(e) => {
                e.currentTarget.onerror = null
                e.currentTarget.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
              }}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <span className="intro-video-play" aria-hidden="true" />
            <span className="sr-only">Play: {v.title}</span>
          </a>
        )}
      </div>
      <figcaption className="intro-video-caption">
        {v.caption}
        <small className="intro-video-note">{v.note}</small>
      </figcaption>
    </figure>
  )
}
