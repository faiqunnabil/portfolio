import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { formatMonth, monthIndex, timelineColumns } from '../../src/lib/dates.ts'
import { PROFILE_PHOTO, srcSet, variantPath } from '../../src/lib/image-specs.ts'
import { percentOf } from '../../src/lib/scale.ts'

describe('dates', () => {
  it('formats a month', () => {
    assert.equal(formatMonth('2026-12'), 'Dec 2026')
    assert.equal(formatMonth('2026-01'), 'Jan 2026')
  })

  it('subtracts across a year boundary', () => {
    assert.equal(monthIndex('2026-01') - monthIndex('2025-12'), 1)
  })

  it('rejects values that are not YYYY-MM', () => {
    for (const value of ['2026-13', '2026-00', '2026-1', 'Dec 2026', '']) {
      assert.throws(() => monthIndex(value), /Expected YYYY-MM/)
    }
  })

  it('places a finished role and a current role on the timeline', () => {
    const range = { from: '2025-03', to: '2026-12' }
    assert.deepEqual(timelineColumns('2025-03', '2025-03', range), { start: 1, end: 2 })
    assert.deepEqual(timelineColumns('2026-12', null, range), { start: 22, end: 23 })
  })
})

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
      '/generated/profile-240.webp 240w, /generated/profile-480.webp 480w, /generated/profile-720.webp 720w',
    )
  })

  it('keeps the profile photo at 4:5', () => {
    assert.equal(PROFILE_PHOTO.width / PROFILE_PHOTO.height, 4 / 5)
  })
})
