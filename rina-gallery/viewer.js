const models = new Map([['RG-101','solitaire'], ['RG-204','geometric'], ['RG-317','cuff']]);
const knownModels = new Set(models.values());
let activeViewer = null;

function modelKey(product) {
  const key = models.get(String(product?.id || '').toUpperCase()) || models.get(String(product?.sku || '').toUpperCase()) || product?.model;
  return knownModels.has(key) ? key : null;
}

export function canViewProduct(product) { return Boolean(modelKey(product)); }

const glyphs = {
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  left:'<path d="m9 6-5 5 5 5M4 11h10a5 5 0 0 1 4.5 7"/>',
  right:'<path d="m15 6 5 5-5 5m5-5H10a5 5 0 0 0-4.5 7"/>',
  focus:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/><circle cx="12" cy="12" r="2.5"/>',
  minus:'<path d="M5 12h14"/>', plus:'<path d="M5 12h14M12 5v14"/>',
  play:'<path d="m8 5 11 7-11 7z"/>', pause:'<path d="M9 5v14m6-14v14"/>',
  cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/>',
  photo:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8" cy="9" r="1.5"/><path d="m4 18 5-5 3 3 4-5 5 5"/>'
};
function icon(name) {
  return '<svg class="rv-icon" viewBox="0 0 24 24" aria-hidden="true">' + glyphs[name] + '</svg>';
}
function button(action, name, label) {
  return '<button type="button" class="rv-icon-control" data-rv="'+action+'" aria-label="'+label+'" title="'+label+'">'+icon(name)+'</button>';
}
function ensureStyles() {
  if (document.querySelector('[data-rina-viewer-styles]')) return;
  const link=document.createElement('link');
  link.rel='stylesheet';
  link.href = new URL('./viewer.css', import.meta.url).href;
  link.dataset.rinaViewerStyles='';
  document.head.append(link);
}
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

export function openProductViewer(product, trigger = document.activeElement) {
  const key=modelKey(product);
  if (!key) return false;
  activeViewer?.close();
  ensureStyles();
  const dialog=document.createElement('dialog');
  dialog.className='rina-viewer-dialog';
  dialog.dir='rtl';
  dialog.lang='fa';
  dialog.setAttribute('aria-labelledby','rina-viewer-title');
  dialog.innerHTML = `
    <div class="rv-top">
      <div><span class="rv-label">نمای سه‌بعدی</span><h2 class="rv-heading" id="rina-viewer-title"></h2></div>
      ${button('close','close','بستن')}
    </div>
    <div class="rv-frame">
      <canvas class="rv-canvas" tabindex="0" role="img" aria-label="مدل سه‌بعدی تعاملی" aria-describedby="rv-help"></canvas>
      <img class="rv-photo" hidden alt="">
    </div>
    <p class="rv-status" role="status">در حال آماده‌سازی مدل…</p>
    <div class="rv-tools" role="group" aria-label="کنترل‌های مدل" hidden>
      ${button('left','left','چرخش به چپ')}${button('right','right','چرخش به راست')}
      <span class="rv-rule" aria-hidden="true"></span>
      ${button('minus','minus','کوچک‌نمایی')}${button('plus','plus','بزرگ‌نمایی')}${button('focus','focus','نمای نزدیک جزئیات')}
      <span class="rv-rule" aria-hidden="true"></span>
      ${button('play','play','چرخش خودکار')}
    </div>
    <div class="rv-bottom">
      <div class="rv-tabs" role="group" aria-label="نوع نمایش">
        <button type="button" data-rv="model" aria-pressed="true">${icon('cube')}مدل سه‌بعدی</button>
        <button type="button" data-rv="photo" aria-pressed="false">${icon('photo')}عکس قطعه</button>
      </div>
      <p class="rv-help" id="rv-help"></p>
    </div>`;
  const name=String(product.name || product.title || '');
  const image = product.image || product.photo || product.images?.[0];
  const photoURL= typeof image==='object' ? image?.src || image?.url : image;
  const find = (selector) => dialog.querySelector(selector);
  const control = (action) => find('[data-rv="'+action+'"]');
  const canvas=find('canvas'), photo=find('.rv-photo'), tools=find('.rv-tools'), status=find('.rv-status'), help=find('.rv-help');
  find('h2').textContent=name;
  canvas.setAttribute('aria-label','مدل سه‌بعدی '+name);
  if (photoURL) { photo.src=photoURL; photo.alt=name; }
  else control('photo').hidden=true;
  control('play').setAttribute('aria-pressed','false');
  document.body.append(dialog);
  dialog.showModal();
  activeViewer=dialog;
  control('close').focus({preventScroll:true});

  let renderer=null, observer=null, raf=0, lastTime=0;
  let mode='model', playing=false, dragging=null, unavailable=false, closed=false;
  let initialYaw=-.25, initialPitch=.22, yaw=initialYaw, pitch=initialPitch, zoom=1;
  const hint = 'بازسازی تقریبی فرم قطعه. برای چرخاندن، مدل را بکشید یا از کلیدهای جهت استفاده کنید.';
  help.textContent=hint;
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');

  function frame(time) {
    raf=0;
    if (!renderer || mode!=='model' || closed || document.hidden) { lastTime=0; return; }
    if (playing && !dragging && lastTime) yaw += Math.min(50,time-lastTime)*.00035;
    lastTime=time;
    renderer.draw(yaw,pitch,zoom);
    if (playing && !dragging) raf=requestAnimationFrame(frame);
  }
  function draw() {
    if (!raf && mode==='model' && !document.hidden && !closed) raf=requestAnimationFrame(frame);
  }
  function play(value) {
    playing=value;
    lastTime=0;
    const target=control('play');
    const label=playing?'توقف چرخش':'چرخش خودکار';
    target.innerHTML=icon(playing?'pause':'play');
    target.title=label;
    target.setAttribute('aria-label',label);
    target.setAttribute('aria-pressed',String(playing));
    draw();
  }
  function setZoom(value) {
    zoom=clamp(Number(value.toFixed(2)), .72, 4.40);
    control('plus').disabled=zoom>=4.40;
    control('minus').disabled=zoom<=.72;
    control('focus').setAttribute('aria-pressed',String(zoom>2));
    control('focus').title=zoom>2?'نمای کامل قطعه':'نمای نزدیک جزئیات';
    control('focus').setAttribute('aria-label',control('focus').title);
    draw();
  }
  function setMode(next) {
    if(next==='model' && unavailable) return;
    if(next==='photo' && !photoURL) return;
    mode=next;
    canvas.hidden=mode!=='model';
    photo.hidden=mode!=='photo';
    control('photo').setAttribute('aria-pressed',String(mode==='photo'));
    control('model').setAttribute('aria-pressed',String(mode==='model'));
    tools.hidden=mode!=='model' || !renderer;
    help.textContent=mode==='model'?hint:'';
    if (mode==='photo') play(false);
    else draw();
  }
  function fallback() {
    if (closed) return;
    unavailable=true;
    control('model').disabled=true;
    tools.hidden=true;
    if (photoURL) setMode('photo');
    else { canvas.hidden=true; find('.rv-frame').hidden=true; help.textContent=''; }
    status.hidden=false;
    status.textContent='نمای سه‌بعدی در این مرورگر در دسترس نیست.';
  }
  photo.addEventListener('error',()=>{
    control('photo').disabled=true;
    photo.hidden=true;
    if (!unavailable) setMode('model');
    if (unavailable) find('.rv-frame').hidden=true;
    status.hidden=false;
    status.textContent=unavailable?'نمایش تصویر و مدل در این مرورگر ممکن نشد.':'عکس قطعه بارگیری نشد.';
  });
  const visibility=()=>{lastTime=0; draw();};
  const reduce=(event)=>{if(event.matches)play(false);};
  const close=()=>dialog.close();
  const actions={
    close, model:()=>setMode('model'), photo:()=>setMode('photo'),
    left:()=>{yaw-=Math.PI/8; draw();}, right:()=>{yaw+=Math.PI/8; draw();},
    plus:()=>setZoom(zoom*1.3), minus:()=>setZoom(zoom/1.3),
    focus:()=>setZoom(zoom>2?1:key==='geometric'?4.15:2.85), play:()=>play(!playing)
  };
  dialog.addEventListener('click',event=>{
    if(event.target===dialog) {
      const rect=dialog.getBoundingClientRect();
      if(event.clientX<rect.left || event.clientX>rect.right || event.clientY<rect.top || event.clientY>rect.bottom) close();
      return;
    }
    const action=event.target.closest('button[data-rv]')?.dataset.rv;
    if(action) actions[action]?.();
  });
  canvas.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft') actions.left();
    else if(event.key==='ArrowRight') actions.right();
    else if(event.key==='ArrowUp') pitch=clamp(pitch-.15,-1.45,1.45);
    else if(event.key==='ArrowDown') pitch=clamp(pitch+.15,-1.45,1.45);
    else if(event.key==='+' || event.key==='=') actions.plus();
    else if(event.key==='-') actions.minus();
    else if(event.key==='Home') { yaw=initialYaw; pitch=initialPitch; setZoom(1); }
    else return;
    event.preventDefault();
    draw();
  });
  canvas.addEventListener('pointerdown',event=>{
    if(dragging || event.button!==0) return;
    dragging={id:event.pointerId,x:event.clientX,y:event.clientY};
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove',event=>{
    if(!dragging || event.pointerId!==dragging.id) return;
    const sensitivity=3.7/Math.max(160,Math.min(canvas.clientWidth,canvas.clientHeight));
    yaw+=(event.clientX-dragging.x)*sensitivity;
    pitch=clamp(pitch+(event.clientY-dragging.y)*sensitivity,-1.45,1.45);
    dragging.x=event.clientX; dragging.y=event.clientY;
    draw();
  });
  function release(event) {
    if(dragging?.id!==event.pointerId) return;
    dragging=null;
    lastTime=0; draw();
  }
  canvas.addEventListener('pointerup',release);
  canvas.addEventListener('pointercancel',release);
  canvas.addEventListener('lostpointercapture',release);
  canvas.addEventListener('webglcontextlost',event=>{event.preventDefault(); fallback();});
  document.addEventListener('visibilitychange',visibility);
  window.addEventListener('hashchange',close);
  motion.addEventListener?.('change',reduce);
  dialog.addEventListener('close',()=>{
    closed=true;
    cancelAnimationFrame(raf);
    observer?.disconnect();
    document.removeEventListener('visibilitychange',visibility);
    window.removeEventListener('hashchange',close);
    motion.removeEventListener?.('change',reduce);
    renderer?.dispose();
    if(activeViewer===dialog) activeViewer=null;
    dialog.remove();
    if(!activeViewer && trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({preventScroll:true});
  },{once:true});
  Promise.all([import('./assets/models/jewelry.js'),import('./assets/models/studio.js')]).then(([models,studio])=>{
    if(closed || !dialog.open) return;
    const model=models.buildModel(key);
    initialYaw=yaw=model.yaw;
    initialPitch=pitch=model.pitch;
    renderer=studio.createStudio(canvas,model);
    status.hidden=true;
    tools.hidden=mode!=='model';
    observer=new ResizeObserver(draw);
    observer.observe(find('.rv-frame'));
    draw();
  }).catch(fallback);
  return true;
}
