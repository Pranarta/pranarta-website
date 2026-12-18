// Scope limited to the instrument. The cache holds program resources only.
const prefix='pranarta-pan-v1-',cacheName=prefix+'__HASH__'
const resources=__FILES__
const root=new URL('./',self.location.href).href
const resourceUrl=file=>new URL(file==='./'?'/handpan':file,root)
const urls=new Map(resources.map(file=>[resourceUrl(file.split('?')[0]).href,file]))
const types=__MIME__
const assemble=__ASSEMBLE__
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
