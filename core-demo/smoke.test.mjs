import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
const dir=new URL('./',import.meta.url);
const routes=new Map([
 ['/','index.html'],['/app.js','app.js'],['/geometry.mjs','geometry.mjs'],['/style.css','style.css']
]);
const server=createServer(async(req,res)=>{
 const f=routes.get(req.url);
 if(req.method!=='GET'||!f){res.writeHead(404).end();return}
 const mime=f.endsWith('.html')?'text/html':f.endsWith('.css')?'text/css':'text/javascript';
 try{res.writeHead(200,{'Content-Type':mime}).end(await readFile(new URL(f,dir)))}catch{res.writeHead(500).end()}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
try {
 const host='http://127.0.0.1:'+server.address().port;
 const html=await fetch(host+'/').then(r=>{assert.equal(r.status,200);return r.text()});
 assert.match(html,/<script type="module" src="app\.js"><\/script>/);assert.match(html,/<link rel="stylesheet" href="style\.css">/);
 const app=await fetch(host+'/app.js').then(r=>{assert.equal(r.status,200);return r.text()});
 assert.match(app,/from '\.\/geometry\.mjs'/);assert(!/\bfetch\s*\(|XMLHttpRequest|sendBeacon|https?:\/\//.test(app));
 for(const path of ['/geometry.mjs','/style.css'])assert.equal((await fetch(host+path)).status,200);
 assert.equal((await fetch(host+'/missing')).status,404);
 console.log('PASS: standalone HTTP entry and all local program resources; no runtime network calls');
}finally{await new Promise(resolve=>server.close(resolve))}
