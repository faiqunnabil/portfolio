import { screenshotSpec } from '~/lib/image-specs'
import type { Screenshot } from '~/site.config'

import { LocalImage } from './local-image'

export function ScreenshotSlot({ src, width, height, caption, alt }: Screenshot) {
  return (
    <figure className="slot">
      <LocalImage src={src} alt={alt} spec={screenshotSpec(width, height)} />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
