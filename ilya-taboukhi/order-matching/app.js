'use strict';
// Values in tomans, in the same order as examples.csv. No payment is processed.
const cases = [
  {"a":2000000,"b":2000000,"amount":2000000,"known":true,"en":"Same price","fa":"مبلغ یکسان","title":"Two possible orders","heading":"دو سفارش محتمل","why":"Both orders have the same total. The amount alone cannot tell the seller which parcel to send.","detail":"مبلغ هر دو سفارش یکسان است. فروشنده فقط از روی مبلغ واریز نمی‌تواند تشخیص دهد کدام بسته را باید ارسال کند."},
  {"a":2000037,"b":2000064,"amount":2000037,"known":true,"en":"Exact match","fa":"تطبیق دقیق","title":"One amount matches","heading":"یک مبلغ منطبق است","why":"Only order A matches. The bank is familiar. The remaining checks must still pass before payment can be confirmed.","detail":"فقط مبلغ سفارش اول با واریز برابر است و بانک هم شناخته شده است. تأیید نهایی پرداخت به نتیجهٔ سایر بررسی‌ها بستگی دارد."},
  {"a":2000037,"b":2000064,"amount":2000000,"known":true,"en":"Rounded amount","fa":"مبلغ گرد شده","title":"Neither order matches","heading":"هیچ مبلغی منطبق نیست","why":"The buyer paid the base price. Neither total matches. Choosing the nearest amount could send the wrong parcel.","detail":"خریدار قیمت پایه را واریز کرده است. مبلغ با هیچ‌کدام از سفارش‌ها برابر نیست. انتخاب نزدیک‌ترین عدد ممکن است به ارسال بستهٔ اشتباه منجر شود."},
  {"a":2000037,"b":2000064,"amount":2000064,"known":false,"en":"First deposit","fa":"اولین واریز","title":"Seller review","heading":"بررسی فروشنده","why":"The amount matches order B. This is the first deposit from this bank, so Tayidshod asks the seller to review it. Keep the amount fixed and try case 5.","detail":"مبلغ با سفارش دوم برابر است. چون این اولین واریز از این بانک است، «تأیید شد» از فروشنده می‌خواهد واریز را بررسی کند. حالا همین مبلغ را در حالت ۵ ببینید."},
  {"a":2000037,"b":2000064,"amount":2000064,"known":true,"en":"Known bank","fa":"بانک شناخته‌شده","title":"One amount matches","heading":"یک مبلغ منطبق است","why":"The transfer still matches order B. Only the bank history has changed since case 4. The first-deposit review no longer applies. Other checks still have to pass.","detail":"باز هم فقط مبلغ سفارش دوم منطبق است. نسبت به حالت ۴ فقط سابقهٔ بانک تغییر کرده است. دیگر نیازی به بررسی اولین واریز نیست و سایر بررسی‌ها همچنان لازم‌اند."},
  {"a":2000037,"b":2000064,"amount":2000063,"known":true,"en":"One toman short","fa":"یک تومان کمتر","title":"Neither order matches","heading":"هیچ مبلغی منطبق نیست","why":"The buyer sent one toman less than in case 5. Order B is the nearest amount, but neither total matches. The seller needs to resolve the difference.","detail":"خریدار یک تومان کمتر از حالت ۵ واریز کرده است. مبلغ به سفارش دوم نزدیک‌تر است، ولی با هیچ‌کدام برابر نیست. فروشنده باید اختلاف را بررسی کند."}
];
const fa = document.documentElement.lang === 'fa';
const byId = id => document.getElementById(id);
const fmt = new Intl.NumberFormat(fa ? 'fa-IR' : 'en-US');
const langLink = document.querySelector('.lang');
const baseLang = langLink.getAttribute('href');
function setAmount(id, amount) {
  const digits = fmt.format(amount);
  const suffix = document.createElement('b');
  suffix.textContent = digits.slice(-2);
  byId(id).replaceChildren(digits.slice(0,-2),suffix);
}
function delta(amount) {
  return amount === 2000000 ? (fa ? 'قیمت پایه' : 'Base price') : '+' + fmt.format(amount - 2000000);
}
function render(i) {
  const c = cases[i];
  const unique = (c.amount === c.a) !== (c.amount === c.b);
  const canContinue = unique && c.known;
  buttons.forEach((button,j) => button.setAttribute('aria-pressed',String(i===j)));
  setAmount('amountA',c.a);
  setAmount('amountB',c.b);
  setAmount('incoming',c.amount);
  byId('deltaA').textContent = delta(c.a);
  byId('deltaB').textContent = delta(c.b);
  byId('first').classList.toggle('focus',canContinue && c.amount === c.a);
  byId('second').classList.toggle('focus',canContinue && c.amount === c.b);
  byId('second').classList.toggle('review',unique && !c.known && c.amount === c.b);
  byId('outcome').classList.toggle('yes',canContinue);
  byId('decision').textContent = fa ? c.heading : c.title;
  byId('why').textContent = fa ? c.detail : c.why;
  byId('bank').textContent = c.known ? (fa ? 'بانک شناخته‌شده' : 'Previously recognized bank') : (fa ? 'اولین واریز از این بانک' : 'First deposit from this bank');
  const fragment = '#case-' + (i+1);
  langLink.href = baseLang + fragment;
  byId('permalink').href = fragment;
  byId('permalink').textContent = (fa ? 'لینک مستقیم حالت ' : 'Direct link to case ') + fmt.format(i+1);
}
function initial() {
  const match = /^#case-([1-6])$/.exec(location.hash);
  return match ? Number(match[1])-1 : 0;
}
const buttons = cases.map((c,i) => {
  const button = document.createElement('button');
  button.type = 'button';
  const id = document.createElement('span');
  id.className = 'case-index';
  id.textContent = fmt.format(i+1);
  button.append(id,' ',fa ? c.fa : c.en);
  button.setAttribute('aria-controls','outcome');
  button.addEventListener('click', () => {
    render(i);
    const hash = '#case-' + (i+1);
    if (location.hash !== hash) history.replaceState(null, '', hash);
  });
  byId('choices').appendChild(button);
  return button;
});
window.addEventListener('hashchange', () => render(initial()));
render(initial());
byId('permalink').hidden = false;
