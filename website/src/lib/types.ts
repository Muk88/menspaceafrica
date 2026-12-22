import defaults from '../content/default.json'

export type Contact = { address: string; email: string; phone: string; social: string }

export type Site = {
  name: string
  tagline: string
  heroEyebrow: string
  heroTitle: string
  heroText: string
  heroImage: string
  whoWeAre: string[]
  whyItMatters: string
  vision: string
  mission: string
  approach: string
  partners: string
  quote: string
  quoteImage: string
  contact: Contact
}

export type Value = { id: string; title: string; text: string }
export type Program = { id: string; icon: string; title: string; text: string }
export type Support = { id: string; title: string; text: string; topic: string }
export type Story = {
  id: string
  title: string
  date: string
  image: string
  excerpt: string
  body: string
  published: boolean
}
export type EventItem = { id: string; title: string; date: string; location: string; text: string; link: string }
export type Member = { id: string; name: string; role: string; bio: string; image: string }

export type Content = {
  site: Site
  values: Value[]
  programs: Program[]
  support: Support[]
  stories: Story[]
  events: EventItem[]
  team: Member[]
}

export const defaultContent = defaults as Content

export type Message = {
  id: string
  date: string
  read: boolean
  name: string
  email: string
  topic: string
  message: string
}
