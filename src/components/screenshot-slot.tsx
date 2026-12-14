import { SCREENSHOT } from '~/lib/image-specs'
import type { Screenshot } from '~/site.config'

import { LocalImage } from './local-image'

export function ScreenshotSlot({ src, title, alt }: Screenshot) {
  return (
    <figure data-testid="screenshot-slot" data-empty={src ? undefined : ''}>
      {src ? (
        <LocalImage
          src={src}
          alt={alt}
          spec={SCREENSHOT}
          className="rounded-plate border-ink h-auto w-full border-[1.5px]"
        />
      ) : (
        <div className="rounded-plate border-ink-soft text-ink-soft flex min-h-28 w-full items-center border-[1.5px] border-dashed px-5 py-4">
          <p>Screenshot to be added: {title}</p>
        </div>
      )}
      {src && <figcaption className="text-ink-soft mt-2 text-[0.9375rem]">{title}</figcaption>}
    </figure>
  )
}
