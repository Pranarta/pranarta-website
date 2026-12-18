const fs = require('node:fs');
const { buildSync } = require('esbuild');
const crypto = require('node:crypto');
const markup = fs.readFileSync('src/index.html','utf8').replace('<!--studio-->',()=>fs.readFileSync('src/studio.html','utf8'));
fs.writeFileSync('site/style.css',['style','home','studio','visite'].map(name=>fs.readFileSync('src/'+name+'.css','utf8')).join('\n'));
fs.copyFileSync('src/mark.svg', 'site/assets/mark.svg');
buildSync({tsconfigRaw:{},
  entryPoints: ['src/main.js'],
  outfile: 'site/main.js',
  target: ['safari16', 'chrome110'],
  bundle: true,
  minify: true,
});
const version = n => crypto.createHash('sha256').update(fs.readFileSync('site/'+n)).digest('hex').slice(0,12);
fs.writeFileSync('site/index.html',markup.replaceAll('"main.js"','"main.js?v='+version('main.js')+'"').replaceAll('"style.css"','"style.css?v='+version('style.css')+'"'));
require('./app-build.cjs');
