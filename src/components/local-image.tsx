import type { ImageSpec } from '~/lib/image-specs'
import { IMAGE_FORMATS, srcSet, variantPath } from '~/lib/image-specs'

interface LocalImageProps {
  src: string
  alt: string
  spec: ImageSpec
}

export function LocalImage({ src, alt, spec }: LocalImageProps) {
  return (
    <picture>
      {IMAGE_FORMATS.map((format) => (
        <source
          key={format}
          type={`image/${format}`}
          srcSet={srcSet(src, spec, format)}
          sizes={spec.sizes}
        />
      ))}
      <img
        src={variantPath(src, spec.width, 'webp')}
        alt={alt}
        width={spec.width}
        height={spec.height}
        loading="lazy"
        decoding="async"
      />
    </picture>
  )
}
