import fs from 'node:fs/promises'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {strict as assert} from 'node:assert'
import sharp from 'sharp'
import {buildModel} from './model.mjs'
const root=fileURLToPath(new URL('.',import.meta.url))
const from=process.argv[2], to=process.argv[3]||path.resolve(root,'../../../public/jeu/royaume/talents.html')
assert(from,'Supply the Godot source directory as the first argument')
const src=(f,dir='scripts')=>fs.readFile(path.join(from,dir,f+'.gd'),'utf8')
function attr(s,k){
 const text=s.split('const '+k+' = ')[1]
 assert(text,'Missing '+k)
 const value=text.slice(0,text.indexOf(text[0]==='['?']\n':'\n}')+(text[0]==='['?1:2))
 return JSON.parse(value.replace(/([,{])(\d+):/g,'$1"$2":'))
}
const book=await src('talent_book'),ui=await src('trial_ui'),all=attr(book,'TREES')
const atlas=attr(book,'CELLS'),sets=attr(await src('class_trial'),'PRESETS'),cols=attr(await src('talent_map'),'COLUMNS')
const ishere=attr(ui,'HINTS')
const portraits=(await src('scenery')).split('const PORTRAITS = {')[1].split('}')[0]
const db={levels:attr(book,'LEVELS'),roles:[attr(await src('paths'),'NAMES'),attr(await src('paths','scripts_en'),'NAMES')],kinds:{}}
const image=async (name,w,q)=>'data:image/webp;base64,'+(await sharp(path.join(from,'assets',name+'.png')).resize({width:w}).webp({quality:q}).toBuffer()).toString('base64')
const sources=[['cast',await image('travelers',1152,90)],['bay',await image('belvedere',1590,78)]]
for(const [id,d] of Object.entries(all)){
 const k=id.toLowerCase(), crop=portraits.split('"'+k+'": Rect2(')[1].split(')')[0].split(',').map(Number)
 const [x,y,w]=crop
 d.face=[(1774/w*100).toFixed(4)+'%',(x/(1774-w)*100).toFixed(4)+'%',(y/(887-w)*100).toFixed(4)+'%']
 d.cells=atlas[id];assert.equal(d.cells.length,25)
 d.sets=sets[id];d.pos=cols[id];d.hints=ishere[id]
 d.short={Warrior:'Guerrier',Archer:'Archer',Mage:'Mage',Priest:'Prêtre',Guardian:'Gardien'}[id]
 db.kinds[id]=d
 sources.push([id,await image('talents-'+k,520,87)])
}
let shell=await fs.readFile(path.join(root,'shell.html'),'utf8'),code=await fs.readFile(path.join(root,'atlas.js'),'utf8')
let css=await fs.readFile(path.join(root,'atlas.css'),'utf8')
const embed=sources.map(([k,a])=>'--'+k+':url('+a+')').join(';')
code=code.replace('/*MODEL*/',()=>buildModel.toString())
const html=shell.replace('/*CSS*/',()=>':root{'+embed+'}\n'+css).replace('/*DATA*/',()=>JSON.stringify(db)).replace('/*CODE*/',()=>code)
await fs.writeFile(to,html)
console.log(path.basename(to),Buffer.byteLength(html),Object.keys(db.kinds).join(' · '))
