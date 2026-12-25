// Inlines the portrait so cinematic-home.html is one self-contained file.
// Run:  node cinematic/build.mjs
import fs from 'node:fs'
const t = fs.readFileSync(new URL('./home.template.html', import.meta.url), 'utf8')
const b64 = fs.readFileSync(new URL('../public/sanjay.jpg', import.meta.url)).toString('base64')
fs.writeFileSync(new URL('../cinematic-home.html', import.meta.url), t.replace('__PHOTO_B64__', b64))
console.log('written cinematic-home.html')
