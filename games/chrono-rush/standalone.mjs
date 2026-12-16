import fs from 'node:fs/promises'
import path from 'node:path'
import {build} from 'esbuild'
import {strict as assert} from 'node:assert'
const base=process.argv[2]||'../../public/jeu'
const dest=process.argv[3]||'Chrono-Rush.html'
const input=process.argv[4]||'player.html'
const contents=await fs.readFile(input,'utf8')
const font=await fs.readFile(path.join(base,'art/outfit-latin-wght-normal.woff2'))
const files=Object.create(null)
for(const file of (await fs.readdir(path.join(base,'rush'))).sort()){
 if(!/^[a-zA-Z0-9-]+\.(bin|webp|txt)$/.test(file))continue
 files[file]=(await fs.readFile(path.join(base,'rush',file))).toString('base64')
}
assert(Object.keys(files).length>=24)
const {outputFiles}=await build({
 entryPoints:['src/app.mjs'],bundle:true,format:'iife',globalName:'Offline',target:['chrome104','safari16.4','firefox115'],
 charset:'utf8',platform:'browser',loader:{'.css':'text'},minify:true,treeShaking:true,
 legalComments:'inline',logLevel:'warning',define:{__PREVIEW__:'false',__DEV__:'false'},write:false,
 plugins:[{name:'offline-media',setup(b){
  b.onLoad({filter:/[/\\]lights\.mjs$/},async a=>{
   const text=await fs.readFile(a.path,'utf8')
   const source="new URL('./rush/'+file,import.meta.url).href"
   assert(text.includes(source))
   return {contents:text.replace(source,'offlineResource(file)'),loader:'js'}
  })
 }}]
})
const stub=`const packed=${JSON.stringify(files)},table=Object.create(null)
function offlineResource(file){
 if(!table[file]){
  if(!Object.hasOwn(packed,file))throw Error(file)
  const raw=atob(packed[file]),bytes=new Uint8Array(raw.length)
  for(let n=0;n<raw.length;n++)bytes[n]=raw.charCodeAt(n)
  const type=file.endsWith('.webp')?'image/webp':file.endsWith('.txt')?'text/plain;charset=utf-8':'application/octet-stream'
  table[file]=URL.createObjectURL(new Blob([bytes],{type}))
  delete packed[file]
 }
 return table[file]
}
${outputFiles[0].text}
const {mount}=Offline`
const html=contents.replace('./art/outfit-latin-wght-normal.woff2','data:font/woff2;base64,'+font.toString('base64')).replace("import {mount} from './chrono.js'",()=>stub.replace(/<\/script/gi,'<\\/script'))
assert(!html.includes("from './chrono.js'"))
assert(!html.includes('testController'))
assert(!html.includes(process.cwd()))
await fs.writeFile(dest,html)
console.log('Offline HTML',Object.keys(files).length,'assets',Math.round(Buffer.byteLength(html)/1024)+' KiB')
