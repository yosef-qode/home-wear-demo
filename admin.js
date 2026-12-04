// لوحة تحكم تجريبية على مثال لوحة Sara Dolls. كل البيانات في المتصفح فقط.
const LOW=3, ORDER_ST=["قيد الانتظار","مؤكد","تم الشحن","تم التسليم","ملغي"], SPECIAL_ST=["جديد","قيد المراجعة","مقبول","مرفوض"];
const NAV=[["dash","لوحة التحكم"],["alerts","التنبيهات"],["orders","الطلبات"],["special","الطلبات الخاصة"],["products","المنتجات"],["cats","التصنيفات"],["codes","أكواد الخصم"],["reviews","التقييمات"],["msgs","الرسائل"],["subs","المشتركون"],["settings","الإعدادات"]];
const nid=l=>Math.max(0,...l.map(x=>x.id))+1;
const opts=(l,v)=>l.map(x=>`<option${x===v?" selected":""}>${esc(x)}</option>`).join("");
const field=(label,name,extra="")=>`<label>${label}<input name="${name}" ${extra}></label>`;
const tbl=(head,rows)=>rows.length?`<div class="tbl"><table><thead><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`:`<p class="empty">مفيش بيانات لسه</p>`;
const panel=(h,body)=>`<div class="panel"><h3>${h}</h3>${body}</div>`;
const del=(k,id)=>`<button data-del="${k}:${id}">حذف</button>`;

function counts(){
  const o=load("hw_orders"),sp=load("hw_special"),p=products(),m=load("hw_msgs");
  return {rev:o.filter(x=>x.status!=="ملغي").reduce((s,x)=>s+x.total,0),orders:o.length,pending:o.filter(x=>x.status==="قيد الانتظار").length,
    sp:sp.length,spNew:sp.filter(x=>x.status==="جديد"||x.status==="قيد المراجعة").length,prods:p.length,low:p.filter(x=>x.stock<=LOW),
    unread:m.filter(x=>!x.read).length,subs:load("hw_subs").length};
}
const V={
dash(){const c=counts(),st=(n,v,l)=>`<div class="stat"><div class="ic">${n}</div><b>${typeof v==="number"?v.toLocaleString("ar-EG"):v}</b><span>${l}</span></div>`;
  return `<h1>لوحة التحكم</h1><p class="lead">نظرة عامة على متجر ${esc(load("hw_settings").store)}</p>
  <div class="stats">${st("ج",egp(c.rev),"إجمالي الإيرادات")}${st("ط",c.orders,"إجمالي الطلبات")}${st("خ",c.sp,"الطلبات الخاصة")}${st("م",c.prods,"المنتجات")}
  ${st("ا",c.pending,"طلبات قيد الانتظار")}${st("ر",c.spNew,"طلبات خاصة للمراجعة")}${st("ر",c.unread,"رسائل غير مقروءة")}${st("ش",c.subs,"المشتركون")}</div>
  ${c.low.length?`<div class="warn" style="margin-bottom:18px">يوجد ${c.low.length} منتج بمخزون منخفض أو غير متاح، راجعي <button class="linkbtn" data-go="products">المنتجات</button>.</div>`:""}
  <div class="dgrid">${panel("آخر الطلبات",tbl(["#","العميلة","الإجمالي","الحالة"],load("hw_orders").slice(0,5).map(o=>`<tr><td>${o.id}</td><td>${esc(o.name)}</td><td>${egp(o.total)}</td><td><span class="pill">${esc(o.status)}</span></td></tr>`)))}
  ${panel("الطلبات حسب الحالة",`<div class="bars">${(o=>ORDER_ST.map(s=>{const n=o.filter(x=>x.status===s).length;return `<div><div class="bl"><span>${s}</span><b>${n.toLocaleString("ar-EG")}</b></div><div class="bt"><i style="width:${o.length?Math.round(n/o.length*100):0}%"></i></div></div>`}).join(""))(load("hw_orders"))}</div>`)}</div>`},
alerts(){const c=counts(),a=[];
  if(c.pending)a.push(`${c.pending} طلب قيد الانتظار`);if(c.spNew)a.push(`${c.spNew} طلب خاص محتاج مراجعة`);if(c.unread)a.push(`${c.unread} رسالة غير مقروءة`);
  c.low.forEach(p=>a.push(`${p.name}: ${p.stock===0?"غير متاح":"المتبقي "+p.stock}`));
  return `<h1>التنبيهات</h1><p class="lead">كل اللي محتاج انتباهك</p>${panel("الآن",a.length?`<ul class="list">${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:`<p class="empty">مفيش تنبيهات</p>`)}`},
orders(){return `<h1>الطلبات</h1><p class="lead">الطلبات اللي بتتسجل من السلة بتظهر هنا</p>${panel("كل الطلبات",tbl(["#","العميلة","العنوان","المنتجات","الإجمالي","الحالة",""],
  load("hw_orders").map(o=>`<tr><td>${o.id}</td><td>${esc(o.name)}</td><td>${esc(o.city)}</td><td>${esc(o.items)}</td><td>${egp(o.total)}</td>
  <td><select data-st="hw_orders:${o.id}" aria-label="حالة الطلب ${o.id}">${opts(ORDER_ST,o.status)}</select></td><td>${del("hw_orders",o.id)}</td></tr>`)))}`},
special(){return `<h1>الطلبات الخاصة</h1><p class="lead">طلبات التفصيل والتعديل</p>${panel("الطلبات",tbl(["العميلة","التفاصيل","الحالة",""],
  load("hw_special").map(o=>`<tr><td>${esc(o.name)}</td><td>${esc(o.desc)}</td><td><select data-st="hw_special:${o.id}" aria-label="حالة الطلب الخاص">${opts(SPECIAL_ST,o.status)}</select></td><td>${del("hw_special",o.id)}</td></tr>`)))}`},
products(){return `<h1>المنتجات</h1><p class="lead">إضافة وحذف وتعديل المخزون</p>${panel("إضافة منتج",`<form data-add="hw_products">
  ${field("اسم المنتج","name","required")}<div class="row2"><label>التصنيف<select name="cat">${opts(load("hw_cats"))}</select></label>${field("السعر (ج.م)","price",'type="number" min="0" required')}</div>
  <div class="row2">${field("المقاسات","size",'value="S-XL"')}${field("المخزون","stock",'type="number" min="0" value="10"')}</div>${field("رابط الصورة (اختياري)","img",'type="url"')}
  <button class="btn" style="margin-top:16px">إضافة</button></form>`)}
  ${panel("المنتجات الحالية",tbl(["الاسم","التصنيف","السعر","المخزون",""],products().map(p=>`<tr><td>${esc(p.name)}</td><td>${esc(p.cat)}</td><td>${egp(p.price)}</td>
  <td><input type="number" min="0" value="${p.stock??0}" data-stock="${p.id}" aria-label="مخزون ${esc(p.name)}" style="width:70px"> ${p.stock<=LOW?`<span class="pill">${p.stock===0?"غير متاح":"منخفض"}</span>`:""}</td><td>${del("hw_products",p.id)}</td></tr>`)))}`},
cats(){return `<h1>التصنيفات</h1><p class="lead">بتظهر في الموقع وفي نموذج إضافة المنتج</p>${panel("إضافة تصنيف",`<form data-add="hw_cats" class="inl">${field("اسم التصنيف","name","required")}<button class="btn">إضافة</button></form>`)}
  ${panel("التصنيفات",`<ul class="list">${load("hw_cats").map((c,i)=>`<li><span>${esc(c)}</span><span class="acts"><button data-delcat="${i}">حذف</button></span></li>`).join("")}</ul>`)}`},
codes(){return `<h1>أكواد الخصم</h1><p class="lead">كود ونسبة خصم وتفعيل وإيقاف</p>${panel("إضافة كود",`<form data-add="hw_codes" class="inl">${field("الكود","code","required")}${field("نسبة الخصم %","pct",'type="number" min="1" max="90" required')}<button class="btn">إضافة</button></form>`)}
  ${panel("الأكواد",tbl(["الكود","الخصم","الحالة",""],load("hw_codes").map(c=>`<tr><td>${esc(c.code)}</td><td>${c.pct}%</td><td><button data-tog="hw_codes:${c.id}:on">${c.on?"مفعّل (إيقاف)":"موقوف (تفعيل)"}</button></td><td>${del("hw_codes",c.id)}</td></tr>`)))}`},
reviews(){return `<h1>التقييمات</h1><p class="lead">اختاري اللي يظهر في الموقع</p>${panel("التقييمات",load("hw_reviews").length?`<ul class="list">${load("hw_reviews").map(r=>`<li><span><b>${esc(r.name)}</b> ${"★".repeat(r.stars)}${"☆".repeat(5-r.stars)}<br>${esc(r.text)}</span><span class="acts"><button data-tog="hw_reviews:${r.id}:shown">${r.shown?"إخفاء":"إظهار"}</button>${del("hw_reviews",r.id)}</span></li>`).join("")}</ul>`:`<p class="empty">مفيش تقييمات</p>`)}`},
msgs(){return `<h1>الرسائل</h1><p class="lead">رسائل العميلات</p>${panel("الوارد",load("hw_msgs").length?`<ul class="list">${load("hw_msgs").map(m=>`<li class="${m.read?"":"unread"}"><span>${esc(m.name)}: ${esc(m.text)}</span><span class="acts"><button data-tog="hw_msgs:${m.id}:read">${m.read?"غير مقروءة":"تمت القراءة"}</button>${del("hw_msgs",m.id)}</span></li>`).join("")}</ul>`:`<p class="empty">مفيش رسائل</p>`)}`},
subs(){return `<h1>المشتركون</h1><p class="lead">إيميلات القايمة البريدية</p>${panel("إضافة مشتركة",`<form data-add="hw_subs" class="inl">${field("الإيميل","email",'type="email" required')}<button class="btn">إضافة</button></form>`)}
  ${panel("القايمة",tbl(["الإيميل",""],load("hw_subs").map(s=>`<tr><td>${esc(s.email)}</td><td>${del("hw_subs",s.id)}</td></tr>`)))}`},
settings(){const s=load("hw_settings");return `<h1>الإعدادات</h1><p class="lead">اسم المتجر والتواصل والألوان</p>
  ${panel("المتجر",`<form data-settings><div class="row2">${field("اسم المتجر","store",`value="${esc(s.store)}" required`)}${field("رقم واتساب الطلبات (بصيغة دولية بدون +)","whatsapp",`value="${esc(s.whatsapp)}" inputmode="numeric"`)}</div>
  ${field("رسوم التوصيل (ج.م)","fee",`type="number" min="0" value="${s.fee}"`)}<button class="btn" style="margin-top:16px">حفظ</button></form>`)}
  ${panel("العد التنازلي في أعلى الموقع",(c=>`<form data-cd><label class="chk"><input type="checkbox" name="on"${c.on?" checked":""}> إظهار العد التنازلي</label>
  <div class="row2">${field("تاريخ ووقت الانتهاء","end",`type="datetime-local" value="${esc(c.end)}"`)}${field("النص بالعربي","ar",`value="${esc(c.ar)}" placeholder="عرض الشتا ينتهي بعد"`)}</div>
  ${field("النص بالإنجليزي","en",`dir="ltr" value="${esc(c.en)}" placeholder="Winter sale ends in"`)}
  <p class="lead" style="margin-top:10px">لو سبتي التاريخ فاضي، العد بيبدأ من ٣٦ ساعة وبيعيد نفسه. النص الفاضي يرجع للنص الافتراضي.</p><button class="btn" style="margin-top:8px">حفظ</button></form>`)(load("hw_countdown")))}
  ${panel("ألوان الموقع",`<p class="lead">اختاري قايمة ألوان، وبتتطبق على الموقع واللوحة.</p><div class="themes" style="display:flex;flex-wrap:wrap;gap:8px">${themeButtons()}</div>`)}
  ${panel("بيانات التجربة",`<button class="btn ghost" data-reset style="margin:0">رجوع للبيانات التجريبية</button>`)}`}
};
let cur=location.hash.slice(1)||"dash";
function draw(){
  if(typeof authed==="function"&&!authed())return;
  if(!V[cur])cur="dash";const c=counts();
  const badge={alerts:c.pending+c.spNew+c.unread+c.low.length,orders:c.pending,msgs:c.unread};
  const st=load("hw_settings");
  document.getElementById("side").innerHTML=`<div class="brand">${esc(st.store)}</div><div class="sub">لوحة الإدارة (تجريبية)</div>`+
   NAV.map(([k,l])=>`<button data-go="${k}"${k===cur?' aria-current="page"':""}>${l}${badge[k]?`<span class="bdg">${badge[k].toLocaleString("ar-EG")}</span>`:""}</button>`).join("")+
   `<hr><a href="index.html">عرض المتجر</a><a href="admin.html" data-logout>خروج</a>`;
  document.getElementById("main").innerHTML=V[cur]();
  document.querySelectorAll("#main table").forEach(t=>{const hs=[...t.querySelectorAll("th")].map(x=>x.textContent);t.querySelectorAll("tbody tr").forEach(r=>[...r.children].forEach((c,i)=>{if(hs[i])c.dataset.l=hs[i]}))});
  const ct=NAV.find(n=>n[0]===cur);document.getElementById("curTitle").textContent=ct?ct[1]:"";
  closeSide();
  applyTheme(localStorage.getItem("hw_theme")||"peach");
}
function closeSide(){document.body.classList.remove("sopen");document.getElementById("sbk").hidden=true;document.getElementById("menuBtn").setAttribute("aria-expanded","false")}
function openSide(){document.body.classList.add("sopen");document.getElementById("sbk").hidden=false;document.getElementById("menuBtn").setAttribute("aria-expanded","true");const f=document.querySelector("#side button");f&&f.focus()}
document.getElementById("menuBtn").onclick=()=>document.body.classList.contains("sopen")?closeSide():openSide();
document.getElementById("sbk").onclick=closeSide;
addEventListener("keydown",e=>{if(e.key==="Escape")closeSide()});
const upd=(k,id,f)=>{save(k,load(k).map(x=>x.id==id?f(x):x));draw()};
document.addEventListener("click",e=>{
  const t=e.target.closest("button");if(!t)return;
  if(t.dataset.go){cur=t.dataset.go;location.hash=cur;draw();scrollTo(0,0)}
  if(t.dataset.del){const[k,id]=t.dataset.del.split(":");save(k,load(k).filter(x=>x.id!=id));draw()}
  if(t.dataset.delcat!==undefined){const l=load("hw_cats");l.splice(+t.dataset.delcat,1);save("hw_cats",l);draw()}
  if(t.dataset.tog){const[k,id,f]=t.dataset.tog.split(":");upd(k,id,x=>({...x,[f]:!x[f]}))}
  if(t.hasAttribute("data-reset")&&confirm("ترجعي كل البيانات للتجريبية؟")){Object.keys(DEFAULTS).forEach(k=>localStorage.removeItem(k));draw()}
});
document.addEventListener("change",e=>{
  const s=e.target.dataset;
  if(s.st){const[k,id]=s.st.split(":");upd(k,id,x=>({...x,status:e.target.value}))}
  if(s.stock){upd("hw_products",s.stock,x=>({...x,stock:Math.max(0,+e.target.value||0)}))}
});
document.addEventListener("submit",e=>{
  const f=e.target,k=f.dataset.add;
  if(k){e.preventDefault();const d=Object.fromEntries(new FormData(f));
    if(k==="hw_cats"){const l=load(k);if(d.name.trim())l.push(d.name.trim());save(k,l)}
    else{const l=load(k);if(d.price!==undefined)d.price=+d.price;if(d.stock!==undefined)d.stock=+d.stock;if(d.pct!==undefined){d.pct=+d.pct;d.on=true}
      l.unshift({id:nid(l),...d});save(k,l)}
    draw()}
  if(f.hasAttribute("data-cd")){e.preventDefault();const x=Object.fromEntries(new FormData(f));save("hw_countdown",{on:!!x.on,end:x.end||"",ar:(x.ar||"").trim(),en:(x.en||"").trim()});draw()}
  if(f.hasAttribute("data-settings")){e.preventDefault();const d=Object.fromEntries(new FormData(f));d.fee=+d.fee;save("hw_settings",d);draw()}
});
addEventListener("hashchange",()=>{cur=location.hash.slice(1)||"dash";draw()});
const authed=()=>{try{return sessionStorage.getItem("hw_admin")==="1"}catch{return true}};
function showLogin(){
  document.body.innerHTML=`<div class="login"><form id="loginForm"><h1>${esc(load("hw_settings").store)}</h1><p>تسجيل الدخول للوحة الإدارة</p>
  <label>اسم المستخدم<input name="u" autocomplete="username" value="sarah" required></label><label>كلمة السر<input name="p" type="password" autocomplete="current-password" required autofocus></label>
  <button class="btn">دخول</button><p class="hint">نسخة تجريبية: اكتبي أي كلمة سر للدخول.</p><p class="hint"><a href="index.html" style="text-decoration:underline">الرجوع للمتجر</a></p></form></div>`;
  document.getElementById("loginForm").onsubmit=e=>{e.preventDefault();try{sessionStorage.setItem("hw_admin","1")}catch{}location.reload()};
  applyTheme(localStorage.getItem("hw_theme")||"peach");
}
document.addEventListener("click",e=>{if(e.target.closest("[data-logout]")){e.preventDefault();try{sessionStorage.removeItem("hw_admin")}catch{}location.href="admin.html"}});
if(authed())draw();else showLogin();
