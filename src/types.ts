// Shapes for src/content.ts. Any string may contain [square-bracket] placeholders;
// they render as dashed chips until replaced.

export type Link = { label: string; href: string }

/** A song from /api/recently-played (api/recently-played.ts). */
export type PlayedTrack = {
  id: string
  title: string
  artists: string
  album: string
  /** Album art, about 640 px square. */
  art: string | null
  /** The track on open.spotify.com. */
  url: string
  playedAt: string
  /** A 30-second preview from Apple, or null when none matched. */
  preview: string | null
}

/** One thing she's wearing in the hero portrait. */
export type DripItem = {
  id: string
  name: string
  /** What kind of piece it is, e.g. Top: written on the stand-in until its photo exists. */
  kind: string
  /** The shop, or who made it. */
  where: string
  /** The product page. Leave out for something that can't be bought. */
  href?: string
  /** Square product photo under public/drip/. Missing files fall back to a painted card. */
  thumb: string
  /** Where on the portrait the line starts, in % of its width and height. */
  dot: { x: number; y: number }
  /**
   * Which side of the portrait the card sits, and how far down, in % of its
   * height. On the wide cover, `fit` centres it instead in a space that changes
   * with the window: 'above' the name (under the top bar), or 'below' it (above
   * the buttons). `y` is the fallback.
   */
  card: { side: 'left' | 'right'; y: number; fit?: 'above' | 'below' }
}

export type Drip = {
  label: string
  close: string
  heading: string
  /** The small labels on the phone-size cards, and the link text. */
  labels: { from: string; get: string; shop: string; none: string }
  items: DripItem[]
}

/** Recruiter mode shows "Around Tech", casual mode shows "Out of Tech". */
export type Mode = 'recruiter' | 'casual'

/** A place, tagged by its abbreviation, e.g. UK. */
export type Region = { name: string; abbr: string }

export type ProofRow = { claim: string; evidence: string; href?: string }

export type Bullet = { text: string; chip?: string; link?: Link }

export type Job = {
  id: string
  /** The job's tab label. */
  tab: string
  /** Where the work was, shown as a tag beside the tab label. */
  region: Region
  /** The company's or work's site. Leave out, or use a [placeholder], to show no link. */
  href?: string
  /** Screenshot path under public/. Missing files fall back to a painted card. */
  thumbnail: string
  org: string
  role: string
  dates: string
  location?: string
  bullets: Bullet[]
  meta?: { label: string; text: string }
}

export type CaseStudy = {
  id: string
  title: string
  problem: string
  role: string
  /** A list renders as numbered steps; a string renders as a sentence. */
  built: string | string[]
  /** Optional: leave out to hide the "Key decisions" row. */
  decisions?: string
  /** Optional: leave out to hide the "Result" row. */
  result?: string
  /** Small qualifier shown after the result, e.g. "Self-reported". */
  resultNote?: string
}

export type ProjectStatus = 'Live' | 'In development' | 'Desktop app'

export type Project = {
  slug: string
  title: string
  status: ProjectStatus
  description: string
  stack: string[]
  /** Deployed URL. A [placeholder] shows the card as "Link coming soon". */
  href: string
  /** Screenshot path under public/. Missing files fall back to a painted title card. */
  thumbnail: string
}

export type AutomationLink = { kind: 'case'; caseId: string } | { kind: 'external'; href: string } | null

export type Automation = {
  slug: string
  title: string
  scale: string
  nodes: string[]
  description: string
  stack: string[]
  link: AutomationLink
}

export type ToolGroup = { area: string; tools: string }

/** One card in the casual-mode fan (Gaming, Hobbies). */
export type Moment = {
  slug: string
  title: string
  detail: string
  when?: string
  /** Photo under public/casual/. Missing files fall back to a painted card. */
  image: string
}

export type RecruiterTabId = 'proof' | 'leadership' | 'cases' | 'how-i-work'

/** A leadership item. `kind` marks work nobody asked for (initiative) or unpaid (volunteer). */
export type LeadershipKind = 'initiative' | 'volunteer'
export type LeadershipItem = { title: string; chip?: string; text?: string; kind?: LeadershipKind }
export type LeadershipGroup = { id: string; heading: string; period: string; items: LeadershipItem[] }
export type CasualTabId = 'gaming' | 'hobbies'

export type Tab<Id extends string> = { id: Id; label: string }

export type Content = {
  meta: { title: string; description: string }
  gate: {
    /** The loading screen: a line for each thing it waits for, then the last one. */
    loading: { files: string; light: string; flowers: string; ready: string }
    prompt: string
    hint: string
    skip: string
  }
  hero: {
    name: string
    /** Set huge behind the portrait. */
    firstName: string
    /** Signed across the first name. */
    lastName: string
    /** Says where the card's arrow goes. */
    more: string
    /** A cut-out (transparent PNG) under public/, standing on the section's floor. */
    portrait: { src: string; alt: string; width: number; height: number }
    /** The opening card fades through these. The first is the job title search engines see. */
    roles: { title: string; text: string; note: string }[]
    rolesLabel: string
    primaryCta: Link
    /** "Cop my drip?": what she's wearing in the portrait, with where to buy it. Casual mode only. */
    drip: Drip
  }
  tagline: { line1: string; line2: string }
  fan: { recruiterGroup: string }
  modes: { label: string; recruiter: string; casual: string }
  worlds: {
    recruiter: { title: string; intro: string; projectsIntro: string; tabsTitle: string; tabs: Tab<RecruiterTabId>[] }
    casual: { title: string; intro: string; tabs: Tab<CasualTabId>[] }
  }
  proof: { claimHeading: string; evidenceHeading: string; rows: ProofRow[] }
  experience: Job[]
  leadership: { intro: string; kinds: Record<LeadershipKind, string>; groups: LeadershipGroup[] }
  /** The introductory video under the Around Tech header: its YouTube link. */
  introVideo: { youtube: string; title: string; caption: string; note: string }
  /** The recruiter scroll sections after the worlds, each between dividers. */
  sections: Record<'experience' | 'automations', { title: string; intro: string }>
  background: {
    heading: string
    /** Its tab label among the jobs. */
    tab: string
    region: Region
    degree: string
    awards: string
    certs: string
  }
  caseHeadings: { problem: string; role: string; built: string; decisions: string; result: string }
  caseStudies: CaseStudy[]
  projects: Project[]
  automations: Automation[]
  cardLabels: { visit: string; visitSite: string; readCase: string; comingSoon: string; scale: string; stack: string }
  howIWork: { principles: string[]; toolboxHeading: string; toolbox: ToolGroup[] }
  casual: Record<CasualTabId, Moment[]>
  contact: {
    title: string
    /** The card is a class in an editor: its name, bases and two methods. `hello` is read out in its place. */
    code: { hello: string; name: string; bases: string[]; info: string; open: string }
    selfie: { src: string; alt: string; caption: string }
    openTo: { roles: string[]; type: string[]; where: string }
    email: string
    copy: string
    copied: string
    copyFailed: string
    /** `text` is what the card shows for the address. */
    links: (Link & { icon: 'linkedin' | 'github'; text: string })[]
  }
  /** Casual mode's last screen: the songs she played last, live from Spotify (api/recently-played.ts). */
  recentlyPlayed: {
    title: string
    intro: string
    /** "{n} min ago" style labels; {n} is replaced. */
    ago: { now: string; minutes: string; hours: string; days: string }
    /** Starts listening through from that song. */
    play: string
    pause: string
    /** The link to the song on Spotify, on touch screens. */
    open: string
    noPreview: string
    soundHint: string
    empty: string
  }
  footer: string
}
