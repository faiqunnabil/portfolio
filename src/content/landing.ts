export const intro = {
  role: 'Infrastructure and backend engineering student at Universitas Brawijaya, Malang, Indonesia.',
  body: 'I run a 15-node Proxmox cluster and its monitoring for a university lab, and I write backend services in Go and TypeScript. I am applying for internships in DevOps, infrastructure, cloud, and backend engineering.',
}

export interface Figure {
  value: string
  label: string
}

export interface WorkEntry {
  id: string
  title: string
  summary: string
  figures: Figure[]
  stack: string[]
  repo?: string
  caseStudy?: '/work/icn-observability' | '/work/clepsydra' | '/work/bcc-provisioning-portal'
}

export const work = {
  icn: {
    id: 'icn',
    title: 'ICN lab infrastructure and observability',
    summary:
      'Proxmox cluster, routed lab network, and monitoring for the Information Centric Networking research lab.',
    figures: [
      {
        value: '22',
        label: 'devices monitored: 15 Proxmox nodes, 5 network devices, 2 backup servers',
      },
      {
        value: '24–55 s',
        label: 'to set up a guest with the self-service portal, from about 3 minutes',
      },
      { value: '16', label: 'bad sectors flagged on a node that was still running normally' },
    ],
    stack: [
      'Proxmox VE',
      'Ceph',
      'ZFS',
      'Prometheus',
      'Grafana',
      'Loki',
      'OSPF',
      'MikroTik',
      'Ruckus',
    ],
    caseStudy: '/work/icn-observability',
  },
  clepsydra: {
    id: 'clepsydra',
    title: 'Clepsydra',
    summary:
      'Open-source Go library that puts per-key rate limiting and adaptive load shedding into one admission decision for HTTP and gRPC servers.',
    figures: [
      {
        value: '66 ms',
        label: 'p99 latency under a simulated 2x overload, against 61 s unprotected',
      },
      {
        value: '213 ns',
        label: 'per full admission decision, 0 allocations, measured on a laptop',
      },
    ],
    stack: ['Go', 'Redis/Valkey', 'Lua', 'gRPC', 'Prometheus', 'GitHub Actions'],
    repo: 'https://github.com/gopolis/clepsydra',
    caseStudy: '/work/clepsydra',
  },
  bcc: {
    id: 'bcc',
    title: 'BCC provisioning portal',
    summary:
      'Web portal that takes a VM or container request from approval to a working SSH login, and removes the guest when it expires.',
    figures: [
      { value: '37.88 s', label: 'average from approval to SSH ready, 50 production test runs' },
      { value: '80%', label: 'less staff work, from an estimated 10 minutes to about 2' },
    ],
    stack: ['TypeScript', 'PostgreSQL', 'Proxmox REST API', 'Nginx Proxy Manager'],
    caseStudy: '/work/bcc-provisioning-portal',
  },
  heed: {
    id: 'heed',
    title: 'Heed',
    summary:
      'Self-hosted Discord assistant that turns Moodle deadlines into reminders. It records a reminder, sends it, and rolls back if sending fails, so an outage does not lose or repeat one.',
    figures: [
      { value: '3', label: 'delivery steps: record, send, rollback' },
      { value: '3', label: 'CI checks: race-enabled tests, golangci-lint, govulncheck' },
    ],
    stack: ['Go', 'SQLite', 'Docker', 'GitHub Actions'],
    repo: 'https://github.com/faiqunnabil/heed',
  },
  hology: {
    id: 'hology',
    title: 'Hology event platform',
    summary:
      'Backend for a FILKOM UB event. I led the backend team, the container deployment pipeline, and the service monitoring.',
    figures: [
      { value: '410', label: 'registered participants on the participant site' },
      { value: '4', label: 'months as backend tech lead, June to September 2026' },
    ],
    stack: ['Docker', 'GitHub Actions', 'Prometheus', 'Grafana'],
  },
  backbone: {
    id: 'backbone',
    title: 'Enterprise Backbone Network Simulation',
    summary:
      'Multi-AS backbone with a route reflector, VLANs, ACLs, NAT, DHCP, and a DMZ, validated in GNS3 with multi-homed internet access.',
    figures: [
      { value: '2', label: 'routing protocols: OSPF, and BGP as both iBGP and eBGP' },
      { value: '2', label: 'IP stacks routed side by side: IPv4 and IPv6' },
    ],
    stack: ['GNS3', 'OSPF', 'BGP', 'IPv6'],
    repo: 'https://github.com/faiqunnabil/enterprise-backbone-network-simulation',
  },
} satisfies Record<string, WorkEntry>

export const compactWork: WorkEntry[] = [work.heed, work.hology, work.backbone]

export const lathi = {
  title: 'Lathi',
  summary:
    'Backend for a gamified Javanese learning platform: story engine, XP, leaderboards and sessions cached in Redis, media in MinIO.',
  repo: 'https://github.com/faiqunnabil/lathi-be',
}

export interface Role {
  title: string
  organization: string
  start: string
  end: string | null
  points: string[]
}

export const experience: Role[] = [
  {
    title: 'Head of Infrastructure Division',
    organization: 'ICN Laboratory, FILKOM UB',
    start: '2026-02',
    end: null,
    points: [
      'Division member from February 2026, head since December 2026.',
      'Manage 15 Proxmox VE nodes, 2 backup servers, and 9 VLANs routed with OSPF. Run Prometheus, Grafana, and Loki over 60 targets.',
      'Built a self-service portal for creating and removing VMs.',
    ],
  },
  {
    title: 'Head of Cloud Infrastructure Division',
    organization: 'Basic Computing Community (BCC), FILKOM UB',
    start: '2026-01',
    end: null,
    points: [
      'Lead a team of 5 that runs the community’s Proxmox infrastructure and internal services.',
      'Built the provisioning portal that lends VMs and containers to members.',
    ],
  },
  {
    title: 'Backend Tech Lead',
    organization: 'Hology, FILKOM UB',
    start: '2026-06',
    end: '2026-09',
    points: [
      'Led backend development of an event platform with 410 registered participants.',
      'Built the Docker and GitHub Actions deployment pipeline, and the Prometheus and Grafana monitoring.',
    ],
  },
  {
    title: 'Fullstack Developer Intern',
    organization: 'Uniflow',
    start: '2026-05',
    end: '2026-06',
    points: [
      'Built a retrieval-augmented generation pipeline for a CRM knowledge base assistant: ingestion, chunking, vector indexing, and semantic search.',
    ],
  },
  {
    title: 'Backend Developer, Intrivia',
    organization: 'HMDTIF, FILKOM UB',
    start: '2025-05',
    end: '2025-11',
    points: [
      'Built a Go REST API that supported 500+ concurrent users with an error rate under 1%.',
      'Deployed it with Docker, Nginx, and CI/CD, with zero-downtime releases.',
    ],
  },
  {
    title: 'Backend Department Member',
    organization: 'Basic Computing Community (BCC), FILKOM UB',
    start: '2025-03',
    end: null,
    points: [
      'Gave a workshop on object storage, API documentation, and logging and monitoring (10+ participants).',
      'Ran a Programming Fundamentals mentoring session (30+ students).',
    ],
  },
]

export const skills = [
  { label: 'Programming', items: 'Go, TypeScript, JavaScript, Java, SQL, Bash' },
  { label: 'Backend and web', items: 'Fiber, Gin, Express.js, Next.js, REST, gRPC' },
  { label: 'Databases', items: 'PostgreSQL, MySQL, MongoDB, Redis/Valkey, SQLite' },
  {
    label: 'Cloud and IaC',
    items: 'AWS (EC2, VPC, S3, IAM, RDS, IoT Core), Proxmox VE, Terraform, Ansible',
  },
  { label: 'Containers and CI/CD', items: 'Docker, GitHub Actions, Nginx, Nginx Proxy Manager' },
  { label: 'Observability', items: 'Prometheus, Grafana, Loki, SNMP' },
  {
    label: 'Networking',
    items: 'MikroTik RouterOS, Ruckus, VLAN, OSPF, BGP, IPv4/IPv6, ACL, NAT, DHCP',
  },
  { label: 'Systems and tools', items: 'Linux, Ceph, ZFS, Git' },
]

export const education = {
  institution: 'Universitas Brawijaya',
  degree: 'BSc, Informatics Engineering',
  period: 'September 2024 to present',
  points: [
    'GPA 4.00 out of 4.00.',
    'Teaching assistant for Programming Fundamentals, Operating Systems, and Computer Networking, mentoring 140+ students.',
  ],
}

export const certifications = [
  {
    title: 'CCNA: Introduction to Networks',
    date: 'August 2026',
    href: 'https://drive.google.com/file/d/13iDOZ-NOlGvtqzoE277CZcZ-E9GHMnai/view',
  },
  {
    title: 'CCNA: Switching, Routing, and Wireless Essentials',
    date: 'August 2026',
    href: 'https://drive.google.com/file/d/1H2z53kPpsHLus-X1-RTz4j-nCQb8aFSt/view',
  },
  {
    title: 'CCNA: Enterprise Networking, Security, and Automation',
    date: 'September 2026',
    href: 'https://drive.google.com/file/d/1JxH68FWTyFyHM4uUSKebUwTMuwoMJVRI/view',
  },
]
