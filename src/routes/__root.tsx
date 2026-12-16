import displayFont from '@fontsource-variable/anybody/files/anybody-latin-wdth-normal.woff2?url'
import textFont from '@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2?url'
import { HeadContent, Outlet, Scripts, createRootRoute, useLocation } from '@tanstack/react-router'

import { SiteFooter, SiteHeader } from '~/components/site-chrome'
import { toneOf } from '~/content/projects'

/** Runs before the first paint: the saved theme, the pause choice, and where the color flood starts. */
const HEAD_SCRIPT = `(()=>{const r=document.documentElement,g=(s,k)=>{try{return s().getItem(k)}catch{}},m=q=>matchMedia(q).matches,t=g(()=>localStorage,'theme'),o=g(()=>localStorage,'motion'),f=g(()=>sessionStorage,'flood');r.dataset.theme=t==='light'||t==='dark'?t:m('(prefers-color-scheme: dark)')?'dark':'light';r.dataset.motion=o==='on'||o==='off'?o:m('(prefers-reduced-motion: reduce)')?'off':'on';if(f){const[x,y]=f.split(' ');r.style.setProperty('--flood-x',x);r.style.setProperty('--flood-y',y)}})()`

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#ffcb05', media: '(prefers-color-scheme: light)' },
      { name: 'theme-color', content: '#1b1204', media: '(prefers-color-scheme: dark)' },
    ],
    links: [
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ...[displayFont, textFont].map((href) => ({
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
  const tone = useLocation({ select: ({ pathname }) => toneOf(pathname) })

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
        <HeadContent />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <SiteHeader tone={tone} />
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
    <div className="study w-sun">
      <title>Page not found | Muhammad Hafizh Faiqunnabil</title>
      <meta name="robots" content="noindex" />
      <header>
        <h1 data-long="">No page at this address</h1>
        <p>The link may be old or mistyped.</p>
      </header>
      <a className="next w-fire" href="/#work">
        <small>My projects are on the home page</small>
        See my work
      </a>
    </div>
  )
}
