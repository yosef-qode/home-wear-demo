// نموذج مبدئي: كل البيانات محفوظة في المتصفح فقط (localStorage)، من غير سيرفر.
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
  hw_special:[
    {id:1,name:"ريم عادل",desc:"بيجامة بمقاس خاص ولون كحلي مع تطريز اسم",status:"جديد"},
    {id:2,name:"ياسمين طارق",desc:"طقم مطابق للأم والبنت",status:"قيد المراجعة"}
  ],
  hw_codes:[{id:1,code:"DAFA10",pct:10,on:true},{id:2,code:"WINTER20",pct:20,on:false}],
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
  hw_settings:{store:"دفا",whatsapp:"",fee:50}
};
const load=k=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?structuredClone(DEFAULTS[k]):v}catch{return structuredClone(DEFAULTS[k])}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const products=()=>load("hw_products");
const cart=()=>JSON.parse(localStorage.getItem("hw_cart")||"[]");
const egp=n=>Number(n).toLocaleString("ar-EG")+" ج.م";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function renderStore(){
  const st=load("hw_settings");
  document.querySelectorAll("[data-store]").forEach(e=>e.textContent=st.store);
  const cats=document.getElementById("catList");
  if(cats)cats.innerHTML=load("hw_cats").map(c=>`<a class="cat" href="#shop">${esc(c)}</a>`).join("");
  const el=document.getElementById("products"); if(!el)return;
  el.innerHTML=products().map(p=>{const out=p.stock===0;return `<article class="card"><div class="ph">${p.img?`<img src="${esc(p.img)}" alt="${esc(p.name)}" style="width:100%;height:100%;object-fit:cover">`:"صورة المنتج"}</div>
  <div class="info"><div class="cat-name">${esc(p.cat)} · ${esc(p.size||"")}</div><h3>${esc(p.name)}</h3>
  <div class="price">${egp(p.price)}</div>${out?`<button disabled>غير متاح</button>`:`<button data-add="${p.id}">أضيفي للسلة</button>`}</div></article>`}).join("");
}
function renderCart(){
  const c=cart(), list=document.getElementById("cartList"); if(!list)return;
  list.innerHTML=c.length?c.map((i,n)=>`<li><span>${esc(i.name)}</span><span>${egp(i.price)} <button data-rm="${n}">حذف</button></span></li>`).join(""):"<li>السلة فاضية</li>";
  document.getElementById("cartTotal").textContent=egp(c.reduce((s,i)=>s+i.price,0));
  document.getElementById("cartCount").textContent=c.length;
}
document.addEventListener("click",e=>{
  const a=e.target.closest("[data-add]"),r=e.target.closest("[data-rm]");
  if(a){const p=products().find(x=>x.id==a.dataset.add);const c=cart();c.push(p);localStorage.setItem("hw_cart",JSON.stringify(c));renderCart();document.getElementById("drawer").classList.add("open")}
  if(r){const c=cart();c.splice(+r.dataset.rm,1);localStorage.setItem("hw_cart",JSON.stringify(c));renderCart()}
  if(e.target.closest("#openCart"))document.getElementById("drawer").classList.add("open");
  if(e.target.closest("#closeCart"))document.getElementById("drawer").classList.remove("open");
  if(e.target.closest("#sendOrder")){
    const c=cart(),name=document.getElementById("cName").value.trim(),addr=document.getElementById("cAddr").value.trim();
    if(!c.length||!name||!addr){alert("اكتبي الاسم والعنوان وضيفي منتج للسلة");return}
    const total=c.reduce((s,i)=>s+i.price,0), st=load("hw_settings");
    const orders=load("hw_orders");
    orders.unshift({id:Math.max(1000,...orders.map(o=>o.id))+1,name,city:addr,items:c.map(i=>i.name).join("، "),total,status:"قيد الانتظار",date:new Date().toISOString().slice(0,10)});
    save("hw_orders",orders);
    const msg=`طلب جديد\nالاسم: ${name}\nالعنوان: ${addr}\n`+c.map(i=>`- ${i.name} (${i.price} ج.م)`).join("\n")+`\nالإجمالي: ${total} ج.م`;
    localStorage.setItem("hw_cart","[]");renderCart();
    if(!st.whatsapp){alert("نموذج مبدئي: الطلب اتسجل في لوحة التحكم، وهنا كان هيتبعت على واتساب المحل.\n\n"+msg);return}
    window.open(`https://wa.me/${st.whatsapp}?text=${encodeURIComponent(msg)}`,"_blank");
  }
});
renderStore();renderCart();
