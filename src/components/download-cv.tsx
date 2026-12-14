import { site } from '~/site.config'

import { CheckIcon, DownloadIcon } from './icons'
import { Button } from './ui/button'

export function DownloadCv() {
  return (
    <span className="inline-flex flex-wrap items-center gap-x-4 gap-y-1">
      <Button
        asChild
        variant="primary"
        icon={
          <>
            <DownloadIcon className="when-idle" />
            <CheckIcon className="when-done" />
          </>
        }
      >
        <a href={site.cv.href} download={site.cv.fileName}>
          Download CV
        </a>
      </Button>
      <span className="text-ink-soft text-sm">{site.cv.note}</span>
      <output data-download-status="" className="sr-only" />
    </span>
  )
}
