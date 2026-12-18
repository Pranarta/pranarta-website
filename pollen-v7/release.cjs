const fs=require('node:fs')
process.chdir(__dirname)
const pub='../public/'
fs.cpSync(pub+'assets','site/assets',{recursive:true})
require('./build.cjs')
for(const [a,b] of [['index.html','pollen.html'],['style.css','pollen.css'],['main.js','pollen.js']]){
  let s=fs.readFileSync('site/'+a,'utf8')
  if(a==='index.html')s=s.replaceAll('"main.js?v=','"pollen.js?v=').replaceAll('"style.css?v=','"pollen.css?v=')
  fs.writeFileSync(pub+b,s)
}
fs.copyFileSync('site/assets/mark.svg',pub+'assets/mark.svg')
fs.cpSync('site/handpan',pub+'handpan',{recursive:true})
