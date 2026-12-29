const meter=document.querySelector('input[type=range]');
if(meter){
 const fa=document.documentElement.lang==='fa',num=n=>n.toLocaleString(fa?'fa-IR':'en');
 function update(){
 let k=Number(meter.value),m=k*7,sec=2000+m*60;
 document.querySelector('output').textContent=fa?
 num(k)+' سفارش برگشتی، '+num(m)+' دقیقه بررسی مجدد. کل زمان کار '+num(Math.floor(sec/60))+' دقیقه و ۲۰ ثانیه.':
 num(k)+' reopened orders add '+num(m)+' minutes. Total work time is '+num(Math.floor(sec/60))+' minutes and 20 seconds.';
 }
 meter.addEventListener('input',update);update();
}