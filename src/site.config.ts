import { CV_PAGE, PROFILE_PHOTO, screenshotSpec } from './lib/image-specs.ts'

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
  src: LocalImage
  width: number
  height: number
  caption: string
  alt: string
}

export const screenshots = {
  icnDashboards: {
    src: '/images/icn-dashboards.png',
    width: 1015,
    height: 555,
    caption: 'Our 8 dashboards: 3 for the network and 5 for Proxmox',
    alt: 'List of Grafana dashboards in two folders, Network Lab and Proxmox',
  },
  icnNetwork: {
    src: '/images/icn-network.png',
    width: 1414,
    height: 901,
    caption: 'One day of the lab network. I covered the DNS address.',
    alt: 'Grafana dashboard with reachability, latency, packet loss, and switch uplink traffic over 24 hours',
  },
  icnAlert: {
    src: '/images/icn-alert.png',
    width: 599,
    height: 376,
    caption: 'An alert in Discord, sent when a storage was 94% full',
    alt: 'Discord message from Grafana: storage almost full, with a warning to free up space or extend it',
  },
  bccRequest: {
    src: '/images/bcc-request.png',
    width: 784,
    height: 888,
    caption: 'A test request of mine, waiting for approval. I covered a name and a phone number.',
    alt: 'Request in the BCC portal with its loan dates, template, resource limit, server name, and an automatic IP address',
  },
  bccGuest: {
    src: '/images/bcc-ssh.png',
    width: 664,
    height: 276,
    caption: 'The machine from that request, open over SSH. I covered the addresses.',
    alt: 'Terminal logged in over SSH to an Ubuntu 24.04 machine named muhammad-playground',
  },
} satisfies Record<string, Screenshot>

export const configuredImages = [
  ...(site.profilePhoto ? [{ src: site.profilePhoto, spec: PROFILE_PHOTO }] : []),
  ...site.cv.pages.map((src) => ({ src, spec: CV_PAGE })),
  ...Object.values<Screenshot>(screenshots).map(({ src, width, height }) => ({
    src,
    spec: screenshotSpec(width, height),
  })),
]
