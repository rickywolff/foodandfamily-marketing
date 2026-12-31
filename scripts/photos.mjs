// The repository holds small copies of our recipe photos. While publishing, fetch the large originals.
// A photo that can't be fetched keeps its small copy, so this never breaks a build.
import { readdir, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const folder = new URL('../src/assets/food/', import.meta.url)
const source = 'https://asviajxrqrjvifuyylfo.supabase.co/storage/v1/object/public/recipes/starters/'
const names = (await readdir(folder)).filter((name) => name.endsWith('.webp') && !name.startsWith('_'))
const done = await Promise.all(names.map(async (name) => {
  try {
    const response = await fetch(source + name, { signal: AbortSignal.timeout(20_000) })
    if (!response.ok) return false
    const photo = Buffer.from(await response.arrayBuffer())
    if (((await sharp(photo).metadata()).width ?? 0) < 900) return false
    await writeFile(new URL(name, folder), photo)
    return true
  } catch {
    return false
  }
}))
console.log(`Large photos: ${done.filter(Boolean).length} of ${names.length}`)
