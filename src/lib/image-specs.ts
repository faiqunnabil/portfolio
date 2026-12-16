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

/** A screenshot keeps its own shape and is never enlarged past its own width. */
export function screenshotSpec(width: number, height: number): ImageSpec {
  return {
    width,
    height,
    widths: [...[480, 960].filter((smaller) => smaller < width), width],
    sizes: `min(92vw, ${width}px)`,
  }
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
