import { DEVICES, LAB, LINKS, PROXMOX_NODES, ROUTERS, SERVERS, VLANS } from '~/lib/drawings'

const INK = { stroke: 'var(--ink)', strokeWidth: 4, strokeLinecap: 'round' } as const
const PIVOT = { transformBox: 'fill-box', transformOrigin: '50% 100%' } as const

/** One mark per device: 5 network devices, 8 VLANs, 15 Proxmox nodes, and 2 backup servers. */
export function LabScene() {
  return (
    <svg id="lab" viewBox="0 0 600 520" aria-hidden="true">
      <line {...INK} x1={LAB.left} x2={LAB.right} y1={LAB.top} y2={LAB.top} strokeWidth={8} />
      {DEVICES.map((x) => (
        <g key={x}>
          <line {...INK} x1={x} x2={x} y1={LAB.top} y2={VLANS[0]} />
          <rect
            data-machine=""
            x={x - 50}
            y={70}
            width={100}
            height={54}
            rx={14}
            fill="var(--ink)"
            stroke="var(--ink)"
            strokeWidth={4}
            style={PIVOT}
          />
        </g>
      ))}
      {VLANS.map((y) => (
        <line key={y} {...INK} x1={LAB.left} x2={LAB.right} y1={y} y2={y} />
      ))}
      {SERVERS.map((x, index) => (
        <g key={x}>
          <line {...INK} x1={x} x2={x} y1={VLANS.at(-1)} y2={362} />
          <rect
            data-machine=""
            x={x - 12}
            y={362}
            width={25}
            height={150}
            rx={8}
            fill={index < PROXMOX_NODES ? 'var(--ink)' : 'transparent'}
            stroke="var(--ink)"
            strokeWidth={4}
            style={PIVOT}
          />
        </g>
      ))}
      <g data-layer="" />
    </svg>
  )
}

const SLOTS = Array.from({ length: 24 }, (_, index) => ({
  x: 6 + (index % 8) * 74.5,
  y: 6 + Math.floor(index / 8) * 82,
  taken: [0, 1, 2, 5, 8, 9, 11, 14, 16].includes(index),
}))

export function GuestScene() {
  return (
    <svg id="guests" viewBox="0 0 600 250" aria-hidden="true">
      {SLOTS.map(({ x, y, taken }) => (
        <rect
          key={`${x} ${y}`}
          data-taken={taken ? '' : undefined}
          x={x}
          y={y}
          width={64}
          height={70}
          rx={16}
          fill={taken ? 'var(--ink)' : 'transparent'}
          stroke="var(--ink)"
          strokeWidth={4}
        />
      ))}
    </svg>
  )
}

const REMINDERS = [
  { y: 30, title: 150, detail: 90, fresh: false },
  { y: 118, title: 110, detail: 140, fresh: true },
  { y: 206, title: 132, detail: 70, fresh: false },
]

export function ReminderScene() {
  return (
    <svg viewBox="0 0 300 300" aria-hidden="true">
      {REMINDERS.map(({ y, title, detail, fresh }) => (
        <g key={y} className="reminder" fill={fresh ? 'var(--on-pop)' : 'var(--bg)'}>
          <rect
            x={20}
            y={y}
            width={260}
            height={70}
            rx={22}
            fill={fresh ? 'var(--pop)' : 'var(--ink)'}
          />
          <circle cx={56} cy={y + 35} r={15} />
          <rect x={88} y={y + 22} width={title} height={10} rx={5} />
          <rect x={88} y={y + 40} width={detail} height={10} rx={5} />
        </g>
      ))}
    </svg>
  )
}

export function MeshScene() {
  return (
    <svg id="mesh" viewBox="0 0 300 300" aria-hidden="true">
      {LINKS.map(({ from, to }) => (
        <line
          key={`${from.x} ${from.y} ${to.x} ${to.y}`}
          {...INK}
          x1={from.x}
          y1={from.y}
          x2={to.x}
          y2={to.y}
        />
      ))}
      {ROUTERS.map(({ x, y, core }) => (
        <circle
          key={`${x} ${y}`}
          cx={x}
          cy={y}
          r={core ? 26 : 19}
          fill={core ? 'var(--pop)' : 'var(--ink)'}
        />
      ))}
      <g data-layer="" />
    </svg>
  )
}
