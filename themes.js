// قوايم الألوان: بتتبدل من الشريط اللي تحت الصفحة، والاختيار بيتحفظ في المتصفح.
const THEMES=[
 {id:"peach",name:"خوخي حيوي",tag:"الأساسي",v:{cream:"#fff3ea",sand:"#ffdfc9",blush:"#ffc3a3",rose:"#ff7b5c",rd:"#c93a1c",rh:"#a92e14",cocoa:"#4a2620",muted:"#6e4a3b",line:"#f6cdb6"}},
 {id:"light",name:"خوخي فاتح",tag:"أفتح",v:{cream:"#fff7f2",sand:"#ffe8da",blush:"#ffd2bd",rose:"#ff9f84",rd:"#bd4125",rh:"#a2341b",cocoa:"#4a2a24",muted:"#6e4b3f",line:"#f8d9c7"}},
 {id:"deep",name:"خوخي غامق",tag:"أعمق",v:{cream:"#fdeee4",sand:"#fbd2b8",blush:"#f6a98a",rose:"#ee5a38",rd:"#b52e0d",rh:"#982508",cocoa:"#42201a",muted:"#68422f",line:"#efc0a4"}},
 {id:"coral",name:"مرجاني",tag:"أحمر أكتر",v:{cream:"#fff1ee",sand:"#ffd9d2",blush:"#ffb8ac",rose:"#ff6a5e",rd:"#c3302a",rh:"#a62621",cocoa:"#4a2321",muted:"#6e4543",line:"#f6c9c2"}},
 {id:"terracotta",name:"تيراكوتا",tag:"ترابي",v:{cream:"#faf0e8",sand:"#f1d6c3",blush:"#e4b093",rose:"#d5764f",rd:"#9f4224",rh:"#86361c",cocoa:"#41261d",muted:"#664638",line:"#e8cdb8"}},
 {id:"apricot",name:"مشمشي",tag:"أصفر أكتر",v:{cream:"#fff5e8",sand:"#ffe3c2",blush:"#ffcb94",rose:"#ff9d4d",rd:"#a8530e",rh:"#8f450a",cocoa:"#47291a",muted:"#6b4a30",line:"#f6d5b0"}},
 {id:"salmon",name:"سلمون",tag:"وردي أكتر",v:{cream:"#fff2f0",sand:"#ffdcd6",blush:"#fabfb4",rose:"#f2897a",rd:"#b8423a",rh:"#9e362f",cocoa:"#472826",muted:"#6c4846",line:"#f2cdc6"}}
];
function applyTheme(id){
  const t=THEMES.find(x=>x.id===id)||THEMES[0], r=document.documentElement.style;
  for(const k in t.v)r.setProperty("--"+k,t.v[k]);
  try{localStorage.setItem("hw_theme",t.id)}catch{}
  document.querySelectorAll("[data-theme]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.theme===t.id));
}
function themeButtons(){
  return THEMES.map(t=>`<button type="button" class="tbtn" data-theme="${t.id}" aria-pressed="false"><i style="background:${t.v.rose};border-color:${t.v.rd}"></i>${t.name}<small>${t.tag}</small></button>`).join("");
}
const STYLES=[
 {id:"soft",name:"ناعم",tag:"دائري وهادي"},
 {id:"editorial",name:"مجلة",tag:"خطوط رفيعة وزوايا حادة"},
 {id:"bold",name:"جريء",tag:"حدود سميكة وظل"},
 {id:"glass",name:"زجاجي",tag:"شفاف وضبابي"},
 {id:"minimal",name:"بسيط",tag:"مساحات واسعة"}
];
function applyStyle(id){
  const s=STYLES.find(x=>x.id===id)||STYLES[0];
  document.documentElement.setAttribute("data-style",s.id);
  try{localStorage.setItem("hw_style",s.id)}catch{}
  document.querySelectorAll("[data-style-id]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.styleId===s.id));
}
(function(){
  let id="peach",st="soft";try{id=localStorage.getItem("hw_theme")||"peach";st=localStorage.getItem("hw_style")||"soft"}catch{}
  applyTheme(id);applyStyle(st);
  document.addEventListener("DOMContentLoaded",()=>{
    const p=document.createElement("div");p.className="stylepanel";p.id="stylePanel";p.setAttribute("role","dialog");p.setAttribute("aria-label","الستايل والألوان");
    p.innerHTML='<div class="dhead"><h3 style="font-size:22px">الستايل والألوان</h3><button class="xbtn" id="closeStyle" aria-label="إغلاق">✕</button></div><h4>الستايل</h4><div class="chips">'+STYLES.map(s=>`<button type="button" class="sbtn" data-style-id="${s.id}" aria-pressed="false">${s.name}<small>${s.tag}</small></button>`).join("")+'</div><h4>الألوان</h4><div class="chips">'+themeButtons()+'</div>';
    document.body.appendChild(p);
    const fab=document.createElement("button");fab.className="stylefab";fab.id="styleFab";fab.textContent="الستايل والألوان";document.body.appendChild(fab);
    applyTheme(id);applyStyle(st);
  });
  document.addEventListener("click",e=>{
    const b=e.target.closest("[data-theme]");if(b)applyTheme(b.dataset.theme);
    const s=e.target.closest("[data-style-id]");if(s)applyStyle(s.dataset.styleId);
    const p=document.getElementById("stylePanel");if(!p)return;
    if(e.target.closest("#styleFab,#tabStyle"))p.classList.toggle("open");
    else if(e.target.closest("#closeStyle")||!e.target.closest("#stylePanel"))p.classList.remove("open");
  });
})();
