/**
 * convert-assets.mjs
 * Run once:  node scripts/convert-assets.mjs
 *
 * Converts all large PNGs in src/assets to WebP at 85% quality.
 * Original PNGs are left untouched — delete them manually once verified.
 */
import sharp from 'sharp'
import { readdir, stat } from 'node:fs/promises'
import { join, extname, basename } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const ASSETS_DIR = join(__dirname, '../src/assets')
const QUALITY = 85
const SIZE_THRESHOLD_BYTES = 200_000 // Only convert files > 200 kB

const files = await readdir(ASSETS_DIR)
const pngs = files.filter(f => extname(f).toLowerCase() === '.png')

console.log(`\nFound ${pngs.length} PNG file(s) in src/assets/\n`)

for (const file of pngs) {
  const inputPath = join(ASSETS_DIR, file)
  const outputName = basename(file, '.png') + '.webp'
  const outputPath = join(ASSETS_DIR, outputName)

  const { size } = await stat(inputPath)

  if (size < SIZE_THRESHOLD_BYTES) {
    console.log(`  SKIP  ${file}  (${(size / 1024).toFixed(0)} kB — under threshold)`)
    continue
  }

  try {
    const info = await sharp(inputPath)
      .webp({ quality: QUALITY })
      .toFile(outputPath)

    const savedKB = ((size - info.size) / 1024).toFixed(0)
    const ratio = ((1 - info.size / size) * 100).toFixed(1)

    console.log(
      `  ✓  ${file}  →  ${outputName}  |  ${(size / 1024 / 1024).toFixed(1)} MB → ${(info.size / 1024).toFixed(0)} kB  (${ratio}% smaller)`
    )
  } catch (err) {
    console.error(`  ✗  ${file}  —  ${err.message}`)
  }
}

console.log('\nDone. Update your imports from .png → .webp and delete originals.\n')
