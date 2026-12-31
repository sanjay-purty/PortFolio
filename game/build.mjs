// Inlines the portrait + brand icon paths so game-home.html is one self-contained file.
// Run:  node game/build.mjs
import fs from 'node:fs'
import * as si from 'simple-icons'

const names = ['siReact','siJavascript','siNodedotjs','siExpress','siMongodb','siHtml5','siCss','siPhp','siMysql','siFlutter','siDart','siSupabase','siGit','siGithub','siTailwindcss','siPostman']
const icons = names.map((n) => {
  const i = si[n]
  if (!i) throw new Error('missing icon ' + n)
  return { title: i.title === 'CSS' ? 'CSS3' : i.title === 'Node.js' ? 'Node.js' : i.title, hex: i.hex, path: i.path }
})
const t = fs.readFileSync(new URL('./home.template.html', import.meta.url), 'utf8')
const b64 = fs.readFileSync(new URL('../public/sanjay.jpg', import.meta.url)).toString('base64')
const hero = fs.readFileSync(new URL('./banner-bg.webp', import.meta.url)).toString('base64')
const pp3d = Object.fromEntries(['0','1','2','3','4','T'].map((k) => [k, fs.readFileSync(new URL('./pp3d-' + (k === 'T' ? 't' : k) + '.webp', import.meta.url)).toString('base64')]))
const out = t.replace('__PHOTO_B64__', b64).replace('__HERO_B64__', hero).replace('/*__ICONS__*/[]', JSON.stringify(icons)).replace(/__PP3D_([0-4T])__/g, (_, k) => pp3d[k])
// ---- split: the tech tree lives on its own page (skills.html) ----
const TREE = /<!--TREE:START-->[\s\S]*?<!--TREE:END-->/
const ROW1 = /<!--ROW1:START-->[\s\S]*?<!--ROW1:END-->/
const PROJ = /<!--PROJ:START-->[\s\S]*?<!--PROJ:END-->/
const home = out.replace(TREE, '').replace(ROW1, '').replace(PROJ, '')
const stripImgs = (s) => s.replace(/data:image\/(jpeg|webp);base64,[A-Za-z0-9+\/=]+/g, '')   // skills page does not show the photos
let skills = stripImgs(out.replace(PROJ, ''))
  .replace(/<title>[^<]*<\/title>/, '<title>Skills &amp; Tech Tree — Sanjay Purty</title>')
  .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="Skills and tech tree of Sanjay Purty — frontend, backend, mobile and database technologies.">')
  .replace('</head>', '<style>.hero,.stack,main>.row,main>.cta,#contact{display:none!important}main{padding-top:6px}</style>\n</head>')
for (const id of ['home', 'about', 'projects', 'journey', 'contact']) skills = skills.split('href="#' + id + '"').join('href="index.html#' + id + '"')
skills = skills.replace('</body>', "<script>/* skills page: highlight the Skills link */spy.disconnect();document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('on',a.dataset.nav==='skills'));</script>\n</body>")
// ---- about page: About + My Skills + My Projects ----
let about = out.replace(PROJ, '').replace(/data:image\/webp;base64,[A-Za-z0-9+\/=]+/g, '')
  .replace(/<title>[^<]*<\/title>/, '<title>About — Sanjay Purty</title>')
  .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="About Sanjay Purty — skills and projects of a BCA student and full-stack & Flutter developer from Jamshedpur.">')
  .replace('</head>', '<style>.hero,.stack,main>.row2,main>.cta,main>.treesec,#contact{display:none!important}main{padding-top:20px}</style>\n</head>')
for (const id of ['home', 'journey', 'contact']) about = about.split('href="#' + id + '"').join('href="index.html#' + id + '"')
about = about.replace('</body>', "<script>/* about page: highlight the right nav link */(function(){var k=location.hash==='#projects'?'projects':'about';spy.disconnect();document.querySelectorAll('[data-nav]').forEach(function(a){a.classList.toggle('on',a.dataset.nav===k)})})();</script>\n</body>")
// ---- projects page ----
const projBlock = out.match(PROJ)[0]   // keep this page's own images; strip the rest
let projects = stripImgs(out.replace(TREE, '').replace(PROJ, '@@PROJ@@')).replace('@@PROJ@@', () => projBlock)
  .replace(/<title>[^<]*<\/title>/, '<title>Projects — Sanjay Purty</title>')
  .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="Projects by Sanjay Purty — web, mobile and networking projects.">')
  .replace('</head>', '<style>.hero,.stack,.ppbanner,.techstrip,#rkt,main>.row,main>.cta,#contact{display:none!important}main{padding-top:0}</style>\n</head>')
for (const id of ['home', 'journey', 'contact']) projects = projects.split('href="#' + id + '"').join('href="index.html#' + id + '"')
projects = projects.replace('</body>', "<script>spy.disconnect();document.querySelectorAll('[data-nav]').forEach(function(a){a.classList.toggle('on',a.dataset.nav==='projects')});</script>\n</body>")
fs.writeFileSync(new URL('../projects.html', import.meta.url), projects)
fs.writeFileSync(new URL('../about.html', import.meta.url), about)
fs.writeFileSync(new URL('../index.html', import.meta.url), home)
fs.writeFileSync(new URL('../skills.html', import.meta.url), skills)
console.log('written index.html', (home.length / 1024).toFixed(0) + ' KB, skills.html', (skills.length / 1024).toFixed(0) + ' KB, about.html', (about.length / 1024).toFixed(0) + ' KB')
