export type IconKey =
  | 'house'
  | 'toolbox'
  | 'folder'
  | 'palette'
  | 'gamepad'
  | 'address-book'
  | 'image'
  | 'puzzle'
  | 'campfire'
  | 'globe'
  | 'film'
  | 'star'
  | 'book'
  | 'devices'
  | 'grid'
  | 'bird'
  | 'shooting-star'
  | 'ski'
  | 'tree'

export interface NavItem {
  id: string
  label: string
  icon: IconKey
}

export interface NavGroup {
  id: string
  label: string
  icon: IconKey
  defaultExpanded: boolean
  items: NavItem[]
}

export interface ChangelogEntry {
  version: string
  date: string
  description: string
  active?: boolean
}

export interface PageContent {
  id: string
  breadcrumb: string
  icon: IconKey
  title: string
  primaryCtaLabel: string
  secondaryCtaLabel: string
  metadata: {
    date: string
    type: string
    version: string
    platform: string
  }
  leftColumn: string[]
  rightColumn: string[]
  hasHeroArtwork?: boolean
  hasPreviewCards?: boolean
}

export const TOP_NAV_ITEM: NavItem = {
  id: 'home',
  label: 'Home',
  icon: 'house',
}

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'apps-and-tools',
    label: 'Apps & Tools',
    icon: 'toolbox',
    defaultExpanded: true,
    items: [
      { id: 'editage', label: 'Editage', icon: 'image' },
      { id: 'juko', label: 'Juko', icon: 'puzzle' },
      { id: 'porch', label: 'Porch', icon: 'campfire' },
      { id: 'foreign-affairs', label: 'Foreign Affairs', icon: 'globe' },
    ],
  },
  {
    id: 'projects',
    label: 'Projects',
    icon: 'folder',
    defaultExpanded: true,
    items: [
      { id: 'showreels', label: 'Showreels', icon: 'film' },
      { id: 'branding', label: 'Branding', icon: 'star' },
      { id: 'print-and-art', label: 'Print & Art', icon: 'book' },
      { id: 'product-uix', label: 'Product & UI/X', icon: 'devices' },
      { id: 'web3', label: 'Web3', icon: 'grid' },
    ],
  },
  {
    id: 'art',
    label: 'Art',
    icon: 'palette',
    defaultExpanded: true,
    items: [
      { id: 'kacho', label: 'KACHŌ', icon: 'bird' },
      { id: 'name-oracle', label: 'Name Oracle', icon: 'shooting-star' },
    ],
  },
  {
    id: 'games',
    label: 'Games',
    icon: 'gamepad',
    defaultExpanded: true,
    items: [
      { id: 'srk-ski', label: 'SRK-SKI', icon: 'ski' },
      { id: 'sanrok-village', label: 'SANROK Village', icon: 'tree' },
    ],
  },
  {
    id: 'about-contact',
    label: 'About & Contact',
    icon: 'address-book',
    defaultExpanded: false,
    items: [
      { id: 'studio-notes', label: 'Studio Notes', icon: 'book' },
      { id: 'inquiries', label: 'Work Inquiries', icon: 'globe' },
    ],
  },
]

export const PORCH_PAGE: PageContent = {
  id: 'porch',
  breadcrumb: 'Porch',
  icon: 'campfire',
  title: 'Where the studio starts its day.',
  primaryCtaLabel: 'Open Porch',
  secondaryCtaLabel: 'GitHub',
  metadata: {
    date: '13 October 2026',
    type: 'Studio dashboard',
    version: '0.35.5',
    platform: 'Web, studio sign-in',
  },
  leftColumn: [
    "Porch is the first thing we open every morning: the studio's own dashboard, one page for what we used to look for in five places. Our calendars, the team's task board, the time where our clients are, and who in the studio is online, on a break or offline.",
    "Before Porch, the only way to know who was in, and what a designer was working on, was to message them. Porch puts the whole team on one screen, with each person's status and the tasks they're on, so nobody has to ask.",
  ],
  rightColumn: [
    "Every card has to pass one test: does it answer something we would otherwise go and look up? If it doesn't, it stays out. That keeps Porch simple on purpose, so the morning starts with what we need instead of everything at once. Each person sees their own day, laid out exactly the way the studio works.",
    "Porch is private, but it shows how we like to work: when an off-the-shelf tool doesn't fit, we build our own. If yours doesn't either, we can help you build one too.",
    'Made by Sandy at SANROK Studio, 2026.',
  ],
  hasHeroArtwork: true,
  hasPreviewCards: true,
}

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    version: 'v0.35.5',
    date: '26 Nov 2026',
    description: 'Sent back to review? It asks who reviews it again.',
    active: true,
  },
  {
    version: 'v0.35.4',
    date: '25 Nov 2026',
    description: "Says when your tasks aren't reaching your calendar.",
  },
  {
    version: 'v0.35.3',
    date: '20 Nov 2026',
    description: 'Goes live only after its checks pass.',
  },
]

export function getPageById(id: string): PageContent {
  if (id === 'porch') return PORCH_PAGE

  if (id === 'home') {
    return {
      ...PORCH_PAGE,
      id: 'home',
      breadcrumb: 'Home',
      icon: 'house',
      title: 'SANROK Studio index.',
      primaryCtaLabel: 'Explore Porch',
      metadata: {
        date: '26 November 2026',
        type: 'Studio archive',
        version: '0.35.5',
        platform: 'Web',
      },
    }
  }

  for (const group of NAV_GROUPS) {
    const found = group.items.find((item) => item.id === id)
    if (found) {
      return {
        ...PORCH_PAGE,
        id: found.id,
        breadcrumb: found.label,
        icon: found.icon,
        title: `${found.label} — studio craft.`,
        primaryCtaLabel: `Open ${found.label}`,
        metadata: {
          date: '13 October 2026',
          type: group.label,
          version: '0.35.5',
          platform: 'Web, studio sign-in',
        },
      }
    }
  }

  return PORCH_PAGE
}
