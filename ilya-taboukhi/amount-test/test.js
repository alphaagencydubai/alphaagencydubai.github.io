/* Ilya Taboukhi | Amount test v1.0. No external libraries or requests.
   Run with Node.js using "node test.js" to reproduce all 72 rows. */
(function () {
  'use strict';
  const alphabets = ['0123456789','۰۱۲۳۴۵۶۷۸۹','٠١٢٣٤٥٦٧٨٩'];
  const names = ['ASCII','Persian','Arabic-Indic'];
  const marks = ['', ',', '\u066c', '\u202f'];
  const amounts = [2000037, 2000038, 125000, 125001, 7580, 10345000];
  function read(s) {
    const family = alphabets.find(set => set.includes(s[0]));
    if (!family || !s) return null;
    const str = Array.from(s, c => family.includes(c) ? family.indexOf(c) : c).join('');
    if (!/^(?:[1-9][0-9]*|[1-9][0-9]{0,2}([,\u066c\u202f])[0-9]{3}(?:\1[0-9]{3})*)$/.test(str)) return null;
    if (Array.from(s).some(c => !family.includes(c) && !marks.includes(c))) return null;
    const n = Number(str.replace(/[,\u066c\u202f]/g,''));
    return Number.isSafeInteger(n) ? n : null;
  }
  const rows = [];
  amounts.forEach((n,i) => alphabets.forEach((abc,j) => marks.forEach((m,k) => {
    const s = String(n).replace(/\B(?=(\d{3})+(?!\d))/g,m).replace(/[0-9]/g,c => abc[Number(c)]);
    const clean = a => Number.isFinite(a) ? a : null;
    rows.push({id:'A'+(i+1)+'-'+(j+1)+(k+1),expected:n,digits:names[j],separator:m?'U+'+m.codePointAt(0).toString(16).padStart(4,'0').toUpperCase():'none',input:s,number:clean(Number(s)),parseInt10:clean(parseInt(s,10)),checked:read(s)});
  })));
  if (rows.length!==72 || rows.some(r=>r.checked!==r.expected) ||
      rows.filter(r=>r.number===r.expected).length!==6 ||
      rows.filter(r=>r.parseInt10!==null && r.parseInt10!==r.expected).length!==18 ||
      rows.filter(r=>r.parseInt10===null).length!==48 ||
      ['','۰۱','1,20','1,000٬000','1۲3','۱2۳','-10','1.0','12T','9007199254740992'].some(s=>read(s)!==null))
    throw new Error('Reference results changed');
  if (typeof document==='undefined') {
    if(typeof module!=='undefined') module.exports = {rows,read};
    if(typeof require!=='undefined' && require.main===module) console.log(JSON.stringify(rows,null,2));
    return;
  }
  const fa=document.documentElement.lang==='fa';
  const choose=(a,b)=>fa?b:a;
  const byId=id=>document.getElementById(id);
  const cells=Array.from(document.querySelectorAll('[data-cell]'));
  const controls=byId('sample');
  // Recorded by compare.py on the frozen cases.json inputs, in fixture order.
  const recorded = [2000037,null,null,null,2000037,null,null,null,2000037,null,null,null,2000038,null,null,null,2000038,null,null,null,2000038,null,null,null,125000,null,null,null,125000,null,null,null,125000,null,null,null,125001,null,null,null,125001,null,null,null,125001,null,null,null,7580,null,null,null,7580,null,null,null,7580,null,null,null,10345000,null,null,null,10345000,null,null,null,10345000,null,null,null];
  const methods=['number','parseInt10','checked'];
  const paint=()=>{
    const valid = /^#a([1-6])-([123])([1234])$/.exec(location.hash.toLowerCase());
    const [i,j,k]=valid?valid.slice(1).map(t=>Number(t)-1):[0,0,1];
    const cell=j*4+k, row=rows[12*i+cell];
    controls.value=String(i);
    cells.forEach((el,idx)=>{
      const other=rows[12*i+idx];
      el.setAttribute('aria-pressed',String(idx===cell));
      el.setAttribute('aria-label',other.digits+' / '+other.separator+' / '+other.input);
      el.textContent=other.input;
    });
    byId('literal').textContent=row.input;
    byId('tag').textContent=row.id+'  /  '+row.digits+'  /  '+row.separator;
    methods.forEach(key=>{
      const val = row[key],state=val===null?'reject':val===row.expected?'ok':'partial';
      byId(key).textContent=val===null?'NaN':String(val);
      const label=byId(key+'State');
      label.textContent=state==='ok'?choose('Exact','دقیق'):state==='reject'?choose('No number','بدون عدد'):choose('Truncated','ناقص');
      label.className=state;
    });
    const measured = recorded[12*i + cell];
    const pyLabel = byId('pythonState');
    if (pyLabel) {
      byId('python').textContent = measured === null ? 'ValueError' : String(measured);
      pyLabel.className = measured === null ? 'reject' : 'ok';
      pyLabel.textContent = measured === null ? choose('No number','بدون عدد') : choose('Exact','دقیق');
      const crossLink = byId('language');
      if (crossLink) crossLink.hash = '#'+row.id.toLowerCase();
    }
    byId('note').textContent=j?choose('Both JavaScript functions return NaN with these digits. The checked version maps the digit family before conversion.','هر دو تابع جاوااسکریپت برای این رقم‌ها NaN می‌دهند. روش بررسی قالب ابتدا رقم‌ها را به رقم لاتین تبدیل می‌کند.'):k?choose('parseInt stops at the first grouping mark. It returns '+row.parseInt10+' instead of '+row.expected+'.','تابع parseInt با دیدن اولین جداکننده متوقف می‌شود و به‌جای '+row.expected+' عدد '+row.parseInt10+' را برمی‌گرداند.'):choose('All four methods agree for ungrouped ASCII digits. Choose a separator or a different row.','هر چهار روش برای رقم لاتین بدون جداکننده یک نتیجه دارند. یک جداکننده یا ردیف دیگر را انتخاب کنید.');
    byId('permalink').href='#'+row.id.toLowerCase();
  };
  const change=idx=>{
    const next='#'+rows[12*Number(controls.value)+idx].id.toLowerCase();
    history.replaceState(null,'',next);
    paint();
  };
  cells.forEach((el,idx)=>el.addEventListener('click',()=>change(idx)));
  controls.addEventListener('change',()=>change(cells.findIndex(el=>el.getAttribute('aria-pressed')==='true')));
  const pyLink = byId('py-link');
  if (pyLink) pyLink.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const section = byId('python-comparison');
    section.focus({preventScroll:true});
    section.scrollIntoView({block:'start'});
  });
  const persianExample = byId('persian-example');
  if (persianExample) persianExample.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    controls.value = '0';
    change(4);
    cells[4].focus({preventScroll:true});
    byId('literal').closest('.panel').scrollIntoView({block:'start'});
  });
  window.addEventListener('hashchange',()=> {
    if (/^#a[1-6]-[123][1234]$/i.test(location.hash)) paint();
  });
  window.addEventListener('pageshow',paint);
  paint();
})();
