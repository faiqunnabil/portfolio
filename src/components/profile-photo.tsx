import { PROFILE_PHOTO } from '~/lib/image-specs'
import { site } from '~/site.config'

import { LocalImage } from './local-image'

export function ProfilePhoto() {
  return (
    <div data-testid="profile-photo" className="photo">
      {site.profilePhoto ? (
        <LocalImage src={site.profilePhoto} alt={site.name} spec={PROFILE_PHOTO} />
      ) : (
        <div aria-hidden="true" className="photo-initials display">
          {site.initials}
        </div>
      )}
    </div>
  )
}
