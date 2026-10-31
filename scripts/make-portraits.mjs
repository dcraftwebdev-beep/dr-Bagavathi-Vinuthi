// Builds every doctor portrait size from one source photo.
// Save the photo as source-images/dr-vinuthi.jpg (or .png / .webp), then run: npm run portraits
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const root = path.resolve(import.meta.dirname, '..')
const dir = path.join(root, 'public/images')
const file = ['jpg', 'jpeg', 'png', 'webp'].map((e) => path.join(root, 'source-images', `dr-vinuthi.${e}`)).find((f) => fs.existsSync(f))
if (!file) {
  console.error('Missing source-images/dr-vinuthi.jpg (or .png / .webp)')
  process.exit(1)
}

const { width: W, height: H } = await sharp(file).metadata()

// Portrait: full width, 4:5, starting just above the head.
const ph = Math.min(H, Math.round(W * 1.25))
const top = Math.min(H - ph, Math.round(H * 0.08))
const portrait = sharp(file).extract({ left: 0, top, width: W, height: ph })
for (const [name, w] of [['560', Math.min(560, W)], ['1000', Math.min(1000, W)]]) {
  await portrait.clone().resize({ width: w }).webp({ quality: 82 }).toFile(path.join(dir, `dr-vinuthi-${name}.webp`))
}

// Avatar: square crop around the face.
const size = Math.round(W * 0.74)
const left = Math.max(0, Math.round(W * 0.45 - size / 2))
const atop = Math.max(0, Math.round(H * 0.3 - size / 2))
await sharp(file)
  .extract({ left: Math.min(left, W - size), top: Math.min(atop, H - size), width: size, height: size })
  .resize(192, 192)
  .webp({ quality: 84 })
  .toFile(path.join(dir, 'avatar.webp'))

console.log(`Portraits rebuilt from ${path.basename(file)} (${W}x${H})`)
