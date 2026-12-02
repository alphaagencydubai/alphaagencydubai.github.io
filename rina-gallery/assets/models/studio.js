const vertexShader = `
attribute vec3 aPosition;
attribute vec3 aNormal;
attribute float aMaterial;
uniform mat3 uRotation;
uniform float uAspect;
uniform float uZoom;
uniform vec3 uFocus;
uniform vec3 uStoneV;
uniform float uStoneRadius;
varying vec3 vNormal;
varying vec2 vStone;
varying vec3 vView;
varying float vMaterial;
void main(){
  float detail = smoothstep(1.0, 2.85, uZoom);
  vec3 p = uRotation * (aPosition - uFocus * detail);
  float depth = 4.9 - p.z;
  vec2 projection = vec2(3.21 / max(uAspect, 1.0), 3.21 * min(uAspect, 1.0));
  gl_Position = vec4(p.xy * projection * uZoom, depth * 1.05 - 1.03, depth);
  vNormal = uRotation * aNormal;
  vView = vec3(-p.x, -p.y, depth);
  vMaterial = aMaterial;
  vec3 localStone = (aPosition - uFocus) / uStoneRadius;
  vStone = vec2(localStone.x, dot(localStone, uStoneV));
}
`;

const fragmentShader = `
precision mediump float;
varying vec3 vNormal;
varying vec2 vStone;
varying vec3 vView;
varying float vMaterial;
float softWindow(float x, float center, float width, float feather){
  return 1.0 - smoothstep(width, width + feather, abs(x - center));
}
vec3 environment(vec3 r) {
  float angle = atan(r.x, r.z);
  float sky = smoothstep(-0.75, 0.83, r.y);
  vec3 room = mix(vec3(0.43,0.36,0.28),vec3(1.05,1.08,1.12),sky);
  float darkFlag = softWindow(angle + r.y * 0.34, -0.02, 0.48, 0.22) * softWindow(r.y, 0.03, 0.36, 0.3);
  room *= 1.0 - 0.93 * darkFlag;
  float rimFlag = softWindow(r.y - 0.15*sin(angle*1.6), -0.38, 0.085, 0.11);
  room *= 1.0 - 0.76 * rimFlag;
  float tall = softWindow(angle + 0.37*r.y, -1.06, 0.30, 0.11) * softWindow(r.y,0.24,0.65,0.18);
  float strip = softWindow(angle - .21*r.y, 1.15, .16, .08) * softWindow(r.y,0.1,0.75,0.20);
  float ceiling = smoothstep(.60,.78,r.y);
  return room + vec3(2.15,2.1,2.0)*tall + vec3(1.8,1.85,1.95)*strip + vec3(.9,.91,.94)*ceiling;
}
void main() {
  vec3 n=normalize(vNormal), v=normalize(vView);
  if(dot(n,v)<0.0) n=-n;
  vec3 r=reflect(-v,n);
  float nv=max(dot(n,v),0.0);
  float fres=pow(1.0-nv, 3.8);
  vec3 light=environment(r);
  vec3 base=vec3(0.95,0.52,0.115);
  if(vMaterial > 1.5 && vMaterial < 2.5) base=vec3(.86,.43,.27);
  if(vMaterial > 2.5 && vMaterial < 3.5) base=vec3(.85,.87,.88);
  vec3 color=light * mix(base,vec3(1.0,.95,.81), .40*fres);
  color += vec3(.045,.03,.008) * (0.65 + 0.35*n.y);
  if(abs(vMaterial - 1.0)<0.4) {
    float theta=(atan(vStone.y,vStone.x)+3.141593)*2.54648;
    float sector=floor(theta);
    float edge=abs(fract(theta)*2.0-1.0);
    float radius=length(vStone);
    float inner=step(.16+.48*edge,radius);
    float outer=step(.60+.30*(1.0-edge),radius);
    float facet=sector*2.47 + inner*2.91 + outer*1.87;
    float flash=.5+.5*cos(facet + 2.7*r.x - 1.05*r.y);
    float brightness=smoothstep(.04,.91,flash);
    vec3 internal=mix(vec3(.24,.26,.29),vec3(3.65,3.73,3.78),brightness);
    color=mix(internal,light*1.15,.18+.23*fres);
    color += vec3(.16,.11,.07)*brightness*outer;
  }
  if(vMaterial>3.5 && vMaterial<4.5) color=vec3(.022,.02,.018)*(0.65+.55*max(n.y,0.0)) + .15*light*(.34+fres);
  if(vMaterial>4.5) color=vec3(.76,.71,.62)*(.68+.32*max(n.y,0.0)) + .27*light*(.45+fres);
  color=color/(vec3(.65)+color);
  gl_FragColor=vec4(pow(color, vec3(.4545)),1.0);
}
`;

function compile(gl, kind, source) {
  const shader = gl.createShader(kind);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const details = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(details || 'Shader unavailable');
  }
  return shader;
}

export function createStudio(canvas, model) {
  const gl = canvas.getContext('webgl', {
    alpha:true, antialias:true, preserveDrawingBuffer:false, powerPreference:'low-power'
  });
  if (!gl) throw new Error('WebGL unavailable');
  const program = gl.createProgram();
  const compiled = [];
  let buffer;
  function dispose() {
    gl.deleteBuffer(buffer || null);
    gl.deleteProgram(program);
    compiled.forEach(shader => gl.deleteShader(shader));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
  try {
    compiled.push(compile(gl, gl.VERTEX_SHADER, vertexShader), compile(gl, gl.FRAGMENT_SHADER, fragmentShader));
    for (const shader of compiled) gl.attachShader(program, shader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, model.vertices, gl.STATIC_DRAW);
    for (const [name, size, offset] of [['aPosition',3,0],['aNormal',3,12],['aMaterial',1,24]]) {
      const loc = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 28, offset);
    }
    gl.clearColor(0,0,0,0);
    gl.enable(gl.DEPTH_TEST);
    const aspect = gl.getUniformLocation(program, 'uAspect');
    const rotation = gl.getUniformLocation(program, 'uRotation');
    const zoomLocation = gl.getUniformLocation(program, 'uZoom');
    gl.uniform3fv(gl.getUniformLocation(program, 'uFocus'), new Float32Array(model.focus));
    gl.uniform3fv(gl.getUniformLocation(program, 'uStoneV'), new Float32Array(model.stoneV));
    gl.uniform1f(gl.getUniformLocation(program, 'uStoneRadius'), model.stoneRadius);
    const count = model.vertices.length / 7;
    return {
      draw(yaw, pitch, zoom) {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
        const width = Math.max(1, Math.round(rect.width*dpr));
        const height = Math.max(1, Math.round(rect.height*dpr));
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width; canvas.height = height;
        }
        gl.viewport(0,0,width,height);
        const cy=Math.cos(yaw), sy=Math.sin(yaw), cx=Math.cos(pitch), sx=Math.sin(pitch);
        gl.uniformMatrix3fv(rotation, false, new Float32Array([cy, sx*sy,-cx*sy, 0,cx,sx, sy,-sx*cy,cx*cy]));
        gl.uniform1f(aspect,width/height);
        gl.uniform1f(zoomLocation,zoom);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, count);
      },
      dispose
    };
  } catch (error) {
    dispose();
    throw error;
  }
}
