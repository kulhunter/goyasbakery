// Cloudflare Worker (plan gratuito). Variables y secretos requeridos:
//   ALLOWED_ORIGIN  (variable)  https://goyasbakery.cl   (sin "/" final)
//   CATALOG_URL     (variable)  https://goyasbakery.cl/products.json
//   TURNSTILE_SECRET (secreto)  Secret Key de Cloudflare Turnstile
//   CODES           (secreto)   ej: {"DULCE10":{"pct":10,"exp":"2027-03-31"},"BIENVENIDA":{"amount":3000}}
//   ORDERS          (KV binding) namespace donde se guardan los pedidos y datos de clientes

const RE_PHONE = /^\+?[0-9 ]{8,15}$/;
const RE_EMAIL = /^[^\s@]{1,64}@[^\s@]{1,120}\.[^\s@]{2,}$/;
const ALPHA = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export default {
  async fetch(req, env) {
    const cors = {
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    };
    const json = (o, s = 200) => new Response(JSON.stringify(o), {
      status: s, headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "no-store" }
    });

    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST" || req.headers.get("Origin") !== env.ALLOWED_ORIGIN) return json({ error: "No permitido" }, 403);
    if (Number(req.headers.get("Content-Length") || 0) > 6000) return json({ error: "Solicitud muy grande" }, 413);

    let b;
    try { b = await req.json(); } catch { return json({ error: "Datos inválidos" }, 400); }

    // Catálogo oficial: los precios SIEMPRE salen de aquí, nunca del navegador
    let cat;
    try { cat = await (await fetch(env.CATALOG_URL, { cf: { cacheTtl: 60 } })).json(); }
    catch { return json({ error: "Servicio no disponible" }, 503); }

    const CUSTOM_PRICES = {
      portions: { "10": 22000, "15": 29000, "20": 36000, "30": 49000 },
      sponge: { vainilla: 0, chocolate: 2000, "red-velvet": 3000, zanahoria: 2500, naranja: 1500 },
      filling1: { manjar: 0, chantilly: 0, lucuma: 2500, ganache: 2500, frambuesa: 2000, queso: 2500 },
      filling2: { manjar: 0, chantilly: 0, lucuma: 2000, ganache: 2000, frambuesa: 1500, "nueces-crema": 2500 },
      frosting: { merengue: 0, buttercream: 2000, "ganache-top": 3000, "semi-naked": 1500 },
      deco: { suspiros: 2500, frutos: 3500, nueces: 2500, virutas: 2000, oro: 4500 }
    };

    if (!Array.isArray(b.items) || !b.items.length || b.items.length > 20) return json({ error: "Pedido vacío o inválido" }, 400);
    let sub = 0;
    const lines = [];
    for (const it of b.items) {
      const qty = Math.floor(Number(it.qty));
      if (!(qty >= 1 && qty <= 10)) return json({ error: "Cantidad inválida" }, 400);
      if (it.id === "custom" && it.customSpec) {
        const sp = it.customSpec;
        const base = CUSTOM_PRICES.portions[String(sp.portions)];
        const s = CUSTOM_PRICES.sponge[sp.sponge];
        const f1 = CUSTOM_PRICES.filling1[sp.filling1];
        const f2 = CUSTOM_PRICES.filling2[sp.filling2];
        const fr = CUSTOM_PRICES.frosting[sp.frosting];
        const dc = CUSTOM_PRICES.deco[sp.deco];
        if (base == null || s == null || f1 == null || f2 == null || fr == null || dc == null) {
          return json({ error: "Torta personalizada inválida" }, 400);
        }
        const price = base + s + f1 + f2 + fr + dc;
        sub += price * qty;
        lines.push({
          id: "custom",
          name: `Torta Atelier (${sp.sponge})`,
          size: String(sp.portions),
          qty,
          price,
          detail: `${sp.filling1} + ${sp.filling2} · ${sp.frosting} · ${sp.deco}`,
          note: String(it.note || "").trim().slice(0, 60)
        });
        continue;
      }
      const p = cat.products.find(x => x.id === it.id);
      const price = p && Object.prototype.hasOwnProperty.call(p.sizes, String(it.size)) ? p.sizes[String(it.size)] : 0;
      if (!price) return json({ error: "Producto inválido" }, 400);
      sub += price * qty;
      lines.push({ id: p.id, name: p.name, size: String(it.size), qty, price, note: String(it.note || "").trim().slice(0, 60) });
    }


    let disc = 0;
    const code = String(b.code || "").trim().toUpperCase().slice(0, 30);
    if (code) {
      let codes = {};
      try { codes = JSON.parse(env.CODES || "{}"); } catch {}
      const c = Object.prototype.hasOwnProperty.call(codes, code) ? codes[code] : null;
      const today = new Date().toISOString().slice(0, 10);
      if (!c || (c.exp && c.exp < today)) return json({ error: "Código no válido o vencido" }, 400);
      disc = c.pct ? Math.round(sub * c.pct / 100) : Math.min(Number(c.amount) || 0, sub);
    }
    const ship = 0;
    const total = sub - disc;

    if (b.action === "quote") return json({ sub, disc, ship, total });
    if (b.action !== "order") return json({ error: "Acción inválida" }, 400);

    // Honeypot: los bots llenan este campo oculto. Respondemos "ok" sin guardar nada.
    if (b.website) return json({ id: "TP-000000", sub, disc, ship, total });

    // Datos del cliente
    const c = b.customer || {};
    const s = (v, max) => String(v || "").trim().slice(0, max);
    const cu = { name: s(c.name, 80), phone: s(c.phone, 18), email: s(c.email, 120), date: s(c.date, 10), notes: s(c.notes, 300) };
    if (cu.name.length < 2 || !RE_PHONE.test(cu.phone) || !RE_EMAIL.test(cu.email)) return json({ error: "Revisa nombre, teléfono y correo" }, 400);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(cu.date)) return json({ error: "Fecha inválida" }, 400);

    // Antibot (Cloudflare Turnstile) verificado en el servidor
    const fd = new FormData();
    fd.append("secret", env.TURNSTILE_SECRET);
    fd.append("response", String(b.token || ""));
    fd.append("remoteip", req.headers.get("CF-Connecting-IP") || "");
    const v = await (await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: fd })).json();
    if (!v.success) return json({ error: "Verificación antibot fallida. Inténtalo de nuevo." }, 403);

    // Código de verificación aleatorio y guardado del pedido
    const rnd = crypto.getRandomValues(new Uint8Array(6));
    const id = "TP-" + [...rnd].map(n => ALPHA[n % ALPHA.length]).join("");
    const record = { id, at: new Date().toISOString(), customer: cu, items: lines, code, sub, disc, ship, total };
    await env.ORDERS.put(`pedido:${record.at}:${id}`, JSON.stringify(record));

    return json({ id, sub, disc, ship, total });
  }
};
