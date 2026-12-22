// Turns the raw brand files in the parent folder into web-ready assets.
// Run: npm run assets
import sharp from 'sharp'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const src = path.resolve(here, '..', '..')
const out = path.resolve(here, '..', 'public', 'images')
const pub = path.resolve(here, '..', 'public')
fs.mkdirSync(out, { recursive: true })
fs.mkdirSync(pub, { recursive: true })

/** White background -> transparent (soft edge), then trim. */
async function whiteToAlpha(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  for (let i = 0; i < data.length; i += 4) {
    const min = Math.min(data[i], data[i + 1], data[i + 2])
    // 255 -> fully transparent, <=225 -> opaque
    const a = min >= 252 ? 0 : min <= 225 ? 255 : Math.round(((252 - min) / 27) * 255)
    data[i + 3] = Math.min(data[i + 3], a)
    if (a > 0 && a < 255) {
      // un-premultiply against white so edges are not haloed
      for (let c = 0; c < 3; c++) data[i + c] = Math.max(0, Math.min(255, Math.round((data[i + c] - 255 * (1 - a / 255)) / (a / 255))))
    }
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
}

// ---- Logo -------------------------------------------------------------
const logoSrc = path.join(src, 'backrgroud.png') // (the logo file, on white)
const full = (await whiteToAlpha(logoSrc)).trim()
const fullBuf = await full.png().toBuffer()
await sharp(fullBuf).resize({ width: 900 }).png({ compressionLevel: 9 }).toFile(path.join(out, 'logo.png'))
const meta = await sharp(fullBuf).metadata()
console.log('logo', meta.width, meta.height)

// Mark only (Africa + profile): the left ~44% of the trimmed logo
const markW = Math.round(meta.width * 0.448)
const mark = await sharp(fullBuf).extract({ left: 0, top: 0, width: markW, height: meta.height }).trim().png().toBuffer()
await sharp(mark).resize({ height: 600 }).png({ compressionLevel: 9 }).toFile(path.join(out, 'logo-mark.png'))
await sharp(mark).resize(256, 256, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(path.join(pub, 'favicon.png'))

// ---- Photos -----------------------------------------------------------
const photo = (name, input, w, opts = {}) =>
  sharp(path.join(src, input), { limitInputPixels: false })
    .rotate()
    .resize({ width: w, withoutEnlargement: true, ...opts })
    .webp({ quality: 80 })
    .toFile(path.join(out, name))
    .then((i) => console.log(name, i.width + 'x' + i.height, Math.round(i.size / 1024) + 'KB'))

await photo('man-portrait.webp', 'MAN.png', 900)
await photo('man-smile.webp', 'MAN 2.png', 800)
await sharp(path.join(src, 'MAN 2.png')).webp({ quality: 85, alphaQuality: 95 }).toFile(path.join(out, 'man-smile.webp'))
await photo('man-tears.webp', 'person-wiping-away-his-tears.jpg', 1400)
await photo('man-thinking.webp', 'portrait-sensitive-man (1) - Copy.jpg', 1100)
console.log('done')
