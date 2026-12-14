import { CV_PAGE, PROFILE_PHOTO, SCREENSHOT } from './lib/image-specs.ts'

type LocalImage = `/images/${string}`

interface SiteConfig {
  url: string
  name: string
  initials: string
  profilePhoto: LocalImage | null
  openGraphImage: LocalImage | null
  cv: { href: string; pages: LocalImage[] }
  email: string
  github: string
  linkedin: string
}

export const site: SiteConfig = {
  url: 'https://ablebil.vercel.app',
  name: 'Muhammad Hafizh Faiqunnabil',
  initials: 'MHF',
  profilePhoto: '/images/profile.jpg',
  openGraphImage: null,
  cv: {
    href: '/cv/Muhammad_Hafizh_Faiqunnabil_CV.pdf',
    pages: ['/images/cv-page-1.png', '/images/cv-page-2.png'],
  },
  email: 'hafizhfaiq07@gmail.com',
  github: 'https://github.com/faiqunnabil',
  linkedin: 'https://www.linkedin.com/in/hafizhfaiq',
}

export interface Screenshot {
  src: LocalImage | null
  title: string
  alt: string
}

export const screenshots = {
  icnCluster: {
    src: null,
    title: 'Grafana cluster dashboard',
    alt: 'Grafana dashboard showing the state of the 15 Proxmox nodes in the ICN lab',
  },
  icnNetwork: {
    src: null,
    title: 'Grafana network dashboard',
    alt: 'Grafana dashboard showing ports, optical signal, and campus routing in the ICN lab',
  },
  icnAlert: {
    src: null,
    title: 'an alert in Discord',
    alt: 'Discord message sent by one of the alert rules in the ICN lab',
  },
  bccRequest: {
    src: null,
    title: 'request approval',
    alt: 'BCC provisioning portal showing a machine request waiting for approval',
  },
  bccGuest: {
    src: null,
    title: 'a machine with SSH ready',
    alt: 'BCC provisioning portal showing a new machine with its address and expiry date',
  },
} satisfies Record<string, Screenshot>

export const configuredImages = [
  ...(site.profilePhoto ? [{ src: site.profilePhoto, spec: PROFILE_PHOTO }] : []),
  ...site.cv.pages.map((src) => ({ src, spec: CV_PAGE })),
  ...Object.values<Screenshot>(screenshots).flatMap(({ src }) =>
    src ? [{ src, spec: SCREENSHOT }] : [],
  ),
]
