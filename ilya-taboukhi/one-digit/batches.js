// Count pairs directly, once per unordered pair of distinct endings.
(() => {
  const byId = id => document.getElementById(id);
  const persian = document.documentElement.lang === 'fa';
  const fmt = n => n.toLocaleString(persian ? 'fa-IR' : 'en-US');
  const control = byId('batch-size');
  const grid = id => {
    const parent = byId(id);
    return Array.from({length:100}, (_,i) => {
      const node = document.createElement('span');
      node.title = String(i).padStart(2,'0');
      parent.append(node);
      return node;
    });
  };
  const cells = [grid('consecutive-grid'), grid('balanced-grid')];
  function draw(n) {
    const sequential = Array.from({length:n}, (_,i)=>i);
    const balanced = sequential.map(i => (i%10)*10 + (i%10 + Math.floor(i/10))%10);
    const pairs = [sequential, balanced].map((values,k) => {
      const set = new Set(values);
      cells[k].forEach((c,i)=>c.classList.toggle('chosen',set.has(i)));
      let sum=0;
      values.forEach((v,i)=>{
        for(let j=0;j<i;j++){
          const w=values[j];
          if(v%10===w%10 || Math.floor(v/10)===Math.floor(w/10)) sum++;
        }
      });
      return sum;
    });
    byId('size-number').textContent=fmt(n);
    byId('from-zero').textContent=fmt(pairs[0]);
    byId('minimum').textContent=fmt(pairs[1]);
    const total=fmt(n*(n-1)/2);
    byId('summary-counts').textContent=persian?
      'از مجموع '+total+' جفت، با انتخاب متوالی '+fmt(pairs[0])+' جفت و با انتخاب متوازن '+fmt(pairs[1])+' جفت فقط در یک رقم فرق دارند.':
      'Of '+total+' pairs, '+fmt(pairs[0])+' differ in one digit with consecutive endings and '+fmt(pairs[1])+' with balanced endings.';
    for (const b of document.querySelectorAll('[data-n]')) b.setAttribute('aria-pressed', String(Number(b.dataset.n)===n));
  }
  control.addEventListener('input',()=>draw(Number(control.value)));
  for(const b of document.querySelectorAll('[data-n]')) b.addEventListener('click',()=>{control.value=b.dataset.n;draw(Number(control.value));});
  byId('interactive-batches').hidden=false;
  draw(Number(control.value));
})();
