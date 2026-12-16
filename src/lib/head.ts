import { site } from '~/site.config'

const DEFAULT_OPEN_GRAPH_IMAGE = '/images/og-default.png'

interface PageHead {
  title: string
  description: string
  path: string
  index?: boolean
}

export function pageHead({ title, description, path, index = true }: PageHead) {
  const url = new URL(path, site.url).href
  const image = new URL(site.openGraphImage ?? DEFAULT_OPEN_GRAPH_IMAGE, site.url).href
  const imageAlt = `${site.name}, Informatics Engineering student at Universitas Brawijaya`

  return {
    meta: [
      { title },
      { name: 'description', content: description },
      ...(index ? [] : [{ name: 'robots', content: 'noindex, nofollow' }]),
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: site.name },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: image },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: imageAlt },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
      { name: 'twitter:image:alt', content: imageAlt },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}
