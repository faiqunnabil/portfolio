import { SCREENSHOT } from '~/lib/image-specs'
import type { Screenshot } from '~/site.config'

import { LocalImage } from './local-image'

export function ScreenshotSlot({ src, title, alt }: Screenshot) {
  if (!src) {
    return (
      <div data-testid="screenshot-slot" data-empty="" className="slot">
        Screenshot to add: {title}
      </div>
    )
  }

  return (
    <figure data-testid="screenshot-slot" className="slot">
      <LocalImage src={src} alt={alt} spec={SCREENSHOT} />
      <figcaption>{title}</figcaption>
    </figure>
  )
}
