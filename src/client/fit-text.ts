import { clamp } from './dom.ts'
import { animate, isStill } from './motion.ts'

interface Letter {
  text: string
  element: HTMLSpanElement
  /** Extra width on top of the row's own, in percent. */
  boost: number
  center: number
}

interface Row {
  element: HTMLDivElement
  letters: Letter[]
  index: number
  size: number
}

type Advance = [narrow: number, normal: number, wide: number]

const CAP_HEIGHT = 0.7
const MIN_STRETCH = 50
const MAX_STRETCH = 150
const advances = new Map<string, Advance>()

function measure(text: string): Advance {
  const known = advances.get(text)
  if (known) return known

  const probe = document.createElement('span')
  probe.textContent = text
  probe.style.cssText = 'position:absolute;visibility:hidden;font:900 200px Anybody'
  document.body.append(probe)
  const widthAt = (stretch: number) => {
    probe.style.fontStretch = `${stretch}%`
    return probe.getBoundingClientRect().width / 200
  }
  const advance: Advance = [widthAt(MIN_STRETCH), widthAt(100), widthAt(MAX_STRETCH)]
  probe.remove()
  advances.set(text, advance)
  return advance
}

function advanceOf(text: string, stretch: number) {
  const [narrow, normal, wide] = measure(text)
  return stretch < 100
    ? narrow + ((normal - narrow) * (stretch - MIN_STRETCH)) / 50
    : normal + ((wide - normal) * (stretch - 100)) / 50
}

const widthOf = (row: Row, stretch: number) =>
  row.letters.reduce(
    (sum, { text, boost }) =>
      sum + advanceOf(text, clamp(stretch + boost, MIN_STRETCH, MAX_STRETCH)),
    0,
  )

/** Fills a box with letters that take width from each other, like servers sharing load. */
class FitText {
  private readonly rows: Row[]
  private readonly tall: boolean
  private width = 0
  private pointer: { x: number; y: number } | null = null
  /** Position of the wave that runs through the letters, or null between waves. */
  private wave: number | null = isStill() ? null : 0
  private rest = 0

  constructor(private readonly box: HTMLElement) {
    this.tall = box.dataset.tall !== undefined
    const order = [...document.querySelectorAll('[data-tall]')].indexOf(box)
    this.rows = (box.dataset.fit ?? '').split('|').map((line, index) => {
      const element = document.createElement('div')
      element.className = 'fit-row'
      const letters = Array.from(line, (character) => {
        const span = document.createElement('span')
        const text = character === ' ' ? ' ' : character
        span.textContent = text
        element.append(span)
        return { text, element: span, boost: 0, center: 0 }
      })
      return { element, letters, index: this.tall ? order : index, size: 0 }
    })
    box.replaceChildren(...this.rows.map(({ element }) => element))

    box.addEventListener('pointermove', ({ clientX, clientY }) => {
      const { left, top } = box.getBoundingClientRect()
      this.pointer = { x: clientX - left, y: clientY - top }
    })
    box.addEventListener('pointerleave', () => (this.pointer = null))
    new ResizeObserver(() => this.resize()).observe(box)
    animate(box, (seconds) => this.tick(seconds))
  }

  private resize() {
    const { clientWidth, clientHeight } = this.box
    if (!clientWidth) return
    this.width = clientWidth

    const upright = innerWidth < innerHeight
    const height = this.tall ? clientHeight : innerHeight * (upright ? 0.5 : 0.62)
    const goal = (height - (this.rows.length - 1) * 16) / this.rows.length / CAP_HEIGHT
    for (const row of this.rows) {
      const share = (stretch: number) =>
        clientWidth / row.letters.reduce((sum, { text }) => sum + advanceOf(text, stretch), 0)
      row.size = clamp(goal, share(128), share(upright ? 55 : 66))
      const capHeight = row.size * CAP_HEIGHT
      row.element.style.fontSize = `${row.size}px`
      row.element.style.height = `${capHeight}px`
      row.element.style.lineHeight = `${capHeight}px`
      if (this.tall) {
        row.element.style.transform = `scaleY(${height / capHeight}) translateY(7.5%)`
      }
    }
    this.paint()
  }

  private tick(seconds: number) {
    if (this.wave === null) {
      this.rest -= seconds
      if (this.rest < 0) this.wave = 0
    } else {
      this.wave += seconds / 1.7
      if (this.wave > 1.5) {
        this.wave = null
        this.rest = 5
      }
    }

    let moved = false
    for (const row of this.rows) {
      row.letters.forEach((letter, index) => {
        const change = this.goalFor(row, letter, index) - letter.boost
        if (Math.abs(change) < 0.05) return
        letter.boost += change * Math.min(1, seconds * 9)
        moved = true
      })
    }
    if (moved) this.paint()
  }

  private goalFor(row: Row, letter: Letter, index: number) {
    let goal = 0
    if (this.pointer) {
      const { offsetTop, offsetHeight } = row.element
      const middle = this.tall ? this.pointer.y : offsetTop + offsetHeight / 2
      const x = (this.pointer.x - letter.center) / (this.width * 0.11)
      const y = (this.pointer.y - middle) / (offsetHeight * 0.9)
      goal += 95 * Math.exp(-x * x - y * y)
    }
    if (this.wave !== null) {
      const crest = this.wave * 1.5 - 0.25 - row.index * 0.12
      goal += 110 * Math.exp(-((((index + 0.5) / row.letters.length - crest) / 0.16) ** 2))
    }
    return goal
  }

  private paint() {
    for (const row of this.rows) {
      // The stretch at which the boosted letters fill the box exactly.
      let low = -150
      let high = 200
      for (let step = 0; step < 18; step++) {
        const middle = (low + high) / 2
        if (widthOf(row, middle) * row.size < this.width) low = middle
        else high = middle
      }

      let x = 0
      row.letters.forEach((letter, index) => {
        const stretch = clamp(low + letter.boost, MIN_STRETCH, MAX_STRETCH)
        const width = advanceOf(letter.text, stretch) * row.size
        // Whole percents let the browser reuse letter shapes between frames.
        letter.element.style.fontStretch = `${stretch.toFixed(0)}%`
        letter.element.style.width = `${width.toFixed(2)}px`
        if (!this.tall) letter.element.style.color = highlight(letter.boost, index + row.index * 2)
        letter.center = x + width / 2
        x += width
      })
    }
  }
}

const HIGHLIGHTS = ['sun', 'rose', 'sky', 'leaf', 'fire']

function highlight(boost: number, index: number) {
  if (boost <= 2) return ''
  const color = HIGHLIGHTS[index % HIGHLIGHTS.length]
  return `color-mix(in oklab, var(--color-${color}) ${Math.min(100, boost * 1.7).toFixed(0)}%, var(--ink))`
}

export async function setUpFitText() {
  await document.fonts.load('900 40px Anybody')
  return Array.from(document.querySelectorAll<HTMLElement>('[data-fit]'), (box) => new FitText(box))
}
