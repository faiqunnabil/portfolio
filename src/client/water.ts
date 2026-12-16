import { onThemeChange } from './dom.ts'
import { animate } from './motion.ts'

interface Drop {
  x: number
  y: number
  sideways: number
  speed: number
  radius: number
  state: 'falling' | 'admitted' | 'rejected'
}

const WIDTH = 1200
const HEIGHT = 1000
const TANK = { left: 170, right: 1030, top: 430, bottom: 950 }
const CORNER = 90
const GATE = TANK.top - 110

function drawDrop(pen: CanvasRenderingContext2D, { x, y, radius }: Drop) {
  pen.beginPath()
  pen.moveTo(x, y - radius * 1.9)
  pen.bezierCurveTo(x + radius * 0.5, y - radius, x + radius, y - radius * 0.5, x + radius, y)
  pen.arc(x, y, radius, 0, Math.PI)
  pen.bezierCurveTo(x - radius, y - radius * 0.5, x - radius * 0.5, y - radius, x, y - radius * 1.9)
  pen.fill()
}

/** Drops are requests. The gate admits a steady rate, so the tank never overflows. */
export function setUpWater() {
  const canvas = document.querySelector<HTMLCanvasElement>('#water')
  const button = document.querySelector<HTMLButtonElement>('#load')
  const pen = canvas?.getContext('2d')
  if (!canvas || !button || !pen) return

  let doubled = false
  let level = 0.62
  let time = 0
  let arriving = 0
  let tokens = 0
  let drops = Array.from({ length: 7 }, (_, index): Drop => ({
    x: 290 + index * 100,
    y: 70 + ((index * 97) % 220),
    sideways: 0,
    speed: 200,
    radius: 18,
    state: 'falling',
  }))
  const surface = () => TANK.bottom - (TANK.bottom - TANK.top) * level

  const draw = () => {
    const { color: ink, borderTopColor: pop } = getComputedStyle(canvas)
    pen.clearRect(0, 0, WIDTH, HEIGHT)

    pen.save()
    pen.beginPath()
    pen.roundRect(TANK.left, TANK.top - 60, TANK.right - TANK.left, TANK.bottom - TANK.top + 60, [
      0,
      0,
      CORNER,
      CORNER,
    ])
    pen.clip()
    for (const { rate, height, shift, alpha } of [
      { rate: 1, height: 16, shift: -16, alpha: 0.55 },
      { rate: 1.5, height: 22, shift: 8, alpha: 1 },
    ]) {
      pen.globalAlpha = alpha
      pen.fillStyle = pop
      pen.beginPath()
      pen.moveTo(TANK.left, HEIGHT)
      for (let x = TANK.left; x <= TANK.right; x += 14) {
        const wave = Math.sin(x * 0.011 * rate + time * rate * 1.8)
        pen.lineTo(x, surface() + wave * height * (doubled ? 1.5 : 1) + shift)
      }
      pen.lineTo(TANK.right, HEIGHT)
      pen.fill()
    }
    pen.restore()

    pen.strokeStyle = ink
    pen.lineCap = 'round'
    pen.lineWidth = 16
    pen.beginPath()
    pen.moveTo(TANK.left, TANK.top - 40)
    pen.lineTo(TANK.left, TANK.bottom - CORNER)
    pen.arcTo(TANK.left, TANK.bottom, TANK.left + CORNER, TANK.bottom, CORNER)
    pen.lineTo(TANK.right - CORNER, TANK.bottom)
    pen.arcTo(TANK.right, TANK.bottom, TANK.right, TANK.bottom - CORNER, CORNER)
    pen.lineTo(TANK.right, TANK.top - 40)
    pen.stroke()

    pen.lineWidth = 14
    pen.setLineDash([2, 38])
    pen.beginPath()
    pen.moveTo(TANK.left + 50, TANK.top - 90)
    pen.lineTo(TANK.right - 50, TANK.top - 90)
    pen.stroke()
    pen.setLineDash([])

    for (const drop of drops) {
      pen.fillStyle = drop.state === 'rejected' ? '#ff8fd0' : ink
      drawDrop(pen, drop)
    }
  }

  animate(canvas, (seconds) => {
    time += seconds
    tokens = Math.min(3, tokens + seconds * 11)
    arriving += seconds * (doubled ? 22 : 10)
    for (; arriving > 1; arriving--) {
      drops.push({
        x: 260 + Math.random() * 680,
        y: -40,
        sideways: 0,
        speed: 300 + Math.random() * 160,
        radius: 15 + Math.random() * 9,
        state: 'falling',
      })
    }
    level += ((doubled ? 0.8 : 0.62) - level) * seconds * 1.2

    for (const drop of drops) {
      drop.speed += 1100 * seconds
      drop.x += drop.sideways * seconds
      drop.y += drop.speed * seconds
      if (drop.state !== 'falling' || drop.y < GATE) continue
      if (tokens >= 1) {
        tokens--
        drop.state = 'admitted'
      } else {
        drop.state = 'rejected'
        drop.speed = -420 - Math.random() * 260
        drop.sideways = (drop.x < WIDTH / 2 ? -1 : 1) * (420 + Math.random() * 320)
      }
    }
    drops = drops.filter(
      ({ state, x, y }) =>
        !(state === 'admitted' && y > surface()) && y < HEIGHT + 60 && x > -60 && x < WIDTH + 60,
    )
    draw()
  })

  button.addEventListener('click', () => {
    doubled = !doubled
    button.setAttribute('aria-pressed', String(doubled))
  })
  onThemeChange(draw)
  draw()
}
