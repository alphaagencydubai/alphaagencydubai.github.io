// Source: blurstation.ir, menu dated 20 Bahman 1404. Prices in thousands of tomans.
// Options carry absolute prices. Names in both scripts are indexed together.
const sections = [
 ['iced','Iced coffee','آیس کافی',[
  ['dent','Blur Dent','بلار دنت',199,'Iced latte, caramel sauce and caramel dessert','لاته، یخ، سس کارامل و دسر کارامل'],
  ['boba','Blur Boba','بلار بوبا',189,'Iced latte, caramel sauce and chocolate boba','لاته، یخ، سس کارامل و بوبای شکلاتی'],
  ['gelato','Blur Gelato','بلار جلاتو',189,'Vanilla ice cream, espresso and pistachio','بستنی وانیلی، اسپرسو و پسته'],
  ['berry','Blur Berry','بلار بری',189,'Strawberry, latte and ice','توت‌فرنگی، لاته و یخ'],
  ['panna','Blur Panna','بلار پانا',189,'Iced latte with sweet cream','لاته، خامه شیرین و یخ']]],
 ['coffee','Black coffee','قهوه سیاه',[
  ['espresso','Espresso','اسپرسو',129,'Choose your beans','انتخاب دانه',[['30% Arabica blend','ترکیبی ۳۰٪ عربیکا',129],['Premium Arabica','۱۰۰٪ عربیکا پرمیوم',149],['Specialty Arabica','۱۰۰٪ عربیکا تخصصی',189]]],
  ['americano','Americano','آمریکانو',129,'Choose your beans','انتخاب دانه',[['Blend','ترکیبی',129],['Premium','پرمیوم',149],['Specialty','تخصصی',189]]],
  ['black','Black Coffee','بلک کافی',169,'Premium machine brew','دمی ماشینی پرمیوم'],
  ['v60','V60','وی شصت',199,'Specialty pour-over','دمی چکه‌ای تخصصی'],
  ['turkish','Turkish Coffee','قهوه ترک',149,'Choose a spice','انتخاب ادویه',[['Saffron','زعفران'],['Cardamom','هل'],['Cinnamon','دارچین']]]]],
 ['latte','Latte','لاته',[
  ['dairy','Caffè Latte','لاته لبنی',149,'Choose your milk','انتخاب شیر',[['Whole milk','پرچرب'],['Low-fat','کم‌چرب'],['Lactose-free','بدون لاکتوز']]],
  ['plant','Plant Milk Latte','لاته گیاهی',169,'Choose your milk','انتخاب شیر',[['Hazelnut','فندق'],['Almond','بادام'],['Coconut','نارگیل']]],
  ['cortado','Cortado','کورتادو',139,'Choose your beans','انتخاب دانه',[['Blend','ترکیبی',139],['Arabica','عربیکا',149]]],
  ['salted','Salted Caramel Latte','لاته کارامل نمکی',169,'Milk, espresso and salted caramel','شیر، اسپرسو و کارامل نمکی'],
  ['bisconut','Bisconut Latte','لاته بیسکونات',179,'Espresso, milk, biscuit butter and almond','اسپرسو، شیر، کره بیسکویت و بادام'],
  ['irish','Irish Cream Latte','لاته آیریش کرم',179,'Espresso, milk and sweet cream','اسپرسو، شیر و خامه شیرین'],
  ['coconut','Coconut Latte','لاته کوکونات',179,'Espresso, milk and coconut purée','اسپرسو، شیر و پوره نارگیل']]],
 ['matcha','Matcha','ماچا',[
  ['matcha','Vanilla Matcha','ماچالاته وانیل',179],['lavender','Lavender Matcha','ماچالاته لوندر',179],['cocomatcha','Coconut Matcha','ماچالاته نارگیل',179],['lotusmatcha','Lotus Matcha','ماچالاته لوتوس',189],['mango','Mango Matcha','ماچالاته انبه',189],['berrymatcha','Berry Matcha','ماچالاته بری',189],['dirty','Espresso Matcha','ماچالاته اسپرسو',199]]],
 ['bakery','Bakery','بیکری',[
  ['nutella','Nutella Croissant','کروسان نوتلا',189],['lotus','Lotus Croissant','کروسان لوتوس',189],['roll','Cinnamon Roll','رول دارچین',129],['suisse','Pain Suisse','پن سویس',129]]],
 ['cold','Cold brew','کلدبرو',[
  ['coldbrew','Cold Brew','کلدبرو',159,'Specialty coffee of the day','با قهوه تخصصی روز'],
  ['cbtonic','Cold Brew Tonic','کلدبرو تونیک',199,'Choose your fruit','انتخاب میوه',[['Orange','پرتقال'],['Lemon','لیمو'],['Mango','انبه'],['Pineapple','آناناس']]]]],
 ['mocha','Mocha','موکا',[
  ['kinder','Kinder Mocha','موکا کیندر',189],['snickers','Snickers Mocha','موکا اسنیکرز',189],['nesquik','Nesquik Mocha','موکا نسکوییک',189],['kitkat','KitKat Mocha','موکا کیت کت',189],['oreo','Oreo Mocha','موکا اورئو',189],['double','Double Chocolate Mocha','موکا دبل چاکلت',189],['nutmocha','Nutella Mocha','موکا نوتلا',189]]],
 ['hot','Hot mixes','ترکیبی داغ',[
  ['masala','Walnut Masala','ماسالا گردویی',179],['salep','Cinnamon Salep','هات ثعلب دارچین',179],['tealatte','Hazelnut Tea Latte','تی لاته فندقی',179],['bisco','Hot Bisco Lotus','هات بیسکولوتوس',189],['sohan','Saffron Sohan','هات سوهان زعفران',189],['pistachio','Saffron Pistachio','هات پسته زعفران',189],['taro','Taro Latte','تارولاته',179]]],
 ['chocolate','Chocolate','شکلات',[
  ['milky','Milk Chocolate','میلکی چاکلت',139],['dblchoco','Double Chocolate','دبل چاکلت',149],['coco','Coco Chocolate','کوکوچاکلت',169],['cherry','Cherry Chocolate','چری چاکلت',169],['mangochoc','Mango Chocolate','مانگو چاکلت',169],['berrychoc','Berry Chocolate','بری چاکلت',169],['nutchoc','Nutella Chocolate','نوتلا چاکلت',179]]],
 ['tea','Tea & herbal','چای و دمنوش',[
  ['blacktea','Black Tea','چای سیاه',89],['peach','Peach Black','چای پیچ بلک',99],['dream','Lavender Dream','چای لوندر دریم',99],['sunset','Victoria Sunset','چای ویکتوریا سانست',99],['apple','Apple Paradise','چای اپل پارادایز',99],['mint','Moroccan Mint','چای نعنا مراکشی',99],['jasmine','Royal Jasmine','چای رویال جاسمین',99],['queen','Queen Berry','چای کویین بری',99],['rose','Pink Rose','چای پینک رز',99]]],
 ['smoothie','Smoothies','اسموتی',[
  ['tropica','Tropica','تروپیکا',199,'Mango, pineapple and passion fruit','انبه، آناناس و پشن فروت'],
  ['margarita','Margarita','مارگاریتا',169,'Lime, pennyroyal and white mint','لیمو، پونه و نعنای سفید'],
  ['cocoberry','Coco Berry','کوکوبری',189,'Strawberry and coconut','توت‌فرنگی و نارگیل'],
  ['cherryberry','Cherry Berry','چری بری',189,'Sour cherry, strawberry and salt','آلبالو، توت‌فرنگی و نمک'],
  ['cocochano','Cocochano','کوکوچانو',199,'Matcha, coconut milk and coconut purée','ماچا، شیر و پوره نارگیل'],
  ['velvet','Taro Velvet','تارو ولوت',199,'Milk, taro and chia','شیر، تارو و چیا']]],
 ['punch','Fruit punch','پانچ میوه',[
  ['strawberry','Orange & Strawberry','پرتقال و توت‌فرنگی',199],['lemon','Orange & Lemon','پرتقال و لیمو',179],['mangopunch','Orange & Mango','پرتقال و انبه',199],['mintpunch','Orange & Mint','پرتقال و نعنا',179],['cocopunch','Orange & Coconut','پرتقال و نارگیل',179]]],
 ['shake','Milkshakes','میلک شیک',[
  ['crunch','Crunchy Almond Butter','کره بادام کرانچی',259],['nutshake','Nutella Chocolate','شکلات نوتلا',279],['lotusshake','Lotus Biscuit','بیسکویت لوتوس',279],['oreoshake','Oreo Biscuit','بیسکویت اورئو',279],['cocoshake','Coconut Chocolate','شکلات نارگیلی',269],['whey','Chocolate Whey','پروتئین وی شکلاتی',339],['gainer','Banana Almond Gainer','گینر موز بادام',339]]],
 ['tonic','Tonics','تونیک',[
  ['lemontonic','Lemon Tonic','لمون تونیک',159,'Lemon, salt, soda and ice','لیموترش، نمک، سودا و یخ'],['ginger','Ginger Tonic','جینجر تونیک',159,'Lemon, ginger, soda and ice','لیموترش، زنجبیل، سودا و یخ'],['mangotonic','Mango Tonic','مانگو تونیک',169,'Mango purée, soda and ice','پوره انبه، سودا و یخ'],['tamarind','Tamarind Tonic','تامبر تونیک',169,'Tamarind purée, soda and ice','پوره تمرهندی، سودا و یخ']]],
 ['waffle','Waffles','وافل',[
  ['jam','Butter & Jam Waffle','وافل کره مربا',189,'Butter and house-made sour cherry jam','کره و مربای آلبالوی خانگی'],['banana','Peanut Butter Waffle','وافل کره بادام موز',199,'Banana and peanut butter','موز و کره بادام زمینی'],['straw','Strawberry Waffle','وافل شکلات توت‌فرنگی',199,'Strawberries and hazelnut chocolate','توت‌فرنگی و شکلات فندقی']]],
 ['sandwich','Sandwiches','ساندویچ',[
  ['cheese','Willi Cheese & Basil','پنیر ویلی و ریحان',209],['turkey','Turkey & Pesto','بوقلمون و پستو',229],['bacon','Bacon & Pesto','بیکن و پستو',249]]],
 ['dessert','Cakes & desserts','دسر و کیک',[
  ['tiramisu','Tiramisu','دسر تیرامیسو',219],['cheesecake','Lotus Cheesecake','دسر چیزکیک لوتوس',189],['fraisier','Fraisier','دسر فریزیه',199],['caramel','Caramel Dessert','دسر کارامل',219],['hazelnut','Hazelnut Dessert','دسر فندقی',219],['dubai','Dubai Chocolate','دسر دبی چاکلت',199],['tres','Tres Leches','کیک سه شیر',169],['walnut','Walnut Cake','کیک گردو',159],['raisin','Vanilla & Raisin Cake','کیک کشمش و وانیل',159],['cookie','Cookie','کوکی',99,'Choose a flavor','انتخاب طعم',[['Chocolate','شکلات'],['Raisin','کشمش'],['Walnut','گردو']]]]]
];
const items = new Map(sections.flatMap(([group,en,fa,rows])=>rows.map(([id,name,local,price,details='',desc='',variants=[]])=>[id,{id,group,en,fa,name,local,price,details,desc,variants}])));
const picks=['dent','matcha','nutella','tropica'];
