'use strict'
const byId=id=>document.getElementById(id)
const fa=document.documentElement.lang==='fa'
const label=(en,ir)=>fa?ir:en
const loc=byId('locale'), source=byId('source')
const frozen=JSON.parse(byId('samples').textContent)
function render(){
  const tag=loc.value
  const browser=source.value==='local'
  for(const style of ['standard','accounting']){
    let s=frozen[tag][style]
    if(browser){
      try{
        if(!Intl.NumberFormat.supportedLocalesOf([tag]).length) throw new Error()
        s=new Intl.NumberFormat(tag,{style:'currency',currency:'IRR',currencySign:style}).format(-2000037)
      }catch{
        byId(style).textContent=label('Unsupported locale','این زبان پشتیبانی نمی‌شود')
        byId(style+'Result').textContent=byId(style+'Points').textContent=''
        continue
      }
    }
    byId(style).textContent=s
    const hit=s.includes('-'), badge=byId(style+'Result')
    badge.dataset.miss=String(!hit)
    badge.textContent=hit?label('Found the hyphen','خط تیره پیدا شد'):s.includes('−')?label('Missed · Unicode minus (U+2212)','پیدا نشد · علامت منفی یونیکد (U+2212)'):s.includes('(')&&s.includes(')')?label('Missed · parentheses','پیدا نشد · پرانتز'):label('Missed · no ASCII hyphen','خط تیرهٔ ساده پیدا نشد')
    byId(style+'Points').textContent=Array.from(s,c=>'U+'+c.codePointAt(0).toString(16).toUpperCase().padStart(4,'0')).join(' ')
  }
  const fragment='#'+tag+(browser?'~local':'')
  byId('share').href=fragment
  byId('translation').href=(fa?'./':'fa.html')+fragment
}
function readHash(){
  const match=/^#([a-z]{2}-[A-Z]{2})(~local)?$/.exec(location.hash)
  if(match && Object.prototype.hasOwnProperty.call(frozen,match[1])){
    loc.value=match[1]
    source.value=match[2]?'local':'recorded'
  }else if(!location.hash){
    loc.value='fa-IR'
    source.value='recorded'
  }
  render()
}
function updateChoice(){
  render()
  history.replaceState(null,'',byId('share').getAttribute('href'))
}
loc.addEventListener('change',updateChoice)
source.addEventListener('change',updateChoice)
window.addEventListener('hashchange',readHash)
readHash()
