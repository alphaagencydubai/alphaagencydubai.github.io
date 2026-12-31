// Compare only the two fictitious catalogue entries in the essay.
(() => {
  const catalog = {A:'کیان ۱۲', B:'کیان ۱-۲'};
  function narrow(s) {
    return s.replace(/[كي١٢12]/g, c => 'کی۱۲۱۲'['كي١٢12'.indexOf(c)]).replace(/[ \u200c]/g,'');
  }
  const rules = [s => s, narrow, s => narrow(s).replace(/-/g,'')];
  function matches(query) {
    return rules.map(key => Object.keys(catalog).filter(id => key(catalog[id]) === key(query)).join('+') || 'none');
  }
  if (typeof document === 'undefined') {
    if (typeof module !== 'undefined') module.exports = matches;
    return;
  }
  const fa = document.documentElement.lang === 'fa';
  const form = document.getElementById('demo');
  const field = document.getElementById('query');
  const labels = fa ? {none:'بدون نتیجه', A:'فقط A', B:'فقط B', 'A+B':'هر دو مدل'} :
                      {none:'No match', A:'A only', B:'B only', 'A+B':'Both models'};
  const render = () => {
    const results = matches(field.value);
    form.querySelectorAll('output').forEach((out,i) => { out.textContent = labels[results[i]]; });
    form.querySelector('code').textContent = [...field.value].map(c => 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4,'0')).join(' ');
  };
  form.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    field.value = b.dataset.sample;
    render();
  }));
  field.addEventListener('input', render);
  render();
  form.hidden = false;
})();
