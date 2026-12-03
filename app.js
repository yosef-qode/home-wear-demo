// نموذج مبدئي: المنتجات والسلة محفوظة في المتصفح فقط (localStorage).
const WHATSAPP = ""; // رقم واتساب المحل (بصيغة دولية بدون +) يتحط هنا
const DEFAULTS = [
  {id:1,name:"بيجامة قطن سادة",cat:"بيجامات",price:450,size:"S-XL"},
  {id:2,name:"بيجامة ستان",cat:"بيجامات",price:620,size:"S-XL"},
  {id:3,name:"روب استحمام ناعم",cat:"أرواب",price:700,size:"M-XXL"},
  {id:4,name:"قميص نوم قطن",cat:"قمصان نوم",price:380,size:"S-XL"},
  {id:5,name:"طقم هوم وير صوف",cat:"هوم وير",price:550,size:"S-XL"},
  {id:6,name:"روب خفيف",cat:"أرواب",price:480,size:"Free size"},
  {id:7,name:"قميص نوم دانتيل",cat:"قمصان نوم",price:520,size:"S-XL"},
  {id:8,name:"طقم هوم وير شورت",cat:"هوم وير",price:410,size:"S-XL"}
];
const CATS=["بيجامات","قمصان نوم","أرواب","هوم وير"];
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const products=()=>load("hw_products",DEFAULTS);
const cart=()=>load("hw_cart",[]);
const egp=n=>n.toLocaleString("ar-EG")+" ج.م";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function renderProducts(){
  const el=document.getElementById("products"); if(!el)return;
  el.innerHTML=products().map(p=>`<article class="card"><div class="ph">${p.img?`<img src="${esc(p.img)}" alt="${esc(p.name)}" style="width:100%;height:100%;object-fit:cover">`:"صورة المنتج"}</div>
  <div class="info"><div class="cat-name">${esc(p.cat)} · ${esc(p.size||"")}</div><h3>${esc(p.name)}</h3>
  <div class="price">${egp(p.price)}</div><button data-add="${p.id}">أضيفي للسلة</button></div></article>`).join("");
}
function renderCart(){
  const c=cart(), list=document.getElementById("cartList"); if(!list)return;
  list.innerHTML=c.length?c.map((i,n)=>`<li><span>${esc(i.name)}</span><span>${egp(i.price)} <button data-rm="${n}">حذف</button></span></li>`).join(""):"<li>السلة فاضية</li>";
  document.getElementById("cartTotal").textContent=egp(c.reduce((s,i)=>s+i.price,0));
  document.getElementById("cartCount").textContent=c.length;
}
document.addEventListener("click",e=>{
  const a=e.target.closest("[data-add]"),r=e.target.closest("[data-rm]");
  if(a){const p=products().find(x=>x.id==a.dataset.add);const c=cart();c.push(p);save("hw_cart",c);renderCart();document.getElementById("drawer").classList.add("open")}
  if(r){const c=cart();c.splice(+r.dataset.rm,1);save("hw_cart",c);renderCart()}
  if(e.target.closest("#openCart"))document.getElementById("drawer").classList.add("open");
  if(e.target.closest("#closeCart"))document.getElementById("drawer").classList.remove("open");
  if(e.target.closest("#sendOrder")){
    const c=cart(),name=document.getElementById("cName").value.trim(),addr=document.getElementById("cAddr").value.trim();
    if(!c.length||!name||!addr){alert("اكتبي الاسم والعنوان وضيفي منتج للسلة");return}
    const msg=`طلب جديد\nالاسم: ${name}\nالعنوان: ${addr}\n`+c.map(i=>`- ${i.name} (${i.price} ج.م)`).join("\n")+`\nالإجمالي: ${c.reduce((s,i)=>s+i.price,0)} ج.م`;
    if(!WHATSAPP){alert("نموذج مبدئي: هنا الطلب بيتبعت على واتساب المحل.\n\n"+msg);return}
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,"_blank");
  }
});
renderProducts();renderCart();

// لوحة التحكم
const form=document.getElementById("addForm");
if(form){
  const sel=document.getElementById("pCat");sel.innerHTML=CATS.map(c=>`<option>${c}</option>`).join("");
  const draw=()=>{document.getElementById("rows").innerHTML=products().map(p=>`<tr><td>${esc(p.name)}</td><td>${esc(p.cat)}</td><td>${egp(p.price)}</td><td><button data-del="${p.id}">حذف</button></td></tr>`).join("")};
  form.addEventListener("submit",e=>{e.preventDefault();const f=new FormData(form);const list=products();
    list.push({id:Date.now(),name:f.get("name"),cat:f.get("cat"),price:+f.get("price"),size:f.get("size"),img:f.get("img")});
    save("hw_products",list);form.reset();draw()});
  document.addEventListener("click",e=>{const d=e.target.closest("[data-del]");if(d){save("hw_products",products().filter(p=>p.id!=d.dataset.del));draw()}});
  document.getElementById("reset").onclick=()=>{localStorage.removeItem("hw_products");draw()};
  draw();
}
