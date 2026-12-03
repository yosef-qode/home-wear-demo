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
(function(){
  let id="peach";try{id=localStorage.getItem("hw_theme")||"peach"}catch{}
  applyTheme(id);
  document.addEventListener("DOMContentLoaded",()=>{
    const bar=document.createElement("div");bar.className="themebar";bar.setAttribute("role","group");bar.setAttribute("aria-label","قوايم الألوان");
    bar.innerHTML="<span>جرّبي الألوان:</span>"+themeButtons();document.body.appendChild(bar);applyTheme(id);
  });
  document.addEventListener("click",e=>{const b=e.target.closest("[data-theme]");if(b)applyTheme(b.dataset.theme)});
})();
