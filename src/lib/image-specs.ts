export interface ImageSpec {
  width: number
  height: number
  widths: readonly number[]
  sizes: string
}

export const PROFILE_PHOTO: ImageSpec = {
  width: 240,
  height: 300,
  widths: [240, 480, 720],
  sizes: '(min-width: 64rem) 240px, (min-width: 40rem) 176px, 112px',
}

export const SCREENSHOT: ImageSpec = {
  width: 1280,
  height: 800,
  widths: [640, 1280, 1920],
  sizes: '(min-width: 64rem) 880px, 100vw',
}

export const IMAGE_FORMATS = ['avif', 'webp'] as const

/** Path of one generated variant, shared by the build script and the markup. */
export function variantPath(src: string, width: number, format: string) {
  const name = src.replace(/^\/images\//, '').replace(/\.[^.]+$/, '')
  return `/generated/${name}-${width}.${format}`
}

export function srcSet(src: string, spec: ImageSpec, format: string) {
  return spec.widths.map((width) => `${variantPath(src, width, format)} ${width}w`).join(', ')
}
