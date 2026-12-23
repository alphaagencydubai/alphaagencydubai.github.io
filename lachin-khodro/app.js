'use strict'
const $=(q,root=document)=>root.querySelector(q),app=$('#app'),modal=$('dialog'),toast=$('#toast'),reduced=matchMedia('(prefers-reduced-motion: reduce)')
const KEY='lachin-khodro.v1'
state.ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
let id,installPrompt,toastTimer,closeTimer,canStore=true
const pathKey=path=>path.split('/').pop().replace(/\.html$/,'')||'index'
function restore(){
 try{
  const v=JSON.parse(localStorage.getItem(KEY)||'{}')
  if(Array.isArray(v.saved))state.saved=[...new Set(v.saved.filter(k=>by(k)))]
  if(Array.isArray(v.pair)&&v.pair.length===2&&new Set(v.pair).size===2&&v.pair.every(by))state.pair=v.pair
  if(Number.isInteger(v.garage)&&v.garage>=400&&v.garage<=700)state.garage=v.garage
  const d=v.draft
  if(d&&typeof d.note==='string'&&Number.isInteger(d.branch)&&branches[d.branch]&&Number.isInteger(d.goal)&&goals[d.goal]&&(!d.car||by(d.car))&&(!d.other||by(d.other)))state.draft={car:d.car,other:d.other,goal:d.goal,branch:d.branch,note:d.note.slice(0,240)}
 }catch{canStore=false}
}
function persist(){
 const {saved,garage,pair,draft}=state
 try{localStorage.setItem(KEY,JSON.stringify({saved,garage,pair,draft}))}catch{canStore=false}
 if(!canStore)notify('ذخیره‌سازی روی این دستگاه در دسترس نیست.')
}
function notify(text){
 clearTimeout(toastTimer);toast.textContent=text;toast.classList.add('visible')
 toastTimer=setTimeout(()=>toast.classList.remove('visible'),2450)
}
function render(){
 id=pathKey(location.pathname)
 if(!Object.hasOwn(titles,id))id='index'
 const p=new URLSearchParams(location.search),car=by(p.get('car')),other=by(p.get('other'))
 if(id==='review'){
  const d=state.draft||fresh()
  if(car){d.car=car.id;d.other=other&&other!==car?other.id:'';d.goal=d.other?3:0}
  if(p.has('branch')&&/^[0-4]$/.test(p.get('branch'))){d.branch=+p.get('branch');d.goal=1;d.other=''}
  state.draft=d
  if(car||p.has('branch'))persist()
 }
 if(id==='compare'&&car){state.pair=[car.id,state.pair.find(k=>k!==car.id)];persist()}
 if((id==='review'||id==='compare')&&location.search)history.replaceState(history.state,'',location.pathname)
 state.q=p.get('q')?.slice(0,64)||''
 document.title=id==='index'?'Lachin Khodro | لاچین خودرو ارس':`${titles[id]} | Lachin Khodro`
 document.body.dataset.page=id
 app.innerHTML=renderPage(id)
}
function refresh(focus){$('#main').innerHTML=content(id);if(focus)$(focus)?.focus({preventScroll:true})}
if('scrollRestoration'in history)history.scrollRestoration='manual'
let jumping=false, seq=0
async function go(href,isBack=false){
 if(jumping&&!isBack)return
 const token=++seq
 jumping=true
 toast.classList.remove('visible')
 if(modal.open)closeModal(true)
 $('#boot')?.remove()
 if(!isBack)history.replaceState({scroll:window.scrollY},'',location.href)
 const restoreY=isBack?history.state?.scroll||0:0
 const main=$('#main')
 if(!reduced.matches&&main.animate)await main.animate([{opacity:1,transform:'none'},{opacity:0,transform:`translateY(${isBack?10:-7}px) scale(.995)`}],{duration:135,fill:'forwards',easing:'ease-in'}).finished.catch(()=>{})
 if(token!==seq)return
 if(!isBack)history.pushState({scroll:0},'',href)
 render()
 window.scrollTo(0,restoreY)
 $('#main').focus({preventScroll:true})
 jumping=false
 if(!reduced.matches)$('#main').animate?.([{opacity:0,transform:`translateY(${isBack?-9:16}px)`},{opacity:1,transform:'none'}],{duration:355,easing:'cubic-bezier(.16,.85,.3,1)'})
}
window.addEventListener('popstate',()=>{
 const key=cabinHash()
 if(viewer){viewer.leave(false);if(!key)return}
 if(key){if(viewer)viewer.leave(true);openTour(key);return}
 go(location.href,true)
})
function openModal(title,body,focus){
 clearTimeout(closeTimer)
 modal.classList.remove('closing')
 modal.innerHTML=`<div class="sheet"><div class="sheet-title"><h2 id="modal-title">${title}</h2><button class="round border" data-act="close" aria-label="بستن">${I('close')}</button></div>${body}</div>`
 modal.showModal();document.documentElement.classList.add('showing')
 if(focus)$(focus,modal)?.focus()
}
function closeModal(now=false){
 clearTimeout(closeTimer)
 const finish=()=>{modal.close();modal.innerHTML='';document.documentElement.classList.remove('showing');modal.classList.remove('closing')}
 if(now||reduced.matches)finish()
 else{modal.classList.add('closing');closeTimer=setTimeout(finish,230)}
}
modal.addEventListener('cancel',e=>{e.preventDefault();closeModal()})
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()})
function call(){
 openModal('تماس با فروش',`<div class="call-list">${branches.map(([title,,number],j)=>number?`<a href="tel:${phone(j)}">${I('phone',19)}<span>${title}</span><bdi dir="ltr">${number}</bdi></a>`:'').join('')}</div><a class="more" href="studio.html">نشانی همه شعب ${I('arrow')}</a><a href="review.html" class="pill primary">درخواست مشاوره ${I('send',18)}</a>`)
}
function results(q=''){
 $('[data-search]').innerHTML=filter('cars',q).map(c=>`<a href="${c.id}.html">${shot(c)}<div><strong>${c.fa}</strong><small>${c.group} · ${c.seats} نفره</small></div>${I('left',17)}</a>`).join('')||empty
}
function install(){
 if(window.matchMedia('(display-mode: standalone)').matches||navigator.standalone){notify('برنامه در حالت نصب‌شده باز است.');return}
 if(installPrompt){installPrompt.prompt();installPrompt=null;return}
 openModal('نصب لاچین خودرو',`<div class="launcher"><img src="icon-180.png" width="72" height="72" alt=""><b dir="ltr">Lachin Khodro</b></div><h3>آیفون و آیپد</h3><p>صفحهٔ اصلی را در Safari باز کنید. دکمه اشتراک‌گذاری ${I('share',18)} را بزنید و <bdi>Add to Home Screen</bdi> را انتخاب کنید. نام برنامه را <bdi dir="ltr">Lachin Khodro</bdi> بگذارید. اگر گزینه <bdi>Open as Web App</bdi> را می‌بینید، آن را روشن کنید و <bdi>Add</bdi> را بزنید.</p><h3>اندروید</h3><p>در منوی Chrome گزینه نصب برنامه یا <bdi>Add to Home screen</bdi> را انتخاب کنید.</p>`)
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e})
async function copy(value){
 try{await navigator.clipboard.writeText(value);notify('کپی شد')}
 catch{openModal('کپی دستی',`<textarea readonly rows="6"></textarea>`);$('textarea',modal).value=value;$('textarea',modal).select()}
}
function changeSlide(n,focus){
 state.slide=(n+featured.length)%featured.length
 const old=$('.scene')
 $('.hero').outerHTML=hero()
 if(!reduced.matches&&old){old.setAttribute('aria-hidden','true');old.classList.add('previous');$('.hero').prepend(old);setTimeout(()=>old.remove(),460)}
 if(focus)$(focus)?.focus({preventScroll:true})
}
let touch
document.addEventListener('touchstart',e=>{touch=e.target.closest('.hero')&&e.touches.length===1?e.touches[0]:null},{passive:true})
document.addEventListener('touchend',e=>{
 if(!touch||id!=='index')return
 const t=e.changedTouches[0],x=t.clientX-touch.clientX,y=t.clientY-touch.clientY
 if(Math.abs(x)>46&&Math.abs(x)>Math.abs(y)*1.6)changeSlide(state.slide+(x<0?1:-1))
 touch=null
},{passive:true})
document.addEventListener('keydown',e=>{
 if(id==='index'&&!viewer&&!modal.open&&scrollY<250&&['ArrowRight','ArrowLeft'].includes(e.key))changeSlide(state.slide+(e.key==='ArrowRight'?1:-1))
})
document.addEventListener('click',async e=>{
 const l=e.target.closest('a')
 if(l&&l.origin===location.origin&&l.protocol===location.protocol&&!l.target&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&e.button===0&&Object.hasOwn(titles,pathKey(l.pathname))){
  e.preventDefault()
  const url=new URL(l.href)
  if(l.closest('.tabs')&&state.q)url.searchParams.set('q',state.q)
  go(url.href);return
 }
 const el=e.target.closest('[data-act]');if(!el)return
 const {act,id:k}=el.dataset
 switch(act){
  case 'like':{
   const added=!state.saved.includes(k)
   state.saved=added?[...state.saved,k]:state.saved.filter(t=>t!==k)
   document.querySelectorAll(`[data-act=like][data-id="${k}"]`).forEach(b=>b.setAttribute('aria-pressed',String(added)))
   if(id==='saved')refresh('.like')
   notify(added?'به علاقه‌مندی‌ها اضافه شد':'از علاقه‌مندی‌ها حذف شد')
   persist();break}
  case 'prev':case 'next':changeSlide(state.slide+(act==='prev'?-1:1),`[data-act=${act}]`);break
  case 'slide':changeSlide(+k,`[data-act=slide][data-id="${k}"]`);break
  case 'cabin':enterTour(k,Number(el.dataset.index||0));break
  case 'call':call();break
  case 'close':closeModal();break
  case 'search':openModal('جستجوی خودرو',searchField('')+'<div class="results" data-search aria-live="polite"></div>','input');results();break
  case 'install':install();break
  case 'share':
   if(!navigator.share)return copy(location.href)
   try{await navigator.share({title:document.title,url:location.href})}catch(err){if(err.name!=='AbortError')copy(location.href)}
   break
  case 'copy':copy(message(state.draft));break
  case 'delete':openModal('حذف پیش‌نویس؟','<p>متن و انتخاب‌های این درخواست پاک می‌شوند.</p><div class="actions"><button class="pill border" data-act="close">انصراف</button><button class="pill primary" data-act="confirm">حذف پیش‌نویس</button></div>');break
  case 'confirm':state.draft=null;persist();closeModal(true);refresh();break
 }
})
document.addEventListener('input',e=>{
 const t=e.target
 if(t.type==='search'){
  if(modal.open)return results(t.value)
  state.q=t.value
  $('[data-results]').innerHTML=grid(filter(id,state.q))||empty
  const url=new URL(location.href)
  if(state.q)url.searchParams.set('q',state.q);else url.searchParams.delete('q')
  history.replaceState(history.state,'',url)
 }
 if(t.type==='range'){
  state.garage=+t.value
  $('output').textContent=fa(state.garage)+' سانتی‌متر'
  $('.clearance').innerHTML=clearance();persist()
 }
 if(t.name==='note'){state.draft.note=t.value;persist()}
})
document.addEventListener('change',e=>{
 const {name,value}=e.target
 if(/^car[01]$/.test(name)){
  state.pair[+name.at(-1)]=value;persist();refresh(`[name=${name}]`)
 }else if(['car','goal','branch','other'].includes(name)){
  const d=state.draft
  d[name]=['branch','goal'].includes(name)?+value:value
  if(d.goal===3){
   if(!d.car)d.car=state.pair[0]
   if(!d.other||d.other===d.car)d.other=state.pair.find(k=>k!==d.car)
  }else d.other=''
  persist();refresh(`[name=${name}]`)
 }
})
document.addEventListener('submit',e=>{if(e.target.id==='enquiry'){e.preventDefault();persist();go('history.html')}})
restore();render()
const loader=$('#boot')
if(loader){
 let show=!cabinHash()&&id==='index'&&!reduced.matches
 try{if(!matchMedia('(display-mode: standalone)').matches&&!navigator.standalone&&sessionStorage.getItem('lk.intro'))show=false;if(show)sessionStorage.setItem('lk.intro','1')}catch{}
 if(!show)loader.remove()
 else{document.body.classList.add('starting');app.inert=true;setTimeout(()=>{app.inert=false;document.body.classList.remove('starting');loader.remove()},2450)}
}
if(cabinHash())openTour(cabinHash())
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{})