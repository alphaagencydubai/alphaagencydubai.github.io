'use strict'
// Rectilinear views of an equirectangular photograph. No modeled geometry.
function sphere(photo) {
 const canvas=document.createElement('canvas')
 const gl=canvas.getContext('webgl',{antialias:false,alpha:false,depth:false,stencil:false,preserveDrawingBuffer:true})
 if(!gl)return rasterSphere(photo)
 try{
  const program=gl.createProgram()
  function shader(type,code){
   const s=gl.createShader(type)
   gl.shaderSource(s,code)
   gl.compileShader(s)
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error('shader')
   gl.attachShader(program,s)
   gl.deleteShader(s)
  }
  shader(gl.VERTEX_SHADER,`
   attribute vec2 pos;
   varying vec2 uv;
   void main(){uv=pos;gl_Position=vec4(pos,0.,1.);}
  `)
  shader(gl.FRAGMENT_SHADER,`
   precision highp float;
   uniform sampler2D pano;
   uniform vec2 halfView;
   uniform vec2 turn;
   varying vec2 uv;
   void main(){
    vec2 v=uv*halfView;
    float cs=cos(turn.y),sn=sin(turn.y);
    float z=cs-v.y*sn;
    float y=sn+v.y*cs;
    float u=fract(.5+(atan(v.x,z)+turn.x)*.15915494309);
    float t=.5-atan(y,length(vec2(v.x,z)))*.31830988618;
    gl_FragColor=texture2D(pano,vec2(u,t));
   }`)
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error('program')
  gl.useProgram(program)
  const a=gl.getAttribLocation(program,'pos')
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
  gl.enableVertexAttribArray(a)
  gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0)
  const tex=gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D,tex)
  for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)
  for(const k of [gl.TEXTURE_MAG_FILTER,gl.TEXTURE_MIN_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR)
  let source=photo
  const limit=gl.getParameter(gl.MAX_TEXTURE_SIZE)
  if(photo.naturalWidth>limit){
   source=document.createElement('canvas')
   source.width=limit;source.height=limit/2
   source.getContext('2d').drawImage(photo,0,0,limit,limit/2)
  }
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source)
  if(gl.getError()!==gl.NO_ERROR)throw new Error('texture')
  const turn=gl.getUniformLocation(program,'turn'),view=gl.getUniformLocation(program,'halfView')
  return {canvas,draw(w,h,x,y,u,v){
   const d=Math.min(devicePixelRatio||1,2,Math.sqrt(3550000/(w*h)))
   const width=Math.round(w*d),height=Math.round(h*d)
   if(canvas.width!==width||canvas.height!==height){
    canvas.width=width;canvas.height=height
    gl.viewport(0,0,width,height)
   }
   gl.uniform2f(turn,x,y)
   gl.uniform2f(view,u,v)
   gl.drawArrays(gl.TRIANGLES,0,3)
  },free(){gl.deleteTexture(tex);gl.deleteProgram(program);gl.getExtension('WEBGL_lose_context')?.loseContext()}}
 }catch{
  gl.getExtension('WEBGL_lose_context')?.loseContext()
  return rasterSphere(photo)
 }
}
// A device without WebGL can still rotate the same image in both axes.
function rasterSphere(photo){
 const src=document.createElement('canvas'),canvas=document.createElement('canvas')
 const sw=src.width=Math.min(4096,photo.naturalWidth),sh=src.height=sw/2
 const ctx=src.getContext('2d',{willReadFrequently:true})
 ctx.drawImage(photo,0,0,sw,sh)
 const pixels=new Uint32Array(ctx.getImageData(0,0,sw,sh).data.buffer)
 src.width=1;src.height=1
 const out=canvas.getContext('2d',{alpha:false})
 let frame,colors
 return {canvas,draw(w,h,yaw,pitch,hx,hy,active){
  const d=Math.min(devicePixelRatio||1,Math.sqrt((active?108000:1300000)/(w*h)))
  const W=Math.max(1,Math.round(w*d)),H=Math.max(1,Math.round(h*d))
  if(canvas.width!==W||canvas.height!==H||!frame){
   canvas.width=W;canvas.height=H
   frame=out.createImageData(W,H)
   colors=new Uint32Array(frame.data.buffer)
  }
  const c=Math.cos(pitch),s=Math.sin(pitch),pi=Math.PI
  for(let j=0,k=0;j<H;j++){
   const iy=(1-(2*j+1)/H)*hy,z=c-iy*s,y=s+iy*c
   for(let i=0;i<W;i++){
    const x=((2*i+1)/W-1)*hx
    const u=Math.floor(sw*(.5+(Math.atan2(x,z)+yaw)/(2*pi)))
    const v=Math.max(0,Math.min(sh-1,Math.floor(sh*(.5-Math.atan2(y,Math.sqrt(x*x+z*z))/pi))))
    colors[k++]=pixels[v*sw+((u%sw)+sw)%sw]
   }
  }
  out.putImageData(frame,0,0)
 },free(){canvas.width=1}}
}
function tourHTML(c){
 const spec=cabins[c.id]
 return `<div class="tour-shell" dir="rtl">
  <div class="lens" aria-label="نمای تعاملی داخل ${c.fa}" role="group" tabindex="0">
   <div class="stage"></div><div class="shutter" aria-hidden="true"></div>
   <div class="spin-load" role="status">در حال بارگذاری تصویر…</div>
  </div>
  <div class="tour-heading"><div><bdi id="tour-heading" dir="ltr">${c.name}</bdi><span>${spec.paint} · مدل ${fa(spec.year)}</span></div>
    <section class="corner-tools"><button class="round glass-btn" data-cmd="share" aria-label="اشتراک‌گذاری تور">${I('share',19)}</button><button class="round glass-btn" data-cmd="close" aria-label="بستن تور">${I('close',23)}</button></section><span class="tour-msg glass-btn" role="status" hidden></span>
  </div>
  <div class="tour-dock">
   <div class="touch-cue">${I('pano',22)} برای چرخش، تصویر را بکشید</div>
   <div class="tour-controls">
    <div><small dir="ltr" class="counter"></small><h2 aria-live="polite"></h2></div>
    <div class="zoom glass-btn" dir="ltr">
     <button data-cmd="minus" aria-label="کوچک‌نمایی">${I('zoomOut',19)}</button><button data-cmd="reset" aria-label="بازگشت به نمای اولیه">${I('reset',19)}</button><button data-cmd="plus" aria-label="بزرگ‌نمایی">${I('zoomIn',19)}</button>
    </div>
   </div>
   <div class="filmstrip" aria-label="زاویه‌های دید">${spec.frames.map(([file,label,pano],j)=>`<button data-idx="${j}" aria-label="${label}" aria-pressed="${j===0}"><img src="cabin/${c.id}/${file}-t.webp" width="94" height="62" alt="">${pano?'<bdi>360°</bdi>':''}<span>${label}</span></button>`).join('')}</div>
   <div class="tour-credits"><span>خودروی نمونه · ${esc(spec.trim)}</span><a href="https://www.carmax.com/car/${spec.stock}" target="_blank" rel="noopener noreferrer">عکس‌ها از <bdi>CarMax ↗</bdi></a></div>
  </div>
 </div>`
}
const lock=(x,low,high)=>Math.min(high,Math.max(low,x))
const rad=Math.PI/180
let viewer=null
function openTour(key,at=0){
 const c=by(key),set=cabins[key]
 if(!c||!set||viewer)return
 const prev=document.activeElement
 const dialog=document.createElement('dialog')
 dialog.id='tour'
 dialog.setAttribute('aria-labelledby','tour-heading')
 dialog.innerHTML=tourHTML(c)
 document.body.append(dialog)
 document.documentElement.classList.add('tour-on')
 const q=selector=>dialog.querySelector(selector)
 const lens=q('.lens'),stage=q('.stage'),strip=q('.filmstrip'),hint=q('.touch-cue'),loader=q('.spin-load'),angles=q('.counter')
 let index=-1,stamp=0,spin=null,img=null,raf=0,still=0,hintTimer,disposed=false,leaving=false
 let x=0,y=0,zoom=1,w,h,down=0,dist=0,cx=0,cy=0,fit=1,vx=0,vy=0,stampMove=0
 const points=new Map()
 function limits(){
  const t=Math.min(1.29,1.25/(w/h))/zoom
  return [t*w/h,t]
 }
 function draw(active=false){
  if(!w||!h||disposed)return
  if(spin){
   y=lock(y,-1.47,1.47)
   const [u,v]=limits()
   spin.draw(w,h,x,y,u,v,active)
  }else if(img){
   fit=Math.min(w/img.naturalWidth,h/img.naturalHeight)
   const dx=Math.max(0,(img.naturalWidth*fit*zoom-w)/2),dy=Math.max(0,(img.naturalHeight*fit*zoom-h)/2)
   x=lock(x,-dx,dx);y=lock(y,-dy,dy)
   img.style.width=img.naturalWidth*fit+'px'
   img.style.height=img.naturalHeight*fit+'px'
   img.style.transform='translate(-50%,-50%) translate('+x+'px,'+y+'px) scale('+zoom+')'
  }
  q('[data-cmd=minus]').disabled=zoom<=1.001
  q('[data-cmd=plus]').disabled=zoom>=3.999
  lens.classList.toggle('draggable',!!spin||zoom>1)
 }
 function resize(){
  w=lens.clientWidth;h=lens.clientHeight
  draw()
 }
 const observer=new ResizeObserver(resize)
 const stop=()=>{cancelAnimationFrame(raf);clearTimeout(still);vx=0;vy=0}
 function paint(){
  cancelAnimationFrame(raf)
  raf=requestAnimationFrame(()=>draw(true))
  clearTimeout(still);still=setTimeout(()=>draw(),115)
 }
 function move(dx,dy){
  if(spin){
   const [u,v]=limits()
   x-=dx*(2*u/w)
   y+=dy*(2*v/h)
  }else{x+=dx;y+=dy}
  paint()
 }
 function reset(){
  const preset=set.frames[index]
  stop();x=spin?preset[3]*rad:0;y=spin?preset[4]*rad:0
  zoom=1;draw()
 }
 const hide=()=>{hint.classList.remove('on');clearTimeout(hintTimer)}
 function magnify(n,px=w/2,py=h/2){
  hide()
  const next=lock(n,1,4),ratio=next/zoom
  if(!spin){
   x=(x-px+w/2)*ratio+px-w/2
   y=(y-py+h/2)*ratio+py-h/2
  }else{
   const [u,v]=limits()
   const a=(px*2/w-1)*u,b=(1-py*2/h)*v
   x+=Math.atan(a)-Math.atan(a/ratio);y+=Math.atan(b)-Math.atan(b/ratio)
  }
  zoom=next
  paint()
 }
 function selectView(n){
  n=(n+set.frames.length)%set.frames.length
  if(leaving)return
  if(index===n&&img){reset();return}
  clearTimeout(tapTimer);clearTimeout(bareTimer);dialog.classList.remove("bare");q(".tour-dock").inert=false
  index=n
  const t=++stamp
  const [file,label,pano]=set.frames[n]
  stop();hide();points.clear()
  const selected=strip.children[n]
  for(const item of strip.children)item.setAttribute('aria-pressed',String(item===selected))
  selected.scrollIntoView({block:'nearest',inline:'center',behavior:reduced.matches?'instant':'smooth'})
  q('h2').textContent=label
  angles.textContent=(pano?'360°   /   ':'')+String(n+1).padStart(2,'0')+'  —  '+set.frames.length
  loader.textContent='در حال بارگذاری تصویر…';loader.hidden=false
  lens.setAttribute('aria-busy','true')
  lens.classList.add('pending')
  const src='cabin/'+key+'/'+file
  const frame=new Image()
  frame.alt=label+'، '+c.fa
  frame.decoding='async'
  frame.draggable=false
  const failed=()=>{
   if(t!==stamp||disposed)return
   loader.innerHTML='<span>تصویر در دسترس نیست</span><button class="glass-btn" data-cmd="retry">تلاش دوباره</button>'
   lens.setAttribute('aria-busy','false')
   img=null;spin?.free();spin=null;stage.replaceChildren()
  }
  frame.onerror=failed
  frame.onload=()=>{
   if(t!==stamp||disposed)return
   try{
    stop();spin?.free();spin=null
    img=frame
    if(pano){
     if(frame.naturalWidth!==frame.naturalHeight*2)throw Error('aspect')
     spin=sphere(frame)
     spin.canvas.setAttribute('aria-label',frame.alt)
     spin.canvas.setAttribute('role','img')
     spin.canvas.addEventListener('webglcontextlost',()=>{
      if(stamp!==t||disposed||leaving)return
      spin=rasterSphere(frame)
      stage.replaceChildren(spin.canvas)
      draw()
     },{once:true})
    }
    const target=spin?spin.canvas:img
    stage.replaceChildren(target)
    lens.classList.toggle('still',!spin)
    lens.classList.remove('pending')
    loader.hidden=true
    lens.setAttribute('aria-busy','false')
    reset()
    if(!reduced.matches)target.animate?.([{opacity:.45},{opacity:1}],{duration:295,easing:'ease-out'})
    hint.innerHTML=(pano?I('pano',21)+' برای چرخش، تصویر را بکشید':I('zoomIn',18)+' برای بزرگ‌نمایی دو بار بزنید')
    if(t<=2||!pano&&t===3){
     hint.classList.add('on')
     hintTimer=setTimeout(hide,3000)
    }
   }catch{failed()}
  }
  frame.src=src+'.webp'
 }
 function leave(immediate=false){
  if(disposed)return
  stop();hide();clearTimeout(tapTimer);clearTimeout(bareTimer);leaving=true;stamp++
  const done=()=>{
   if(disposed)return
   disposed=true;observer.disconnect();spin?.free();spin=null;img=null
   dialog.close();dialog.remove();document.documentElement.classList.remove('tour-on')
   if(viewer?.dialog===dialog)viewer=null
   if(prev?.isConnected)prev.focus({preventScroll:true})
  }
  if(immediate||reduced.matches)done()
  else{dialog.classList.add('tour-out');setTimeout(done,230)}
 }
 function requestClose(){
  if(leaving)return
  if(history.state?.tour)history.back()
  else{history.replaceState(history.state,'',location.pathname+location.search);leave()}
 }
 async function shareTour(){
  const link=new URL(key+'.html#cabin-'+key,location.href).href
  if(navigator.share){
   try{await navigator.share({title:'تور داخل '+c.fa+' | لاچین خودرو',url:link});return}catch(err){if(err.name==='AbortError')return}
  }
  const msg=q('.tour-msg')
  try{
   await navigator.clipboard.writeText(link)
   msg.textContent='لینک تور کپی شد'
  }catch{
   msg.innerHTML='<input type="text" aria-label="لینک تور" dir="ltr" readonly>'
   msg.firstChild.value=link
  }
  msg.hidden=false
  if(msg.firstElementChild){msg.firstElementChild.focus();msg.firstElementChild.select()}
  clearTimeout(msg.timeout)
  msg.timeout=setTimeout(()=>{msg.hidden=true},msg.firstElementChild?9000:2000)
 }
 function act(cmd){
  if(cmd==='share')return shareTour()
  if(cmd==='close')return requestClose()
  if(cmd==='retry')return selectView(index)
  if(!img||!loader.hidden)return
  if(cmd==='reset')reset()
  if(cmd==='plus'||cmd==='minus')magnify(zoom*(cmd==='plus'?1.42:1/1.42))
 }
 dialog.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.dataset.idx!=null)selectView(Number(b.dataset.idx))
  else act(b.dataset.cmd)
 })
 dialog.addEventListener('cancel',e=>{e.preventDefault();requestClose()})
 dialog.addEventListener('keydown',e=>{
  if(!loader.hidden)return
  const keys={ArrowLeft:[.16*w,0],ArrowRight:[-.16*w,0],ArrowUp:[0,.14*h],ArrowDown:[0,-.14*h]}
  if(keys[e.key]){
   e.preventDefault();hide()
   if(e.target.closest('.filmstrip')||(!spin&&zoom===1)){
    selectView(index+(['ArrowLeft','ArrowDown'].includes(e.key)?1:-1))
    strip.children[index].focus({preventScroll:true})
   }else move(...keys[e.key])
  }else if(['+','=','-','0','Home'].includes(e.key)){
   e.preventDefault()
   act(e.key==='-'?'minus':['0','Home'].includes(e.key)?'reset':'plus')
  }
 })
 lens.addEventListener('wheel',e=>{
  e.preventDefault()
  if(!loader.hidden)return
  const r=lens.getBoundingClientRect()
  magnify(zoom*Math.exp(-lock(e.deltaY,-160,160)*.0022),e.clientX-r.left,e.clientY-r.top)
 },{passive:false})
 let bareTimer,tapTimer
 function toggleView(){
  if(!spin||leaving)return
  const isBare=dialog.classList.toggle('bare')
  q('.tour-dock').inert=isBare
  clearTimeout(bareTimer)
  if(isBare)bareTimer=setTimeout(()=>{dialog.classList.remove('bare');q('.tour-dock').inert=false},6500)
 }
 let startX,startY,lastTap=0,tapX=0,tapY=0,multi=false
 const span=()=>{const [a,b]=[...points.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
 lens.addEventListener('pointerdown',e=>{
  if(!loader.hidden||!img||e.button!==0||points.size>=2)return
  hide();stop()
  lens.setPointerCapture(e.pointerId)
  points.set(e.pointerId,{x:e.clientX,y:e.clientY})
  if(points.size===2){dist=span();multi=true;return}
  multi=false;cx=startX=e.clientX;cy=startY=e.clientY;down=stampMove=performance.now()
 })
 lens.addEventListener('pointermove',e=>{
  if(!points.has(e.pointerId))return
  const px=e.clientX,py=e.clientY
  points.set(e.pointerId,{x:px,y:py})
  if(points.size===2){
   const next=span()
   if(dist>0)magnify(zoom*next/dist)
   dist=next;return
  }
  const now=performance.now(),dt=Math.max(8,now-stampMove)
  const dx=px-cx,dy=py-cy
  vx=.6*vx+.4*dx/dt;vy=.6*vy+.4*dy/dt
  stampMove=now;cx=px;cy=py
  move(dx,dy)
 })
 function end(e){
  if(!points.delete(e.pointerId))return
  if(points.size){const a=points.values().next().value;cx=a.x;cy=a.y;return}
  const now=performance.now(),dx=e.clientX-startX,dy=e.clientY-startY
  if(e.type!=='pointerup'||multi){paint();return}
  if(Math.hypot(dx,dy)<8&&now-down<300){
   if(lastTap&&now-lastTap<330&&Math.hypot(e.clientX-tapX,e.clientY-tapY)<35){
    clearTimeout(tapTimer);const rect=lens.getBoundingClientRect()
    magnify(zoom>1.1?1:2.15,e.clientX-rect.left,e.clientY-rect.top)
    lastTap=0
   }else{clearTimeout(tapTimer);tapTimer=setTimeout(toggleView,335);lastTap=now;tapX=e.clientX;tapY=e.clientY}
  }else if(!spin&&zoom===1&&Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)selectView(index+(dx>0?1:-1))
  else if(spin&&!reduced.matches&&now-stampMove<75){
   let last=now
   const glide=tm=>{
    const dt=lock(tm-last,1,34);last=tm
    const f=Math.exp(-dt/105);vx*=f;vy*=f
    if(Math.hypot(vx,vy)<.035){draw();return}
    const [u,v]=limits()
    x-=lock(vx,-1.7,1.7)*dt*2*u/w;y+=lock(vy,-1.7,1.7)*dt*2*v/h
    draw(true);raf=requestAnimationFrame(glide)
   }
   clearTimeout(still);cancelAnimationFrame(raf);raf=requestAnimationFrame(glide)
  }
 }
 for(const evt of ['pointerup','pointercancel','lostpointercapture'])lens.addEventListener(evt,end)
 viewer={dialog,leave}
 dialog.showModal()
 resize();observer.observe(lens)
 selectView(at)
 q('[data-cmd=close]').focus({preventScroll:true})
}
function cabinHash(){return location.hash.match(/^#cabin-(xc60|xc90|s90|e300|jetta|corolla)$/)?.[1]}
function enterTour(key,n=0){
 if(!cabins[key]||viewer)return
 history.pushState({tour:key,scroll:window.scrollY},'','#cabin-'+key)
 openTour(key,n)
}
