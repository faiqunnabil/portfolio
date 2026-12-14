import type { Tone } from './projects'

interface Sticker {
  text: string
  tone: Tone
  x: string
  y: string
  turn: string
}

export const stickers: Sticker[] = [
  { text: 'GPA 4.00 / 4.00', tone: 'leaf', x: '-9%', y: '5%', turn: '-8deg' },
  { text: 'Go', tone: 'sky', x: '66%', y: '17%', turn: '7deg' },
  { text: 'TypeScript', tone: 'grape', x: '72%', y: '30%', turn: '-5deg' },
  { text: '140+ students', tone: 'fire', x: '-12%', y: '70%', turn: '6deg' },
  { text: '3 CCNA courses', tone: 'sun', x: '58%', y: '80%', turn: '-6deg' },
  { text: 'Malang, Indonesia', tone: 'sea', x: '8%', y: '93%', turn: '3deg' },
]

export const courses = ['Programming Fundamentals', 'Operating Systems', 'Computer Networking']

export const skills = [
  { label: 'Languages', items: 'Go, TypeScript, JavaScript, Java, SQL, Bash' },
  { label: 'Backend and web', items: 'Fiber, Gin, Express.js, Next.js, REST, gRPC' },
  { label: 'Databases', items: 'PostgreSQL, MySQL, MongoDB, Redis/Valkey, SQLite' },
  {
    label: 'Cloud',
    items: 'AWS (EC2, VPC, S3, IAM, RDS, IoT Core), Proxmox VE, Terraform, Ansible',
  },
  { label: 'Deployment', items: 'Docker, GitHub Actions, Nginx, Nginx Proxy Manager' },
  { label: 'Monitoring', items: 'Prometheus, Grafana, Loki, SNMP' },
  {
    label: 'Networking',
    items: 'MikroTik RouterOS, Ruckus, VLAN, OSPF, BGP, IPv4/IPv6, ACL, NAT, DHCP',
  },
  { label: 'Systems', items: 'Linux, Ceph, ZFS, Git' },
]

export const certificates = [
  {
    title: 'Introduction to Networks',
    date: 'August 2026',
    href: 'https://drive.google.com/file/d/13iDOZ-NOlGvtqzoE277CZcZ-E9GHMnai/view',
  },
  {
    title: 'Switching, Routing, and Wireless Essentials',
    date: 'August 2026',
    href: 'https://drive.google.com/file/d/1H2z53kPpsHLus-X1-RTz4j-nCQb8aFSt/view',
  },
  {
    title: 'Enterprise Networking, Security, and Automation',
    date: 'September 2026',
    href: 'https://drive.google.com/file/d/1JxH68FWTyFyHM4uUSKebUwTMuwoMJVRI/view',
  },
]
