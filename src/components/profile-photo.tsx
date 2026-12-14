import { PROFILE_PHOTO } from '~/lib/image-specs'
import { site } from '~/site.config'

import { LocalImage } from './local-image'

export function ProfilePhoto() {
  return (
    <div
      data-testid="profile-photo"
      className="rounded-plate border-ink bg-sheet aspect-4/5 w-28 shrink-0 overflow-hidden border-[1.5px] sm:w-44 lg:w-60"
    >
      {site.profilePhoto ? (
        <LocalImage
          src={site.profilePhoto}
          alt={`Portrait of ${site.name}`}
          spec={PROFILE_PHOTO}
          className="size-full object-cover"
          priority
        />
      ) : (
        <div
          aria-hidden="true"
          className="from-sheet to-well flex size-full items-end bg-linear-to-b from-50% to-50% p-2 text-5xl leading-none font-bold tracking-[-0.06em] sm:p-3 sm:text-7xl lg:p-4 lg:text-[6.25rem]"
        >
          {site.initials}
        </div>
      )}
    </div>
  )
}
