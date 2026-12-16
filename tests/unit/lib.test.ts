import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { PROFILE_PHOTO, screenshotSpec, srcSet, variantPath } from '../../src/lib/image-specs.ts'
import { percentOf } from '../../src/lib/scale.ts'

describe('percentOf', () => {
  it('returns a share of the scale', () => {
    assert.equal(percentOf(156, 630), 24.76)
    assert.equal(percentOf(0, 10), 0)
    assert.equal(percentOf(10, 10), 100)
  })

  it('rejects values outside the scale', () => {
    assert.throws(() => percentOf(11, 10), RangeError)
    assert.throws(() => percentOf(-1, 10), RangeError)
    assert.throws(() => percentOf(1, 0), RangeError)
    assert.throws(() => percentOf(Number.NaN, 10), RangeError)
  })
})

describe('image variants', () => {
  it('builds the path the image script writes to', () => {
    assert.equal(variantPath('/images/profile.jpg', 480, 'avif'), '/generated/profile-480.avif')
  })

  it('lists every width of the profile photo', () => {
    assert.equal(
      srcSet('/images/profile.jpg', PROFILE_PHOTO, 'webp'),
      '/generated/profile-320.webp 320w, /generated/profile-480.webp 480w, /generated/profile-800.webp 800w',
    )
  })

  it('never lists a screenshot wider than its file', () => {
    assert.deepEqual(screenshotSpec(575, 352).widths, [480, 575])
    assert.deepEqual(screenshotSpec(1398, 881).widths, [480, 960, 1398])
  })

  it('keeps the profile photo at 4:5', () => {
    assert.equal(PROFILE_PHOTO.width / PROFILE_PHOTO.height, 4 / 5)
  })
})
