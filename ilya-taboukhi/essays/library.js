(() => {
  const field = document.getElementById('find');
  const sections = [...document.querySelectorAll('main section')];
  const fa = document.documentElement.lang === 'fa';
  const normalize = s => s.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s\u200c\u064b-\u065f]/g,'').replace(/[۰-۹]/g,n=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(n));
  const update = () => {
    let count = 0;
    const key = normalize(field.value);
    sections.forEach(section => {
      let total = 0;
      const topic = normalize(section.querySelector('h2').textContent);
      section.querySelectorAll('li').forEach(row => {
        const match = topic.includes(key) || normalize(row.querySelector('h3').textContent+' '+row.querySelector('p').textContent).includes(key);
        row.hidden = !match;
        if(match) total++;
      });
      section.hidden = !total;
      document.querySelector('.topic-links a[href="#'+section.id+'"]').hidden = !total;
      count += total;
    });
    document.getElementById('matches').textContent = fa ? (count ? count.toLocaleString('fa-IR')+' جستار' : 'جستاری پیدا نشد. واژهٔ دیگری را امتحان کنید.') : (count ? count + (count === 1 ? ' essay' : ' essays') : 'No matches. Try a different word.');
  };
  field.addEventListener('input',update);
  document.getElementById('tools').hidden = false;
  update();
})();