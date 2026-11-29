// Build step: shrink every photo in the published site so it loads quickly on phones.
// The originals in src/assets are never modified — only the copies in dist/.
import sharp from 'sharp'

const MAX_SIZE = 800    // longest side, in pixels
const QUALITY = 72      // WebP quality
const PARALLEL = 6

export default function optimizeImages() {
  return {
    name: 'anma-optimize-images',
    apply: 'build',
    enforce: 'post',
    async generateBundle(_options, bundle) {
      const images = Object.values(bundle).filter(
        (f) => f.type === 'asset' && /\.(png|jpe?g|webp)$/i.test(f.fileName)
      )
      const renamed = []
      let before = 0
      let after = 0

      const optimise = async (file) => {
        const input = Buffer.from(file.source)
        before += input.length
        let output
        try {
          // failOn: 'none' lets slightly damaged camera files still be read
          output = await sharp(input, { failOn: 'none' })
            .rotate() // keep the orientation the phone camera recorded
            .resize({ width: MAX_SIZE, height: MAX_SIZE, fit: 'inside', withoutEnlargement: true })
            .webp({ quality: QUALITY })
            .toBuffer()
        } catch (err) {
          this.warn(`Kept ${file.fileName} as it is: ${err.message}`)
        }
        if (!output || output.length >= input.length) {
          after += input.length
          return
        }
        after += output.length
        const oldName = file.fileName
        // the settings are part of the name, so browsers can safely cache these files for a year
        const newName = oldName.replace(/\.(png|jpe?g|webp)$/i, `.s${MAX_SIZE}q${QUALITY}.webp`)
        delete bundle[oldName]
        this.emitFile({ type: 'asset', fileName: newName, source: output })
        if (newName !== oldName) renamed.push([oldName, newName])
      }

      for (let i = 0; i < images.length; i += PARALLEL) {
        await Promise.all(images.slice(i, i + PARALLEL).map(optimise))
      }

      // Point the code, styles and HTML at the new file names
      const base = (path) => path.split('/').pop()
      const repoint = (text) =>
        renamed.reduce((out, [oldName, newName]) => {
          for (const encode of [(s) => s, encodeURI, encodeURIComponent]) {
            out = out.split(encode(base(oldName))).join(encode(base(newName)))
          }
          return out
        }, text)

      for (const file of Object.values(bundle)) {
        if (file.type === 'chunk') file.code = repoint(file.code)
        else if (/\.(css|html)$/.test(file.fileName)) file.source = repoint(String(file.source))
      }

      const mb = (n) => (n / 1048576).toFixed(1)
      console.log(`\nImages: ${mb(before)} MB -> ${mb(after)} MB (${images.length} files)`)
    },
  }
}
