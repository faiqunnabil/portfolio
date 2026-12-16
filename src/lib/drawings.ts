/** Geometry shared by the prerendered drawings and the scripts that move them. */

export const VLANS = Array.from({ length: 8 }, (_, index) => 180 + index * 19)
export const DEVICES = Array.from({ length: 5 }, (_, index) => 70 + index * 115)
export const PROXMOX_NODES = 15
const BACKUP_SERVERS = 2

export const SERVERS = Array.from(
  { length: PROXMOX_NODES + BACKUP_SERVERS },
  (_, index) => 32 + index * 33 + (index < PROXMOX_NODES ? 0 : 10),
)

export const LAB = { left: 20, right: 580, top: 10 }

export interface Router {
  x: number
  y: number
  core?: boolean
}

const [a, b, c, d, e, f, g, h] = [
  { x: 40, y: 60 },
  { x: 150, y: 24, core: true },
  { x: 262, y: 74 },
  { x: 76, y: 170 },
  { x: 214, y: 186, core: true },
  { x: 40, y: 276 },
  { x: 150, y: 262 },
  { x: 266, y: 280 },
] as const satisfies Router[]

export const ROUTERS: Router[] = [a, b, c, d, e, f, g, h]

export const LINKS: { from: Router; to: Router }[] = [
  { from: a, to: b },
  { from: b, to: c },
  { from: a, to: d },
  { from: b, to: d },
  { from: b, to: e },
  { from: c, to: e },
  { from: d, to: e },
  { from: d, to: f },
  { from: d, to: g },
  { from: e, to: g },
  { from: e, to: h },
  { from: f, to: g },
  { from: g, to: h },
]
