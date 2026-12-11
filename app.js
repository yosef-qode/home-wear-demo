// نموذج مبدئي: كل البيانات محفوظة في المتصفح فقط (localStorage)، من غير سيرفر.
// HW_API: رابط الـWorker بعد النشر (مثال https://sarah-store.xxx.workers.dev).
// سايبه فاضي = الموقع يشتغل بالنصوص الافتراضية زي دلوقتي، من غير أي طلب شبكة.
const HW_API="";
const DEFAULTS = {
  hw_products:[
    {id:1,name:"بيجامة قطن سادة",cat:"بيجامات",price:450,size:"S-XL",stock:12},
    {id:2,name:"بيجامة ستان",cat:"بيجامات",price:620,size:"S-XL",stock:3},
    {id:3,name:"روب استحمام ناعم",cat:"أرواب",price:700,size:"M-XXL",stock:8},
    {id:4,name:"قميص نوم قطن",cat:"قمصان نوم",price:380,size:"S-XL",stock:0},
    {id:5,name:"طقم هوم وير صوف",cat:"هوم وير",price:550,size:"S-XL",stock:10},
    {id:6,name:"روب خفيف",cat:"أرواب",price:480,size:"Free size",stock:2},
    {id:7,name:"قميص نوم دانتيل",cat:"قمصان نوم",price:520,size:"S-XL",stock:9},
    {id:8,name:"طقم هوم وير شورت",cat:"هوم وير",price:410,size:"S-XL",stock:15}
  ],
  hw_cats:["بيجامات","قمصان نوم","أرواب","هوم وير"],
  hw_orders:[
    {id:1006,name:"منى أحمد",city:"القاهرة",items:"بيجامة ستان × 1",total:620,status:"قيد الانتظار",date:"2026-12-03"},
    {id:1005,name:"هبة سمير",city:"الجيزة",items:"روب استحمام ناعم × 1",total:700,status:"قيد الانتظار",date:"2026-12-02"},
    {id:1004,name:"نورا علي",city:"الإسكندرية",items:"طقم هوم وير صوف × 2",total:1100,status:"تم الشحن",date:"2026-12-01"},
    {id:1003,name:"دينا محمود",city:"المنصورة",items:"قميص نوم دانتيل × 1",total:520,status:"تم التسليم",date:"2026-11-29"},
    {id:1002,name:"سلمى حسن",city:"طنطا",items:"بيجامة قطن سادة × 2",total:900,status:"تم التسليم",date:"2026-11-27"},
    {id:1001,name:"آية خالد",city:"أسيوط",items:"روب خفيف × 1",total:480,status:"ملغي",date:"2026-11-25"}
  ],
  hw_codes:[{id:1,code:"SARAH10",pct:10,on:true},{id:2,code:"WINTER20",pct:20,on:false}],
  hw_reviews:[
    {id:1,name:"منى",stars:5,text:"الخامة ناعمة جدا ودافية",shown:true},
    {id:2,name:"هبة",stars:4,text:"المقاس مظبوط والتوصيل سريع",shown:true},
    {id:3,name:"نورا",stars:3,text:"الشكل حلو بس اللون أفتح من الصورة",shown:false}
  ],
  hw_msgs:[
    {id:1,name:"دينا",text:"هل في مقاسات أكبر من XXL؟",read:false},
    {id:2,name:"سلمى",text:"شكرا، الطلب وصل",read:true}
  ],
  hw_subs:[{id:1,email:"mona@example.com"},{id:2,email:"heba@example.com"},{id:3,email:"nora@example.com"}],
  hw_settings:{store_name:"Sarah New Fashion",store_name_ar:"سارة نيو فاشون",announcement_bar_text:"الشحن مجاني للطلبات فوق ١٠٠٠ ج.م",announcement_bar_text_en:"Free shipping on orders over EGP 1000",whatsapp_number:"201011491837",instapay_number:"",instagram_url:"",facebook_url:"",tiktok_url:"",flat_shipping_fee:50,free_shipping_threshold:1000},
  hw_countdown:{on:true,end:"",ar:"",en:""}
};
try{localStorage.removeItem("hw_special")}catch{}
const load=k=>{try{let v=JSON.parse(localStorage.getItem(k));if(v==null)return structuredClone(DEFAULTS[k]);
  if(k==="hw_settings"){const o=v;v={...DEFAULTS[k],...o};
    if(o.whatsapp&&!o.whatsapp_number)v.whatsapp_number=o.whatsapp;if(o.fee!=null&&o.flat_shipping_fee==null)v.flat_shipping_fee=+o.fee;
    ["store","whatsapp","fee"].forEach(x=>delete v[x]);
    if(!v.store_name||v.store_name==="دفا")v.store_name=DEFAULTS[k].store_name;if(!v.store_name_ar||v.store_name_ar==="سارة نيو فاشن")v.store_name_ar=DEFAULTS[k].store_name_ar;try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
  if(k==="hw_codes"&&Array.isArray(v))v.forEach(c=>{if(c.code==="DAFA10")c.code="SARAH10"});
  return v}catch{return structuredClone(DEFAULTS[k])}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const products=()=>load("hw_products");
const cart=()=>JSON.parse(localStorage.getItem("hw_cart")||"[]");
const egp=n=>LANG==="ar"?Number(n).toLocaleString("ar-EG")+" ج.م":"EGP "+Number(n).toLocaleString("en-US");
const IMG={1:"img/p1.jpg",2:"img/p2.jpg",3:"img/p3.jpg",4:"img/p4.jpg",5:"img/p5.jpg",6:"img/p6.jpg",7:"img/p7.jpg",8:"img/p8.jpg"};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

const ICON={heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.600-9 9-9 9z"/></svg>',plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',bag:'<svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2.5 3.5h2.8l2.5 11.5h10.4l2-8.2H6.1"/></svg>'};
const SALE={2:20,5:15,7:25};
const wish=()=>JSON.parse(localStorage.getItem("hw_wish")||"[]");
const setWish=w=>localStorage.setItem("hw_wish",JSON.stringify(w));
function cardHTML(p,i){
  const out=p.stock===0,w=wish().includes(p.id),pct=SALE[p.id];
  return `<article class="card rv" style="--d:${(i%4)*.07}s"><div class="ph"><div class="pic">${(p.img||IMG[p.id])?`<img src="${esc(p.img||IMG[p.id])}" alt="${esc(prodName(p))}" loading="lazy" decoding="async">`:""}</div>
  ${pct&&!out?`<span class="badge-off">${fmt(t("off"),{p:pct})}</span>`:(p.stock>0&&p.stock<=3?`<span class="badge-low">${fmt(t("left"),{n:p.stock})}</span>`:"")}
  <button class="heart" data-wish="${p.id}" aria-pressed="${w}" aria-label="${t("addFav")}">${ICON.heart}</button>
  ${out?`<div class="ribbon">${t("na")}</div>`:`<button class="quick" data-add="${p.id}" aria-label="${t("addCart")}">${ICON.plus}</button>`}</div>
  <div class="info"><div class="cat-name">${esc(catName(p.cat))} · ${esc(p.size||"")}</div><h3>${esc(prodName(p))}</h3>
  <div class="price">${egp(p.price)}${pct?`<span class="old">${egp(Math.round(p.price/(1-pct/100)))}</span>`:""}</div>${out?`<button disabled>${t("na")}</button>`:`<button data-add="${p.id}">${t("addCart")}</button>`}</div></article>`;
}
function rowHTML(id,title,list){
  return `<div class="rowhead rv"><h3>${esc(title)}</h3><button class="vall" data-all="${id}">${t("all")}</button></div><div class="rail" id="rail-${id}">${list.map(cardHTML).join("")}</div><div class="dots" id="dots-${id}"></div>`;
}
function setupRail(id){
  const r=document.getElementById("rail-"+id),d=document.getElementById("dots-"+id);if(!r||!d)return;
  const cards=[...r.children];
  const upd=()=>{
    if(r.classList.contains("all")||r.scrollWidth<=r.clientWidth+4){d.classList.add("off");return}
    d.classList.remove("off");
    const pages=Math.max(2,Math.ceil(r.scrollWidth/r.clientWidth));
    const pos=Math.abs(r.scrollLeft)/(r.scrollWidth-r.clientWidth||1);
    const on=Math.round(pos*(pages-1));
    d.innerHTML=Array.from({length:pages},(_,i)=>`<i class="${i===on?"on":""}"></i>`).join("");
  };
  r.addEventListener("scroll",()=>requestAnimationFrame(upd),{passive:true});
  window.addEventListener("resize",upd);upd();
}
function reveal(){
  const els=document.querySelectorAll(".rv:not(.in)");
  if(!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("in"));return}
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.12});
  els.forEach(e=>io.observe(e));
}
const storeName=st=>LANG==="ar"?(st.store_name_ar||st.store_name):st.store_name;
const num0=n=>Math.max(0,Number(n)||0);
function shipFor(sub,st){return sub>=num0(st.free_shipping_threshold)?0:num0(st.flat_shipping_fee)}
const annKey=st=>"hw_ann_closed:"+(st.announcement_bar_text||"")+"|"+(st.announcement_bar_text_en||"");
function renderAnn(st){
  const el=document.getElementById("ann");if(!el)return;
  if(st.announcement_on===0){el.hidden=true;return}
  const txt=LANG==="ar"?st.announcement_bar_text:(st.announcement_bar_text_en||"");
  let closed=false;try{closed=localStorage.getItem(annKey(st))==="1"}catch{}
  el.hidden=!txt||closed;
  el.innerHTML=`<span></span><button type="button" class="annx" id="annClose" aria-label="${t("close")}"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
  el.firstChild.textContent=txt;
}
document.addEventListener("click",e=>{
  if(!e.target.closest("#annClose"))return;
  try{localStorage.setItem(annKey(load("hw_settings")),"1")}catch{}
  document.getElementById("ann").hidden=true;
});
function renderSocial(st){
  const el=document.getElementById("social");if(!el)return;
  const L=[["instagram_url","Instagram"],["facebook_url","Facebook"],["tiktok_url","TikTok"]].filter(([k])=>/^https?:\/\//i.test(st[k]||""));
  el.innerHTML=L.map(([k,n])=>`<a href="${esc(st[k])}" target="_blank" rel="noopener">${n}</a>`).join(" · ");el.hidden=!L.length;
}
function renderWa(st){
  const el=document.getElementById("waBtn");if(!el)return;
  const n=String(st.whatsapp_number||"").replace(/\D/g,"");
  el.hidden=!n;if(n)el.href=`https://wa.me/${n}?text=${encodeURIComponent(t("waMsg"))}`;
}
let PAY="cod";
function renderPay(){
  const st=load("hw_settings"),box=document.getElementById("payBox");if(!box)return;
  box.innerHTML=`<fieldset class="pay"><legend>${t("pay")}</legend>
  <label class="chk"><input type="radio" name="pay" value="cod"${PAY==="cod"?" checked":""}> ${t("payCod")}</label>
  <label class="chk"><input type="radio" name="pay" value="instapay"${PAY==="instapay"?" checked":""}> ${t("payInsta")}</label>
  ${PAY==="instapay"?`<p class="payhelp">${fmt(t("instaHow"),{ip:esc(st.instapay_number||t("notSet")),wa:esc(st.whatsapp_number||t("notSet"))})}</p>`:""}</fieldset>`;
}
let FILTER="all";
const BEST=[2,3,5,7];
function gridHTML(){
  const all=products(),l=FILTER==="all"?all:all.filter(p=>p.cat===FILTER);
  return l.map(cardHTML).join("");
}
function renderStore(){
  const st=load("hw_settings");
  document.querySelectorAll("[data-store]").forEach(e=>e.textContent=storeName(st));
  renderAnn(st);renderSocial(st);
  renderWa(st);
  const cats=load("hw_cats");
  const cl=document.getElementById("catList");
  if(cl)cl.innerHTML=cats.map(c=>`<button type="button" class="cat" data-filter="${esc(c)}">${esc(catName(c))}</button>`).join("");
  const el=document.getElementById("rows"); if(!el)return;
  if(FILTER!=="all"&&!cats.includes(FILTER))FILTER="all";
  const all=products();
  const best=all.filter(p=>p.stock>0).sort((a,b)=>((BEST.indexOf(a.id)+1)||99)-((BEST.indexOf(b.id)+1)||99)).slice(0,4);
  el.innerHTML=`<div class="rowhead rv"><h3>${t("best")}</h3></div><div class="rail" id="rail-best">${best.map(cardHTML).join("")}</div><div class="dots" id="dots-best"></div>
  <div class="rowhead rv" id="allgrid"><h3>${t("allProds")}</h3></div>
  <div class="filters" id="filters" role="group">${["all",...cats].map(c=>`<button type="button" class="fbtn" data-filter="${esc(c)}" aria-pressed="${c===FILTER}">${c==="all"?t("filterAll"):esc(catName(c))}</button>`).join("")}</div>
  <div class="rail all grid-all" id="rail-all">${gridHTML()}</div>`;
  setupRail("best");reveal();
}
function setFilter(c){
  FILTER=c;
  document.querySelectorAll(".fbtn").forEach(b=>b.setAttribute("aria-pressed",b.dataset.filter===c));
  const g=document.getElementById("rail-all");if(g){g.innerHTML=gridHTML();g.querySelectorAll(".rv:not(.in)").forEach(e=>e.classList.add("in"))}
}
function renderWish(){
  const ids=wish(),all=products(),items=ids.map(id=>all.find(p=>p.id===id)).filter(Boolean);
  const l=document.getElementById("wishList");if(!l)return;
  l.innerHTML=items.length?items.map(p=>`<li><span>${esc(prodName(p))}<br><small>${egp(p.price)}</small></span><span>${p.stock===0?"":`<button data-add="${p.id}">${t("toCart")}</button> `}<button data-wish="${p.id}">${t("del")}</button></span></li>`).join(""):`<li class="emp" style="display:block;border:0"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.600-9 9-9 9z"/></svg>${t("wishEmpty")}</li>`;
  document.getElementById("wishCap").textContent=t("saved",items.length);
  bump("wishCount",items.length);bump("wishCount2",items.length);
  document.querySelectorAll("[data-wish]").forEach(b=>{if(b.classList.contains("heart"))b.setAttribute("aria-pressed",ids.includes(+b.dataset.wish))});
}
function bump(id,n){const e=document.getElementById(id);if(!e)return;const ch=e.textContent!=String(n);e.textContent=n;e.hidden=!n;if(ch){e.classList.add("bump");setTimeout(()=>e.classList.remove("bump"),220)}}
function renderCart(){
  const c=cart(), list=document.getElementById("cartList"); if(!list)return;
  list.innerHTML=c.length?c.map((i,n)=>`<li><span>${esc(prodName(i))}</span><span>${egp(i.price)} <button data-rm="${n}">${t("del")}</button></span></li>`).join(""):`<li class="emp" style="display:block;border:0"><svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2.5 3.5h2.8l2.5 11.5h10.4l2-8.2H6.1"/></svg>${t("cartEmpty")}</li>`;
  const st=load("hw_settings"),sub=c.reduce((s,i)=>s+i.price,0),ship=c.length?shipFor(sub,st):0,thr=num0(st.free_shipping_threshold);
  document.getElementById("cartTotal").textContent=egp(sub+ship);
  const sm=document.getElementById("cartSum");
  if(sm)sm.innerHTML=c.length?`<div><span>${t("subtotal")}</span><span>${egp(sub)}</span></div><div><span>${t("ship")}</span><span>${ship?egp(ship):t("free")}</span></div>`+(ship&&thr>sub&&st.free_shipping_line_on!==0?`<p class="freehint">${fmt(t("freeHint"),{x:egp(thr-sub)})}</p>`:""):"";
  renderPay();
  bump("cartCount",c.length);bump("cartCount2",c.length);
}
function openPanel(id){
  ["drawer","wishSheet"].forEach(x=>document.getElementById(x).classList.toggle("open",x===id));
  document.getElementById("backdrop").classList.add("show");
  document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("on",(id==="drawer"&&t.id==="tabCart")||(id==="wishSheet"&&t.id==="tabWish")));
}
function closePanels(){
  ["drawer","wishSheet"].forEach(x=>document.getElementById(x).classList.remove("open"));
  document.getElementById("backdrop").classList.remove("show");
  document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("on",t.dataset.tab==="home"));
}
function countdown(){
  const el=document.getElementById("countdown");if(!el)return;
  const cfg=load("hw_countdown");
  if(!cfg.on){el.hidden=true;return}
  el.hidden=false;
  let end=cfg.end?new Date(cfg.end).getTime():0;
  if(!end||isNaN(end)){
    end=+localStorage.getItem("hw_sale_end")||0;
    if(end<Date.now()){end=Date.now()+(36*3600+25*60)*1000;localStorage.setItem("hw_sale_end",end)}
  }
  if(window.__cdTimer)clearInterval(window.__cdTimer);
  const p=n=>String(n).padStart(2,"0");
  const tick=()=>{let s=Math.max(0,Math.floor((end-Date.now())/1000));
    const h=Math.floor(s/3600);
    document.getElementById("cdH").textContent=p(h);document.getElementById("cdM").textContent=p(Math.floor(s%3600/60));document.getElementById("cdS").textContent=p(s%60);
    if(s===0&&!cfg.end){localStorage.removeItem("hw_sale_end")}};
  tick();window.__cdTimer=setInterval(tick,1000);
}
document.addEventListener("click",e=>{
  const fl=e.target.closest("[data-filter]");
  if(fl){setFilter(fl.dataset.filter);if(fl.classList.contains("cat"))document.getElementById("allgrid").scrollIntoView({behavior:"smooth",block:"start"})}
  const a=e.target.closest("[data-add]"),r=e.target.closest("[data-rm]"),w=e.target.closest("[data-wish]"),v=e.target.closest("[data-all]");
  if(a){const p=products().find(x=>x.id==a.dataset.add);const c=cart();c.push(p);localStorage.setItem("hw_cart",JSON.stringify(c));renderCart();openPanel("drawer")}
  if(w){const id=+w.dataset.wish,l=wish(),i=l.indexOf(id);if(i<0)l.push(id);else l.splice(i,1);setWish(l);renderWish();if(w.classList.contains("heart")){w.classList.remove("pop");void w.offsetWidth;w.classList.add("pop")}}
  if(v){const r2=document.getElementById("rail-"+v.dataset.all),on=r2.classList.toggle("all");v.textContent=on?t("less"):t("all");r2.dispatchEvent(new Event("scroll"))}
  if(e.target.closest("#openWish,#tabWish"))openPanel("wishSheet");
  if(e.target.closest("#closeWish,#backdrop,#wishShop"))closePanels();
  if(r){const c=cart();c.splice(+r.dataset.rm,1);localStorage.setItem("hw_cart",JSON.stringify(c));renderCart()}
  if(e.target.closest("#openCart,#tabCart"))openPanel("drawer");
  if(e.target.closest("#closeCart"))closePanels();
  const tb=e.target.closest(".tab[data-tab]");if(tb){document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("on",t===tb));closePanels();document.querySelectorAll(".tab[data-tab]").forEach(t=>t.classList.toggle("on",t===tb))}
  if(e.target.closest("#sendOrder")){
    const c=cart(),name=document.getElementById("cName").value.trim(),addr=document.getElementById("cAddr").value.trim();
    if(!c.length||!name||!addr){alert(t("fill"));return}
    const st=load("hw_settings"),sub=c.reduce((s,i)=>s+i.price,0),ship=shipFor(sub,st),total=sub+ship;
    const orders=load("hw_orders");
    orders.unshift({id:Math.max(1000,...orders.map(o=>o.id))+1,name,city:addr,items:c.map(i=>i.name).join("، "),total,shipping:ship,pay:PAY,status:"قيد الانتظار",date:new Date().toISOString().slice(0,10)});
    save("hw_orders",orders);
    const msg=`${t("msgNew")}\n${t("msgName")}: ${name}\n${t("msgAddr")}: ${addr}\n`+c.map(i=>`- ${prodName(i)} (${i.price} ${t("cur")})`).join("\n")+`\n${t("ship")}: ${ship?ship+" "+t("cur"):t("free")}\n${t("msgTotal")}: ${total} ${t("cur")}\n${t("msgPay")}: ${PAY==="instapay"?t("payInsta"):t("payCod")}`+(PAY==="instapay"?`\n${t("msgShot")}`:"");
    localStorage.setItem("hw_cart","[]");renderCart();
    if(PAY==="instapay")alert(fmt(t("instaHowPlain"),{ip:st.instapay_number||t("notSet"),wa:st.whatsapp_number||t("notSet")}));
    if(!st.whatsapp_number){alert(t("demoOrder")+"\n\n"+msg);return}
    window.open(`https://wa.me/${st.whatsapp_number}?text=${encodeURIComponent(msg)}`,"_blank");
  }
});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closePanels()});
document.addEventListener("change",e=>{if(e.target.name==="pay"){PAY=e.target.value;renderPay()}});
renderStore();renderCart();renderWish();countdown();reveal();

// مزامنة نصوص الموقع والإعدادات من لوحة التحكم (GET /api/settings عام، من غير تسجيل دخول).
// لو HW_API فاضي أو السيرفر مش رادّ، الموقع يفضل بالنصوص الافتراضية اللي في i18n.js.
async function hwSync(){
  if(!HW_API)return;
  try{
    const r=await fetch(HW_API.replace(/\/+$/,"")+"/api/settings",{cache:"no-store"});
    if(!r.ok)return;
    const d=await r.json();
    if(!d||!d.store)return;
    save("hw_settings",{...load("hw_settings"),...d.store});
    if(d.countdown)save("hw_countdown",{on:!!d.countdown.on,end:d.countdown.end||"",ar:d.countdown.ar||"",en:d.countdown.en||""});
    if(d.texts){save("hw_texts",d.texts);
      for(const l of ["ar","en"])if(d.texts[l])for(const[k,v]of Object.entries(d.texts[l]))if(typeof v==="string"&&k in I18N[l])I18N[l][k]=v}
    applyStatic();renderStore();renderCart();renderWish();countdown();
  }catch(e){}
}
hwSync();
