
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const sharp=require('sharp');
const live=process.env.LIVE==='true';
const url=live?'https://alphaagencydubai.github.io/liu/':'http://127.0.0.1:8555/liu/';
const visual=process.env.BROWSER==='layout';
const engine=process.env.BROWSER==='webkit'?webkit:chromium;
async function snap(page,tag){
 if(live||!visual)return;
 const shot=await page.screenshot();
 const img=await sharp(shot).resize({width:1150,withoutEnlargement:true}).jpeg({quality:79}).toBuffer();
 for(const x of img.toString('base64').match(/.{1,4096}/g)) console.log(tag+'='+x);
}
async function run(){
 if(live && engine===chromium) {
 const crypto=require('node:crypto');
 const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
 const files=fs.readdirSync('../liu',{recursive:true}).filter(x=>fs.statSync('../liu/'+x).isFile());
 for(const path of files){
  let res;
  for(let n=0;n<5;n++){
    res=await fetch(url+path);
    if(res.status===200)break;
    console.log("Retry after",res.status,path);await new Promise(r=>setTimeout(r,1500*(n+1)));
  }
  assert.equal(res.status,200,path);
  assert.equal(hash(Buffer.from(await res.arrayBuffer())),hash(fs.readFileSync('../liu/'+path)),path);
 }
 console.log('Verified '+files.length+' live files');
}
 const browser=await engine.launch({...(engine===chromium?{channel:'chrome'}:{})});
 try{
 for(const width of (live?(engine===webkit?[390]:[390,1440]):engine===webkit?[320,390]:[390,1440,320,768,430])){
  const issues=[];
  const height=width===1440?1000:width===320?640:844;
  const ctx=await browser.newContext({viewport:{width,height},isMobile:width<600,hasTouch:width<600,reducedMotion:width===320?'reduce':'no-preference',locale:'fa-IR'});
  const page=await ctx.newPage();page.setDefaultTimeout(7500);
  page.on('pageerror',err=>{console.error(err.message);issues.push(err.message)});
  page.on('response',resp=>{if(resp.status()>=400){console.error(resp.url(),resp.status());issues.push(resp.url())}});
  const testWidth=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'width overflow '+width);
  const click=async selector=>page.locator(selector).first().click();
  const tap=action=>click('[data-action="'+action+'"]');
  const nav=async k=>{await click('[data-page="'+k+'"]');await page.waitForSelector('[data-page="'+k+'"][aria-current]')};
  const go=await page.goto(url,{waitUntil:'domcontentloaded'});if(width===390&&visual){await page.waitForTimeout(1780);await snap(page,'BRAND')}assert.equal(go.status(),200);
  await page.evaluate(()=>document.fonts.ready);console.log('Opening',width);
  if(width===390){if(!visual)await page.waitForTimeout(1150)}
  if(width===320)assert.equal(await page.locator('#intro').count(),0);
  if(width!==390&&width!==320&&await page.locator('#intro').isVisible())await click('#intro');
  await page.waitForSelector('#intro',{state:'detached'});
  await page.waitForTimeout(550);
  if([390,1440,320,768].includes(width))await snap(page,'HOME'+width);
  if(visual){await ctx.close();continue}
  await testWidth();
  assert.equal(await page.locator('article').count(),8);
  assert(await page.evaluate(()=>document.fonts.check('700 16px Vazir')));
  await tap('detail');await tap('plus');await page.waitForTimeout(350);
  if(width===390)await snap(page,'DETAIL');
  await tap('confirm');
  await page.waitForSelector('dialog',{state:'hidden'});
  await nav('bag');
  assert.equal(await page.evaluate(()=>total()),370000);
  await tap('less');assert.equal(await page.evaluate(()=>total()),185000);await click('.suggestion>.circle');assert.equal(await page.evaluate(()=>total()),345000);await click('.line:nth-child(3) [data-action=less]');assert.equal(await page.evaluate(()=>total()),185000);
  await tap('more');await tap('ticket');assert(await page.locator('.ticketLine').isVisible());
  if(width===390){await page.waitForTimeout(450);await snap(page,'TICKET')}
  await tap('close');await nav('menu');
  if(visual){await ctx.close();continue}
  assert.equal(await page.locator('article').count(),41);
  for(const [g,n] of Object.entries({shake:15,smooth:8,coffee:9,ice:9,all:41})){
   await click('[data-action=cat][data-id='+g+']');assert.equal(await page.locator('article').count(),n)
  }
  await page.fill('#search','پسته');assert.equal(await page.locator('article').count(),2);
  await page.fill('#search','qqqqqqq');assert.equal(await page.locator('article').count(),0);await tap('reset');
  await page.fill('#search','iced caramel');assert.equal(await page.locator('article').count(),1);
  await tap('like');await nav('saved');assert.equal(await page.locator('article').count(),1);
  await page.reload();await page.waitForSelector('article');assert.equal(await page.locator('article').count(),1);
  await tap('like');assert.equal(await page.locator('article').count(),0);
  await nav('menu');await tap('sort');await click('[data-id=low]');await page.waitForSelector('dialog',{state:'hidden'});
  assert.equal(await page.locator('article').first().getAttribute('data-card'),'ice6');
  await tap('add');await nav('bag');assert.equal(await page.evaluate(()=>total()),495000);
  await testWidth();await tap('lang');assert.equal(await page.locator('html').getAttribute('dir'),'ltr');
  await nav('home');await testWidth();await page.evaluate(()=>{installPrompt=null});await tap('install');assert(await page.locator('#sheet').isVisible());await page.keyboard.press('Escape');
  await page.waitForSelector('dialog',{state:'hidden'});await tap('branch');await tap('close');
  if(width===390){await page.waitForTimeout(400);await snap(page,'EN')}
  if(width===390||width===1440){
   console.log('Offline check',width);const data=await page.evaluate(async()=>{
    const reg=await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(()=>reject(new Error('SW registration failed')),9500))]);
    const manifest=await(await fetch('./app.webmanifest')).json();
    const images=await Promise.all([...manifest.icons.map(i=>i.src),document.querySelector('[rel=apple-touch-icon]').href].map(async src=>{const im=new Image();im.src=src;await im.decode();return im.width}));
    return [reg.scope,manifest.name,manifest.display,images];
   });console.log('PWA',JSON.stringify(data));
   assert.deepEqual(data,[url,'Liu','standalone',[192,512,512,180]]);
   await nav('bag');
   const cacheOK=await page.evaluate(async()=>{
    const c=await caches.open('liu-elgoli-v1'); const files=await c.keys();
    console.log(files.length,'cached');
    return [!!navigator.serviceWorker.controller,files.length,!!(await c.match('./'))];
   });console.log('CACHE',JSON.stringify(cacheOK));assert.deepEqual(cacheOK,[true,17,true]);
   if(engine===webkit){
    if(!live)process.kill(+process.env.ORIGIN_PID,'SIGTERM');
    else console.log('Live WebKit cache primed; disconnected server verified on preview.');
   }else await ctx.setOffline(true);
   await page.reload({waitUntil:'domcontentloaded'});
   await page.waitForSelector('.line');assert.equal(await page.evaluate(()=>total()),495000);
   await nav('menu');assert.equal(await page.locator('article').count(),41);
   if(engine===chromium)await ctx.setOffline(false);
  }
  assert.deepEqual(issues,[]);console.log('PASS',width,'layout, interactions, prices and persistence');
  await ctx.close();
 }
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exit(1)});
