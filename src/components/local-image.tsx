import type { ImageSpec } from '~/lib/image-specs'
import { IMAGE_FORMATS, srcSet, variantPath } from '~/lib/image-specs'

interface LocalImageProps {
  src: string
  alt: string
  spec: ImageSpec
  className?: string
  priority?: boolean
}

export function LocalImage({ src, alt, spec, className, priority = false }: LocalImageProps) {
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
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={className}
      />
    </picture>
  )
}
