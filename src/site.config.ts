import { PROFILE_PHOTO, SCREENSHOT } from './lib/image-specs.ts'

type LocalImage = `/images/${string}`

interface SiteConfig {
  url: string
  name: string
  initials: string
  profilePhoto: LocalImage | null
  openGraphImage: LocalImage | null
  cv: { href: string; fileName: string; note: string }
  email: string
  github: { href: string; label: string }
  linkedin: { href: string; label: string }
}

export const site: SiteConfig = {
  url: 'https://ablebil.vercel.app',
  name: 'Muhammad Hafizh Faiqunnabil',
  initials: 'MHF',
  profilePhoto: null,
  openGraphImage: null,
  cv: {
    href: '/cv/Muhammad_Hafizh_Faiqunnabil_CV.pdf',
    fileName: 'Muhammad_Hafizh_Faiqunnabil_CV.pdf',
    note: 'PDF, 2 pages',
  },
  email: 'hafizhfaiq07@gmail.com',
  github: { href: 'https://github.com/faiqunnabil', label: 'github.com/faiqunnabil' },
  linkedin: { href: 'https://www.linkedin.com/in/hafizhfaiq', label: 'linkedin.com/in/hafizhfaiq' },
}

export interface Screenshot {
  src: LocalImage | null
  title: string
  alt: string
}

export const screenshots = {
  icnCluster: {
    src: null,
    title: 'Grafana dashboard for the Proxmox cluster',
    alt: 'Grafana dashboard showing the state of the 15 Proxmox nodes in the ICN lab',
  },
  icnNetwork: {
    src: null,
    title: 'Grafana dashboard for the lab network',
    alt: 'Grafana dashboard showing ports, optical signal, and campus routing in the ICN lab',
  },
  icnAlert: {
    src: null,
    title: 'Discord alert for pvekomputer3, 9 November 2026',
    alt: 'Discord message from the alerting rule that flagged pvekomputer3 with a DEGRADED ZFS pool',
  },
  bccRequest: {
    src: null,
    title: 'BCC portal, request approval screen',
    alt: 'BCC provisioning portal showing a guest request waiting for approval',
  },
  bccGuest: {
    src: null,
    title: 'BCC portal, a guest with SSH ready',
    alt: 'BCC provisioning portal showing a provisioned guest with its address and expiry date',
  },
} satisfies Record<string, Screenshot>

export const configuredImages = [
  ...(site.profilePhoto ? [{ src: site.profilePhoto, spec: PROFILE_PHOTO }] : []),
  ...Object.values<Screenshot>(screenshots).flatMap(({ src }) =>
    src ? [{ src, spec: SCREENSHOT }] : [],
  ),
]
