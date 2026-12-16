/** The video id from any YouTube link: youtu.be/ID, watch?v=ID, shorts/ID or embed/ID. A bare id is returned as it is. */
export function youtubeId(link: string): string {
  const m = link.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/)([\w-]{11})/)
  return m ? m[1] : link.trim()
}
