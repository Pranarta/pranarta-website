// Scope limited to the instrument. The cache holds program resources only.
const prefix='pranarta-pan-v1-',cacheName=prefix+'b13cae89758a3799'
const resources=["./","app.js?v=9d59ee652b7f","render.js?v=9565ed463e93","app.css?v=a8e652e46ce5","manifest.json","credits.txt","art/icon180.png","art/icon192.png","art/icon512.png","art/pan0.webp","art/pan1.webp","art/pan2.webp","art/pan3.webp","art/pan4.webp","art/pan5.webp","art/pan6.webp","art/pan7.webp","art/pan8.webp","art/pan9.webp","art/small0.webp","art/small1.webp","art/small2.webp","art/small3.webp","art/small4.webp","art/small5.webp","art/small6.webp","art/small7.webp","art/small8.webp","art/small9.webp","../assets/fonts/sans.woff2","../assets/fonts/title.woff2","../assets/fonts/serif.woff2","../assets/mark.svg","../assets/audio/metal.mp3"]
const root=new URL('./',self.location.href).href
const resourceUrl=file=>new URL(file==='./'?'/handpan':file,root)
const urls=new Map(resources.map(file=>[resourceUrl(file.split('?')[0]).href,file]))
const types={".woff2":"font/woff2",".webp":"image/webp",".mp3":"audio/mpeg",".svg":"image/svg+xml",".png":"image/png"}
const assemble=function assemble(data){
  const files={}
  for(const name of Object.keys(data).filter(n=>n.endsWith('.webp')).sort())files[name]=data[name]
  const css=data['app.css'].replace(/url\(([^)]+)\)/g,(_,n)=>'url('+data[n]+')')
  const script=source=>'<script>'+source.replace(/<\/script>/gi,'<\\/script>')+'</script>'
  const boot='window.files='+JSON.stringify(files)+';window.embedded='+JSON.stringify({'audio/metal.mp3':data['../assets/audio/metal.mp3']})+';document.getElementById("fallback").src=window.files["art/pan0.webp"];'
  return data['./'].replaceAll('href="/handpan/','href="').replaceAll('src="/handpan/','src="').replace(/<link rel="(manifest|apple-touch-icon|preload)"[^>]*>\n/g,'')
    .replace(/<link rel="stylesheet" href="app\.css[^"]*">/,()=>'<style>'+css+'</style>')
    .replace('href="art/icon192.png"','href="'+data['art/icon192.png']+'"')
    .replace('src="../assets/mark.svg"','src="'+data['../assets/mark.svg']+'"')
    .replace('src="art/pan0.webp"','')
    .replace('id="home" href="../"','id="home" href="https://www.pranarta.com/"')
    .replace(/<script src="app\.js[^"]*"><\/script>/,()=>script(boot)+script(data['app.js']))
    .replace(/<script src="render\.js[^>]+><\/script>/,()=>script(data['render.js'])+'<script type="text/plain" id="licenses">'+data['credits.txt']+'</script>')
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(cacheName)
  const tasks=[...resources]
  async function store(){
    while(tasks.length){
      const path=tasks.shift()
      const key=resourceUrl(path)
      // CSS and both JS bundles have content hashes in their URLs. Reuse
      // resources already downloaded before this first worker installation.
      const revalidate=['./','manifest.json','credits.txt'].includes(path)
      const request=new Request(key,{cache:revalidate?'reload':'force-cache'})
      const response=await fetch(request)
      if(!response.ok)throw Error('Missing resource '+path)
      await cache.put(key,response)
    }
  }
  await Promise.all([store(),store(),store()])
  await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await Promise.all((await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))
  await self.clients.claim()
})()))
async function portable(cache){
  const files={}
  for(const entry of resources){
    const name=entry.split('?')[0]
    if(['manifest.json','art/icon512.png','art/icon180.png'].includes(name))continue
    const response=await cache.match(resourceUrl(entry),{ignoreVary:true})
    if(!response)throw Error('Incomplete cache')
    const type=types[name.slice(name.lastIndexOf('.'))]
    if(!type){files[name]=await response.text();continue}
    const bytes=new Uint8Array(await response.arrayBuffer())
    let raw=''
    for(let i=0;i<bytes.length;i+=16384)raw+=String.fromCharCode(...bytes.subarray(i,i+16384))
    files[name]='data:'+type+';base64,'+btoa(raw)
  }
  return new Response(assemble(files),{headers:{'Content-Type':'text/html; charset=utf-8','Content-Disposition':'attachment; filename="Pranarta-Handpan.html"'}})
}
self.addEventListener('fetch',event=>{
  const {request}=event
  if(request.method!=='GET'||request.headers.has('range'))return
  const url=new URL(request.url)
  if(url.origin!==location.origin)return
  url.search='';url.hash=''
  if(url.href===root+'Pranarta-Handpan.html'){
    event.respondWith(caches.open(cacheName).then(portable).catch(()=>fetch(request)));return
  }
  const path=urls.get(url.href===root+'index.html'?resourceUrl('./').href:url.href)
  if(!path)return
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName)
    const key=resourceUrl(path)
    const cached=await cache.match(key,{ignoreVary:true})
    if(cached)return cached
    const response=await fetch(request)
    if(response.ok)await cache.put(key,response.clone())
    return response
  })())
})
