'use strict';
const area = document.getElementById('estimate');
const controls = [...area.querySelectorAll('input')];
const fa = document.documentElement.lang === 'fa';
const number = new Intl.NumberFormat(fa ? 'fa-IR' : 'en', { maximumFractionDigits: 2 });
const pretty = v => number.format(v);
const percent = fa ? '٪' : '%';
function recount() {
  const values = controls.map(el=>Number(el.value));
  const [orders,rate,minutes,reduction] = values;
  const total = orders*rate/100*minutes;
  const saved = total*reduction/100;
  controls.forEach((el,i) => {
    const label = pretty(values[i]) + (i===1 || i===3 ? percent : '');
    el.setAttribute('aria-valuetext',label);
    area.querySelector('#show-'+el.id).textContent = label;
  });
  area.querySelector('output').textContent = fa ?
    'در هفته حدود '+pretty(total)+' دقیقه صرف پیگیری می‌شود. از این زمان '+pretty(saved)+' دقیقه آزاد می‌شود و '+pretty(total-saved)+' دقیقه باقی می‌ماند.' :
    'About '+pretty(total)+' minutes of follow-up each week. You save '+pretty(saved)+' minutes and still spend '+pretty(total-saved)+' minutes.';
}
controls.forEach(el=>el.addEventListener('input',recount));
area.querySelector('button').addEventListener('click',()=>{controls.forEach(el=>{el.value=el.defaultValue;});recount();});
recount();
