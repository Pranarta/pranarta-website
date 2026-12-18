const fs=require('node:fs'),path=require('node:path');
const base=process.argv[2]||'site',output=process.argv[3]||'Pranarta-V7.html';
const read=n=>fs.readFileSync(path.join(base,n),'utf8');
const files={};
for(const name of fs.readdirSync(path.join(base,'assets'),{recursive:true})){
  const mime={'.woff2':'font/woff2','.jpg':'image/jpeg','.svg':'image/svg+xml','.webp':'image/webp','.mp3':'audio/mpeg'}[path.extname(name)];
  if(mime)files[name]='data:'+mime+';base64,'+fs.readFileSync(path.join(base,'assets',name)).toString('base64')
}
const css=read('style.css').replace(/url\(assets\/([^)]+)\)/g,(_,name)=>'url('+files[name]+')');
let html=read('index.html').replace(/\?v=[0-9a-f]{12}"/g,'"').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+css+'</style>')
 .replace(/<link rel="preload"[^>]+>/g,'')
 .replace('href="assets/mark.svg"','href="'+files['mark.svg']+'"')
 .replace(/src="assets\/([^"]+)"/g,(_,name)=>'data-local="'+name+'"');
for(const k of Object.keys(files))if(k.endsWith('.woff2'))delete files[k];
const footer='<script>window.embedded='+JSON.stringify(files)+';document.querySelectorAll("[data-local]").forEach(el=>el.src=window.embedded[el.dataset.local]);</script>';
const license=fs.readdirSync(path.join(base,'assets/fonts')).filter(n=>n.endsWith('.txt')).map(n=>read('assets/fonts/'+n)).join('\n')+read('assets/three-license.txt')+'\n'+read('assets/audio/credits.txt');
html=html.replace('<script src="main.js"></script>',()=>footer+'\n<script>'+read('main.js').replace(/<\/script>/gi,'<\\/script>')+'</script>\n<script type="text/plain" id="licenses">'+license+'</script>');
fs.writeFileSync(output,html);
