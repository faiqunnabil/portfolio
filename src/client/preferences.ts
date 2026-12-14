import { floodFrom } from './navigation.ts'

const root = document.documentElement

function save(key: 'theme' | 'motion', value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Storage can be blocked. The choice then lasts for this page only.
  }
}

const themeToggle = document.querySelector<HTMLButtonElement>('[data-theme-toggle]')
const motionToggle = document.querySelector<HTMLButtonElement>('[data-motion-toggle]')

function reflect() {
  themeToggle?.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'))
  motionToggle?.setAttribute('aria-pressed', String(root.dataset.motion === 'off'))
}

function set(key: 'theme' | 'motion', value: string) {
  root.dataset[key] = value
  reflect()
}

export function setUpPreferences() {
  reflect()

  themeToggle?.addEventListener('click', (event) => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
    save('theme', next)
    floodFrom(themeToggle, event, () => set('theme', next))
  })

  motionToggle?.addEventListener('click', () => {
    const next = root.dataset.motion === 'off' ? 'on' : 'off'
    save('motion', next)
    set('motion', next)
  })

  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', ({ matches }) =>
    set('motion', matches ? 'off' : 'on'),
  )

  // Another tab, or a page restored from the back button, may hold an older choice.
  addEventListener('storage', ({ key, newValue }) => {
    if ((key === 'theme' || key === 'motion') && newValue) set(key, newValue)
  })
  addEventListener('pageshow', ({ persisted }) => {
    if (!persisted) return
    try {
      set('theme', localStorage.getItem('theme') ?? root.dataset.theme ?? 'light')
      set('motion', localStorage.getItem('motion') ?? root.dataset.motion ?? 'on')
    } catch {
      // Storage can be blocked. The page then keeps the choice it had.
    }
  })
}
