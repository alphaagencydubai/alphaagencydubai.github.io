'use strict';
// Draw two rows selected from the recorded CSV, without reading any local device data.
const data=JSON.parse(document.getElementById('records').textContent);
const lab=document.getElementById('lab'),buttons=[...lab.querySelectorAll('button')];
let loc='fa-IR',day='12-29';
const fa=document.documentElement.lang==='fa';
function draw(){
 const [a,b]=data[day][loc];
 lab.querySelectorAll('.ticket').forEach((ticket,i)=>{
   const cells=ticket.querySelectorAll('bdi');
   cells[0].textContent=(2026+i)+'-'+day;
   cells[1].textContent=[a,b][i];
 });
 buttons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.value===day||btn.value===loc)));
 const wrong=Number(a!=='2026-'+day)+Number(b!=='2027-'+day);
 lab.querySelector('output').textContent=a===b
   ? (fa?'تاریخ چاپی هر دو رسید یکی است.':'Both receipts print the same date.')
   : wrong ? (fa?'دو تاریخ متفاوت‌اند، ولی سال هر دو عوض شده است.':'The labels differ. Both years have shifted.')
   : (fa?'هر دو تاریخ با مقدار اصلی می‌خوانند.':'Both labels match their source dates.');
}
buttons.forEach(btn=>btn.addEventListener('click',()=>{
 if(btn.dataset.kind==='day')day=btn.value;else loc=btn.value;
 draw();
}));
draw();
