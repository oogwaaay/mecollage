/** Pure, dependency-free image layout geometry. All quantities are in pixels. */
const finitePositive=n=>typeof n==='number'&&Number.isFinite(n)&&n>0;
export const LAYOUTS=Object.freeze(['grid','strip','stack']);
export function cellRects(count,width,height,layout='grid',gap=0){
  if(!Number.isSafeInteger(count)||count<0||count>1000)throw RangeError('count must be an integer between 0 and 1000');
  if(!finitePositive(width)||!finitePositive(height))throw RangeError('canvas size must be positive and finite');
  if(!LAYOUTS.includes(layout))throw RangeError('unsupported layout');
  if(typeof gap!=='number'||!Number.isFinite(gap)||gap<0)throw RangeError('gap must be finite and non-negative');
  if(count===0)return [];
  let columns=layout==='strip'?count:layout==='stack'?1:Math.ceil(Math.sqrt(count*(width/height)));
  columns=Math.max(1,Math.min(count,columns));const rows=Math.ceil(count/columns);
  // Leave at least half of the available space for cells even at extreme gaps.
  const g=Math.min(gap,width/(2*(columns+1)),height/(2*(rows+1)));
  const cw=(width-g*(columns+1))/columns,ch=(height-g*(rows+1))/rows;
  return Array.from({length:count},(_,i)=>({x:g+(i%columns)*(cw+g),y:g+Math.floor(i/columns)*(ch+g),w:cw,h:ch}));
}
export function coverCrop(imageWidth,imageHeight,rect){
  if(!finitePositive(imageWidth)||!finitePositive(imageHeight)||!rect||!Number.isFinite(rect.x)||!Number.isFinite(rect.y)||!finitePositive(rect.w)||!finitePositive(rect.h))throw RangeError('invalid image or destination dimensions');
  const scale=Math.max(rect.w/imageWidth,rect.h/imageHeight);
  // Clamp to input bounds to avoid tiny floating-point overflow on exact fits.
  const sw=Math.min(imageWidth,rect.w/scale),sh=Math.min(imageHeight,rect.h/scale);
  return {sx:(imageWidth-sw)/2,sy:(imageHeight-sh)/2,sw,sh,dx:rect.x,dy:rect.y,dw:rect.w,dh:rect.h};
}
export function boundedSize(width,height,maxPixels=1_000_000){
  if(!finitePositive(width)||!finitePositive(height)||!Number.isSafeInteger(maxPixels)||maxPixels<1)throw RangeError('invalid image budget');
  const scale=Math.min(1,Math.sqrt(maxPixels/(width*height)));
  let w=Math.max(1,Math.floor(width*scale)),h=Math.max(1,Math.floor(height*scale));
  if(w*h>maxPixels){if(w>=h)w=Math.max(1,Math.floor(maxPixels/h));else h=Math.max(1,Math.floor(maxPixels/w))}
  return {width:w,height:h};
}
