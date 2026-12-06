"use strict";
// ===== CONFIGURA ESTA LÍNEA CON TU SITE KEY REAL DE TURNSTILE =====
const API = "https://api.goyasbakery.cl";
const TS_KEY = "1x00000000000000000000AA"; // clave de PRUEBA
// ==================================================================

const $ = s => document.querySelector(s);
const clp = n => "$" + Number(n).toLocaleString("es-CL");
const hex = c => (/^#[0-9a-f]{3,8}$/i.test(c) ? c : "#dddddd");
let data, cart = [], token = "", timer, uid = 0, cur = null, tsId = null, lastUrl = null;

try { cart = JSON.parse(localStorage.getItem("cart") || "[]"); } catch { cart = []; }
const persist = () => { try { localStorage.setItem("cart", JSON.stringify(cart)); } catch {} };

function h(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") e.className = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v);
  }
  e.append(...kids);
  return e;
}
function toast(t) { const x = $("#toast"); x.textContent = t; x.classList.add("on"); setTimeout(() => x.classList.remove("on"), 1800); }

/* ---------- Ilustración de torta (SVG generado) ---------- */
const DECO = {
  cherries: T => [[100, T - 6], [70, T + 2], [130, T + 2]].map(([x, y]) =>
    `<path d="M${x} ${y}q4-14 13-17" stroke="#3b7a2a" stroke-width="1.8" fill="none"/><circle cx="${x}" cy="${y}" r="8.5" fill="#B3112F"/><circle cx="${x - 3}" cy="${y - 3}" r="2.6" fill="#fff" opacity=".75"/>`).join(""),
  cream: T => [[58, T], [80, T + 8], [100, T + 11], [120, T + 8], [142, T]].map(([x, y]) =>
    `<circle cx="${x}" cy="${y}" r="8" fill="#fff" stroke="#000" stroke-opacity=".1"/><circle cx="${x}" cy="${y - 1}" r="2" fill="#9A6A3A" opacity=".8"/>`).join(""),
  shave: T => [[58, T + 1, 20], [74, T - 6, -30], [90, T + 6, 35], [108, T - 4, -15], [124, T + 7, 40], [140, T - 2, -35], [100, T + 12, 10], [80, T + 12, -20]].map(([x, y, r]) =>
    `<rect x="${x - 6}" y="${y - 1.6}" width="12" height="3.2" rx="1.6" fill="#2A120D" transform="rotate(${r} ${x} ${y})"/>`).join(""),
  dust: T => [[55, T], [70, T - 6], [88, T + 4], [104, T - 8], [120, T + 3], [136, T - 5], [148, T + 2], [95, T + 10], [66, T + 8], [128, T + 11], [112, T + 2], [80, T - 2]].map(([x, y]) =>
    `<circle cx="${x}" cy="${y}" r="2.6" fill="#fff" opacity=".92"/>`).join(""),
  nuts: T => [[62, T + 2, 20], [82, T - 5, -25], [100, T + 6, 15], [120, T - 3, -20], [138, T + 3, 25], [90, T + 12, -10], [112, T + 12, 30]].map(([x, y, r]) =>
    `<ellipse cx="${x}" cy="${y}" rx="6.5" ry="4.2" fill="#9A6532" transform="rotate(${r} ${x} ${y})"/><ellipse cx="${x - 1.5}" cy="${y - 1.2}" rx="2.4" ry="1.2" fill="#C48B52" transform="rotate(${r} ${x} ${y})"/>`).join(""),
  orange: T => [[70, T + 2], [100, T + 8], [130, T + 2]].map(([x, y]) =>
    `<circle cx="${x}" cy="${y}" r="10" fill="#FF8F1F" stroke="#fff" stroke-width="2"/><path d="M${x} ${y - 9}V${y + 9}M${x - 9} ${y}H${x + 9}M${x - 6.4} ${y - 6.4}L${x + 6.4} ${y + 6.4}M${x + 6.4} ${y - 6.4}L${x - 6.4} ${y + 6.4}" stroke="#fff" stroke-width="1.2"/>`).join(""),
  pineapple: T => [[68, T + 2], [100, T + 8], [132, T + 2]].map(([x, y]) =>
    `<circle cx="${x}" cy="${y}" r="9.5" fill="#F7D63A" stroke="#E0B21F" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.8" fill="#FFFDF2"/>`).join(""),
  carrot: T => [[72, T + 4], [100, T + 10], [128, T + 4]].map(([x, y]) =>
    `<path d="M${x - 8} ${y - 4}L${x + 8} ${y - 4}L${x} ${y + 12}Z" fill="#F07B1D"/><path d="M${x} ${y - 4}q-5-9-1-13M${x} ${y - 4}q6-8 2-13" stroke="#3B8A2B" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join(""),
  caramel: T => `<ellipse cx="82" cy="${T - 4}" rx="16" ry="3.4" fill="#fff" opacity=".35"/><ellipse cx="126" cy="${T + 4}" rx="8" ry="2.2" fill="#fff" opacity=".3"/>`,
  fruit: T => [[72, T + 2, "#C0183B"], [100, T + 8, "#2F8F3A"], [128, T + 2, "#E8A21B"]].map(([x, y, c]) =>
    `<circle cx="${x}" cy="${y}" r="8" fill="${c}"/><circle cx="${x - 2.5}" cy="${y - 2.5}" r="2.2" fill="#fff" opacity=".6"/>`).join("")
};

function cakeSVG(p) {
  const id = "k" + (++uid), T = 56, H = 80, L = p.layers.map(hex), n = L.length, lh = H / n, top = hex(p.top || "#fff");
  const y = i => T + i * lh, rim = x => T + 16 * Math.sqrt(Math.max(0, 1 - ((x - 100) / 70) ** 2));
  let s = `<svg viewBox="0 0 200 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
  <linearGradient id="${id}s" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".16"/><stop offset=".28" stop-color="#fff" stop-opacity=".2"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>
  <radialGradient id="${id}t" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity=".04"/></radialGradient>
  <clipPath id="${id}c"><path d="M30 ${T}V${T + H}A70 16 0 0 0 170 ${T + H}V${T}Z"/></clipPath></defs>
  <ellipse cx="100" cy="${T + H + 18}" rx="92" ry="16" fill="#000" opacity=".14"/>
  <ellipse cx="100" cy="${T + H + 10}" rx="88" ry="19" fill="#fff"/><ellipse cx="100" cy="${T + H + 10}" rx="88" ry="19" fill="none" stroke="#000" stroke-opacity=".1"/>
  <g clip-path="url(#${id}c)"><rect x="30" y="${T}" width="140" height="${H + 20}" fill="${L[n - 1]}"/>`;
  for (let i = 0; i < n - 1; i++) {
    const a = y(i), b = y(i + 1);
    s += `<path d="M30 ${a}A70 16 0 0 0 170 ${a}L170 ${b}A70 16 0 0 1 30 ${b}Z" fill="${L[i]}"/>`;
  }
  for (let i = 1; i < n; i++) s += `<path d="M30 ${y(i)}A70 16 0 0 0 170 ${y(i)}" fill="none" stroke="#000" stroke-opacity=".1" stroke-width="1.2"/>`;
  s += `<rect x="30" y="${T}" width="140" height="${H + 20}" fill="url(#${id}s)"/></g>`;
  if (p.drip) {
    s += `<path d="M30 ${T}V${T + 7}A70 16 0 0 0 170 ${T + 7}V${T}Z" fill="${top}"/><path d="M30 ${T}V${T + 7}A70 16 0 0 0 170 ${T + 7}V${T}Z" fill="url(#${id}s)"/>`;
    [[44, 15], [64, 26], [90, 12], [116, 22], [140, 14], [158, 25]].forEach(([x, len]) => {
      s += `<rect x="${x - 5}" y="${rim(x) - 2}" width="10" height="${len + 7}" rx="5" fill="${top}"/><rect x="${x - 5}" y="${rim(x) - 2}" width="10" height="${len + 7}" rx="5" fill="url(#${id}s)"/>`;
    });
  }
  s += `<ellipse cx="100" cy="${T}" rx="70" ry="16" fill="${top}"/><ellipse cx="100" cy="${T}" rx="70" ry="16" fill="url(#${id}t)"/>`;
  String(p.deco || "").split(",").forEach(d => { if (DECO[d.trim()]) s += DECO[d.trim()](T); });
  return s + "</svg>";
}

function art(p) {
  const box = h("div", { class: "art" });
  box.style.background = hex(p.tint || "#FFEDEF");
  if (typeof p.image === "string" && /^img\/[\w.-]+\.(jpg|jpeg|png|webp)$/i.test(p.image))
    box.append(h("img", { src: p.image, alt: "Torta " + p.name, loading: "lazy" }));
  else box.insertAdjacentHTML("beforeend", cakeSVG(p));
  return box;
}

/* ---------- Catálogo ---------- */
const fromPrice = p => Math.min(...Object.values(p.sizes));
function renderGrid() {
  const g = $("#grid"); g.replaceChildren();
  data.products.forEach(p => g.append(h("button", { type: "button", class: "card", onclick: () => openProduct(p) },
      art(p), h("div", { class: "cbody" }, h("h3", {}, p.name),
        h("div", { class: "price" }, h("small", {}, "desde "), clp(fromPrice(p)))), h("span", { class: "plus", "aria-hidden": "true" }, "+"))));
}

function openProduct(p) {
  cur = { p, size: Object.keys(p.sizes)[0], qty: 1 };
  const b = $("#pdb"); b.replaceChildren();
  const a = art(p); a.classList.add("pa");
  const btn = h("button", { type: "button", class: "btn", onclick: addCurrent });
  const out = h("output", {}, "1");
  const upd = () => { out.textContent = cur.qty; btn.textContent = `Agregar · ${clp(p.sizes[cur.size] * cur.qty)}`; };
  const pills = h("div", { class: "pills", role: "radiogroup", "aria-label": "Tamaño" },
    ...Object.keys(p.sizes).map((s, i) => {
      const r = h("input", { type: "radio", name: "sz", value: s, onchange: () => { cur.size = s; upd(); } });
      if (i === 0) r.checked = true;
      return h("label", { class: "pill" }, r, h("span", {}, `${s} porciones`, h("b", {}, clp(p.sizes[s]))));
    }));
  const note = h("input", { id: "pnote", maxlength: "60", placeholder: "Ej: Feliz cumpleaños Sofía" });
  b.append(a, h("h2", {}, p.name), h("p", {}, p.desc),
    h("label", { class: "l" }, "Tamaño"), pills,
    h("label", { class: "l", for: "pnote" }, "Dedicatoria (opcional)"), note,
    h("div", { class: "act" },
      h("div", { class: "q" },
        h("button", { type: "button", "aria-label": "Menos", onclick: () => { cur.qty = Math.max(1, cur.qty - 1); upd(); } }, "−"), out,
        h("button", { type: "button", "aria-label": "Más", onclick: () => { cur.qty = Math.min(10, cur.qty + 1); upd(); } }, "+")), btn));
  upd(); $("#pd").showModal();
}

function addCurrent() {
  const note = $("#pnote").value.trim().slice(0, 60);
  const it = cart.find(i => i.id === cur.p.id && i.size === cur.size && (i.note || "") === note);
  if (it) it.qty = Math.min(10, it.qty + cur.qty); else cart.push({ id: cur.p.id, size: cur.size, qty: cur.qty, note });
  lastUrl = null; $("#pd").close(); render(); toast("Agregado al pedido");
}

/* ---------- Pedido ---------- */
const prod = id => data.products.find(p => p.id === id);
const localSub = () => cart.reduce((a, i) => a + prod(i.id).sizes[i.size] * i.qty, 0);

function render() {
  persist();
  const n = cart.reduce((a, i) => a + i.qty, 0);
  $("#cnt").textContent = n;
  $("#bar").hidden = !n;
  $("#barTxt").textContent = `Ver pedido · ${n} · ${clp(localSub())}`;
  const box = $("#ci"); box.replaceChildren();
  cart.forEach((it, idx) => {
    const p = prod(it.id);
    const ch = d => { it.qty += d; if (it.qty < 1) cart.splice(idx, 1); else it.qty = Math.min(10, it.qty); render(); showCartState(); };
    const out = h("output", {}, String(it.qty));
    box.append(h("div", { class: "it" },
      h("div", {}, h("strong", {}, p.name), h("small", {}, `${it.size} porciones · ${clp(p.sizes[it.size] * it.qty)}`), it.note ? h("small", {}, "“" + it.note + "”") : ""),
      h("div", { class: "q" }, h("button", { type: "button", "aria-label": "Quitar una", onclick: () => ch(-1) }, "−"), out,
        h("button", { type: "button", "aria-label": "Agregar una", onclick: () => ch(1) }, "+"))));
  });
  quote();
}

function showCartState() {
  $("#cempty").hidden = !(!cart.length && !lastUrl);
  $("#done").hidden = !(!cart.length && lastUrl);
  $("#cform").hidden = !cart.length;
}
function openCart() { showCartState(); $("#cd").showModal(); mountTS(); }
function mountTS() {
  if (tsId !== null || !window.turnstile || !$("#cd").open) return;
  tsId = turnstile.render("#ts", { sitekey: TS_KEY, language: "es", callback: t => (token = t), "expired-callback": () => (token = ""), "error-callback": () => (token = "") });
}
window.onTS = mountTS;

const payload = action => ({ action, items: cart, code: $("#code").value.trim() });
function setMsg(t, c = "") { const m = $("#msg"); m.textContent = t; m.className = c; }
function paint(q) {
  const t = $("#tot"); t.replaceChildren();
  const row = (a, b, c) => t.append(h("div", c ? { class: c } : {}, h("span", {}, a), h("span", {}, b)));
  row("Subtotal", clp(q.sub)); if (q.disc) row("Descuento", "−" + clp(q.disc));
  row("Total", clp(q.total), "t");
}
function quote(show) {
  clearTimeout(timer);
  timer = setTimeout(async () => {
    if (!cart.length || !data) return;
    const sub = localSub();
    paint({ sub, disc: 0, total: sub });
    if (!$("#code").value.trim()) return setMsg("");
    try {
      const r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload("quote")) });
      const q = await r.json(); if (!r.ok) throw new Error(q.error);
      paint(q); setMsg("Código aplicado.", "ok");
    } catch (e) { if (show) setMsg(e.message || "No se pudo validar el código.", "err"); }
  }, 250);
}

async function submit(ev) {
  ev.preventDefault();
  const f = ev.target, btn = $("#send");
  if (!f.reportValidity()) return;
  if (!token) return setMsg("Completa la verificación antibot.", "err");
  btn.disabled = true; setMsg("Registrando tu pedido…");
  const c = { name: f.name.value.trim(), phone: f.phone.value.trim(), email: f.email.value.trim(), date: f.date.value, notes: f.notes.value.trim() };
  try {
    const r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...payload("order"), token, website: $("#website").value, customer: c }) });
    const q = await r.json(); if (!r.ok) throw new Error(q.error || "Error al enviar");
    const lines = cart.map(i => { const p = prod(i.id); return `• ${i.qty}x ${p.name} (${i.size} porciones) – ${clp(p.sizes[i.size] * i.qty)}` + (i.note ? `\n   Dedicatoria: ${i.note}` : ""); });
    const msg = [`🎂 Pedido ${q.id}`, ...lines, "", q.disc ? `Subtotal: ${clp(q.sub)}` : null, q.disc ? `Descuento: −${clp(q.disc)}` : null, `TOTAL: ${clp(q.total)}`, "",
      `Nombre: ${c.name}`, `Teléfono: ${c.phone}`, `Correo: ${c.email}`, `Fecha: ${c.date}`,
      c.notes ? `Notas: ${c.notes}` : null, "", `Código de verificación: ${q.id}`].filter(x => x !== null).join("\n");
    lastUrl = `https://wa.me/${data.settings.whatsapp}?text=${encodeURIComponent(msg)}`;
    cart = []; f.reset(); token = ""; if (window.turnstile) turnstile.reset(tsId);
    render(); $("#doneId").textContent = q.id; $("#waLink").href = lastUrl; showCartState(); setMsg("");
    location.href = lastUrl;
  } catch (e) { setMsg(e.message || "No se pudo enviar. Intenta de nuevo.", "err"); if (window.turnstile) turnstile.reset(tsId); token = ""; }
  finally { btn.disabled = false; }
}

/* ---------- Inicio ---------- */
async function init() {
  data = await (await fetch("products.json", { cache: "no-cache" })).json();
  cart = cart.filter(i => prod(i.id) && prod(i.id).sizes[i.size] && i.qty > 0 && i.qty <= 10);
  const hi = data.settings.heroImage;
  if (typeof hi === "string" && /^img\/[\w.-]+\.(jpg|jpeg|png|webp)$/i.test(hi)) { $("#heroart").classList.add("photo"); $("#heroart").append(h("img", { src: hi, alt: "Tortas de Goya's Bakery" })); }
  else $("#heroart").insertAdjacentHTML("beforeend", cakeSVG(prod("selva-negra") || data.products[0]));
  const d = new Date(); $("#date").min = d.toISOString().slice(0, 10);
  const wa = `https://wa.me/${data.settings.whatsapp}`; $("#waLink2").href = wa;
  document.querySelectorAll("dialog").forEach(dl => dl.addEventListener("click", e => { if (e.target === dl) dl.close(); }));
  document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => b.closest("dialog").close()));
  $("#cartBtn").addEventListener("click", openCart); $("#bar").addEventListener("click", openCart);
  $("#apply").addEventListener("click", () => quote(true));
  $("#cform").addEventListener("submit", submit);
  renderGrid(); render();
}
init().catch(() => toast("No se pudo cargar el catálogo"));
