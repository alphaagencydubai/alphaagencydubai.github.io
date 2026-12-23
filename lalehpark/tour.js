import {depthSurface} from './interior.js?v=photo3'
const vertex=`attribute vec3 point;
uniform vec2 offset;
uniform vec2 scale;
uniform vec2 eye;
varying vec2 uv;
void main(){
 uv=point.xy;
 vec2 film=(uv-offset)*scale;
 vec3 world=vec3(film*point.z,point.z);
 world.xy+=eye*(1.0-point.z);
 gl_Position=vec4(world.x,-world.y,0.,world.z);
}`
const fragment=`precision highp float; varying vec2 uv; uniform sampler2D photo;
void main(){gl_FragColor=texture2D(photo,uv);}`
function projector(canvas){
 const g=canvas.getContext('webgl',{alpha:false,antialias:true,preserveDrawingBuffer:true,powerPreference:'low-power'})
 if(!g)return null
 const p=g.createProgram()
 for(const [kind,source] of [[g.VERTEX_SHADER,vertex],[g.FRAGMENT_SHADER,fragment]]){
  const s=g.createShader(kind);g.shaderSource(s,source);g.compileShader(s)
  if(!g.getShaderParameter(s,g.COMPILE_STATUS))return null
  g.attachShader(p,s);g.deleteShader(s)
 }
 g.linkProgram(p)
 if(!g.getProgramParameter(p,g.LINK_STATUS))return null
 g.useProgram(p)
 const buffer=g.createBuffer(),index=g.createBuffer(),tex=g.createTexture(),a=g.getAttribLocation(p,'point')
 const [scale,offset,eye]=['scale','offset','eye'].map(name=>g.getUniformLocation(p,name))
 g.bindBuffer(g.ARRAY_BUFFER,buffer);g.enableVertexAttribArray(a);g.vertexAttribPointer(a,3,g.FLOAT,false,0,0)
 g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,index);g.bindTexture(g.TEXTURE_2D,tex)
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR)
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR)
 for(const key of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,key,g.CLAMP_TO_EDGE)
 let count=0
 return {
  load(img,spec){
   const {verts,indices}=depthSurface(spec)
   g.bufferData(g.ARRAY_BUFFER,verts,g.STATIC_DRAW);g.bufferData(g.ELEMENT_ARRAY_BUFFER,indices,g.STATIC_DRAW)
   g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,img);count=indices.length
   return g.getError()===g.NO_ERROR
  },
  render(sx,sy,x,y,dx,dy){
   g.viewport(0,0,canvas.width,canvas.height);g.uniform2f(scale,sx,sy);g.uniform2f(offset,x,y)
   g.uniform2f(eye,dx,dy);g.clearColor(.047,.047,.047,1);g.clear(g.COLOR_BUFFER_BIT)
   g.drawElements(g.TRIANGLES,count,g.UNSIGNED_SHORT,0)
  },
  release(){g.deleteBuffer(buffer);g.deleteBuffer(index);g.deleteTexture(tex);g.deleteProgram(p);g.getExtension('WEBGL_lose_context')?.loseContext()}
 }
}
export function createTour({host,views,translate:t,number:num,begin=0,onView}){
 const $=s=>host.querySelector(s),canvas=$('canvas'),stage=$('.lens'),still=$('.source'),pin=$('.pinpoint'),note=$('.tour-note')
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 let engine,ready=false,broken=false,dead=false,token=0,photoId=0,frame=0,down=new Map(),dragged=false
 let w,h,W,H,cx=.5,cy=.5,zoom=1,tx=.5,ty=.5,tz=1,fit=false,lastTap=0,lookX=0,lookY=0,aimX=0,aimY=0
 if(!reduce){try{engine=projector(canvas)}catch{engine=null}}
 function fallback(){engine=null;canvas.hidden=true;still.hidden=false;if(ready)paint()}
 canvas.addEventListener('webglcontextlost',()=>{if(!dead)fallback()})
 function measure(){
  w=stage.clientWidth;h=stage.clientHeight
  if(!w||!h)return
  const ratio=Math.min(2,devicePixelRatio||1,2450/Math.max(w,h))
  canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
  if(ready)paint()
 }
 const obs=new ResizeObserver(measure);obs.observe(stage);measure()
 function bounds(x,y,z){
  const r=still.naturalWidth/still.naturalHeight||1.33
  const q=(fit?Math.min(w/r,h):Math.max(w/r,h)*1.09)*z
  const margin=fit?0:.021
  const a=Math.min(.5,w/(2*q*r)+margin),b=Math.min(.5,h/(2*q)+margin)
  return [clamp(x,a,1-a),clamp(y,b,1-b),q*r,q]
 }
 function paint(){
  if(dead||!w||!h||!ready)return
  ;[cx,cy,W,H]=bounds(cx,cy,zoom)
  const dx=fit?0:clamp((cx-.5)*.055+lookX,-.0105,.0105)
  const dy=fit?0:clamp((cy-.5)*.055+lookY,-.009,.009)
  if(engine)engine.render(W*2/w,H*2/h,cx,cy,dx,dy)
  else{
   still.style.width=W+'px';still.style.height=H+'px';still.style.transform=`translate3d(${w/2-cx*W}px,${h/2-cy*H}px,0)`
  }
  const [x,y]=views[photoId].target
  const rtl=document.documentElement.dir==='rtl'
  pin.style.left=clamp(w/2+(x/100-cx)*W,rtl?104:72,w-(rtl?72:104))+'px'
  pin.style.top=clamp(h/2+(y/100-cy)*H,108,Math.max(108,h-(h<560?117:w<791?234:215)))+'px'
  pin.hidden=fit||zoom>1.48||dragged||h<390
  $('.minus').disabled=zoom<=1.001
  $('.plus').disabled=zoom>=2.99
 }
 function settle(){
  cancelAnimationFrame(frame)
  if(dead||!ready)return
  ;[tx,ty]=bounds(tx,ty,tz)
  const k=reduce?1:.235
  cx+=(tx-cx)*k;cy+=(ty-cy)*k;zoom+=(tz-zoom)*k
  lookX+=(aimX-lookX)*k;lookY+=(aimY-lookY)*k
  const done=Math.abs(tx-cx)+Math.abs(ty-cy)+Math.abs(tz-zoom)+Math.abs(aimX-lookX)+Math.abs(aimY-lookY)<.00014
  if(done){cx=tx;cy=ty;zoom=tz}
  paint()
  if(!done)frame=requestAnimationFrame(settle)
 }
 function reset(){
  aimX=aimY=lookX=lookY=0;tx=views[photoId].focus/100;ty=.52;tz=1
  if(fit)tx=ty=.5
 }
 function setFit(state){
  fit=state;$('.fit').setAttribute('aria-pressed',String(fit))
  $('.fit').setAttribute('aria-label',fit?t('Fill screen','پر کردن صفحه'):t('Show full photo','نمای کامل عکس'))
  host.classList.toggle('fitted',fit)
 }
 async function move(index){
  const next=(index+views.length)%views.length,n=++token,view=views[next]
  down.clear();dragged=false;broken=false;cancelAnimationFrame(frame)
  host.classList.add('changing');note.textContent=t('Loading view…','در حال باز کردن نما…')
  const img=new Image();img.decoding='async'
  img.src=`./assets/${view.id}.webp`
  try{
   await img.decode()
   if(dead||token!==n)return
   const wasReady=ready;ready=false
   photoId=next;setFit(fit);reset();cx=tx;cy=ty;zoom=tz
   still.src=img.src;still.alt=view.label
   try{if(engine&&!engine.load(img,view.shape))fallback()}catch{fallback()}
   still.hidden=!!engine;canvas.hidden=!engine
   await still.decode().catch(()=>{})
   if(dead||token!==n)return
   ready=true;host.classList.remove('changing')
   note.textContent=''
   $('.view-name').textContent=view.label
   $('.view-count').textContent=num(photoId+1)+' / '+num(views.length)
   const ahead=views[(photoId+1)%views.length]
   $('.pinpoint span').textContent=ahead.label
   pin.setAttribute('aria-label',t('Go to ','مشاهدهٔ ')+ahead.label)
   const chips=host.querySelectorAll('.film button')
   chips.forEach((b,i)=>b.setAttribute('aria-current',i===photoId?'true':'false'))
   const strip=$('.film'),chip=chips[photoId]
   strip.scrollTo({left:chip.offsetLeft-(strip.clientWidth-chip.offsetWidth)/2,behavior:reduce?'instant':'smooth'})
   paint();onView(photoId)
   if(!reduce&&wasReady)stage.animate([{opacity:.4,transform:'scale(1.026)'},{opacity:1,transform:'none'}],{duration:480,easing:'cubic-bezier(.18,.7,.23,1)'})
  }catch(e){
   if(dead||token!==n)return
   broken=true;host.classList.remove('changing');note.textContent=t('Image unavailable. Choose another view.','عکس در دسترس نیست. نمای دیگری را انتخاب کنید.')
  }
 }
 function magnify(value,x=w/2,y=h/2){
  if(!ready)return
  const z=clamp(value,1,3)
  tx+=(x-w/2)/W*(1-zoom/z);ty+=(y-h/2)/H*(1-zoom/z);tz=z;settle()
 }
 function action(key){
  switch(key){
   case 'next':case 'ArrowRight':return move(photoId+1)
   case 'prev':case 'ArrowLeft':return move(photoId-1)
   case 'plus':case 'ArrowUp':return magnify(tz+.38)
   case 'minus':case 'ArrowDown':return magnify(tz-.38)
   case 'fit':setFit(!fit);reset();break
   case 'reset':setFit(false);reset();break
   case 'hide':{
    const minimal=host.classList.toggle('quiet')
    $('.hideview').setAttribute('aria-label',minimal?t('Show controls','نمایش کنترل‌ها'):t('Hide controls','پنهان کردن کنترل‌ها'))
    $('.hideview').setAttribute('aria-pressed',String(minimal))
    return
   }
   default:return
  }
  settle()
 }
 const gap=()=>{const [a,b]=[...down.values()];return Math.hypot(b.x-a.x,b.y-a.y)}
 stage.onpointerdown=e=>{
  if(!ready||e.button>0||down.size>=2)return
  stage.setPointerCapture(e.pointerId)
  down.set(e.pointerId,{x:e.clientX,y:e.clientY,ox:e.clientX,oy:e.clientY})
  if(down.size>1)dragged=true
 }
 stage.onpointerleave=()=>{if(!down.size&&(aimX||aimY)){aimX=aimY=0;settle()}}
 stage.onpointermove=e=>{
  if(!down.size&&ready&&engine&&!fit&&e.pointerType==='mouse'){
   aimX=(.5-e.clientX/w)*.016;aimY=(.5-e.clientY/h)*.013;settle();return
  }
  const p=down.get(e.pointerId);if(!p||!ready)return
  const prev=down.size===2?gap():0,dx=e.clientX-p.x,dy=e.clientY-p.y
  p.x=e.clientX;p.y=e.clientY
  if(prev>0){magnify(tz*gap()/prev);return}
  if(Math.hypot(p.x-p.ox,p.y-p.oy)>5)dragged=true
  if(!dragged)return
  cancelAnimationFrame(frame)
  tx=cx-=dx/W;ty=cy-=dy/H;tz=zoom;paint();tx=cx;ty=cy
 }
 stage.onpointerup=e=>{
  if(!down.has(e.pointerId))return
  down.delete(e.pointerId)
  if(down.size)return
  if(!dragged&&!broken){
   const now=performance.now()
   if(now-lastTap<320){magnify(zoom>1.1?1:1.9,e.clientX,e.clientY);lastTap=0}
   else {lastTap=now;if(host.classList.contains('quiet'))action('hide')}
  }
  dragged=false;paint()
 }
 stage.onpointercancel=()=>{down.clear();dragged=false;paint()}
 stage.onwheel=e=>{e.preventDefault();magnify(tz-e.deltaY*.002,e.clientX,e.clientY)}
 move(begin)
 return {move,action,dispose(){dead=true;token++;obs.disconnect();cancelAnimationFrame(frame);engine?.release()}}
}
