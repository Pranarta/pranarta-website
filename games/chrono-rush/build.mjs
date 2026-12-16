// Independent production build. Leave Next.js and the other games alone.
import {build} from 'esbuild'
import {readFile,writeFile,access} from 'node:fs/promises'
import {strict as assert} from 'node:assert'
const dir='../../public/jeu/'
const files=['asphalt','interior','rock','cliff','sand',...Array.from({length:4},(_,i)=>'sky'+i),...Array.from({length:4},(_,i)=>'region'+i)]
const assets=[...files.map(id=>id+'.webp'),'credits.txt']
for(let i=0;i<5;i++)assets.push('car'+i+'.bin','car'+i+'-r.bin')
for(const file of assets)await access(dir+'rush/'+file)
const {outputFiles}=await build({
 entryPoints:['src/app.mjs'],bundle:true,format:'esm',target:['chrome104','safari16.4','firefox115'],
 charset:'utf8',outfile:dir+'chrono.js',platform:'browser',loader:{'.css':'text'},minify:true,treeShaking:true,
 legalComments:'eof',logLevel:'warning',define:{__PREVIEW__:'false',__DEV__:'false'},write:false
})
const code=outputFiles[0].text.replace(/[ \t]+$/gm,'')
assert(!code.includes('testController'))
assert(code.includes(' as mount')&&code.includes(' as simulation'))
await writeFile(dir+'chrono.js',code)
console.log('Chrono Rush',Math.round(Buffer.byteLength(code)/1024)+' KiB',assets.length,'assets')
