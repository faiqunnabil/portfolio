export const clamp = (value: number, low: number, high: number) =>
  Math.min(high, Math.max(low, value))

export function pick<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)]!
}

export function svg(
  parent: Element,
  name: 'circle',
  attributes: Record<string, string | number>,
): SVGCircleElement {
  const element = document.createElementNS('http://www.w3.org/2000/svg', name)
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, String(value))
  parent.append(element)
  return element
}

/** Redraws a canvas when the theme changes its colors. */
export function onThemeChange(draw: () => void) {
  new MutationObserver(draw).observe(document.documentElement, { attributeFilter: ['data-theme'] })
}
