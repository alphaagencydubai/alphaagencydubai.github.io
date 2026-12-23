// The reference strings were recorded by format.swift and compare.mjs.
(() => {
'use strict'
const samples = [["fa-IR","۱۲٬۳۴۵٬۶۷۸","۱۲٬۳۴۵٬۶۷۸"],["ar-AE","12,345,678","12,345,678"],["ar-SA","١٢٬٣٤٥٬٦٧٨","١٢٬٣٤٥٬٦٧٨"],["ar-EG","١٢٬٣٤٥٬٦٧٨","١٢٬٣٤٥٬٦٧٨"],["ur-PK","12,345,678","1,23,45,678"],["tr-TR","12.345.678","12.345.678"],["it-IT","12.345.678","12.345.678"],["de-CH","12'345'678","12’345’678"],["en-CA","12,345,678","12,345,678"],["fr-CA","12 345 678","12 345 678"],["fr-FR","12 345 678","12 345 678"],["en-IN","1,23,45,678","1,23,45,678"],["bn-BD","১,২৩,৪৫,৬৭৮","1,23,45,678"],["en-GB","12,345,678","12,345,678"],["en-US","12,345,678","12,345,678"],["ja-JP","12,345,678","12,345,678"]]
const find = id => document.getElementById(id)
const choose = (en,fa) => document.documentElement.lang==='fa' ? fa : en
const key = find('locale')
function draw(){
 const [tag,n,m] = samples.find(d=>d[0]===key.value) || samples[0]
 find('node-value').textContent = n
 find('mac-value').textContent = m
 for (const [id,str] of [['node',n],['mac',m]]) {
  find(id+'-parse').textContent=String(parseInt(str,10))
  const sep=Array.from(str).find(c=>!/[0-9۰-۹٠-٩০-৯]/u.test(c))
  find(id+'-code').textContent=sep?'U+'+sep.codePointAt(0).toString(16).toUpperCase().padStart(4,'0'):'—'
 }
 const detail = tag==='ur-PK'?choose('The first group contains two digits in Node and one on the Mac. Reading only that group yields 12 or 1.','گروه اول در خروجی نود دو رقم و در خروجی مک یک رقم دارد. با خواندن همان گروه، یک‌بار ۱۲ و یک‌بار ۱ به دست می‌آید.'):
 tag==='de-CH'?choose('Look closely at the apostrophes. The straight mark and the curved one occupy different Unicode positions.','دو علامت بین رقم‌ها را ببینید. یکی صاف و دیگری خمیده است و هر کدام کد متفاوتی دارد.'):
 tag==='bn-BD'?choose('The grouping is the same. Node uses Bengali digits here and the Mac uses Latin digits.','گروه‌بندی یکسان است. نود رقم‌های بنگالی و مک رقم‌های لاتین نشان داده است.'):
 tag==='fa-IR'?choose('Both systems use Persian digits. JavaScript parseInt does not recognise the first digit and returns NaN.','هر دو خروجی با رقم فارسی شروع می‌شوند. تابع parseInt جاوااسکریپت اولین رقم را نمی‌خواند و NaN می‌دهد.'):
 tag==='fr-CA'||tag==='fr-FR'?choose('Switch between French in Canada and France. The two spaces look similar but have different Unicode values.','بین فرانسوی کانادا و فرانسه جابه‌جا شوید. دو فاصله شبیه هم‌اند ولی کدشان متفاوت است.'):
 choose('Both formatters produced the same text. Try reading the unformatted integer as a control.','هر دو روش یک متن یکسان ساختند. برای مقایسه، عدد خام را بدون جداکننده بخوانید.')
 find('detail').textContent=detail
 find('sampleLink').hash=tag
 find('lang').hash=tag
 try{
  if(!Intl.NumberFormat.supportedLocalesOf([tag]).length)throw Error('unsupported')
  const fmt=new Intl.NumberFormat(tag,{style:'decimal',useGrouping:true,maximumFractionDigits:0})
  const s=fmt.format(12345678)
  find('live').textContent=s
  find('match').textContent=s===n && s===m?choose('Matches both','همانند هر دو'):s===n?choose('Matches Node','همانند نود'):s===m?choose('Matches macOS','همانند مک'):choose('A different rendering','نمایش متفاوت')
 }catch(e){find('live').textContent='—'; find('match').textContent=choose('Unavailable in this browser','در این مرورگر در دسترس نیست')}
}
function start(){
 const tag=location.hash.slice(1)
 if(samples.some(r=>r[0]===tag))key.value=tag
 draw()
}
key.addEventListener('change',()=>{history.replaceState(null,'','#'+key.value);draw()})
window.addEventListener('hashchange',start)
start()
})()
