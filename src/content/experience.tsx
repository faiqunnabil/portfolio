import type { ReactNode } from 'react'

import type { Tone } from './projects'

export interface Role {
  year: number
  period: string
  title: string
  organization: string
  /** One color per organization. */
  tone: Tone
  description: ReactNode
  open?: boolean
}

const ICN = 'ICN Laboratory'
const BCC = 'Basic Computing Community (BCC)'

/** Newest first. */
export const roles: Role[] = [
  {
    year: 2026,
    period: 'June to September',
    title: 'Backend Tech Lead',
    organization: 'Hology',
    tone: 'grape',
    description:
      "I led the backend of an event platform with 410 registered participants and coordinated the team's tasks. I also built the deployment pipeline with Docker and GitHub Actions, and set up monitoring with Prometheus and Grafana.",
  },
  {
    year: 2026,
    period: 'May to June',
    title: 'Fullstack Developer Intern',
    organization: 'Uniflow',
    tone: 'rose',
    description:
      'I built the document search behind a CRM knowledge base assistant. It is a RAG pipeline that loads company documents, splits them into chunks, indexes them as vectors, and runs semantic search over them.',
  },
  {
    year: 2026,
    period: 'Since February',
    title: 'Head of Infrastructure Division',
    organization: ICN,
    tone: 'fire',
    open: true,
    description:
      'I joined the division in February and became its head in December. We look after 15 Proxmox nodes, 2 backup servers, and 9 VLANs. I also built a portal for creating and removing VMs, which cut setup from about 3 minutes to between 24 and 55 seconds.',
  },
  {
    year: 2026,
    period: 'Since January',
    title: 'Head of Cloud Infrastructure Division',
    organization: BCC,
    tone: 'leaf',
    description:
      "I lead the team of 5 that runs BCC's Proxmox servers and internal services. I also built the portal that lends machines to members.",
  },
  {
    year: 2025,
    period: 'Since December',
    title: 'Distributed Systems and Cloud Computing Research Member',
    organization: ICN,
    tone: 'fire',
    description:
      'My team studies how a Go server can keep thousands of WebSocket connections open. We compared Docker containers with WebAssembly at up to 2,000 connections. I wrote one of the three servers we tested. In a container with 2,000 connections, mine used 43.3 MiB of memory, 41.6% less than the one we chose for its lower latency.',
  },
  {
    year: 2025,
    period: 'October to November',
    title: 'Laboratory Intern',
    organization: ICN,
    tone: 'fire',
    description:
      'I designed networks and simulated them in GNS3. I set up DHCP, VLANs, OSPF, BGP, access lists, and IPv6, and practiced troubleshooting them.',
  },
  {
    year: 2025,
    period: 'May to November',
    title: 'Backend Developer',
    organization: 'Intrivia, HMDTIF',
    tone: 'sky',
    description:
      'I built the Go REST API for the new student orientation site. It supported 500+ concurrent users with under 1% errors. It ran in Docker behind Nginx, and we released new versions without downtime.',
  },
  {
    year: 2025,
    period: 'Since March',
    title: 'Backend Department Member',
    organization: BCC,
    tone: 'leaf',
    description:
      'I gave a workshop on object storage, API documentation, and logging and monitoring to 10+ people, and ran a Programming Fundamentals session for 30+ students.',
  },
  {
    year: 2025,
    period: 'March to December',
    title: 'Cloud Infrastructure Operations Staff',
    organization: BCC,
    tone: 'leaf',
    description:
      "I looked after BCC's Proxmox servers and helped deploy applications on them, for both development and production.",
  },
  {
    year: 2025,
    period: 'February to March',
    title: 'Backend Department Intern',
    organization: BCC,
    tone: 'leaf',
    description: (
      <>
        I built the REST API for <a href="https://nautikara.vercel.app/">Nautikara</a>, an
        environmental reporting platform, with TypeScript and Express.js. It has Google login,
        one-time codes, Midtrans payments, and a PostgreSQL database.
      </>
    ),
  },
  {
    year: 2024,
    period: 'October to December',
    title: 'Backend Developer',
    organization: 'Warung Informatika, HMDTIF',
    tone: 'sky',
    description:
      'I built REST APIs with Go and Fiber for Warung Informatika, an app by the informatics student association (HMDTIF). I designed its PostgreSQL database and added login with a different level of access for each role.',
  },
]
