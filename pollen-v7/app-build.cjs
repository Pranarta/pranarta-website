const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const {buildSync}=require('esbuild')
const assemble=require('./app/standalone.cjs')
const base='site/handpan/'
fs.mkdirSync(base,{recursive:true})
const read=n=>fs.readFileSync(n,'utf8')
const write=(k,content)=>fs.writeFileSync(base+k,content)
const assets=['../assets/fonts/sans.woff2','../assets/fonts/title.woff2','../assets/fonts/serif.woff2',
  '../assets/mark.svg','../assets/audio/metal.mp3']
const art=fs.readdirSync('app/art').filter(n=>/\.(webp|png)$/.test(n)).sort().map(n=>'art/'+n)
fs.mkdirSync(base+'art',{recursive:true})
for(const n of [...art,'manifest.json','app.css'])fs.copyFileSync('app/'+n,base+n)
buildSync({tsconfigRaw:{},entryPoints:{app:'app/main.js',render:'app/render.js'},outdir:base,target:['safari16','chrome110'],bundle:true,minify:true})
const licenseFiles=fs.readdirSync('site/assets/fonts').filter(n=>n.endsWith('.txt')).sort().map(n=>read('site/assets/fonts/'+n))
const license=licenseFiles.join('\n')+read('site/assets/three-license.txt')+'\n'+read('site/assets/audio/credits.txt').split('The following')[0]
write('credits.txt',license)
const code=['app.js','render.js','app.css']
const sha=n=>crypto.createHash('sha256').update(fs.readFileSync(base+n)).digest('hex').slice(0,12)
const versioned=Object.fromEntries(code.map(n=>[n,n+'?v='+sha(n)]))
let html=read('app/index.html')
for(const n of code)html=html.replaceAll('"'+n+'"','"'+versioned[n]+'"')
// The site uses /handpan without a trailing slash. Avoid a base tag, as it
// would also affect the SVG fragment references used throughout the player.
html=html.replace(/(src|href)="(art\/|manifest\.json|app\.|render\.)/g,'$1="/handpan/$2')
write('index.html',html)
const mime={'.woff2':'font/woff2','.webp':'image/webp','.mp3':'audio/mpeg','.svg':'image/svg+xml','.png':'image/png'}
const resources=['./',...code,'manifest.json','credits.txt',...art,...assets]
const data={},hash=crypto.createHash('sha256')
for(const n of resources){
  const bytes=fs.readFileSync(base+(n==='./'?'index.html':n)),type=mime[path.extname(n)]
  hash.update(n).update(bytes)
  data[n]=type?'data:'+type+';base64,'+bytes.toString('base64'):bytes.toString('utf8')
}
write('Pranarta-Handpan.html',assemble(data))
const sw=read('app/sw.js')
const revision=hash.update(assemble.toString()).update(sw).digest('hex').slice(0,16)
write('sw.js',sw.replace('__HASH__',revision)
  .replace('__FILES__',JSON.stringify(resources.map(n=>versioned[n]||n)))
  .replace('__MIME__',JSON.stringify(mime)).replace('__ASSEMBLE__',()=>assemble.toString()))
