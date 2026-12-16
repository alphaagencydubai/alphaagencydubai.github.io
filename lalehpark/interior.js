import * as T from 'three';import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export function createTour(host,index,title,fail){
 const {PI,sin,cos,max,min}=Math, clamp=(x,a,b)=>max(a,min(x,b))
 const canvas=document.createElement('canvas'),gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'low-power'})
 if(!gl)throw Error('WebGL 2 unavailable')
 const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true})
 renderer.setPixelRatio(min(devicePixelRatio,1.65))
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.19
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(67,1,.022,55)
 scene.background=new T.Color(0x281a14)
 host.append(canvas);canvas.setAttribute('aria-label',title);canvas.setAttribute('role','img')
 let seed=76243
 const random=()=>{seed=(seed*16807)%2147483647;return seed/2147483647}
 const maps=[],mats=[],groups=new Map()
 function texture(w,h,draw,u=1,v=1){
  const c=document.createElement('canvas');c.width=w;c.height=h
  draw(c.getContext('2d'),w,h)
  const map=new T.CanvasTexture(c);map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace;map.repeat.set(u,v);map.anisotropy=4;maps.push(map);return map
 }
 function grain(ctx,w,h,amount=22){
  const data=ctx.getImageData(0,0,w,h),a=data.data
  for(let n=0;n<a.length;n+=4){const r=(random()-.5)*amount;a[n]+=r;a[n+1]+=r;a[n+2]+=r}
  ctx.putImageData(data,0,0)
 }
 const walnut=texture(512,512,(c,w,h)=>{
  c.fillStyle='#885535';c.fillRect(0,0,w,h)
  for(let n=0;n<1500;n++){
   c.strokeStyle=random()<.5?'#441e0f25':'#ffb87623';c.lineWidth=random()*2.2
   const x=random()*w;c.beginPath();c.moveTo(x,0);c.bezierCurveTo(x-3,90,x+8,375,x,h);c.stroke()
  }
  for(let x=0;x<w;x+=128){c.fillStyle='#2e110d70';c.fillRect(x,0,1.5,h);c.fillStyle='#f8c49150';c.fillRect(x+2,0,1,h)}
  grain(c,w,h,12)
 },2,1)
 const carpet=texture(1024,1024,(c,w,h)=>{
  c.fillStyle=index===3?'#ae9680':'#66534b';c.fillRect(0,0,w,h)
  c.strokeStyle='#d5c1a790';c.lineWidth=4
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   c.save();c.translate(i*w,j*h)
   for(let n=0;n<25;n++){let x=random()*w,y=random()*h;c.beginPath();c.moveTo(x,y);c.lineTo(x+random()*580-290,y+random()*760-380);c.stroke()}
   c.restore()
  }
  grain(c,w,h,78)
 },3,3)
 const linen=texture(256,256,(c,w,h)=>{c.fillStyle='#f8f6f1';c.fillRect(0,0,w,h);grain(c,w,h,28)},4,4)
 const shadow=texture(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#1c0803eb');g.addColorStop(.52,'#1c080390');g.addColorStop(1,'#1c080300');c.fillStyle=g;c.fillRect(0,0,128,128)})
 const silk=texture(512,512,(c,w,h)=>{
  for(let i=0;i<32;i++){const g=c.createLinearGradient(i*16,0,i*16+16,0);g.addColorStop(0,'#e1cfc3');g.addColorStop(.15,'#baa697');g.addColorStop(.65,'#fff7e9');g.addColorStop(1,'#e1cfc3');c.fillStyle=g;c.fillRect(i*16,0,16,h)}
  grain(c,w,h,18)
 })
 const wallpaper=texture(256,512,(c,w,h)=>{let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#eed5bd');g.addColorStop(.17,'#fbeddc');g.addColorStop(.88,'#ebe2d5');g.addColorStop(1,'#a4927e');c.fillStyle=g;c.fillRect(0,0,w,h);grain(c,w,h,18)},2,1)
 const velvet=texture(512,512,(c,w,h)=>{
  c.fillStyle='#d9bb9a';c.fillRect(0,0,w,h)
  for(let row=-1;row<=2;row++)for(let col=-1;col<=2;col++){
   let x=col*512+(row%2)*256,y=row*256
   const g=c.createRadialGradient(x,y,0,x,y,205)
   g.addColorStop(0,'#4e2a18');g.addColorStop(.09,'#744331cc');g.addColorStop(.48,'#84583d55');g.addColorStop(1,'#76432200')
   c.fillStyle=g;c.fillRect(x-205,y-205,410,410)
   for(let a of [-1,1]){
    c.strokeStyle='#663f2c88';c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x+256*a,y+256);c.stroke()
    c.strokeStyle='#ffe2bb99';c.beginPath();c.moveTo(x,y+5);c.lineTo(x+256*a,y+261);c.stroke()
   }
   c.fillStyle='#f6d5aa';c.beginPath();c.arc(x,y-2,10,0,PI*2);c.fill()
  }
  grain(c,w,h,28)
 },4,2.5)
 const mat=(color,map=null,extra={})=>{let m=new T.MeshStandardMaterial({color,map,roughness:.82,...extra});mats.push(m);return m}
 const flat=(color,extras={})=>{let m=new T.MeshBasicMaterial({color,...extras});mats.push(m);return m}
 const wood=mat('#f3e7dd',walnut),dark=mat('#38241d',walnut),rug=mat('#fff',carpet),wall=mat('#f1e4d9',wallpaper),white=mat('#fff',linen),cream=mat('#f1debe',linen),trim=mat('#edd3b6'),bronze=mat('#b88955',null,{roughness:.34,metalness:.27}),silvery=mat('#af9784',linen),cushion=mat('#685553',linen),throwMat=mat(index===3?'#a18963':'#947454',linen),black=mat('#120e0f'),tuft=mat('#dfc7aa',velvet),glow=flat('#fff1cd',{toneMapped:false}),windowMat=mat('#fff3e0',silk,{emissive:'#ffeacf',emissiveMap:silk,emissiveIntensity:.75}),ao=flat('white',{map:shadow,transparent:true,depthWrite:false,opacity:.83})
 const art=texture(512,512,(c,w,h)=>{
  c.fillStyle='#efe6d9';c.fillRect(0,0,w,h)
  for(let i=0;i<6;i++){c.fillStyle=['#ece3cc','#aeb6b4','#ae9074','#5b6969','#957b68','#373734'][i];c.beginPath();c.moveTo(0,h);for(let n=0;n<=32;n++){c.lineTo(n*16,153+i*52+sin(i+n*.25)*54+random()*22)}c.lineTo(w,h);c.fill()}
  grain(c,w,h,32)
 })
 const landscape=mat('white',art)
 let base=0
 function place(geo,m,x,y,z,rx=0,ry=0,rz=0){
  if(geo.index){const g=geo.toNonIndexed();geo.dispose();geo=g}
  geo.rotateX(rx);geo.rotateZ(rz);geo.rotateY(ry);geo.translate(x+base,y,z)
  if(!groups.has(m))groups.set(m,[]);groups.get(m).push(geo)
 }
 function box(m,x,y,z,w,h,d,r=0,ry=0,rx=0,rz=0){
  place(r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),m,x,y,z,rx,ry,rz)
 }
 function cyl(m,x,y,z,r,h,bottom=r){place(new T.CylinderGeometry(r,bottom,h,32),m,x,y,z)}
 function sphere(m,x,y,z,w,h,d){let g=new T.SphereGeometry(1,18,14);g.scale(w,h,d);place(g,m,x,y,z)}
 function shade(x,z,w,d,y=.009){place(new T.PlaneGeometry(w,d),ao,x,y,z,-PI/2)}
 function plump(m,x,y,z,w,h,d,rx=0,ry=0){
  const g=new T.SphereGeometry(1,42,28),p=g.attributes.position
  const soft=(n,f)=>Math.sign(n)*Math.pow(Math.abs(n),f)
  for(let i=0;i<p.count;i++){
   let a=soft(p.getX(i),.42),b=soft(p.getY(i),.47),c=soft(p.getZ(i),.64)
   const crease=(sin(17*a+2)+sin(28*a+b)+sin(9*b+1.5))*Math.pow(Math.abs(b),3)
   p.setXYZ(i,a*w*.5,(b*.5-.024*cos(a*3.2))*h,c*d*.5+crease*.009)
  }
  g.computeVertexNormals();place(g,m,x,y,z,rx,ry)
 }
 const lights=[]
 function light(x,y,z,p,d,color='#ffd39e'){
  let l=new T.PointLight(color,p,d,1.65);l.position.set(x+base,y,z);l.userData.power=p;lights.push(l);scene.add(l)
 }
 function lamp(x,z){
  cyl(bronze,x,2.1,z,.008,1.54)
  cyl(bronze,x,1.41,z,.038,.29,.073);cyl(bronze,x,1.25,z,.07,.17,.155);cyl(glow,x,1.16,z,.151,.02);sphere(glow,x,1.15,z,.048,.045,.048)
  light(x,1.045,z,.88,1.95)
 }
 function bed(x,w){
  const z=-.90
  shade(x,z,w+1.65,3.54)
  box(dark,x,.115,z,w-.08,.21,2.02,.04)
  box(silvery,x,.265,z,w,.27,2.08,.054)
  box(white,x,.467,z,w+.025,.235,2.09,.075)
  box(white,x,.614,z+.06,w+.11,.182,2.04,.086)
  for(const s of [-1,1])box(white,x+s*(w/2+.023),.51,z+.075,.069,.28,1.91,.032)
  const cloth=new T.PlaneGeometry(w+.64,.58,84,12),p=cloth.attributes.position
  for(let i=0;i<p.count;i++){
   let u=p.getX(i),v=p.getY(i),edge=Math.abs(u)-w*.5
   p.setXYZ(i,Math.sign(u)*(Math.min(Math.abs(u),w*.5)+(edge>0?.11*(1-Math.exp(-edge*13)):0)),.72+.005*cos(18*u+v*3)+.004*sin(33*u+v*8)-Math.max(0,edge)**1.22*1.65,v)
  }
  cloth.computeVertexNormals();throwMat.side=T.DoubleSide;place(cloth,throwMat,x,0,-.254)
  box(white,x,.70,-1.23,w+.085,.065,.30,.03)
  const count=w>1.3?2:1
  for(let i=0;i<count;i++){
   const a=x+(i-(count-1)/2)*.82
   plump(white,a,.915,-1.75,.87,.61,.29,-.23,i?.045:-.045)
   plump(white,a,.87,-1.56,.84,.48,.25,-.32)
   plump(throwMat,a,.865,-1.402,.55,.415,.195,-.32,(i-.5)*.11)
   shade(a,-1.435,.95,.45,.712)
  }
 }
 function wallBed(twin){
  box(wood,0,1.42,-2.16,4.27,2.86,.18)
  box(dark,0,1.33,-2.048,3.55,2.37,.076)
  const g=new T.PlaneGeometry(3.43,1.96,136,84),p=g.attributes.position
  for(let i=0;i<p.count;i++){
   const x=(p.getX(i)/3.43+.5)*8,y=(p.getY(i)/1.96+.5)*5
   const v=Math.abs(sin((x+y)*PI*.5)*sin((x-y)*PI*.5))
   p.setZ(i,.065*Math.pow(v,.43))
  }
  g.computeVertexNormals();place(g,tuft,0,1.46,-2.0)
  box(glow,0,2.49,-2,3.54,.022,.035)
  box(wood,0,.32,-1.99,3.6,.59,.085)
  if(twin){bed(-.69,1.06);bed(.69,1.06)}else bed(0,1.91)
  for(let s of [-1,1]){
   const x=s*(twin?1.52:1.32)
   shade(x,-1.68,1.02,1.02);box(wood,x,.345,-1.705,.55,.41,.497,.023)
   box(dark,x,.4,-1.45,.49,.18,.016);box(bronze,x,.399,-1.438,.14,.015,.013)
   box(cream,x,.568,-1.71,.587,.034,.53,.012)
   box(dark,x,.801,-1.932,.23,.087,.019)
   for(let a of [-1,0,1])box(bronze,x+a*.063,.801,-1.917,.044,.047,.01)
   lamp(x,-1.738)
   if(s===1){box(black,x,.612,-1.65,.21,.062,.167,.02);box(black,x-.06,.66,-1.647,.063,.05,.22,.02)}
   else {box(white,x,.604,-1.61,.21,.035,.15);box(wood,x,.629,-1.61,.215,.014,.15)}
  }
  light(0,2.59,-1.745,1.02,3.2)
 }
 function seat(x,z,rot,width=.83){
  const local=(m,X,Y,Z,W,H,D,r,rx=0)=>box(m,x+cos(rot)*X+sin(rot)*Z,Y,z+cos(rot)*Z-sin(rot)*X,W,H,D,r,rot,rx)
  shade(x,z,width*1.83,1.51)
  for(let s of [-1,1])for(let f of [-1,1])local(dark,s*(width*.5-.115),.12,f*.27,.057,.24,.057,.012)
  local(cushion,0,.299,0,width,.26,.735,.1)
  local(cushion,0,.703,-.323,width,.835,.18,.088,-.126)
  for(let s of [-1,1])local(cushion,s*(width/2-.078),.512,0,.17,.4,.742,.08,.08)
  local(silvery,0,.459,.048,width-.265,.164,.575,.078)
  if(width>1)for(let s of [-1,1])plump(cream,x+cos(rot)*s*.57,.735,z-sin(rot)*s*.57,.49,.46,.245,-.28,rot+.25*s)
 }
 function table(x,z,r){
  shade(x,z,r*3.3,r*3.3)
  cyl(bronze,x,.066,z,r*.65,.05);cyl(bronze,x,.29,z,.047,.44,.08);cyl(cream,x,.534,z,r,.054)
  cyl(bronze,x,.638,z,.043,.157,.075)
  for(let i=0;i<9;i++){
   let a=i*2.4;sphere(i%2?white:cream,x+.075*sin(a),.748+(i%3)*.033,z+.075*cos(a),.069,.063,.067)
  }
 }
 function desk(z){
  box(wood,0,1.411,z,3.07,2.836,.145)
  box(black,0,1.57,z-.097,1.41,.822,.065,.03)
  box(flat('#171415'),0,1.57,z-.135,1.38,.783,.01)
  box(wood,0,.715,z-.36,3.31,.127,.657,.023)
  box(cream,0,.79,z-.36,3.32,.031,.664,.012)
  for(let s of [-1,1]){
   box(wood,1.374*s,.35,z-.32,.52,.7,.52)
   for(let a=0;a<3;a++)box(bronze,1.38*s,.17+.18*a,z-.604,.17,.017,.024)
  }
  box(white,.1,.821,z-.43,.31,.015,.216,0,.08)
  cyl(white,-.69,.872,z-.368,.055,.129,.042);cyl(cream,-.69,.815,z-.368,.081,.009)
  cyl(bronze,1.28,.84,z-.41,.13,.038);cyl(bronze,1.28,1.1,z-.41,.019,.54)
  cyl(glow,1.28,1.431,z-.41,.127,.285,.211)
  light(1.28,1.323,z-.58,.98,2.45)
  seat(.72,z-1.024,PI+.32,.655)
 }
 function shell(depth,doorSide){
  let cz=depth*.5-2.25,front=depth-2.25
  box(rug,0,-.055,cz,5.6,.11,depth)
  box(wall,0,2.942,cz,5.6,.09,depth)
  box(wall,0,1.453,-2.302,5.6,2.91,.105)
  box(wall,0,1.453,front+.05,5.6,2.91,.1)
  for(const s of [-1,1]){
   if(s===doorSide){
    const len=(depth-1.38)/2
    for(let i of [-1,1])box(wall,s*2.8,1.45,cz+i*(.69+len*.5),.115,2.9,len)
    box(wood,s*2.8,2.67,cz,.13,.492,1.38)
    for(let i of [-1,1])box(wood,s*2.8,1.21,cz+i*.68,.16,2.42,.09)
   }else{
    box(wall,s*2.846,1.45,cz,.1,2.9,depth)
    box(dark,s*2.766,.058,cz,.074,.115,depth)
   }
   box(trim,0,2.798,cz+s*(depth/2-.26),5.6,.17,.52)
   box(trim,s*2.55,2.798,cz,.5,.17,depth)
   box(glow,s*2.29,2.872,cz,.022,.027,depth-.92)
   box(glow,0,2.872,cz+s*(depth/2-.531),4.6,.027,.02)
   for(let i of [-1,1])cyl(glow,s*1.65,2.705,cz+(depth/2-.28)*i,.059,.014)
  }
  if(doorSide!==-1){
   box(windowMat,-2.73,1.383,cz,.09,2.766,depth-.06)
   for(let side of [-1,1])for(let i=0;i<13;i++){
    let z=cz+side*(depth/2-.065-i*.103)
    cyl(i%2?silvery:cream,-2.585+sin(i*3.36)*.05,1.365,z,.07,2.71,.083)
   }
   light(-2,1.7,cz,2.5,4.8,'#fff1dc')
   box(wood,-2.58,2.68,cz,.42,.159,depth)
  }
  if(doorSide!==1){
   box(wood,2.77,1.229,cz-1.258,.085,2.46,1.16)
   box(dark,2.704,1.18,cz-1.258,.06,2.36,1)
   box(bronze,2.655,1.05,cz-.97,.073,.06,.21)
   box(dark,2.73,1.58,cz+.78,.053,1,1.445)
   box(cream,2.696,1.58,cz+.78,.032,.943,1.384)
   box(landscape,2.672,1.58,cz+.78,1.167,.72,.012,0,-PI*.5)
  }
  light(.16,2.607,cz,2.19,5.75,'#ffe7c0')
 }
 const junior=index===1,second=index>=2,royal=index===3,connect=index===4,depth=junior?6.89:5.09
 shell(depth,second?1:0);wallBed(false);desk(depth-2.32)
 seat(-1.967,-.89,PI*.32);seat(-1.938,.91,PI*.69);table(-1.74,0,.323)
 if(junior){seat(0,.834,0,1.95);table(.02,1.97,.485);light(0,2.426,2.263,1.7,3.95)}
 if(second){
  base=5.6;shell(depth,-1);desk(depth-2.32)
  if(connect){wallBed(true);table(-1.99,-1,.292)}
  else{
   seat(0,-1.56,0,2.47);seat(-1.68,-.65,1.11);seat(1.68,-.65,-1.11);table(0,-.33,.584)
   box(dark,0,1.835,-2.18,2.258,1.165,.09)
   box(landscape,0,1.835,-2.115,2.175,1.082,.04)
   for(let s of [-1,1]){lamp(s*1.583,-1.888);cyl(wood,s*1.59,.249,-1.795,.256,.502)}
   if(royal){
    cyl(bronze,0,2.51,-.39,.018,.77)
    for(let n=0;n<12;n++){const x=.515*cos(n*PI/6),z=.515*sin(n*PI/6)-.39
     cyl(bronze,x*.5,2.21,(z-.39)*.5,.034,.352);sphere(glow,x,2.23,z,.07,.129,.07);cyl(bronze,x,2.068,z,.02,.28)}
   }
  }
  base=0
 }
 const ambient=new T.HemisphereLight('#fff5ea','#edc8a9',1.125)
 scene.add(ambient)
 for(const [m,g] of groups){const merged=mergeGeometries(g);const mesh=new T.Mesh(merged,m);scene.add(mesh);g.forEach(a=>a.dispose())}
 groups.clear()
 const positions=[
  [-1.025,1.38,junior?.49:1.894,.253,1.00,-1.265],
  second?[4.64,1.41,1.642,5.68,1.044,-1.302]:junior?[-1.668,1.404,3.27,.063,.892,.36]:[.75,1.329,1.069,-1.84,.951,-.099],
  [1.804,1.413,junior?1.108:-.644,0,1.174,depth-2.554]
 ]
 let yaw=0,pitch=0,fov=66,selected=0,id=0,disposed=false,night=false
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 function draw(){
  if(disposed)return
  camera.rotation.order='YXZ';camera.rotation.set(pitch,yaw,0)
  camera.fov=fov;camera.updateProjectionMatrix();renderer.render(scene,camera)
 }
 function move(n,immediate=false){
  selected=n;cancelAnimationFrame(id)
  const [x,y,z,tx,ty,tz]=positions[n],from=camera.position.clone(),to=new T.Vector3(x,y,z)
  const y0=yaw,p0=pitch,change=Math.atan2(x-tx,z-tz)-y0,delta=Math.atan2(sin(change),cos(change))
  const tilt=Math.atan2(ty-y,Math.hypot(tx-x,tz-z))
  const f0=fov,ff=camFov(),begin=performance.now()
  const cut=Math.abs(from.x-x)>3.2||(junior&&Math.abs(z-from.z)>1.5)
  function animate(now){
   let a=immediate||reduce?1:clamp((now-begin)/(cut?510:925),0,1)
   const v=cut?(a<.5?0:1):a*a*(3-2*a)
   canvas.style.opacity=cut?1-sin(a*PI)**4:1
   yaw=y0+delta*v;pitch=p0+(tilt-p0)*v;fov=f0+(ff-f0)*v
   camera.position.lerpVectors(from,to,v);draw()
   if(a<1)id=requestAnimationFrame(animate)
  }
  animate(begin)
 }
 function stop(){cancelAnimationFrame(id);canvas.style.opacity=1}
 function action(key){
  stop()
  if(key==='reset')return move(selected)
  if(key==='light'){
   night=!night;ambient.intensity=night?.479:1.125;windowMat.emissiveIntensity=night?.025:.75
   for(const l of lights)l.intensity=l.userData.power*(night&&l.position.y>1.58?.18:1)
  }
  if(key==='ArrowLeft')yaw+=.22
  if(key==='ArrowRight')yaw-=.22
  if(key==='ArrowUp')pitch+=.15
  if(key==='ArrowDown')pitch-=.15
  pitch=clamp(pitch,-1.28,1.28)
  if(key==='zoomIn'||key==='zoomOut')fov=clamp(fov+(key==='zoomIn'?-8:8),36,103)
  draw()
 }
 const pointers=new Map()
 const gap=()=>{const [a,b]=[...pointers.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])}
 canvas.onpointerdown=e=>{stop();canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY])}
 canvas.onpointermove=e=>{
  const p=pointers.get(e.pointerId);if(!p)return
  const d=pointers.size===2?gap():0;pointers.set(e.pointerId,[e.clientX,e.clientY])
  if(d)fov=clamp(fov+(d-gap())*.21,36,103)
  else {yaw+=(e.clientX-p[0])*.0038;pitch=clamp(pitch+(e.clientY-p[1])*.0038,-1.28,1.28)}
  draw()
 }
 canvas.onpointercancel=canvas.onlostpointercapture=canvas.onpointerup=e=>pointers.delete(e.pointerId)
 canvas.onwheel=e=>{e.preventDefault();stop();fov=clamp(fov+e.deltaY*.052,36,103);draw()}
 canvas.onwebglcontextlost=()=>{if(!disposed)fail()}
 function camFov(){return camera.aspect<.82?92:camera.aspect<1.3?77:61}
 function resize(){const {clientWidth:w,clientHeight:h}=host;if(!w||!h||disposed)return;camera.aspect=w/h;renderer.setSize(w,h,false);fov=camFov();draw()}
 const observer=new ResizeObserver(resize);observer.observe(host);resize();move(0,true)
 return {move,action,dispose(){
  disposed=true;observer.disconnect();stop();scene.traverse(o=>o.geometry?.dispose());mats.forEach(m=>m.dispose());maps.forEach(m=>m.dispose());renderer.dispose();renderer.forceContextLoss();canvas.remove()
 }}
}
