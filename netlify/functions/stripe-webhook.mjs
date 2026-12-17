// Stripe calls this when a checkout completes. For basket orders it switches off
// each piece's own payment link, so nothing that sold in a basket can be bought
// again with its Buy now button. (Buy now sales switch their own link off already.)
//
// Needs STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET set in Netlify.

import crypto from "node:crypto";

const ok = (msg = "ok") => new Response(msg, { status: 200 });

function verified(body, header, secret) {
  if (!header || !secret) return false;
  const parts = Object.fromEntries(header.split(",").map((kv) => kv.split("=", 2)).filter((x) => x.length === 2 && x[0] === "t"));
  const sigs = header.split(",").filter((kv) => kv.startsWith("v1=")).map((kv) => kv.slice(3));
  const t = Number(parts.t);
  if (!t || Math.abs(Date.now() / 1000 - t) > 600) return false;
  const expected = crypto.createHmac("sha256", secret).update(`${t}.${body}`).digest("hex");
  return sigs.some((s) => s.length === expected.length && crypto.timingSafeEqual(Buffer.from(s), Buffer.from(expected)));
}

export default async (req) => {
  if (req.method !== "POST") return new Response("Use POST", { status: 405 });
  const body = await req.text();
  if (!verified(body, req.headers.get("stripe-signature"), process.env.STRIPE_WEBHOOK_SECRET)) return new Response("Bad signature", { status: 400 });

  const event = JSON.parse(body);
  const s = event.data?.object;
  if (event.type !== "checkout.session.completed" || s?.metadata?.source !== "basket" || s.payment_status !== "paid") return ok("ignored");
  if (!process.env.STRIPE_SECRET_KEY) return new Response("Not configured", { status: 500 }); // Stripe retries later

  const linkIds = Object.entries(s.metadata).filter(([k]) => k.startsWith("link_")).map(([, v]) => v);
  for (const id of linkIds) {
    const res = await fetch(`https://api.stripe.com/v1/payment_links/${encodeURIComponent(id)}`, {
      method: "POST",
      headers: { authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, "content-type": "application/x-www-form-urlencoded" },
      body: "active=false",
    });
    if (!res.ok) { console.error("Couldn't switch off", id, await res.text()); return new Response("Retry", { status: 500 }); }
  }
  return ok(`switched off ${linkIds.length} link(s)`);
};

export const config = { path: "/api/stripe-webhook" };
