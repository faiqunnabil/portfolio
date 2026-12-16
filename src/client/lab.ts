import { DEVICES, LAB, SERVERS, VLANS } from '../lib/drawings.ts'
import { clamp, pick, svg } from './dom.ts'
import { animate, isStill, whenSeen } from './motion.ts'

interface Machine {
  element: SVGElement
  x: number
  y: number
  /** 1 right after a packet arrives, then back to 0. */
  bounce: number
}

interface Point {
  x: number
  y: number
}

interface Packet {
  element: SVGCircleElement
  progress: number
  target: Machine
  path: Point[]
  length: number
}

const COLORS = ['var(--color-sun)', '#fff', 'var(--color-sky)', 'var(--color-rose)']
const PACKETS = 16
const SPEED = 330

const distance = (from: Point, to: Point) => Math.hypot(to.x - from.x, to.y - from.y)

/** A packet enters the campus link, goes down a device, along a VLAN, and into a server. */
function route(servers: Machine[]) {
  const device = pick(DEVICES)
  const vlan = pick(VLANS)
  const target = pick(servers)
  const path = [
    { x: pick([LAB.left, LAB.right]), y: LAB.top },
    { x: device, y: LAB.top },
    { x: device, y: vlan },
    { x: target.x, y: vlan },
    { x: target.x, y: 375 },
  ]
  const length = path.slice(1).reduce((sum, point, index) => sum + distance(path[index]!, point), 0)
  return { target, path, length }
}

function place({ element, progress, path, length }: Packet) {
  let left = clamp(progress, 0, 1) * length
  for (let index = 1; index < path.length; index++) {
    const from = path[index - 1]!
    const to = path[index]!
    const step = distance(from, to)
    if (left <= step || index === path.length - 1) {
      const share = step ? Math.min(1, left / step) : 0
      element.setAttribute('cx', String(from.x + (to.x - from.x) * share))
      element.setAttribute('cy', String(from.y + (to.y - from.y) * share))
      break
    }
    left -= step
  }
  element.style.opacity = progress < 0 ? '0' : '1'
}

export function setUpLab() {
  const drawing = document.querySelector('#lab')
  const layer = drawing?.querySelector('[data-layer]')
  const button = document.querySelector<HTMLButtonElement>('#break')
  const toast = document.querySelector<HTMLElement>('#toast')
  if (!drawing || !layer || !button || !toast) return

  const spots = [...DEVICES.map((x) => ({ x, y: 97 })), ...SERVERS.map((x) => ({ x, y: 430 }))]
  const machines = [...drawing.querySelectorAll<SVGElement>('[data-machine]')].map(
    (element, index): Machine => {
      const { x, y } = spots[index]!
      return { element, x, y, bounce: 0 }
    },
  )
  const servers = machines.slice(DEVICES.length)

  const packets = Array.from({ length: PACKETS }, (_, index): Packet => {
    const element = svg(layer, 'circle', {
      r: 9,
      fill: COLORS[index % COLORS.length]!,
      stroke: 'var(--ink)',
      'stroke-width': 3,
    })
    return { element, progress: isStill() ? (index + 1) / 18 : -index * 0.22, ...route(servers) }
  })
  packets.forEach(place)

  const faults = [
    { machine: servers[6]!, text: 'Node 7 is running hot' },
    { machine: machines[1]!, text: 'Device 2 is losing its uplink signal' },
    { machine: servers[11]!, text: 'Node 12 is almost out of RAM' },
    { machine: machines[3]!, text: 'A port is down on device 4' },
    { machine: servers[2]!, text: 'Node 3 dropped out of the cluster' },
  ]
  const ring = svg(layer, 'circle', {
    r: 0,
    fill: 'none',
    stroke: 'var(--pop)',
    'stroke-width': 10,
  })
  let next = 0
  let broken: Machine | null = null
  let alarm = 0

  const fix = (machine: Machine) => {
    clearTimeout(alarm)
    machine.element.setAttribute('fill', 'var(--ink)')
    machine.element.style.transform = ''
    broken = null
    toast.hidden = true
    button.textContent = 'Break something'
  }

  const breakOne = () => {
    const { machine, text } = faults[next++ % faults.length]!
    broken = machine
    machine.element.setAttribute('fill', 'var(--pop)')
    button.textContent = 'Fix it'

    if (!isStill()) {
      ring.setAttribute('cx', String(machine.x))
      ring.setAttribute('cy', String(machine.y))
      ring.animate(
        [
          { r: '10px', opacity: 1 },
          { r: '190px', opacity: 0 },
        ],
        { duration: 900, iterations: 2, easing: 'ease-out' },
      )
    }
    alarm = window.setTimeout(
      () => {
        const message = document.createElement('strong')
        message.textContent = text
        toast.replaceChildren('New alert in Discord', message)
        toast.hidden = false
      },
      isStill() ? 0 : 700,
    )
  }

  button.addEventListener('click', () => {
    // The first alert plays by itself, and a screen reader should not announce that one.
    toast.parentElement?.setAttribute('role', 'status')
    if (broken) fix(broken)
    else breakOne()
  })
  whenSeen(drawing, 0.7, () => setTimeout(() => next === 0 && !isStill() && breakOne(), 1200))

  let clock = 0
  animate(drawing, (seconds) => {
    clock += seconds
    for (const packet of packets) {
      packet.progress += (seconds * SPEED) / packet.length
      if (packet.progress >= 1) {
        packet.target.bounce = 1
        Object.assign(packet, route(servers), { progress: 0 })
      }
      place(packet)
    }
    for (const server of servers) {
      if (server.bounce <= 0 || server === broken) continue
      server.bounce = Math.max(0, server.bounce - seconds * 3.2)
      server.element.style.transform = `scaleY(${1 + 0.16 * Math.sin(server.bounce * Math.PI)})`
    }
    if (broken) {
      const shake = Math.sin(clock * 3) > 0 ? Math.sin(clock * 38) * 2.4 : 0
      broken.element.style.transform = `rotate(${shake}deg)`
    }
  })
}
