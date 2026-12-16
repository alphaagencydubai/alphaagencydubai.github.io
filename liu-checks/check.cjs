const sharp=require('sharp');
(async()=>{
 for (const n of [180,192,512]){
  const buf=await sharp('../liu/assets/liu.svg').resize(n,n).png({palette:true}).toBuffer()
  for (const x of buf.toString('base64').match(/.{1,4096}/g)) console.log('ICON'+n+'='+x);
 }
})()