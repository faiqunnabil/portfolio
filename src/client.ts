import './styles.css'

type Theme = 'light' | 'dark'

const root = document.documentElement

function applyTheme(theme: Theme) {
  root.dataset.theme = theme
  for (const toggle of document.querySelectorAll('[data-theme-toggle]')) {
    toggle.setAttribute('aria-pressed', String(theme === 'dark'))
  }
}

function confirmDownload(link: HTMLElement) {
  const status = link.parentElement?.querySelector('[data-download-status]')
  link.dataset.state = 'done'
  if (status) status.textContent = 'CV download started'
  setTimeout(() => {
    delete link.dataset.state
    if (status) status.textContent = ''
  }, 1800)
}

applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light')
root.dataset.enhanced = ''

document.addEventListener('click', ({ target }) => {
  if (!(target instanceof Element)) return

  if (target.closest('[data-theme-toggle]')) {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage can be blocked. The choice then lasts for this page only.
    }
    return
  }

  const download = target.closest<HTMLElement>('a[download]')
  if (download) confirmDownload(download)
})
