import assert from 'node:assert/strict';
import {cellRects,coverCrop,boundedSize,LAYOUTS} from './geometry.mjs';
let cases=0;
for(const [w,h] of [[1200,1200],[1200,1500],[1200,675],[1,1],[8000,200]])for(const layout of LAYOUTS)for(const n of [0,1,2,3,12])for(const gap of [0,24,80,1e9]){
 const rects=cellRects(n,w,h,layout,gap);assert.equal(rects.length,n);
 for(let i=0;i<n;i++){const a=rects[i];assert(a.w>0&&a.h>0&&a.x>=0&&a.y>=0&&a.x+a.w<=w+1e-8&&a.y+a.h<=h+1e-8);
  for(let j=i+1;j<n;j++){const b=rects[j];assert(Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)<=1e-8||Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)<=1e-8)}
  for(const [iw,ih] of [[120,120],[240,600],[5000,60]]){const c=coverCrop(iw,ih,a);assert(c.sx>=0&&c.sy>=0&&c.sw>0&&c.sh>0&&c.sx+c.sw<=iw+1e-8&&c.sy+c.sh<=ih+1e-8);assert(Math.abs(c.sw/c.sh-a.w/a.h)<1e-6);assert.equal(c.dx,a.x);assert.equal(c.dw,a.w)}
 }
 cases++;
}
for(const [w,h] of [[1,1],[1000,1000],[3840,2160],[1000000,1],[1,1000000]]){const s=boundedSize(w,h);assert(s.width>=1&&s.height>=1&&s.width*s.height<=1e6&&s.width<=w&&s.height<=h)}
for(const fn of [()=>cellRects(-1,1,1),()=>cellRects(1,0,1),()=>cellRects(1,1,1,'bad'),()=>cellRects(1,1,1,'grid',Infinity),()=>coverCrop(0,10,{x:0,y:0,w:1,h:1}),()=>boundedSize(1,1,0)])assert.throws(fn,RangeError);
console.log('PASS:',cases,'layout matrices, cover crop bounds/aspect, pixel budgets, invalid inputs');
