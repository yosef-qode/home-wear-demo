// لوحة تحكم تجريبية على مثال لوحة Sara Dolls. كل البيانات في المتصفح فقط.
// Admin demo. Bilingual: all UI strings come from I18N[...].adm (admin-i18n.js), and the
// language switch is the storefront one, remembered per browser (hw_lang).
const A = (k, ...a) => t("adm." + k, ...a);
const num = (n) => Number(n).toLocaleString(LANG === "ar" ? "ar-EG" : "en-US");
const LOW = 3;
// Stored values stay as they are (Arabic in localStorage); these are display labels only.
const ORDER_ST = ["قيد الانتظار", "مؤكد", "تم الشحن", "تم التسليم", "ملغي"];
const ST_KEY = { "قيد الانتظار": "stPending", "مؤكد": "stConfirmed", "تم الشحن": "stShipped", "تم التسليم": "stDelivered", "ملغي": "stCancelled" };
const stLabel = (v) => (ST_KEY[v] ? A(ST_KEY[v]) : v);
const NAV = ["dash", "alerts", "orders", "products", "cats", "codes", "reviews", "msgs", "subs", "settings"];
const nid = (l) => Math.max(0, ...l.map((x) => x.id)) + 1;
const opts = (l, v) => l.map((x) => `<option${x === v ? " selected" : ""}>${esc(x)}</option>`).join("");
const optsSt = (v) => ORDER_ST.map((x) => `<option value="${esc(x)}"${x === v ? " selected" : ""}>${esc(stLabel(x))}</option>`).join("");
const field = (label, name, extra = "") => `<label>${label}<input name="${name}" ${extra}></label>`;
const tbl = (head, rows) => rows.length
  ? `<div class="tbl"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`
  : `<p class="empty">${A("empty")}</p>`;
const panel = (h, body) => `<div class="panel"><h3>${h}</h3>${body}</div>`;
const del = (k, id) => `<button data-del="${k}:${id}">${A("del")}</button>`;

function counts() {
  const o = load("hw_orders"), p = products(), m = load("hw_msgs");
  return {
    rev: o.filter((x) => x.status !== "ملغي").reduce((s, x) => s + x.total, 0), orders: o.length, pending: o.filter((x) => x.status === "قيد الانتظار").length,
    prods: p.length, low: p.filter((x) => x.stock <= LOW),
    unread: m.filter((x) => !x.read).length, subs: load("hw_subs").length
  };
}
const V = {
  dash() {
    const c = counts(), ic = A("icons"), vals = [[egp(c.rev), A("rev")], [c.orders, A("ordersTotal")], [c.prods, A("prodsN")], [c.pending, A("pendingN")], [c.unread, A("unreadN")], [c.subs, A("subsN")]], st = (n, v, l) => `<div class="stat"><div class="ic">${n}</div><b>${typeof v === "number" ? num(v) : v}</b><span>${l}</span></div>`;
    return `<h1>${A("dash")}</h1><p class="lead">${A("leadDash", esc(storeName(load("hw_settings"))))}</p>
  <div class="stats">${ic.map((x, i) => st(x, vals[i][0], vals[i][1])).join("")}</div>
  ${c.low.length ? `<div class="warn" style="margin-bottom:18px">${A("lowWarn", c.low.length)}<button class="linkbtn" data-go="products">${A("lowWarnLink")}</button>.</div>` : ""}
  <div class="dgrid">${panel(A("latest"), tbl([A("thId"), A("thCustomer"), A("thTotal"), A("thStatus")], load("hw_orders").slice(0, 5).map((o) => `<tr><td>${o.id}</td><td>${esc(o.name)}</td><td>${egp(o.total)}</td><td><span class="pill">${esc(stLabel(o.status))}</span></td></tr>`)))}
  ${panel(A("byStatus"), `<div class="bars">${((o) => ORDER_ST.map((s) => { const n = o.filter((x) => x.status === s).length; return `<div><div class="bl"><span>${esc(stLabel(s))}</span><b>${num(n)}</b></div><div class="bt"><i style="width:${o.length ? Math.round(n / o.length * 100) : 0}%"></i></div></div>` }).join(""))(load("hw_orders"))}</div>`)}</div>`;
  },
  alerts() {
    const c = counts(), a = [];
    if (c.pending) a.push(A("alertPending", c.pending));
    if (c.unread) a.push(A("alertUnread", c.unread));
    c.low.forEach((p) => a.push(A("alertLow", prodName(p), p.stock)));
    return `<h1>${A("alerts")}</h1><p class="lead">${A("leadAlerts")}</p>${panel(A("now"), a.length ? `<ul class="list">${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p class="empty">${A("noAlerts")}</p>`)}`;
  },
  orders() {
    return `<h1>${A("orders")}</h1><p class="lead">${A("leadOrders")}</p>${panel(A("allOrders"), tbl([A("thId"), A("thCustomer"), A("thAddr"), A("thItems"), A("thPay"), A("thTotal"), A("thStatus"), ""],
      load("hw_orders").map((o) => `<tr><td>${o.id}</td><td>${esc(o.name)}</td><td>${esc(o.city)}</td><td>${esc(o.items)}</td><td>${o.pay === "instapay" ? A("payInsta") : A("payCod")}</td><td>${egp(o.total)}</td>
  <td><select data-st="hw_orders:${o.id}" aria-label="${esc(A("statusAria", o.id))}">${optsSt(o.status)}</select></td><td>${del("hw_orders", o.id)}</td></tr>`)))}`;
  },
  products() {
    return `<h1>${A("products")}</h1><p class="lead">${A("leadProds")}</p>${panel(A("addProd"), `<form data-add="hw_products">
  ${field(A("nameAr"), "name", "required")}${field(A("nameEn"), "name_en", 'dir="ltr"')}<div class="row2"><label>${A("catLbl")}<select name="cat">${opts(load("hw_cats"))}</select></label>${field(A("priceLbl"), "price", 'type="number" min="0" required')}</div>
  <div class="row2">${field(A("sizes"), "size", 'value="S-XL"')}${field(A("stockLbl"), "stock", 'type="number" min="0" value="10"')}</div>${field(A("imgLbl"), "img", 'type="url"')}
  <button class="btn" style="margin-top:16px">${A("addBtn")}</button></form>`)}
  ${panel(A("currentProds"), tbl([A("thName"), A("thCat"), A("thPrice"), A("thStock"), ""], products().map((p) => `<tr><td>${esc(prodName(p))}</td><td>${esc(catName(p.cat))}</td><td>${egp(p.price)}</td>
  <td><input type="number" min="0" value="${p.stock ?? 0}" data-stock="${p.id}" aria-label="${esc(A("stockAria", prodName(p)))}" style="width:70px"> ${p.stock <= LOW ? `<span class="pill">${p.stock === 0 ? A("out") : A("low")}</span>` : ""}</td><td>${del("hw_products", p.id)}</td></tr>`)))}`;
  },
  cats() {
    return `<h1>${A("cats")}</h1><p class="lead">${A("leadCats")}</p>${panel(A("addCat"), `<form data-add="hw_cats" class="inl">${field(A("catName"), "name", "required")}<button class="btn">${A("addBtn")}</button></form>`)}
  ${panel(A("catsList"), `<ul class="list">${load("hw_cats").map((c, i) => `<li><span>${esc(catName(c))}</span><span class="acts"><button data-delcat="${i}">${A("del")}</button></span></li>`).join("")}</ul>`)}`;
  },
  codes() {
    return `<h1>${A("codes")}</h1><p class="lead">${A("leadCodes")}</p>${panel(A("addCode"), `<form data-add="hw_codes" class="inl">${field(A("code"), "code", "required")}${field(A("pct"), "pct", 'type="number" min="1" max="90" required')}<button class="btn">${A("addBtn")}</button></form>`)}
  ${panel(A("codesList"), tbl([A("thCode"), A("thDisc"), A("thStatus"), ""], load("hw_codes").map((c) => `<tr><td>${esc(c.code)}</td><td>${c.pct}%</td><td><button data-tog="hw_codes:${c.id}:on">${c.on ? A("onOff") : A("offOn")}</button></td><td>${del("hw_codes", c.id)}</td></tr>`)))}`;
  },
  reviews() {
    return `<h1>${A("reviews")}</h1><p class="lead">${A("leadReviews")}</p>${panel(A("reviewsList"), load("hw_reviews").length ? `<ul class="list">${load("hw_reviews").map((r) => `<li><span><b>${esc(r.name)}</b> ${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}<br>${esc(r.text)}</span><span class="acts"><button data-tog="hw_reviews:${r.id}:shown">${r.shown ? A("hideIt") : A("showIt")}</button>${del("hw_reviews", r.id)}</span></li>`).join("")}</ul>` : `<p class="empty">${A("noReviews")}</p>`)}`;
  },
  msgs() {
    return `<h1>${A("msgs")}</h1><p class="lead">${A("leadMsgs")}</p>${panel(A("inbox"), load("hw_msgs").length ? `<ul class="list">${load("hw_msgs").map((m) => `<li class="${m.read ? "" : "unread"}"><span>${esc(m.name)}: ${esc(m.text)}</span><span class="acts"><button data-tog="hw_msgs:${m.id}:read">${m.read ? A("markUnread") : A("markRead")}</button>${del("hw_msgs", m.id)}</span></li>`).join("")}</ul>` : `<p class="empty">${A("noMsgs")}</p>`)}`;
  },
  subs() {
    return `<h1>${A("subs")}</h1><p class="lead">${A("leadSubs")}</p>${panel(A("addSub"), `<form data-add="hw_subs" class="inl">${field(A("emailLbl"), "email", 'type="email" required')}<button class="btn">${A("addBtn")}</button></form>`)}
  ${panel(A("subsList"), tbl([A("emailLbl"), ""], load("hw_subs").map((s) => `<tr><td>${esc(s.email)}</td><td>${del("hw_subs", s.id)}</td></tr>`)))}`;
  },
  settings() {
    const s = load("hw_settings");
    return `<h1>${A("settings")}</h1><p class="lead">${A("leadSettings")}</p>
  <form data-settings>
  ${panel(A("store"), `<div class="row2">${field(A("storeNameAr"), "store_name_ar", `dir="auto" value="${esc(s.store_name_ar)}" required`)}${field(A("storeNameEn"), "store_name", `dir="ltr" value="${esc(s.store_name)}" required`)}</div>
  ${field(A("annAr"), "announcement_bar_text", `dir="auto" value="${esc(s.announcement_bar_text)}"`)}${field(A("annEn"), "announcement_bar_text_en", `dir="ltr" value="${esc(s.announcement_bar_text_en)}"`)}`)}
  ${panel(A("contact"), `<div class="row2">${field(A("whatsapp"), "whatsapp_number", `dir="ltr" value="${esc(s.whatsapp_number)}" inputmode="numeric"`)}${field(A("instapay"), "instapay_number", `dir="ltr" value="${esc(s.instapay_number)}"`)}</div>
  <p class="lead" style="margin-top:10px">${A("payNote")}</p>`)}
  ${panel(A("social"), `${field(A("instagram"), "instagram_url", `dir="ltr" type="url" placeholder="https://" value="${esc(s.instagram_url)}"`)}${field(A("facebook"), "facebook_url", `dir="ltr" type="url" placeholder="https://" value="${esc(s.facebook_url)}"`)}${field(A("tiktok"), "tiktok_url", `dir="ltr" type="url" placeholder="https://" value="${esc(s.tiktok_url)}"`)}`)}
  ${panel(A("shipping"), `<div class="row2">${field(A("flatFee"), "flat_shipping_fee", `type="number" min="0" value="${s.flat_shipping_fee}"`)}${field(A("freeFrom"), "free_shipping_threshold", `type="number" min="0" value="${s.free_shipping_threshold}"`)}</div>`)}
  <button class="btn" style="margin:0 0 18px">${A("saveSettings")}</button></form>
  ${panel(A("cdTitle"), ((c) => `<form data-cd><label class="chk"><input type="checkbox" name="on"${c.on ? " checked" : ""}> ${A("cdShow")}</label>
  <div class="row2">${field(A("cdEnd"), "end", `type="datetime-local" value="${esc(c.end)}"`)}${field(A("cdAr"), "ar", `dir="auto" value="${esc(c.ar)}" placeholder="عرض الشتا ينتهي بعد"`)}</div>
  ${field(A("cdEn"), "en", `dir="ltr" value="${esc(c.en)}" placeholder="Winter sale ends in"`)}
  <p class="lead" style="margin-top:10px">${A("cdHint")}</p><button class="btn" style="margin-top:8px">${A("save")}</button></form>`)(load("hw_countdown")))}
  ${panel(A("colors"), `<p class="lead">${A("colorsLead")}</p><div class="themes" style="display:flex;flex-wrap:wrap;gap:8px">${themeButtons()}</div>`)}
  ${panel(A("demoData"), `<button class="btn ghost" data-reset style="margin:0">${A("resetBtn")}</button>`)}`;
  }
};
let cur = location.hash.slice(1) || "dash";
function draw() {
  if (!authed()) return showLogin();
  if (!V[cur]) cur = "dash";
  const c = counts();
  const badge = { alerts: c.pending + c.unread + c.low.length, orders: c.pending, msgs: c.unread };
  const st = load("hw_settings");
  document.getElementById("side").innerHTML = `<div class="brand">${esc(storeName(st))}</div><div class="sub">${A("brandSub")}</div>` +
    NAV.map((k) => `<button data-go="${k}"${k === cur ? ' aria-current="page"' : ""}>${A(k)}${badge[k] ? `<span class="bdg">${num(badge[k])}</span>` : ""}</button>`).join("") +
    `<hr><a href="index.html">${A("viewStore")}</a><a href="admin.html" data-logout>${A("logout")}</a>`;
  document.getElementById("main").innerHTML = V[cur]();
  document.querySelectorAll("#main table").forEach((t) => { const hs = [...t.querySelectorAll("th")].map((x) => x.textContent); t.querySelectorAll("tbody tr").forEach((r) => [...r.children].forEach((cc, i) => { if (hs[i]) cc.dataset.l = hs[i] })) });
  document.getElementById("curTitle").textContent = A(cur);
  document.title = A("pageTitle");
  closeSide();
  applyTheme(localStorage.getItem("hw_theme") || "peach");
}
function closeSide() { document.body.classList.remove("sopen"); document.getElementById("sbk").hidden = true; document.getElementById("menuBtn").setAttribute("aria-expanded", "false") }
function openSide() { document.body.classList.add("sopen"); document.getElementById("sbk").hidden = false; document.getElementById("menuBtn").setAttribute("aria-expanded", "true"); const f = document.querySelector("#side button"); f && f.focus() }
document.getElementById("menuBtn").onclick = () => document.body.classList.contains("sopen") ? closeSide() : openSide();
document.getElementById("sbk").onclick = closeSide;
addEventListener("keydown", (e) => { if (e.key === "Escape") closeSide() });
const upd = (k, id, f) => { save(k, load(k).map((x) => x.id == id ? f(x) : x)); draw() };
document.addEventListener("click", (e) => {
  const t = e.target.closest("button"); if (!t) return;
  if (t.dataset.go) { cur = t.dataset.go; location.hash = cur; draw(); scrollTo(0, 0) }
  if (t.dataset.del) { const [k, id] = t.dataset.del.split(":"); save(k, load(k).filter((x) => x.id != id)); draw() }
  if (t.dataset.delcat !== undefined) { const l = load("hw_cats"); l.splice(+t.dataset.delcat, 1); save("hw_cats", l); draw() }
  if (t.dataset.tog) { const [k, id, f] = t.dataset.tog.split(":"); upd(k, id, (x) => ({ ...x, [f]: !x[f] })) }
  if (t.hasAttribute("data-reset") && confirm(A("resetAsk"))) { Object.keys(DEFAULTS).forEach((k) => localStorage.removeItem(k)); draw() }
});
document.addEventListener("change", (e) => {
  const s = e.target.dataset;
  if (s.st) { const [k, id] = s.st.split(":"); upd(k, id, (x) => ({ ...x, status: e.target.value })) }
  if (s.stock) { upd("hw_products", s.stock, (x) => ({ ...x, stock: Math.max(0, +e.target.value || 0) })) }
});
document.addEventListener("submit", (e) => {
  const f = e.target, k = f.dataset.add;
  if (k) {
    e.preventDefault(); const d = Object.fromEntries(new FormData(f));
    if (k === "hw_cats") { const l = load(k); if (d.name.trim()) l.push(d.name.trim()); save(k, l) }
    else {
      const l = load(k); if (d.price !== undefined) d.price = +d.price; if (d.stock !== undefined) d.stock = +d.stock; if (d.pct !== undefined) { d.pct = +d.pct; d.on = true }
      l.unshift({ id: nid(l), ...d }); save(k, l)
    }
    draw()
  }
  if (f.hasAttribute("data-cd")) { e.preventDefault(); const x = Object.fromEntries(new FormData(f)); save("hw_countdown", { on: !!x.on, end: x.end || "", ar: (x.ar || "").trim(), en: (x.en || "").trim() }); draw() }
  if (f.hasAttribute("data-settings")) { e.preventDefault(); const d = Object.fromEntries(new FormData(f)); d.flat_shipping_fee = Math.max(0, +d.flat_shipping_fee || 0); d.free_shipping_threshold = Math.max(0, +d.free_shipping_threshold || 0); d.whatsapp_number = (d.whatsapp_number || "").replace(/\D/g, ""); ["instagram_url", "facebook_url", "tiktok_url"].forEach((k) => { if (d[k] && !/^https?:\/\//i.test(d[k])) d[k] = "" }); save("hw_settings", { ...load("hw_settings"), ...d }); draw() }
});
addEventListener("hashchange", () => { cur = location.hash.slice(1) || "dash"; draw() });
const authed = () => { try { return sessionStorage.getItem("hw_admin") === "1" } catch { return true } };
function showLogin() {
  document.body.innerHTML = `<div class="login"><form id="loginForm"><h1>${esc(storeName(load("hw_settings")))}</h1><p>${A("loginTitle")}</p>
  <label>${A("username")}<input name="u" autocomplete="username" value="sarah" required></label><label>${A("password")}<input name="p" type="password" autocomplete="current-password" required autofocus></label>
  <button class="btn">${A("enter")}</button><p class="hint">${A("loginHint")}</p><p class="hint"><a href="index.html" style="text-decoration:underline">${A("backStore")}</a></p>
  <p class="hint"><button type="button" id="langBtn" class="langbtn">${t("langBtn")}</button></p></form></div>`;
  document.getElementById("loginForm").onsubmit = (e) => { e.preventDefault(); try { sessionStorage.setItem("hw_admin", "1") } catch { } location.reload() };
  document.title = A("pageTitle");
  applyTheme(localStorage.getItem("hw_theme") || "peach");
}
document.addEventListener("click", (e) => { if (e.target.closest("[data-logout]")) { e.preventDefault(); try { sessionStorage.removeItem("hw_admin") } catch { } location.href = "admin.html" } });
// the language switch re-renders whichever admin screen is showing
window.hwRerender = () => { if (!document.getElementById("side")) { showLogin(); return } if (authed()) draw(); else showLogin() };
if (authed()) draw(); else showLogin();
