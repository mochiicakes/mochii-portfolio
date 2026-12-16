// Fails when a tracked file is over 1 MiB, so big videos or images go to a
// host (YouTube, a CDN) instead of the repo. Part of `npm run check`.
import { execFileSync } from 'node:child_process'
import { statSync } from 'node:fs'

const LIMIT = 1024 * 1024
const files = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter(Boolean)
const big = files.filter((f) => {
  try {
    return statSync(f).size > LIMIT
  } catch {
    return false // listed but deleted in the working tree
  }
})
if (big.length) {
  console.error(`Files over 1 MiB:\n${big.map((f) => `  ${f}`).join('\n')}`)
  process.exit(1)
}
console.log(`large-files: ${files.length} tracked files, none over 1 MiB`)
