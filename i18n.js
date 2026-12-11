// عربي / English: النصوص هنا، والاختيار بيتحفظ في المتصفح.
const cdLbl=(l,d)=>{try{const c=JSON.parse(localStorage.getItem("hw_countdown"));const v=c&&c[l]&&String(c[l]).trim();return v?v.replace(/[&<>]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[m])):d}catch{return d}};
const I18N={
 ar:{
  title:"Sarah New Fashion | ملابس بيتي حريمي",
  cd:()=>cdLbl("ar","عرض الشتا ينتهي بعد"),
  notice:"نموذج مبدئي للتصميم: المنتجات والأسعار مؤقتة",
  nCats:"التصنيفات",nShop:"المنتجات",nHow:"طريقة الطلب",nAdmin:"لوحة التحكم",
  heroSmall:"ملابس بيتي حريمي",heroH:"دفا البيت<br>يبدأ من هدومك",
  heroP:"بيجامات وقمصان نوم وأرواب بخامات ناعمة، مصممة عشان تحسّي بالراحة والدفا كل يوم.",
  heroBtn:"تسوّقي دلوقتي",heroBtn2:"طريقة الطلب",heroAlt:"سيدة بملابس بيتي مريحة على السرير",
  p1h:"خامات ناعمة",p1p:"قطن وستان لطيف على الجلد",p2h:"مقاسات متنوعة",p2p:"من S لحد XXL",
  p3h:"توصيل لكل مصر",p3p:"لكل المحافظات",p4h:"اطلبي بسهولة",p4p:"الطلب يوصلنا على واتساب",
  catsT:"تسوّقي حسب التصنيف",shopT:"المنتجات",shopP:"منتجات تجريبية لحد ما الكولكشن الجديد يوصل",
  howT:"طريقة الطلب",s1h:"اختاري",s1p:"ضيفي اللي عجبك للسلة.",s2h:"اكتبي بياناتك",s2p:"الاسم والعنوان، والطلب يتجهز لك جاهز للإرسال.",
  s3h:"ابعتيه على واتساب",s3p:"نأكد معاكي ونوصّلك لحد باب البيت.",
  foot:"Sarah New Fashion · ملابس بيتي حريمي · نموذج مبدئي",footAdmin:"لوحة التحكم (تجريبية)",photos:"الصور من Pexels (رخصة استخدام مجاني)",
  cart:"سلتك",close:"إغلاق",name:"الاسم",addr:"العنوان بالتفصيل",total:"الإجمالي",send:"ابعتي الطلب على واتساب",
  wish:"المفضلة",wishMore:"كملي تسوّق",tHome:"الرئيسية",tShop:"المنتجات",tWish:"المفضلة",tCart:"السلة",tStyle:"الستايل",nav:"التنقل",
  saved:n=>n+" منتج محفوظ",off:"خصم {p}%",left:"باقي {n}",
  addFav:"أضيفي للمفضلة",addCart:"أضيفي للسلة",na:"غير متاح",all:"عرض الكل",less:"عرض أقل",best:"الأكثر مبيعاً",allProds:"كل المنتجات",filterAll:"الكل",
  toCart:"للسلة",del:"حذف",wishEmpty:"لسه ما حفظتيش حاجة. دوسي على القلب في أي منتج.",cartEmpty:"السلة فاضية",
  fill:"اكتبي الاسم والعنوان وضيفي منتج للسلة",
  demoOrder:"نموذج مبدئي: الطلب اتسجل في لوحة التحكم، وهنا كان هيتبعت على واتساب المحل.",
  msgNew:"طلب جديد",msgName:"الاسم",msgAddr:"العنوان",msgTotal:"الإجمالي",cur:"ج.م",
  subtotal:"المجموع",ship:"الشحن",free:"مجاني",freeHint:"باقي {x} على الشحن المجاني",
  pay:"طريقة الدفع",payCod:"الدفع عند الاستلام",payInsta:"إنستاباي",
  instaHow:"حوّلي المبلغ على إنستاباي رقم <b dir=\"ltr\">{ip}</b>، وبعدين ابعتي سكرين التحويل على واتساب رقم <b dir=\"ltr\">{wa}</b>.",
  instaHowPlain:"حوّلي المبلغ على إنستاباي رقم {ip} وابعتي سكرين التحويل على واتساب رقم {wa}",
  notSet:"(يتحدد من الإعدادات)",msgPay:"طريقة الدفع",msgShot:"هبعت سكرين التحويل هنا.",
  panel:"الستايل والألوان",fab:"الستايل والألوان",styles:"الستايل",colors:"الألوان",
  devNote:"ده جزء من البرمجة بس: مفتاح تجريبي عشان نجرّب ونختار الشكل. الموقع النهائي هيبقى بستايل ولون واحد متثبتين، والعميلة مش هتشوف الزرار ده.",
  devTag:"للتجربة فقط",langBtn:"EN",langAria:"English",wa:"تواصلي معنا على واتساب (يفتح في نافذة جديدة)",waMsg:"أهلاً، عندي سؤال عن المنتجات",
  st:{soft:["ناعم","دائري وهادي"],editorial:["مجلة","خطوط رفيعة وزوايا حادة"],bold:["جريء","حدود سميكة وظل"],glass:["زجاجي","شفاف وضبابي"],minimal:["بسيط","مساحات واسعة"]},
  th:{peach:["خوخي حيوي","الأساسي"],light:["خوخي فاتح","أفتح"],deep:["خوخي غامق","أعمق"],coral:["مرجاني","أحمر أكتر"],terracotta:["تيراكوتا","ترابي"],apricot:["مشمشي","أصفر أكتر"],salmon:["سلمون","وردي أكتر"]},
  prod:{},cat:{}
 },
 en:{
  title:"Sarah New Fashion | Women's Homewear",
  cd:()=>cdLbl("en","Winter sale ends in"),
  notice:"Design draft: products and prices are placeholders",
  nCats:"Categories",nShop:"Products",nHow:"How to order",nAdmin:"Admin",
  heroSmall:"Women's homewear",heroH:"Home comfort<br>starts with what you wear",
  heroP:"Pajamas, nightgowns and robes in soft fabrics, made to feel warm and relaxed every day.",
  heroBtn:"Shop now",heroBtn2:"How to order",heroAlt:"Woman in cozy homewear sitting on a bed",
  p1h:"Soft fabrics",p1p:"Gentle cotton and satin",p2h:"Many sizes",p2p:"S to XXL",
  p3h:"Delivery across Egypt",p3p:"All governorates",p4h:"Easy ordering",p4p:"Orders reach us on WhatsApp",
  catsT:"Shop by category",shopT:"Products",shopP:"Sample products until the new collection arrives",
  howT:"How to order",s1h:"Choose",s1p:"Add what you like to the cart.",s2h:"Enter your details",s2p:"Name and address. Your order is prepared, ready to send.",
  s3h:"Send on WhatsApp",s3p:"We confirm with you and deliver to your door.",
  foot:"Sarah New Fashion · Women's homewear · design draft",footAdmin:"Admin (demo)",photos:"Photos from Pexels (free-to-use license)",
  cart:"Your cart",close:"Close",name:"Name",addr:"Full address",total:"Total",send:"Send order on WhatsApp",
  wish:"Wishlist",wishMore:"Keep shopping",tHome:"Home",tShop:"Shop",tWish:"Saved",tCart:"Cart",tStyle:"Style",nav:"Navigation",
  saved:n=>n+(n==1?" saved item":" saved items"),off:"{p}% off",left:"{n} left",
  addFav:"Save to wishlist",addCart:"Add to cart",na:"Unavailable",all:"View all",less:"Show less",best:"Best sellers",allProds:"All products",filterAll:"All",
  toCart:"Add",del:"Remove",wishEmpty:"Nothing saved yet. Tap the heart on any product.",cartEmpty:"Your cart is empty",
  fill:"Enter your name and address and add a product to the cart",
  demoOrder:"Draft only: the order was saved in the admin panel. It would be sent to the shop's WhatsApp here.",
  msgNew:"New order",msgName:"Name",msgAddr:"Address",msgTotal:"Total",cur:"EGP",
  subtotal:"Subtotal",ship:"Shipping",free:"Free",freeHint:"{x} more for free shipping",
  pay:"Payment method",payCod:"Cash on delivery",payInsta:"InstaPay",
  instaHow:"Transfer the amount by InstaPay to <b dir=\"ltr\">{ip}</b>, then send the transfer screenshot on WhatsApp to <b dir=\"ltr\">{wa}</b>.",
  instaHowPlain:"Transfer the amount by InstaPay to {ip} and send the screenshot on WhatsApp to {wa}",
  notSet:"(set in Settings)",msgPay:"Payment",msgShot:"I will send the transfer screenshot here.",
  panel:"Style and colors",fab:"Style and colors",styles:"Style",colors:"Colors",
  devNote:"This is a developer tool only: a demo switch for trying looks and choosing one. The final site will ship with one fixed style and color, and customers will not see this button.",
  devTag:"Preview only",langBtn:"عربي",langAria:"عربي",wa:"Chat with us on WhatsApp (opens in a new tab)",waMsg:"Hi, I have a question about your products.",
  st:{soft:["Soft","Round and calm"],editorial:["Editorial","Thin lines, sharp corners"],bold:["Bold","Thick borders and shadow"],glass:["Glass","Translucent and blurred"],minimal:["Minimal","Lots of space"]},
  th:{peach:["Vivid peach","Main"],light:["Light peach","Lighter"],deep:["Deep peach","Deeper"],coral:["Coral","More red"],terracotta:["Terracotta","Earthy"],apricot:["Apricot","More yellow"],salmon:["Salmon","Pinker"]},
  prod:{1:"Plain cotton pajamas",2:"Satin pajamas",3:"Soft bathrobe",4:"Cotton nightgown",5:"Fleece homewear set",6:"Light robe",7:"Lace nightgown",8:"Homewear shorts set"},
  cat:{"بيجامات":"Pajamas","قمصان نوم":"Nightgowns","أرواب":"Robes","هوم وير":"Homewear"}
 }
};
// نصوص الموقع القادمة من لوحة التحكم (تُحفظ في hw_texts): تتغلب على القيم الافتراضية هنا.
try{const tx=JSON.parse(localStorage.getItem("hw_texts")||"null");if(tx)for(const l of ["ar","en"])if(tx[l])for(const[k,v]of Object.entries(tx[l]))if(typeof v==="string"&&k in I18N[l])I18N[l][k]=v}catch{}
// قوالب فيها {n} أو {p} أو {x} أو {ip} أو {wa}
const fmt=(s,o)=>String(s==null?"":s).replace(/\{(\w+)\}/g,(m,k)=>(k in o?o[k]:m));
let LANG="ar";try{LANG=localStorage.getItem("hw_lang")||"ar"}catch{}
if(!I18N[LANG]||window.HW_FORCE_AR)LANG="ar";
const t=(k,...a)=>{let v=I18N[LANG][k];
  if(v===undefined&&k.indexOf(".")>-1)v=k.split(".").reduce((o,p)=>(o==null?o:o[p]),I18N[LANG]);
  return typeof v==="function"?v(...a):v};
const prodName=p=>LANG==="en"?((I18N.en.prod[p.id])||p.name_en||p.name):p.name;
const catName=c=>(I18N[LANG].cat[c])||c;
function applyStatic(){
  const h=document.documentElement;h.lang=LANG;h.dir=LANG==="ar"?"rtl":"ltr";
  document.title=t((document.body&&document.body.dataset.title)||"title");
  document.querySelectorAll("[data-i]").forEach(e=>{e.innerHTML=t(e.dataset.i)});
  document.querySelectorAll("[data-ia]").forEach(e=>e.setAttribute("aria-label",t(e.dataset.ia)));
  document.querySelectorAll("[data-ialt]").forEach(e=>e.setAttribute("alt",t(e.dataset.ialt)));
  if(typeof renderWa==="function"){try{renderWa(load("hw_settings"))}catch(e){}}
}
function setLang(l){
  LANG=I18N[l]?l:"ar";try{localStorage.setItem("hw_lang",LANG)}catch{}
  applyStatic();
  if(typeof renderStore==="function"&&document.getElementById("rail-1")){try{renderStore();renderCart();renderWish()}catch(e){}}
  if(typeof buildPanel==="function"&&document.getElementById("fab")){try{buildPanel()}catch(e){}}
  if(typeof window.hwRerender==="function"){try{window.hwRerender()}catch(e){}}
}
document.addEventListener("click",e=>{if(e.target.closest("#langBtn"))setLang(LANG==="ar"?"en":"ar")});
document.addEventListener("DOMContentLoaded",applyStatic);
