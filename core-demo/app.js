import {cellRects,coverCrop,boundedSize} from './geometry.mjs';
'use strict';
const $=id=>document.getElementById(id);
const canvas=$('board'),ctx=canvas.getContext('2d'),items=[];
let busy=false,exporting=false;
const MAX=12, LIMIT=8*1024*1024, SOURCE_PIXELS=24_000_000, RETAINED_PIXELS=1_000_000;
const TYPES=new Set(['image/png','image/jpeg','image/webp']);
function drawCover(image,r){
 const c=coverCrop(image.naturalWidth||image.width,image.naturalHeight||image.height,r);
 ctx.drawImage(image,c.sx,c.sy,c.sw,c.sh,c.dx,c.dy,c.dw,c.dh);
}
function render(){
 const ratio=Number($('ratio').value);canvas.width=1200;canvas.height=Math.round(1200/ratio);
 const gap=Number($('space').value);ctx.fillStyle=$('paper').value;ctx.fillRect(0,0,canvas.width,canvas.height);
 if(items.length)cellRects(items.length,canvas.width,canvas.height,$('layout').value,gap).forEach((r,i)=>drawCover(items[i].image,r));
 $('empty').hidden=!!items.length;$('download').disabled=!items.length||busy||exporting;
 $('size').textContent=canvas.width+' × '+canvas.height;$('gap').textContent=gap+' px';
 $('status').textContent=items.length?items.length+' photo'+(items.length===1?'':'s')+' · ready to export':'Choose photos or try the sample.';
}
function refresh(){
 const row=$('thumbs');row.replaceChildren();
 items.forEach((item,index)=>{const cell=document.createElement('div');cell.className='thumb';const img=document.createElement('img');img.src=item.url;img.alt='';const btn=document.createElement('button');btn.type='button';btn.textContent='×';btn.setAttribute('aria-label','Remove photo '+(index+1));btn.onclick=()=>{const [old]=items.splice(index,1);dispose(old);refresh()};cell.append(img,btn);row.append(cell)});render();
}
function decode(url){return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(Error('Image decode failed'));img.src=url})}
function thumbnail(image){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),r=coverCrop(image.width,image.height,{x:0,y:0,w:128,h:128});x.drawImage(image,r.sx,r.sy,r.sw,r.sh,0,0,128,128);return c.toDataURL('image/png')}
function compact(image){const s=boundedSize(image.naturalWidth||image.width,image.naturalHeight||image.height,RETAINED_PIXELS),c=document.createElement('canvas');c.width=s.width;c.height=s.height;c.getContext('2d').drawImage(image,0,0,c.width,c.height);return c}
function dispose(item){if(item?.image instanceof HTMLCanvasElement){item.image.width=1;item.image.height=1}if(item?.revoke)URL.revokeObjectURL(item.url)}
async function add(files){
 if(busy)return;busy=true;$('download').disabled=true;$('status').textContent='Preparing photos…';
 const skipped={type:0,bytes:0,pixels:0,decode:0,limit:0};
 try{
  for(const file of Array.from(files)){
   if(items.length>=MAX){skipped.limit++;continue}
   if(!TYPES.has(file.type)){skipped.type++;continue}
   if(file.size>LIMIT){skipped.bytes++;continue}
   const url=URL.createObjectURL(file);let image;
   try{
    image=await decode(url);
    if(image.naturalWidth*image.naturalHeight>SOURCE_PIXELS){skipped.pixels++;continue}
    const small=compact(image);items.push({image:small,url:thumbnail(small),revoke:false});
   }catch(_){skipped.decode++}
   finally{if(image)image.src='';URL.revokeObjectURL(url)}
  }
 }finally{
  busy=false;refresh();
  const why=[['type','unsupported format (use PNG/JPEG/WebP)'],['bytes','over 8 MB'],['pixels','over 24 megapixels'],['decode','could not be decoded'],['limit','12-photo limit']].filter(([k])=>skipped[k]).map(([k,v])=>skipped[k]+' '+v);
  if(why.length)$('status').textContent+=' · Skipped: '+why.join('; ')+'.';
 }
}
function clear(){while(items.length)dispose(items.pop());refresh()}
function artwork(i){
 const c=document.createElement('canvas');c.width=c.height=800;const g=c.getContext('2d');
 const sky=(a,b)=>{const gr=g.createLinearGradient(0,0,0,800);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(0,0,800,800)};
 const fill=(color,pts)=>{g.fillStyle=color;g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p);g.closePath();g.fill()};
 const sun=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fill()};
 const waves=(color,y,amp)=>{g.fillStyle=color;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(200,y-amp,340,y+amp,500,y);g.bezierCurveTo(650,y-amp,730,y+amp,800,y-amp/2);g.lineTo(800,800);g.lineTo(0,800);g.closePath();g.fill()};
 if(i===0){ // Coastal walk: headland and sea
  sky('#e5c5a6','#e9e2ca');sun(590,200,100,'#fff4da');waves('#88a7a0',385,10);waves('#668c88',505,25);waves('#416f69',650,30);
  fill('#766f4b',[[0,360],[170,397],[260,492],[190,545],[345,650],[425,800],[0,800]]);
  fill('#bfa16f',[[0,390],[156,425],[230,501],[176,548],[283,622],[327,800],[0,800]]);
  g.strokeStyle='#faf2d8';g.lineWidth=5;g.beginPath();g.moveTo(315,550);g.quadraticCurveTo(490,535,670,550);g.stroke();
 }else if(i===1){ // Alpine morning: snowcaps and mirror lake
  sky('#dbe1db','#a9c1bf');sun(180,176,78,'#fff8e4');
  fill('#7d9690',[[0,480],[155,260],[285,435],[430,155],[620,420],[705,260],[800,420],[800,800],[0,800]]);
  fill('#f5ebd8',[[330,280],[430,155],[516,276],[466,248],[434,295],[398,253]]);
  fill('#496c67',[[0,580],[105,380],[232,580],[365,410],[530,570],[700,395],[800,550],[800,800],[0,800]]);
  waves('#769b94',600,18);waves('#527f7c',680,12);g.fillStyle='#dbe1db';g.fillRect(360,640,140,4);
 }else if(i===2){ // Desert dune: moon and long shadows
  sky('#d9a9a1','#edc8a4');sun(595,193,103,'#fff2d7');waves('#bd8978',467,145);waves('#a65f49',590,125);waves('#845a48',730,108);
  for(let x=90;x<240;x+=75){g.strokeStyle='#644b42';g.lineWidth=7;g.beginPath();g.moveTo(x,620);g.lineTo(x,490);g.moveTo(x,550);g.lineTo(x-24,529);g.moveTo(x,575);g.lineTo(x+27,543);g.stroke()}
 }else{ // Quiet forest lake
  sky('#dbe3cb','#d9cba2');sun(530,180,83,'#fbefd1');waves('#b0b795',390,80);waves('#82947b',490,55);waves('#839f92',602,25);
  for(const [x,y,h] of [[88,580,180],[180,565,250],[710,582,200],[630,595,135]]){fill('#3e6555',[[x,y-h],[x-47,y-20],[x+47,y-20]]);fill('#365348',[[x,y-h*.73],[x-62,y+15],[x+62,y+15]])}
  waves('#7b9485',684,17);g.fillStyle='#e5debd';g.fillRect(340,650,92,4);
 }
 // Deterministic subtle paper grain, no external artwork.
 g.fillStyle='#fff4d91b';for(let n=0;n<220;n++)g.fillRect((n*193+i*99)%800,(n*137+37)%800,2,2);
 return c.toDataURL('image/png');
}
$('sample').addEventListener('click',async()=>{if(busy)return;clear();busy=true;try{for(let i=0;i<4;i++){const url=artwork(i);const image=await decode(url),small=compact(image);image.src='';items.push({url:thumbnail(small),image:small,revoke:false})}}finally{busy=false;refresh()}});
$('files').addEventListener('change',e=>{add(e.target.files);e.target.value=''});
$('clear').addEventListener('click',()=>{if(!busy)clear()});
for(const id of ['ratio','layout','space','paper'])$(id).addEventListener('input',render);
for(const ev of ['dragover','dragenter'])$('drop').addEventListener(ev,e=>{e.preventDefault();$('drop').classList.add('drag')});
$('drop').addEventListener('dragleave',()=> $('drop').classList.remove('drag'));
$('drop').addEventListener('drop',e=>{e.preventDefault();$('drop').classList.remove('drag');add(e.dataTransfer.files)});
$('download').addEventListener('click',()=>{
 if(!items.length||busy||exporting)return;
 exporting=true;$('download').disabled=true;const width=canvas.width,height=canvas.height;
 const finish=(message)=>{exporting=false;$('download').disabled=!items.length||busy;$('status').textContent=message};
 try{canvas.toBlob(blob=>{if(!blob){finish('Export failed. Please try again.');return}let url;try{url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='mecollage-core.png';document.body.append(link);link.click();link.remove();finish('PNG download started · '+width+' × '+height)}catch(_){finish('Export failed. Please try again.')}finally{if(url)setTimeout(()=>URL.revokeObjectURL(url),30000)}},'image/png')}
 catch(_){finish('Export failed. Please try again.')}
});
render();
