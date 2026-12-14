import { mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'

import sharp from 'sharp'

import { IMAGE_FORMATS, variantPath } from '../src/lib/image-specs.ts'
import { configuredImages } from '../src/site.config.ts'

const publicDir = join(import.meta.dirname, '..', 'public')

const jobs = configuredImages.flatMap(({ src, spec }) =>
  spec.widths.flatMap((width) =>
    IMAGE_FORMATS.map(async (format) => {
      const output = join(publicDir, variantPath(src, width, format))
      const height = Math.round((width * spec.height) / spec.width)
      await mkdir(dirname(output), { recursive: true })
      await sharp(join(publicDir, src))
        .rotate()
        .resize(width, height, { fit: 'cover', position: 'top' })
        .toFormat(format)
        .toFile(output)
    }),
  ),
)

await Promise.all(jobs)
console.info(`images: ${jobs.length} variants from ${configuredImages.length} sources`)
