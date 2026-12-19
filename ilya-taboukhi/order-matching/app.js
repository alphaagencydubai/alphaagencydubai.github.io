'use strict';
const fa = document.documentElement.lang === 'fa';
const cases = [
  ['Same price','مبلغ یکسان',0,0,0,false,'Two possible orders','دو سفارش محتمل','Both orders have the same total. The amount alone cannot tell the seller which parcel to send.','مبلغ هر دو سفارش یکسان است. فروشنده فقط از روی مبلغ واریز نمی‌تواند تشخیص دهد کدام بسته را باید ارسال کند.'],
  ['Exact match','تطبیق دقیق',37,64,37,true,'One amount matches','یک مبلغ منطبق است','Only order A matches. For a familiar bank, Tayidshod can confirm a unique open order after its other checks pass.','فقط مبلغ سفارش اول با واریز برابر است. برای بانکی که قبلاً شناخته شده، تأیید شد می‌تواند پس از بررسی‌های دیگر سفارش یکتای باز را تأیید کند.'],
  ['Rounded amount','مبلغ گرد شده',37,64,0,false,'Seller review','بررسی فروشنده','The buyer transferred the base price. Neither requested total matches. Choosing the nearest amount could send the wrong parcel.','خریدار قیمت پایه را واریز کرده است. مبلغ با هیچ‌کدام از سفارش‌ها یکی نیست. انتخاب نزدیک‌ترین عدد ممکن است به ارسال بستهٔ اشتباه منجر شود.'],
  ['First deposit','اولین واریز',37,64,64,false,'Seller review','بررسی فروشنده','The amount matches order B, but this is the first deposit from this bank. Tayidshod asks the seller to check it manually.','مبلغ با سفارش دوم برابر است، اما این اولین واریز از این بانک است. تأیید شد از فروشنده می‌خواهد واریز را بررسی کند.']
];
const byId = key => document.getElementById(key);
const format = new Intl.NumberFormat(fa?'fa-IR':'en-US');
function setAmount(id,tail){
 const digits = format.format(2000000+tail);
 const highlighted = document.createElement('b');
 highlighted.textContent = digits.slice(-2);
 byId(id).replaceChildren(digits.slice(0,-2),highlighted);
}
function render(index){
 const [, ,a,b,t,match,title,heading,why,detail]=cases[index];
 document.querySelectorAll('.choices button').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
 setAmount('amountA',a);setAmount('amountB',b);setAmount('incoming',t);
 byId('deltaA').textContent=a?'+'+format.format(a):fa?'قیمت پایه':'Base price';
 byId('deltaB').textContent=b?'+'+format.format(b):fa?'قیمت پایه':'Base price';
 byId('first').classList.toggle('focus',match);
 byId('outcome').classList.toggle('yes',match);
 byId('decision').textContent=fa?heading:title;
 byId('why').textContent=fa?detail:why;
 byId('bank').textContent=index===3?(fa?'اولین واریز از این بانک':'First deposit from this bank'):(fa?'بانک شناخته‌شده':'Previously recognized bank');
}
cases.forEach((data,i)=>{
 const button=document.createElement('button');
 button.type='button';button.textContent=data[fa?1:0];button.addEventListener('click',()=>render(i));byId('choices').appendChild(button);
});
render(0);
