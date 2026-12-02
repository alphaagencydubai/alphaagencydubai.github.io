const TAU=Math.PI*2;
const sub=(a,b)=>a.map((n,i)=>n-b[i]);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function unit(v) {
  const size=Math.hypot(...v)||1;
  return v.map(n=>n/size);
}
function surface(output,steps,rings,point,metal=0) {
  const rows=[];
  const h=.0001;
  for(let i=0;i<=steps;i++) {
    const row=[],u=i/steps;
    for(let j=0;j<=rings;j++) {
      const v=j/rings, p=point(u,v);
      const n=unit(cross(sub(point(u+h,v),point(u-h,v)),sub(point(u,v+h),point(u,v-h))));
      row.push([...p,...n,metal]);
    }
    rows.push(row);
  }
  for(let i=0;i<steps;i++) for(let j=0;j<rings;j++) {
    const a=rows[i][j],b=rows[i+1][j],c=rows[i+1][j+1],d=rows[i][j+1];
    output.push(...a,...b,...c,...a,...c,...d);
  }
}
function ellipsoid(out, center, radii, material=0) {
  surface(out,24,16,(u,v)=>{
    const a=u*TAU,b=(v-.5)*Math.PI;
    return [center[0]+radii[0]*Math.cos(a)*Math.cos(b), center[1]+radii[1]*Math.sin(b), center[2]+radii[2]*Math.sin(a)*Math.cos(b)];
  },material);
}
function tube(out,path,radius,steps=72,rings=12,material=0) {
  let prev;
  for(let i=0;i<=steps;i++) {
    const u=i/steps,p=path(u),t=unit(sub(path(u+.0001),path(u-.0001)));
    const ref=Math.abs(t[2])>.94?[0,1,0]:[0,0,1];
    const n=unit(cross(t,ref)), b=unit(cross(t,n)), row=[];
    for(let j=0;j<=rings;j++) {
      const a=j/rings*TAU;
      const normal=n.map((x,k)=>x*Math.cos(a)+b[k]*Math.sin(a));
      const position=p.map((x,k)=>x+radius*normal[k]);
      row.push([...position,...normal,material]);
    }
    if(prev) for(let j=0;j<rings;j++) out.push(...prev[j],...row[j],...row[j+1],...prev[j],...row[j+1],...prev[j+1]);
    prev=row;
  }
}
function roundedBand(out,radius,thickness,width,{sweep=TAU,start=0,center=[0,0,0],turn=0,tilt=0,material=0,breadth=.72}={}) {
  const cy=Math.cos(turn),sy=Math.sin(turn),cx=Math.cos(tilt),sx=Math.sin(tilt);
  const signedPower=(x,exp)=>Math.sign(x)*Math.pow(Math.abs(x),exp);
  surface(out,Math.ceil(72*sweep/TAU),24,(u,v)=>{
    const a=start+u*sweep,b=v*TAU;
    const r=radius+thickness*signedPower(Math.cos(b),breadth);
    const x=r*Math.cos(a),y=r*Math.sin(a),z=width*signedPower(Math.sin(b),breadth);
    return [center[0]+x*cy+z*sy, center[1]+y*cx-(z*cy-x*sy)*sx, center[2]+y*sx+(z*cy-x*sy)*cx];
  },material);
}
function facet(out,a,b,c,material) {
  const n=unit(cross(sub(b,a),sub(c,a)));
  out.push(...a,...n,material,...b,...n,material,...c,...n,material);
}
// A round-cut stone with an octagonal table, alternating crown facets and pavilion.
function brilliant(out,radius,place) {
  const ring=(r,h,angle)=>place(r*radius*Math.cos(angle),r*radius*Math.sin(angle),h*radius);
  const N=8;
  const bottom=place(0,0,-.70*radius),table=place(0,0,.33*radius);
  for(let i=0;i<N;i++) {
    const a=TAU*i/N,b=TAU*(i+1)/N,c=(a+b)/2;
    const ta=ring(.56,.33,a),tb=ring(.56,.33,b),star=ring(.78,.21,c);
    const ga=ring(1,0,a),gm=ring(1,0,c),gb=ring(1,0,b);
    const la=ring(.995,-.035,a),lm=ring(.995,-.035,c),lb=ring(.995,-.035,b);
    const lower=ring(.58,-.38,c);
    for(const [x,y,z] of [[table,ta,tb],[ta,star,tb],[ta,ga,star],[ga,gm,star],[gm,gb,star],[gb,tb,star],
      [ga,la,lm],[ga,lm,gm],[gm,lm,lb],[gm,lb,gb],[la,lower,lm],[lm,lower,lb],[la,bottom,lower],[lower,bottom,lb]]) facet(out,x,y,z,1);
  }
}
function solitaire(out) {
  roundedBand(out,.9,.047,.061,{breadth:.87});
  const rim=.18;
  const place=(x,z,h)=>[x,-1.028-h,z];
  brilliant(out,rim,place);
  // Open basket, six claws and their polished tips.
  tube(out,u=>place(.139*Math.cos(u*TAU),.139*Math.sin(u*TAU),-.065),.016,54,10);
  for(let i=0;i<6;i++) {
    const a=(i/6+.25)*TAU,dx=Math.cos(a),dz=Math.sin(a);
    const claw=u=>{const r=.085+.101*Math.sin(u*Math.PI*.65);return place(r*dx,r*dz,-.14+.178*u);};
    tube(out,claw,.017,13,9);
    ellipsoid(out,claw(1),[.023,.024,.023]);
  }
}
function chainLinks(out, path, count, radius) {
  for(let i=0;i<count;i++) {
    const u=(i+.5)/count;
    const p=path(u);
    const along=unit(sub(path(u+.001),path(u-.001)));
    const inPlane=unit(cross(along,[0,0,1])), depth=unit(cross(along,inPlane));
    const twist=i%2 ? 1.05 : -.28;
    const across=inPlane.map((n,k)=>n*Math.cos(twist)+depth[k]*Math.sin(twist));
    const halfLength=Math.hypot(...sub(path(u+.45/count),path(u-.45/count)))*.65;
    const curve=v=>p.map((val,k)=>val+along[k]*Math.cos(v*TAU)*halfLength+across[k]*Math.sin(v*TAU)*radius);
    tube(out,curve,radius*.27,16,6);
  }
}
function pendant(out) {
  // A fine closed chain tapering to the diamond-shaped open gold setting.
  const path = t=>{
    const a=TAU*t;
    const x=.56*Math.sin(a)*(.79+.23*Math.cos(a));
    const y=.15+.79*Math.cos(a)+.47*Math.abs(Math.sin(a))*(1-Math.cos(a))*.5;
    return [x,y,.028*Math.cos(a)-.037*Math.sin(a*2)];
  };
  chainLinks(out,path,114,.013);
  tube(out,path,.0048,112,6);
  // Short extension and clasp at the nape, as in the catalog photograph.
  const extension=t=>[.068+.26*t,.929+.018*Math.sin(t*Math.PI)-.017*t,-.004];
  chainLinks(out,extension,8,.014);
  ellipsoid(out,extension(1),[.017,.015,.013]);
  roundedBand(out,.027,.008,.009,{center:[0,-.665,.008]});
  const y=-.796;
  const points=[[0,y+.112,.013],[.1,y,.013],[0,y-.112,.013],[-.1,y,.013]];
  for(let i=0;i<4;i++) {
    const l=points[i],r=points[(i+1)%4];
    tube(out,t=>l.map((n,k)=>n+(r[k]-n)*t),.014,2,12);
    ellipsoid(out,l,[.014,.014,.014]);
  }
  tube(out,u=>[.038*Math.cos(u*TAU),y+.038*Math.sin(u*TAU),.012],.0053,30,7);
  [[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([dx,dy])=>{
    tube(out,t=>[dx*(.021+.029*t),y+dy*(.021+.032*t),.012],.0042,2,6);
  });
  brilliant(out,.042,(x,yy,h)=>[x,y+yy,.023+h]);
}
function twistedCuff(out) {
  const opening=.83, start=Math.PI/2+opening/2, sweep=TAU-opening;
  const frame=(u,v)=>{
    const a=start+u*sweep,b=v*TAU;
    const c=[Math.cos(a),.84*Math.sin(a),0];
    const tangent=unit([-Math.sin(a),.84*Math.cos(a),0]);
    const radial=[tangent[1],-tangent[0],0];
    // Three flowing flutes run around the continuous open cuff.
    const phase=3*(b-5.8*TAU*u);
    const groove=Math.pow((1-Math.cos(phase))*.5,2.4);
    const radius=.087*(1-.18*groove);
    const profile=[radial[0]*radius*Math.cos(b),radial[1]*radius*Math.cos(b),radius*Math.sin(b)];
    return {c,tangent,profile};
  };
  surface(out,200,40,(u,v)=>{
    const {c,profile}=frame(u,v);
    return c.map((val,i)=>val+profile[i]);
  });
  [0,1].forEach(end=>{
    surface(out,12,40,(u,v)=>{
      const {c,tangent,profile}=frame(end,v),a=u*Math.PI/2,sign=end?1:-1;
      return c.map((val,i)=>val+profile[i]*Math.cos(a)+tangent[i]*sign*.043*Math.sin(a));
    });
  });
}
function fitModel(out,focus) {
  const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
  for(let i=0;i<out.length;i+=7) for(let j=0;j<3;j++) {
    lo[j]=Math.min(lo[j],out[i+j]); hi[j]=Math.max(hi[j],out[i+j]);
  }
  const scale=2.24/Math.max(...hi.map((n,i)=>n-lo[i]));
  const center=lo.map((n,i)=>(n+hi[i])/2);
  for(let i=0;i<out.length;i+=7) for(let j=0;j<3;j++) out[i+j]=(out[i+j]-center[j])*scale;
  return {focus:focus.map((val,i)=>(val-center[i])*scale),scale};
}
const registry={
  cuff:{build:twistedCuff,yaw:.025,pitch:-1.18,focus:[0,-.84,0]},
  solitaire:{build:solitaire,yaw:-.075,pitch:-1.18,focus:[0,-1.028,0],stoneRadius:.18,stoneV:[0,0,1]},
  geometric:{build:pendant,yaw:-.05,pitch:-.07,focus:[0,-.796,.023],stoneRadius:.042,stoneV:[0,1,0]}
};
export function buildModel(key) {
  const {build,yaw,pitch,focus,stoneRadius=1,stoneV=[0,1,0]}=registry[key];
  const vertices=[];
  build(vertices);
  const fit=fitModel(vertices,focus);
  return {vertices:new Float32Array(vertices),yaw,pitch,focus:fit.focus,stoneRadius:stoneRadius*fit.scale,stoneV};
}
