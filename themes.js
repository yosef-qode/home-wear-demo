// قوايم الألوان: بتتبدل من الشريط اللي تحت الصفحة، والاختيار بيتحفظ في المتصفح.
const THEMES=[
 {id:"rose",name:"وردي كريمي",tag:"بناتي",v:{cream:"#fbf6ef",sand:"#f1e6d8",blush:"#f2d5d0",rose:"#c98b8b",rd:"#a35a5f",rh:"#8b484e",cocoa:"#4a3532",muted:"#705c56",line:"#e6d8c9"}},
 {id:"powder",name:"بودرة",tag:"بناتي",v:{cream:"#fdf5f5",sand:"#f7e4e6",blush:"#f4cfd6",rose:"#d98a9b",rd:"#a8475f",rh:"#8f3a50",cocoa:"#43292f",muted:"#70535a",line:"#ecd3d8"}},
 {id:"lilac",name:"لافندر",tag:"هادي",v:{cream:"#f8f3f8",sand:"#ebe1f0",blush:"#dccbe8",rose:"#a98bc4",rd:"#6f4c93",rh:"#5b3b7c",cocoa:"#35283f",muted:"#63566c",line:"#ddd2e6"}},
 {id:"peach",name:"خوخي حيوي",tag:"دافي",v:{cream:"#fff3ea",sand:"#ffdfc9",blush:"#ffc3a3",rose:"#ff7b5c",rd:"#c93a1c",rh:"#a92e14",cocoa:"#4a2620",muted:"#6e4a3b",line:"#f6cdb6"}},
 {id:"cocoa",name:"كاكاو",tag:"دافي",v:{cream:"#faf3ea",sand:"#eddcc6",blush:"#e2c3a8",rose:"#b98563",rd:"#8a5232",rh:"#70402a",cocoa:"#3d2a20",muted:"#6c5647",line:"#e3d1ba"}},
 {id:"sage",name:"ميرمية",tag:"هادي",v:{cream:"#f6f4ec",sand:"#e6e9d8",blush:"#d3dfc8",rose:"#8fae8b",rd:"#4f7350",rh:"#3f5d41",cocoa:"#2f3b2f",muted:"#556252",line:"#d9dfca"}},
 {id:"sky",name:"سماوي",tag:"هادي",v:{cream:"#f3f7fa",sand:"#e1ecf3",blush:"#cfe0ee",rose:"#86a9c6",rd:"#3f6d95",rh:"#305a7e",cocoa:"#28374a",muted:"#516271",line:"#d3e0ea"}}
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
