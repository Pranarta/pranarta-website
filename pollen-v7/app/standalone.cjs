// Both the release build and the offline worker use exactly this routine.
// Text assets arrive as strings and binary assets as typed data URLs.
module.exports=function assemble(data){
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
