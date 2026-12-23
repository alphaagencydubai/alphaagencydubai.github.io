
/* Rectilinear camera projection. Distances are relative to the back wall.
   Each foreground patch follows a photographed feature, in percent of the source. */
export function depthSurface(spec){
 const [l,t,r,b,...patches]=spec
 const N=152,M=114,cols=N+1,verts=new Float32Array(cols*(M+1)*3),indices=new Uint16Array(N*M*6)
 const clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
 function layer(x,y,shape){
  const [z1,z2,...p]=shape
  let low=100,high=0,inside=false,d=200
  for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
   const a=p[i],b=p[i+1],dx=p[j]-a,dy=p[j+1]-b
   if((b>y)!==(p[j+1]>y)&&x<a+(y-b)*dx/dy)inside=!inside
   const u=clamp(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1),0,1)
   d=Math.min(d,(x-a-u*dx)**2+(y-b-u*dy)**2)
   low=Math.min(low,b);high=Math.max(high,b)
  }
  const mix=clamp(.5+(inside?1:-1)*Math.sqrt(d)*.22,0,1)
  const z=z1+(z2-z1)*clamp((y-low)/(high-low),0,1)
  return 1-(1-z)*mix*mix*(3-2*mix)
 }
 for(let row=0,k=0,j=0;row<=M;row++)for(let col=0;col<=N;col++){
  const x=col/N*100,y=row/M*100
  const spread=Math.max(0,(l-x)/l,(x-r)/(100-r),(t-y)/t,(y-b)/(100-b))
  let z=1/(1+1.65*spread)
  for(const patch of patches)z=Math.min(z,layer(x,y,patch))
  verts[k++]=x/100;verts[k++]=y/100;verts[k++]=z
  const n=row*cols+col
  if(row<M&&col<N){indices.set([n,n+1,n+cols,n+1,n+cols+1,n+cols],j);j+=6}
 }
 return {verts,indices}
}
