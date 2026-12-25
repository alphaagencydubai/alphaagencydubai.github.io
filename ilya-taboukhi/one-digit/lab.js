
'use strict';
const pad=n=>String(n).padStart(2,'0');
function changes(s) {
 const result=[];
 for(let pos=0;pos<2;pos++)for(let d=0;d<10;d++){
  if(s[pos]===String(d))continue;
  result.push(pos===0?String(d)+s[1]:s[0]+String(d));
 }
 return result;
}
function countPairs(){
 let all=0,one=0;
 for(let a=0;a<100;a++) {
  const neighbours=new Set(changes(pad(a)));
  for(let b=a+1;b<100;b++) {all++;if(neighbours.has(pad(b)))one++;}
 }
 return {all,one};
}
const stats=countPairs();
const el=id=>document.getElementById(id);
const fa=document.documentElement.lang==='fa';
const txt=(p,e)=>fa?p:e;
const fmt=n=>n.toLocaleString(fa?'fa-IR':'en-US');
const btns=[...document.querySelectorAll('[data-xy]')];
function display(){
 const a=el('a').value,b=el('b').value;
 for(let key of ['a','b']){el(key+'val').textContent=fmt(2000000+Number(el(key).value))+txt(' تومان',' tomans');el(key+'val').dir=fa?'rtl':'ltr';}
 el('toggle').setAttribute('href',(fa?'./':'fa.html')+'#'+a+b);
 const row=changes(a),hit=row.includes(b);
 el('changes').replaceChildren(...row.map(n=>{const x=document.createElement('span');x.textContent=n;if(n===b)x.className='hit';return x;}));
 const marked=[...b].map((c,i)=>a[i]===c?c:'<mark>'+c+'</mark>').join('');
 el('comparison').innerHTML=a+(a===b?' = ':' → ')+marked;
 el('summary').textContent=a===b?txt('قیمت‌ها از ابتدا برابرند.','Both prices already match.'):hit?txt('یک تغییر کافی است.','One change is enough.'):txt('با یک تغییر به قیمت قرمز نمی‌رسیم.','One change cannot reach red.');
 el('detail').textContent=a===b?txt('حتی اگر مشتری درست وارد کند، مبلغ به هر دو سفارش می‌خورد.','Even a correctly typed amount fits both orders.'):hit?txt('از ۱۸ تغییر، یکی مبلغ را با سفارش قرمز برابر می‌کند. این برابری به‌تنهایی هویت خریدار را مشخص نمی‌کند.','One of 18 changes matches the red price exactly. The amount alone cannot identify the buyer.'):txt('هر دو رقم فرق دارند. هیچ‌یک از ۱۸ تغییر، مبلغ سبز را به مبلغ قرمز تبدیل نمی‌کند.','Both positions differ. None of the 18 changes to the green amount matches red.');
 el('hits').textContent=fmt(stats.one);el('base').textContent=txt('جفت از '+fmt(stats.all)+' جفت متفاوت','of '+fmt(stats.all)+' distinct pairs');
 el('distribution').textContent=txt('در '+fmt(stats.one)+' جفت، فقط یک رقم فرق دارد. در '+fmt(stats.all-stats.one)+' جفت دیگر، هر دو رقم متفاوت‌اند.',fmt(stats.one)+' pairs differ in one digit. The other '+fmt(stats.all-stats.one)+' differ in both.');
 el('fill').style.width=100*stats.one/stats.all+'%';
 btns.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.xy===a+b)));
}
function preset(xy){el('a').value=xy.slice(0,2);el('b').value=xy.slice(2);display();}
for(const key of ['a','b']){const field=el(key);for(let n=0;n<100;n++)field.add(new Option(pad(n),pad(n)));field.onchange=display;}
for(const button of btns)button.onclick=()=>preset(button.dataset.xy);

const args=location.hash.match(/^#([0-9]{4})$/);
preset(args?args[1]:'3764');
const samples=Array.from({length:100},(_,i)=>pad(i));
const ten=samples.filter(s=>s[0]===s[1]);
const other=samples.filter(s=>s[0]!==s[1]);
for (const n of other) el('eleven').add(new Option(n,n));
el('eleven').value='09';
function board(){
 const suffix=el('eleven').value;
 const near=ten.filter(n=>changes(n).includes(suffix));
 el('board').replaceChildren(...samples.map(n=>{
  const slot=document.createElement('span');
  slot.textContent=n;
  slot.className=n===suffix?'extra':near.includes(n)?'hit':ten.includes(n)?'pick':'';
  return slot;
 }));
 el('ex11').textContent=txt('با افزودن '+fmt2(suffix)+'، پایان‌های '+fmt2(near[0])+' و '+fmt2(near[1])+' هر کدام فقط یک رقم با آن فرق دارند.','Adding '+suffix+' creates two neighbours, '+near[0]+' and '+near[1]+'. Each differs from '+suffix+' in just one position.');
}
function fmt2(s){return fa?s.replace(/[0-9]/g,k=>'۰۱۲۳۴۵۶۷۸۹'[Number(k)]):s;}
el('eleven').onchange=board;
board();
