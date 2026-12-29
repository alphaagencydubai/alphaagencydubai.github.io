(() => {
  const box = document.getElementById('estimate');
  const inputs = [...box.querySelectorAll('input')];
  const result = box.querySelector('output');
  const fa = document.documentElement.lang === 'fa';
  const fmt = new Intl.NumberFormat(fa ? 'fa-IR' : 'en-US');
  const money = n => fa ? fmt.format(n) + ' دلار' : '$' + fmt.format(n);
  function number(s) {
    const raw = s.trim().replace(/[۰-۹٠-٩]/g, c => String(c.charCodeAt(0) & 15));
    return /^(?:[0-9]{1,9}|[0-9]{1,3}(?:[,٬][0-9]{3}){1,2})$/.test(raw) ? Number(raw.replace(/[,٬]/g,'')) : NaN;
  }
  function show() {
    const values = inputs.map(el => {
      const n = number(el.value);
      el.setAttribute('aria-invalid', String(Number.isNaN(n)));
      return n;
    });
    const [count, launchA, fee, launchB, monthly] = values;
    box.querySelector('#count').textContent = fmt.format(count);
    if (values.some(Number.isNaN)) {
      result.textContent = fa ? 'در هر کادر یک عدد صحیح از صفر تا ۹۹۹٬۹۹۹٬۹۹۹ بنویسید.' : 'Enter a whole number from 0 to 999,999,999 in each field.';
      return;
    }
    const a = launchA + count * fee;
    const b = launchB + 12 * monthly;
    const diff = money(Math.abs(a - b));
    result.textContent = fa
      ? 'هزینهٔ الف ' + money(a) + ' و هزینهٔ ب ' + money(b) + ' است. ' + (a === b ? 'هزینه‌ها برابرند.' : (a < b ? 'الف' : 'ب') + ' ' + diff + ' ارزان‌تر است.')
      : 'A costs ' + money(a) + '. B costs ' + money(b) + '. ' + (a === b ? 'The totals match.' : (a < b ? 'A' : 'B') + ' saves ' + diff + '.');
  }
  inputs.forEach(input => input.addEventListener('input',show));
  box.querySelector('button').addEventListener('click', () => {
    inputs.forEach(input => {input.value = input.defaultValue;});
    show();
  });
  show();
})();
