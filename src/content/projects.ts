export type Tone = 'sun' | 'fire' | 'sea' | 'leaf' | 'rose' | 'grape' | 'sky'

interface Project {
  title: string
  href: string
  tone: Tone
}

export const projects = {
  icn: { title: 'ICN lab monitoring', href: '/work/icn-observability', tone: 'fire' },
  clepsydra: { title: 'Clepsydra', href: '/work/clepsydra', tone: 'sea' },
  bcc: { title: 'BCC provisioning portal', href: '/work/bcc-provisioning-portal', tone: 'leaf' },
} as const satisfies Record<string, Project>

export type ProjectId = keyof typeof projects

export function toneOf(path: string): Tone {
  return Object.values<Project>(projects).find(({ href }) => href === path)?.tone ?? 'sun'
}
