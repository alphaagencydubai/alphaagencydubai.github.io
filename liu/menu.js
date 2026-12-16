// El Goli • latest supplied menu story. Prices shown in thousands of tomans.
const groups = {
  coffee: ['قهوه سرد','Iced coffee',[
    ['آیس لاته تایلندی','Thai iced latte',210],
    ['کوک اسپرسو','Coke espresso',165],
    ['انرژی پلاس','Energy Plus',185],
    ['آیس لاته','Iced latte',160],
    ['آیس کارامل','Iced caramel',185],
    ['آیس وانیل','Iced vanilla',185],
    ['آیس موکا','Iced mocha',195],
    ['فراپاچینو شکلات','Chocolate frappuccino',210],
    ['آیس چاکلت','Iced chocolate',190]
  ]],
  shake: ['میلک‌شیک','Shakes',[
    ['شیک نوتلا','Nutella shake',240],
    ['شیک انار طالبی','Pomegranate & melon shake',225],
    ['شیک بلوبری','Blueberry shake',230],
    ['شیک کره بادام‌زمینی','Peanut butter shake',240],
    ['شیک موز شکلات','Banana chocolate shake',250],
    ['شیک قهوه','Coffee shake',225],
    ['شیک شاه‌توت فرنگی','Mulberry & strawberry shake',230],
    ['شیک موز نوتلا','Banana Nutella shake',255],
    ['شیک شکلات','Chocolate shake',210],
    ['شیک مخصوص','Special shake',260],
    ['شیک ام‌اندام','M&M shake',225],
    ['شیک ترش','Sour shake',225],
    ['شیک زعفرانی مغزدار','Saffron & nut shake',260],
    ['شیک پسته','Pistachio shake',265],
    ['شیک توت‌فرنگی','Strawberry shake',225]
  ]],
  smooth: ['اسموتی','Smoothies',[
    ['انبه موز','Mango & banana',180],
    ['موز توت‌فرنگی','Strawberry & banana',180],
    ['بلو میکس','Blue mix',165],
    ['سه میوه','Three fruits',165],
    ['میوه‌های قرمز','Red berries',185],
    ['آناناس هلو','Pineapple & peach',180],
    ['سیب رز','Apple & rose',150],
    ['لیمو فرش','Fresh lemon',180]
  ]],
  ice: ['بستنی','Ice cream',[
    ['کیک بستنی','Ice cream cake',160],
    ['فروت آیس کریم','Fruit ice cream',185],
    ['بمب شکلاتی','Chocolate bomb',195],
    ['زعفرانی مخصوص','Special saffron',185],
    ['اسکوپی مغزدار','Mixed nut scoop',190],
    ['ترش لواشکی','Sour fruit leather',150],
    ['اسکوپی وانیلی','Vanilla scoop',125],
    ['پسته‌ای مغزدار','Pistachio crunch',190],
    ['اسکوپی شکلاتی','Chocolate scoop',145]
  ]]
};
const products = Object.entries(groups).flatMap(([group,[,,items]]) =>
  items.map(([fa,en,price],index)=>({id:group+index,group,index,fa,en,price:price*1000})));
const find = id => products.find(p=>p.id===id);
const picks = ['coffee3','shake13','smooth4','ice2','shake0','smooth2','coffee7','ice7'].map(find);

