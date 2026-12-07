"use strict";
// ===== CONFIGURA ESTA LÍNEA CON TU SITE KEY REAL DE TURNSTILE =====
const API = "https://api.goyasbakery.cl";
const TS_KEY = "1x00000000000000000000AA"; // clave de PRUEBA
// ==================================================================

const DEFAULT_DATA = {
  settings: {
    brand: "Goya's · Sweets & Bakes",
    whatsapp: "56900000000",
    heroImage: "img/studio/oreo-manjar.jpg"
  },
  products: [
    {
      id: "oreo-manjar",
      category: "tortas",
      name: "Oreo & Manjar",
      desc: "Bizcocho húmedo de cacao profundo relleno de manjar casero y crema cookies & cream, coronado con ganache brillante y galletas Oreo.",
      ingredients: ["Bizcocho cacao", "Manjar casero", "Crema Oreo", "Ganache oscuro"],
      sizes: { "12": 28000, "20": 42000 },
      image: "img/studio/oreo-manjar.jpg"
    },
    {
      id: "selva-negra",
      category: "tortas",
      name: "Selva Negra",
      desc: "Clásico bizcocho de chocolate con cerezas maceradas, crema chantilly fresca, virutas de cacao y delicada reja de chocolate artesanal.",
      ingredients: ["Cacao 70%", "Cerezas", "Chantilly fresca", "Chocolate artesanal"],
      sizes: { "12": 26000, "20": 39000 },
      image: "img/studio/selva-negra.jpg"
    },
    {
      id: "red-velvet",
      category: "tortas",
      name: "Red Velvet",
      desc: "Esponjoso bizcocho aterciopelado de cacao suave con frosting sedoso de queso crema y trufas artesanales de terciopelo rojo.",
      ingredients: ["Bizcocho Red Velvet", "Frosting queso crema", "Cacao suave", "Trufas rojas"],
      sizes: { "12": 28000, "20": 42000 },
      image: "img/studio/red-velvet.jpg"
    },
    {
      id: "vainilla-drip",
      category: "tortas",
      name: "Vainilla Drip Rosado",
      desc: "Bizcocho esponjoso de vainilla relleno con crema batida fresca, cubierto en crema suave con drip rosado y rosetones hechos a mano.",
      ingredients: ["Vainilla natural", "Crema batida", "Drip chocolate rosado", "Topper opcional"],
      sizes: { "12": 27000, "20": 40000 },
      image: "img/studio/pantera-rosa.jpg"
    },
    {
      id: "chocolate-intenso",
      category: "tortas",
      name: "Doble Chocolate & Cerezas",
      desc: "Capas húmedas de bizcocho de cacao oscuro con buttercream de chocolate, drip de ganache y cerezas al marrasquino.",
      ingredients: ["Cacao intenso", "Crema chocolate", "Ganache semiamargo", "Cerezas"],
      sizes: { "12": 26000, "20": 39000 },
      image: "img/studio/chocolate-intenso.jpg"
    },
    {
      id: "vainilla-frutilla",
      category: "tortas",
      name: "Vainilla & Frutillas",
      desc: "Bizcocho aireado de vainilla relleno con crema suave y frutillas frescas glaseadas, rodeado de merengue suizo en rosetones.",
      ingredients: ["Frutillas frescas", "Merengue suizo", "Vainilla", "Glaseado frutal"],
      sizes: { "12": 25000, "20": 38000 },
      image: "img/studio/frutilla-crema.jpg"
    },
    {
      id: "pie-limon",
      category: "pies",
      name: "Pie de Limón",
      desc: "Masa sablée dorada y crujiente rellena con crema cítrica de limón natural y coronada con picos de merengue suizo sopleteado.",
      ingredients: ["Limón natural", "Masa sablée", "Merengue sopleteado", "Zeste de lima"],
      sizes: { "10": 18000, "16": 26000 },
      image: "img/studio/pie-limon.jpg"
    },
    {
      id: "pie-maracuya",
      category: "pies",
      name: "Pie de Maracuyá",
      desc: "Equilibrio perfecto entre acidez tropical y dulzor: crema de pulpa real de maracuyá con semillas crocantes y merengue tostado.",
      ingredients: ["Pulpa de maracuyá", "Masa crujiente", "Merengue tostado", "Leche condensada"],
      sizes: { "10": 19500, "16": 28000 },
      image: "img/studio/pie-maracuya.jpg"
    },
    {
      id: "tartaleta-frutas",
      category: "pies",
      name: "Tartaleta de Frutas",
      desc: "Base crocante de tarta con suave crema pastelera artesanal cubierta de duraznos, frutillas frescas y arándanos brillantes.",
      ingredients: ["Crema pastelera", "Duraznos", "Frutillas", "Arándanos frescos"],
      sizes: { "10": 19500, "16": 28000 },
      image: "img/studio/tartaleta-frutas.jpg"
    },
    {
      id: "pina-volteada",
      category: "pies",
      name: "Torta de Piña Volteada",
      desc: "Bizcocho mantecoso caramelizado al horno con rodajas de piña dorada, caramelo tostado y guindas al centro.",
      ingredients: ["Piña caramelizada", "Caramelo tostado", "Bizcocho mantequilla", "Guindas"],
      sizes: { "10": 20000, "16": 29000 },
      image: "img/studio/pina-volteada.jpg"
    },
    {
      id: "torta-tematica",
      category: "tematicas",
      name: "Torta Temática Personalizada",
      desc: "Diseño 100% personalizado para cumpleaños y celebraciones especiales, con detalles en fondant, toppers y sabor a elección.",
      ingredients: ["Diseño a pedido", "Buttercream / Crema", "Detalles en fondant", "Topper incluido"],
      sizes: { "15": 36000, "25": 52000 },
      image: "img/studio/torta-marina.jpg"
    }
  ]
};

const BUILDER = {
  portions: [
    { id: "10", label: "10 porciones", sub: "16 cm · 1.2 kg", guests: "Reunión íntima", price: 22000 },
    { id: "15", label: "15 porciones", sub: "20 cm · 1.8 kg", guests: "Celebración clásica", price: 29000 },
    { id: "20", label: "20 porciones", sub: "24 cm · 2.5 kg", guests: "Fiesta mediana", price: 36000 },
    { id: "30", label: "30 porciones", sub: "28 cm · 3.6 kg", guests: "Gran evento", price: 49000 }
  ],
  sponge: [
    { id: "vainilla", label: "Vainilla Madagascar", color: "#F7E3AC", extra: 0 },
    { id: "chocolate", label: "Cacao Intenso", color: "#4D261A", extra: 2000 },
    { id: "red-velvet", label: "Red Velvet", color: "#8C152B", extra: 3000 },
    { id: "zanahoria", label: "Zanahoria Especiada", color: "#D47A2A", extra: 2500 },
    { id: "naranja", label: "Naranja Natural", color: "#F09C3E", extra: 1500 }
  ],
  filling1: [
    { id: "manjar", label: "Manjar Casero", color: "#C47D3B", extra: 0 },
    { id: "chantilly", label: "Chantilly Fresca", color: "#FFFDF6", extra: 0 },
    { id: "lucuma", label: "Mousse Lúcuma", color: "#F0B638", extra: 2500 },
    { id: "ganache", label: "Ganache Chocolate", color: "#3A1C14", extra: 2500 },
    { id: "frambuesa", label: "Mermelada Frambuesa", color: "#B81D45", extra: 2000 },
    { id: "queso", label: "Queso Crema", color: "#FAF0DF", extra: 2500 }
  ],
  filling2: [
    { id: "manjar", label: "Manjar Casero", color: "#C47D3B", extra: 0 },
    { id: "chantilly", label: "Chantilly Fresca", color: "#FFFDF6", extra: 0 },
    { id: "lucuma", label: "Mousse Lúcuma", color: "#F0B638", extra: 2000 },
    { id: "ganache", label: "Ganache Chocolate", color: "#3A1C14", extra: 2000 },
    { id: "frambuesa", label: "Mermelada Frambuesa", color: "#B81D45", extra: 1500 },
    { id: "nueces-crema", label: "Crema Oreo / Nueces", color: "#D6C5B3", extra: 2500 }
  ],
  frosting: [
    { id: "merengue", label: "Merengue & Drip Rosado", color: "#E098AC", photo: "img/studio/pantera-rosa.jpg", caption: "Estilo Merengue & Drip", extra: 0 },
    { id: "buttercream", label: "Buttercream Vainilla", color: "#FFF8D5", photo: "img/studio/red-velvet.jpg", caption: "Rosetones & Queso Crema", extra: 2000 },
    { id: "ganache-top", label: "Ganache & Oreo", color: "#441910", photo: "img/studio/oreo-manjar.jpg", caption: "Drip Chocolate & Oreo", extra: 3000 },
    { id: "semi-naked", label: "Crema & Frutas", color: "#FAF0DF", photo: "img/studio/frutilla-crema.jpg", caption: "Estilo Frutillas & Merengue", extra: 1500 }
  ],
  deco: [
    { id: "suspiros", label: "Rosetones & Suspiros", extra: 2500 },
    { id: "frutos", label: "Frutillas & Cerezas", extra: 3500 },
    { id: "nueces", label: "Galletas Oreo & Drip", extra: 2500 },
    { id: "virutas", label: "Virutas Chocolate", extra: 2000 },
    { id: "oro", label: "Topper Personalizado", extra: 4500 }
  ]
};

const $ = s => document.querySelector(s);
const clp = n => "$" + Number(n).toLocaleString("es-CL");

let data = structuredClone(DEFAULT_DATA);
let cart = [];
let token = "";
let timer;
let tsId = null;
let lastUrl = null;

let activeCat = "all";
let stageIndex = 0;
let stageSize = "12";
let stageQty = 1;

const custom = {
  portions: "15",
  sponge: "vainilla",
  filling1: "manjar",
  filling2: "frambuesa",
  frosting: "merengue",
  deco: "suspiros",
  note: ""
};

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

function toast(t) {
  const x = $("#toast");
  x.textContent = t;
  x.classList.add("on");
  setTimeout(() => x.classList.remove("on"), 2000);
}

/* ---------- Vitrina de Fotos Reales ---------- */
function filteredProducts() {
  return activeCat === "all"
    ? data.products
    : data.products.filter(p => (p.category || "tortas") === activeCat);
}

function renderShowcase() {
  const list = filteredProducts();
  if (!list.length) return;
  if (stageIndex >= list.length) stageIndex = 0;
  const p = list[stageIndex];
  const sizeKeys = Object.keys(p.sizes);
  if (!sizeKeys.includes(stageSize)) stageSize = sizeKeys[0];

  const img = $("#stagePhoto");
  img.src = p.image;
  img.alt = p.name + " · Goya's Sweets & Bakes";

  $("#stageIndex").textContent = `${String(stageIndex + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`;
  const catNames = { tortas: "Tortas", pies: "Pies & Tartas", tematicas: "Temáticas" };
  $("#stageCat").textContent = catNames[p.category] || "Pastelería";
  $("#stageTitle").textContent = p.name;
  $("#stageDesc").textContent = p.desc;

  $("#stageIngredients").replaceChildren(...(p.ingredients || []).map(ing => h("span", { class: "ing-tag" }, ing)));

  $("#stageSizes").replaceChildren(...sizeKeys.map(sz => {
    return h("button", {
      type: "button",
      class: "p-pill" + (stageSize === sz ? " active" : ""),
      onclick: () => { stageSize = sz; renderShowcase(); }
    }, h("strong", {}, `${sz} porciones`), h("span", {}, clp(p.sizes[sz])));
  }));

  $("#stageQty").textContent = String(stageQty);
  $("#stageAddBtn").textContent = `Agregar a mi Caja · ${clp(p.sizes[stageSize] * stageQty)}`;

  $("#tastingStrip").replaceChildren(...list.map((item, idx) => {
    const thumb = h("span", { class: "strip-thumb" }, h("img", { src: item.image, alt: "" }));
    return h("button", {
      type: "button",
      class: "strip-item" + (idx === stageIndex ? " active" : ""),
      onclick: () => { stageIndex = idx; stageQty = 1; renderShowcase(); }
    }, thumb, h("span", {}, item.name));
  }));
}

function renderMenuModal() {
  $("#menuGrid").replaceChildren(...data.products.map(p => {
    const minP = Math.min(...Object.values(p.sizes));
    return h("button", {
      type: "button",
      class: "mini-card",
      onclick: () => {
        activeCat = "all";
        document.querySelectorAll("#catFilters .cat-btn").forEach(b => b.classList.toggle("active", b.dataset.cat === "all"));
        stageIndex = data.products.findIndex(x => x.id === p.id);
        stageQty = 1;
        renderShowcase();
        $("#menuDialog").close();
        $("#vitrina").scrollIntoView({ behavior: "smooth" });
      }
    },
    h("div", { class: "mini-card-art" }, h("img", { src: p.image, alt: p.name })),
    h("div", { class: "mini-card-body" }, h("strong", {}, p.name), h("span", {}, `desde ${clp(minP)}`)));
  }));
}

/* ---------- Atelier "Arma tu Torta" ---------- */
function customPrice() {
  const p = BUILDER.portions.find(x => x.id === custom.portions).price;
  const s = BUILDER.sponge.find(x => x.id === custom.sponge).extra;
  const f1 = BUILDER.filling1.find(x => x.id === custom.filling1).extra;
  const f2 = BUILDER.filling2.find(x => x.id === custom.filling2).extra;
  const fr = BUILDER.frosting.find(x => x.id === custom.frosting).extra;
  const d = BUILDER.deco.find(x => x.id === custom.deco).extra;
  return p + s + f1 + f2 + fr + d;
}

function renderBrandSliceSVG(spCol, f1Col, f2Col, frCol) {
  return `<svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="90" cy="96" r="72" fill="#E7F2F8"/>
    <!-- Icono rebanada de torta estilo guía de marca Goya's -->
    <g stroke="#441910" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <!-- Base lateral de cobertura -->
      <path d="M28 74 L148 56 L148 132 L28 144 Z" fill="${spCol}"/>
      <!-- Relleno 1 -->
      <path d="M28 96 L148 80 L148 92 L28 108 Z" fill="${f1Col}"/>
      <!-- Relleno 2 -->
      <path d="M28 120 L148 106 L148 118 L28 132 Z" fill="${f2Col}"/>
      <!-- Cobertura superior festoneada -->
      <path d="M26 74 L92 38 L150 56 C142 68 128 66 118 72 C106 78 96 68 84 74 C72 80 62 72 50 78 C38 82 30 78 26 74 Z" fill="${frCol}"/>
      <!-- Cereza Beet Red y brillitos -->
      <circle cx="90" cy="40" r="10" fill="#68002C"/>
      <path d="M92 31 Q98 20 106 20" fill="none"/>
      <path d="M40 36 l3 8 l8 3 l-8 3 l-3 8 l-3-8 l-8-3 l8-3z" fill="#F2C864" stroke-width="2"/>
      <path d="M142 30 c2-4 7-2 7 2 c0 4-7 8-7 8 s-7-4-7-8 c0-4 5-6 7-2z" fill="#E098AC" stroke-width="2.2"/>
    </g>
  </svg>`;
}

function renderBuilderControls() {
  const c = $("#builderControls");
  c.replaceChildren();

  const makeBlock = (title, hint, key, list, showSwatch = false) => {
    const grid = h("div", { class: "swatch-grid" }, ...list.map(it => {
      return h("button", {
        type: "button",
        class: "sw-btn" + (custom[key] === it.id ? " active" : ""),
        onclick: () => { custom[key] = it.id; renderBuilderControls(); updateBuilderPreview(); }
      },
      h("span", { class: "sw-title" },
        showSwatch && it.color ? h("span", { class: "sw-dot", style: `background:${it.color}` }) : "",
        it.label
      ),
      it.sub ? h("small", {}, it.sub) : h("small", {}, it.extra ? `+${clp(it.extra)}` : "Incluido"));
    }));
    c.append(h("div", { class: "step-block" },
      h("div", { class: "step-block-head" }, h("h3", {}, title), h("span", {}, hint)),
      grid
    ));
  };

  makeBlock("1. Tamaño & Porciones", "Diámetro y peso aprox.", "portions", BUILDER.portions);
  makeBlock("2. Bizcocho Base", "Sabor de la miga", "sponge", BUILDER.sponge, true);
  makeBlock("3. Primer Relleno", "Capa inferior", "filling1", BUILDER.filling1, true);
  makeBlock("4. Segundo Relleno", "Capa superior", "filling2", BUILDER.filling2, true);
  makeBlock("5. Cobertura & Estilo", "Terminación", "frosting", BUILDER.frosting, true);
  makeBlock("6. Decoración Superior", "Detalle final", "deco", BUILDER.deco);

  const note = h("input", {
    class: "input-brand",
    maxlength: "60",
    value: custom.note,
    placeholder: "Ej: Feliz cumpleaños Mamá",
    oninput: e => { custom.note = e.target.value; }
  });
  c.append(h("div", { class: "step-block" },
    h("div", { class: "step-block-head" }, h("h3", {}, "7. Dedicatoria"), h("span", {}, "Opcional")),
    note
  ));
}

function updateBuilderPreview() {
  const po = BUILDER.portions.find(x => x.id === custom.portions);
  const sp = BUILDER.sponge.find(x => x.id === custom.sponge);
  const f1 = BUILDER.filling1.find(x => x.id === custom.filling1);
  const f2 = BUILDER.filling2.find(x => x.id === custom.filling2);
  const fr = BUILDER.frosting.find(x => x.id === custom.frosting);
  const dc = BUILDER.deco.find(x => x.id === custom.deco);

  $("#builderRefImg").src = fr.photo;
  $("#builderRefLabel").textContent = fr.caption;
  $("#builderLayerDiagram").innerHTML = renderBrandSliceSVG(sp.color, f1.color, f2.color, fr.color);

  $("#builderSpecs").replaceChildren(
    h("span", { class: "spec-chip" }, po.label),
    h("span", { class: "spec-chip" }, po.sub),
    h("span", { class: "spec-chip" }, po.guests)
  );
  $("#builderSummary").replaceChildren(
    h("li", {}, h("strong", {}, "Bizcocho"), h("span", {}, sp.label)),
    h("li", {}, h("strong", {}, "Relleno 1"), h("span", {}, f1.label)),
    h("li", {}, h("strong", {}, "Relleno 2"), h("span", {}, f2.label)),
    h("li", {}, h("strong", {}, "Cobertura"), h("span", {}, fr.label)),
    h("li", {}, h("strong", {}, "Decoración"), h("span", {}, dc.label))
  );
  $("#builderPrice").textContent = clp(customPrice());
}

function addCustomCake() {
  const sp = BUILDER.sponge.find(x => x.id === custom.sponge).label;
  const f1 = BUILDER.filling1.find(x => x.id === custom.filling1).label;
  const f2 = BUILDER.filling2.find(x => x.id === custom.filling2).label;
  const fr = BUILDER.frosting.find(x => x.id === custom.frosting).label;
  const dc = BUILDER.deco.find(x => x.id === custom.deco).label;
  const price = customPrice();
  const note = custom.note.trim().slice(0, 60);

  cart.push({
    id: "custom",
    customName: `Torta Goya's · ${sp}`,
    customDetail: `${f1} + ${f2} · ${fr} · ${dc}`,
    customSpec: {
      portions: custom.portions,
      sponge: custom.sponge,
      filling1: custom.filling1,
      filling2: custom.filling2,
      frosting: custom.frosting,
      deco: custom.deco
    },
    size: custom.portions,
    price,
    qty: 1,
    note
  });
  lastUrl = null;
  renderCart();
  toast("¡Torta agregada a tu Caja Goya's!");
}

/* ---------- Carrito y Checkout ---------- */
const prod = id => data.products.find(p => p.id === id);
const itemPrice = i => (i.id === "custom" ? i.price : prod(i.id).sizes[i.size]);
const itemName = i => (i.id === "custom" ? i.customName : prod(i.id).name);
const localSub = () => cart.reduce((a, i) => a + itemPrice(i) * i.qty, 0);

function renderCart() {
  persist();
  const n = cart.reduce((a, i) => a + i.qty, 0);
  $("#cnt").textContent = n;
  $("#bar").hidden = !n;
  $("#barTxt").textContent = `Ver Mi Caja · ${n} ${n === 1 ? "producto" : "productos"} · ${clp(localSub())}`;

  const box = $("#ci");
  box.replaceChildren();
  cart.forEach((it, idx) => {
    const ch = d => {
      it.qty += d;
      if (it.qty < 1) cart.splice(idx, 1);
      else it.qty = Math.min(10, it.qty);
      renderCart();
      showCartState();
    };
    const out = h("output", {}, String(it.qty));
    box.append(h("div", { class: "it" },
      h("div", {},
        h("strong", {}, itemName(it)),
        it.customDetail ? h("small", {}, it.customDetail) : "",
        h("small", {}, `${it.size} porciones · ${clp(itemPrice(it) * it.qty)}`),
        it.note ? h("small", {}, "Dedicatoria: “" + it.note + "”") : ""
      ),
      h("div", { class: "qty-box" },
        h("button", { type: "button", "aria-label": "Quitar uno", onclick: () => ch(-1) }, "−"),
        out,
        h("button", { type: "button", "aria-label": "Agregar uno", onclick: () => ch(1) }, "+")
      )
    ));
  });
  quote();
}

function showCartState() {
  $("#cempty").hidden = !(!cart.length && !lastUrl);
  $("#done").hidden = !(!cart.length && lastUrl);
  $("#cform").hidden = !cart.length;
}

function openCart() {
  showCartState();
  $("#cd").showModal();
  mountTS();
}

function mountTS() {
  const isLocal = location.protocol === "file:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
  if (isLocal || tsId !== null || !window.turnstile || !$("#cd").open) return;
  try {
    tsId = turnstile.render("#ts", {
      sitekey: TS_KEY,
      language: "es",
      callback: t => (token = t),
      "expired-callback": () => (token = ""),
      "error-callback": () => (token = "")
    });
  } catch {}
}
window.onTS = mountTS;

const payload = action => ({ action, items: cart, code: $("#code").value.trim() });
function setMsg(t, c = "") { const m = $("#msg"); m.textContent = t; m.className = c; }
function paint(q) {
  const t = $("#tot");
  t.replaceChildren();
  const row = (a, b, c) => t.append(h("div", c ? { class: c } : {}, h("span", {}, a), h("span", {}, b)));
  row("Subtotal", clp(q.sub));
  if (q.disc) row("Descuento", "−" + clp(q.disc));
  row("Total", clp(q.total), "t");
}

function quote(show) {
  clearTimeout(timer);
  timer = setTimeout(async () => {
    if (!cart.length) return;
    const sub = localSub();
    paint({ sub, disc: 0, total: sub });
    if (!$("#code").value.trim()) return setMsg("");
    try {
      const r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload("quote")) });
      const q = await r.json();
      if (!r.ok) throw new Error(q.error);
      paint(q);
      setMsg("Código aplicado.", "ok");
    } catch (e) {
      if (show) setMsg(e.message || "Código verificable al enviar en línea.", "err");
    }
  }, 250);
}

function buildWhatsAppMsg(orderId, c, q) {
  const lines = cart.map(i => {
    const desc = i.customDetail ? `\n   Ingredientes: ${i.customDetail}` : "";
    const note = i.note ? `\n   Dedicatoria: ${i.note}` : "";
    return `• ${i.qty}x ${itemName(i)} (${i.size} porciones) – ${clp(itemPrice(i) * i.qty)}${desc}${note}`;
  });
  return [
    `🎂 Pedido Goya's ${orderId}`,
    ...lines,
    "",
    q.disc ? `Subtotal: ${clp(q.sub)}` : null,
    q.disc ? `Descuento: −${clp(q.disc)}` : null,
    `TOTAL: ${clp(q.total)}`,
    "",
    `Nombre: ${c.name}`,
    `Teléfono: ${c.phone}`,
    `Correo: ${c.email}`,
    `Fecha entrega: ${c.date}`,
    c.notes ? `Notas: ${c.notes}` : null,
    "",
    `Código: ${orderId}`
  ].filter(x => x !== null).join("\n");
}

async function submitOrder(ev) {
  ev.preventDefault();
  const f = ev.target, btn = $("#send");
  if (!f.reportValidity()) return;

  const isLocal = location.protocol === "file:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
  if (!isLocal && !token) return setMsg("Completa la verificación antibot.", "err");

  btn.disabled = true;
  setMsg("Preparando tu pedido…");
  const c = {
    name: f.name.value.trim(),
    phone: f.phone.value.trim(),
    email: f.email.value.trim(),
    date: f.date.value,
    notes: f.notes.value.trim()
  };

  let q = { id: "GB-" + Math.random().toString(36).slice(2, 8).toUpperCase(), sub: localSub(), disc: 0, total: localSub() };

  if (!isLocal) {
    try {
      const r = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload("order"), token, website: $("#website").value, customer: c })
      });
      const res = await r.json();
      if (!r.ok) throw new Error(res.error || "Error al registrar pedido");
      q = res;
    } catch (e) {
      btn.disabled = false;
      if (window.turnstile && tsId !== null) turnstile.reset(tsId);
      token = "";
      return setMsg(e.message || "No se pudo enviar. Intenta de nuevo.", "err");
    }
  }

  const msg = buildWhatsAppMsg(q.id, c, q);
  lastUrl = `https://wa.me/${data.settings.whatsapp}?text=${encodeURIComponent(msg)}`;
  cart = [];
  f.reset();
  token = "";
  if (window.turnstile && tsId !== null) turnstile.reset(tsId);
  renderCart();
  $("#doneId").textContent = q.id;
  $("#waLink").href = lastUrl;
  showCartState();
  setMsg("");
  btn.disabled = false;
  window.open(lastUrl, "_blank", "noopener,noreferrer");
}

function setupScrollSpy() {
  const sections = document.querySelectorAll(".fs-screen");
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        const id = en.target.id;
        document.querySelectorAll("[data-sec]").forEach(el => {
          el.classList.toggle("active", el.dataset.sec === id);
        });
      }
    });
  }, { threshold: 0.45 });
  sections.forEach(s => obs.observe(s));
}

async function init() {
  if (location.protocol !== "file:") {
    try {
      const res = await fetch("products.json", { cache: "no-cache" });
      if (res.ok) {
        const remote = await res.json();
        if (remote && Array.isArray(remote.products) && remote.products.length) {
          data = remote;
        }
      }
    } catch {}
  }

  cart = cart.filter(i => (i.id === "custom" && i.price > 0) || (prod(i.id) && prod(i.id).sizes[i.size] && i.qty > 0 && i.qty <= 10));

  const d = new Date();
  $("#date").min = d.toISOString().slice(0, 10);
  $("#waLink2").href = `https://wa.me/${data.settings.whatsapp}`;

  document.querySelectorAll("#catFilters .cat-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.cat;
      stageIndex = 0;
      stageQty = 1;
      document.querySelectorAll("#catFilters .cat-btn").forEach(b => b.classList.toggle("active", b === btn));
      renderShowcase();
    });
  });

  $("#stageMinus").addEventListener("click", () => { stageQty = Math.max(1, stageQty - 1); renderShowcase(); });
  $("#stagePlus").addEventListener("click", () => { stageQty = Math.min(10, stageQty + 1); renderShowcase(); });
  $("#stageAddBtn").addEventListener("click", () => {
    const p = filteredProducts()[stageIndex];
    const note = $("#stageNote").value.trim().slice(0, 60);
    const it = cart.find(i => i.id === p.id && i.size === stageSize && (i.note || "") === note);
    if (it) it.qty = Math.min(10, it.qty + stageQty);
    else cart.push({ id: p.id, size: stageSize, qty: stageQty, note });
    $("#stageNote").value = "";
    lastUrl = null;
    renderCart();
    toast(`${p.name} agregada a tu Caja`);
  });

  $("#prevCake").addEventListener("click", () => {
    const len = filteredProducts().length;
    stageIndex = (stageIndex - 1 + len) % len;
    stageQty = 1;
    renderShowcase();
  });
  $("#nextCake").addEventListener("click", () => {
    const len = filteredProducts().length;
    stageIndex = (stageIndex + 1) % len;
    stageQty = 1;
    renderShowcase();
  });

  $("#addCustomBtn").addEventListener("click", addCustomCake);

  document.querySelectorAll("dialog").forEach(dl => dl.addEventListener("click", e => { if (e.target === dl) dl.close(); }));
  document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => b.closest("dialog").close()));
  $("#openMenuBtn").addEventListener("click", () => { renderMenuModal(); $("#menuDialog").showModal(); });
  $("#cartBtn").addEventListener("click", openCart);
  $("#bar").addEventListener("click", openCart);
  $("#apply").addEventListener("click", () => quote(true));
  $("#cform").addEventListener("submit", submitOrder);

  renderShowcase();
  renderBuilderControls();
  updateBuilderPreview();
  renderCart();
  setupScrollSpy();
}

init();
