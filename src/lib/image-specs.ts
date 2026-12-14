export interface ImageSpec {
  width: number
  height: number
  widths: readonly number[]
  sizes: string
}

export const PROFILE_PHOTO: ImageSpec = {
  width: 480,
  height: 600,
  widths: [320, 480, 800],
  sizes: '(max-width: 820px) min(78vw, 26rem), min(40vw, max(16rem, 53vh))',
}

export const CV_PAGE: ImageSpec = {
  width: 240,
  height: 340,
  widths: [240, 480],
  sizes: '(max-width: 1080px) min(51vw, 12.5rem), 15rem',
}

export const SCREENSHOT: ImageSpec = {
  width: 1280,
  height: 800,
  widths: [640, 1280, 1920],
  sizes: '92vw',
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
