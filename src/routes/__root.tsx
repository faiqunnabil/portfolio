import regularFont from '@fontsource/b612/files/b612-latin-400-normal.woff2?url'
import boldFont from '@fontsource/b612/files/b612-latin-700-normal.woff2?url'
import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'

import { SiteFooter, SiteHeader } from '~/components/site-chrome'

const THEME_SCRIPT = `(()=>{let t;try{t=localStorage.getItem('theme')}catch{}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t})()`

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#cbd0cc', media: '(prefers-color-scheme: light)' },
      { name: 'theme-color', content: '#24292c', media: '(prefers-color-scheme: dark)' },
    ],
    links: [
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ...[regularFont, boldFont].map((href) => ({
        rel: 'preload',
        as: 'font',
        type: 'font/woff2',
        href,
        crossOrigin: 'anonymous' as const,
      })),
    ],
  }),
  component: RootDocument,
  notFoundComponent: NotFound,
})

function RootDocument() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <HeadContent />
      </head>
      <body>
        <a
          href="#main"
          className="text-link focus:bg-sheet sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-10 focus:p-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          <Outlet />
        </main>
        <SiteFooter />
        <Scripts />
      </body>
    </html>
  )
}

function NotFound() {
  return (
    <div className="shell grid gap-5 py-24">
      <title>Page not found | Muhammad Hafizh Faiqunnabil</title>
      <meta name="robots" content="noindex" />
      <h1 className="text-5xl">No page at this address</h1>
      <p>
        The link may be old or mistyped. The projects are listed on the{' '}
        <a href="/#work" className="text-link">
          home page
        </a>
        .
      </p>
    </div>
  )
}
