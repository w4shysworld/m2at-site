// Basket checkout: turns the pieces in someone's basket into one Stripe Checkout
// with a single delivery charge.
//
// Prices and names come from the live site's own products.js, never from the
// browser, so nobody can change what they pay. A piece can only go in a checkout
// while its own Stripe payment link is still active (Stripe switches a link off
// once it has sold), it isn't marked sold, and no other open basket checkout
// already holds it.
//
// Needs STRIPE_SECRET_KEY set in Netlify (a restricted key is fine; see README).

const STRIPE = "https://api.stripe.com/v1";
const MAX_ITEMS = 10;
const HOLD_MINUTES = 30; // the shortest time Stripe allows a checkout to stay open

const reply = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

// Stripe wants form encoding, with nested fields written as a[b][c]=value
function form(obj, prefix, out = new URLSearchParams()) {
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (typeof v === "object") form(v, key, out);
    else out.append(key, String(v));
  }
  return out;
}

async function stripe(path, { method = "GET", body } = {}) {
  const res = await fetch(STRIPE + path, {
    method,
    headers: { authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, "content-type": "application/x-www-form-urlencoded" },
    body: body ? form(body).toString() : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`Stripe ${path}: ${data.error?.message || res.status}`);
  return data;
}

// every item in a Stripe list, page by page
async function all(path) {
  const items = [];
  let after = "";
  for (let i = 0; i < 20; i++) {
    const page = await stripe(`${path}${path.includes("?") ? "&" : "?"}limit=100${after ? `&starting_after=${after}` : ""}`);
    items.push(...page.data);
    if (!page.has_more || !page.data.length) break;
    after = page.data[page.data.length - 1].id;
  }
  return items;
}

// read the products the site is currently serving
async function loadShop(origin) {
  const res = await fetch(`${origin}/products.js`, { headers: { "cache-control": "no-cache" } });
  if (!res.ok) throw new Error("Couldn't read products.js");
  const window = {};
  new Function("window", await res.text())(window);
  return { site: window.SITE || {}, products: window.PRODUCTS || [] };
}

export default async (req) => {
  if (req.method !== "POST") return reply(405, { error: "Use POST" });
  if (!process.env.STRIPE_SECRET_KEY) return reply(503, { error: "The basket isn't switched on yet. Use Buy now on each piece for the moment." });

  let slugs;
  try { slugs = (await req.json()).items; } catch { return reply(400, { error: "Bad request" }); }
  if (!Array.isArray(slugs) || !slugs.length) return reply(400, { error: "Your basket is empty." });
  slugs = [...new Set(slugs.map(String))].slice(0, MAX_ITEMS);

  const origin = new URL(req.url).origin;
  try {
    const { products } = await loadShop(origin);

    // which pieces are still for sale: their own payment link must be active
    const links = new Map((await all("/payment_links")).map((l) => [l.url, l]));
    // and no other basket checkout open right now may already hold them
    const held = new Set();
    for (const s of await all("/checkout/sessions?status=open")) {
      if (s.metadata?.source !== "basket") continue;
      for (const [k, v] of Object.entries(s.metadata)) if (k.startsWith("item_")) held.add(v);
    }

    const ok = [], gone = [];
    for (const slug of slugs) {
      const p = products.find((x) => x.slug === slug);
      const link = p && links.get(p.stripeLink);
      if (!p || p.sold || !link || !link.active || held.has(slug)) gone.push(slug);
      else ok.push({ p, link });
    }
    if (gone.length) return reply(409, { error: "Some pieces in your basket have just sold or are being bought by someone else.", gone });

    const metadata = { source: "basket" };
    ok.forEach(({ p, link }, i) => { metadata[`item_${i + 1}`] = p.slug; metadata[`link_${i + 1}`] = link.id; });

    const session = await stripe("/checkout/sessions", {
      method: "POST",
      body: {
        mode: "payment",
        line_items: ok.map(({ p }) => ({
          quantity: 1,
          price_data: {
            currency: "gbp",
            unit_amount: Math.round(p.price * 100),
            product_data: {
              name: [p.title, p.size].filter(Boolean).join(" · "),
              images: [`${origin}/images/products/${p.slug}/1.jpg`],
              metadata: { slug: p.slug },
            },
          },
        })),
        shipping_address_collection: { allowed_countries: ["GB"] },
        shipping_options: [
          { shipping_rate_data: { type: "fixed_amount", display_name: "UK tracked delivery", fixed_amount: { amount: 500, currency: "gbp" } } },
          { shipping_rate_data: { type: "fixed_amount", display_name: "Collect in store, 50 Market Street, Darwen", fixed_amount: { amount: 0, currency: "gbp" } } },
        ],
        phone_number_collection: { enabled: true },
        submit_type: "pay",
        expires_at: Math.floor(Date.now() / 1000) + HOLD_MINUTES * 60 + 30,
        success_url: `${origin}/order.html?basket=paid`,
        cancel_url: `${origin}/basket.html`,
        metadata,
        payment_intent_data: { metadata },
      },
    });
    return reply(200, { url: session.url });
  } catch (e) {
    console.error(e);
    return reply(500, { error: "Checkout isn't working right now. Please try again, or use Buy now on each piece." });
  }
};

export const config = { path: "/api/checkout" };
