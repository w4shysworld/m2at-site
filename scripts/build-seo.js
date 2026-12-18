/* =========================================================
   SEO BUILD STEP (runs automatically on Netlify, see netlify.toml)
   You never need to run or edit this. It reads products.js and makes:
   - item/<slug>.html   one page per product that Google can read
   - brand/<slug>.html  one page per brand with 2+ pieces for sale
   - post/<slug>.html   one page per blog post
   - sitemap.xml        list of every page for Google
   - link-preview tags  photo + title when a link is shared
   - business details   address, hours and links for Google
   It only writes files on Netlify's copy of the site, not in GitHub.
   Run with --check to test it without writing anything.
   ========================================================= */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const BASE = "https://m2at.co.uk";
const CHECK = process.argv.includes("--check");

global.window = {};
require(path.join(ROOT, "products.js"));
const S = window.SITE;
const P = window.PRODUCTS || [];

const esc = (t) => String(t == null ? "" : t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const money = (n) => "£" + Number(n).toLocaleString("en-GB", { minimumFractionDigits: n % 1 ? 2 : 0 });
const short = (t, n = 155) => { t = String(t || "").replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : t; };
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const abs = (u) => (/^https?:/.test(u) ? u : BASE + "/" + String(u).replace(/^\//, ""));
const write = (rel, text) => { if (CHECK) return; const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text); };
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const today = new Date().toISOString().slice(0, 10);

const DEFAULT_IMAGE = abs(S.homeImage || "images/logo.png");
const POSTS = (() => { try { require(path.join(ROOT, "posts.js")); return window.POSTS || []; } catch (e) { console.warn("Couldn't read posts.js:", e.message); return []; } })();

// same rules as app.js
const brandSlug = (b) => String(b).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const sized = (src, w) => `/.netlify/images?url=/${String(src).replace(/^\//, "")}&w=${w}&q=75`;
const LIVE = P.filter((p) => p && !p.sold);
const brandCounts = LIVE.reduce((m, p) => ((m[p.brand] = (m[p.brand] || 0) + 1), m), {});
const BRANDS = Object.keys(brandCounts).filter((b) => brandCounts[b] >= 2 && brandSlug(b));
const card = (p) => `<a class="card" href="/item/${p.slug}">
      <div class="img"><img src="${sized(`images/products/${p.slug}/1.jpg`, 600)}" alt="${esc(p.title)}" loading="lazy" width="600" height="750">${p.sold ? '<span class="tag sold">Sold</span>' : ""}</div>
      <p class="label brand">${esc(p.brand)}</p><p class="name">${esc(String(p.title).split(",")[0])}</p>
      <p class="price">${p.sold ? "Sold" : money(p.price)}${p.size ? `<span class="size">${esc(p.size)}</span>` : ""}</p></a>`;
const crumbs = (list) => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: list.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) });

// short introductions for the brand pages. Brands not listed get a general line
const BRAND_INTROS = {
  "Stone Island": "Vintage and archive Stone Island, from early pieces with the white label to more recent garment-dyed knits and jackets. Every piece is checked by hand, measured flat and photographed in the shop, compass badge and labels included.",
  "C.P. Company": "Archive and vintage C.P. Company, including goggle jackets, field jackets and garment-dyed pieces from the Massimo Osti years onwards. Every piece is checked by hand, measured flat and photographed in the shop.",
  "Massimo Osti": "Pieces from Massimo Osti's later labels and productions, for anyone who follows the designer behind Stone Island and C.P. Company. Every piece is checked by hand, measured flat and photographed in the shop.",
  "Boneville": "Boneville, one of Massimo Osti's lesser-known labels, with the same obsession with fabric and utility as his better-known work. Every piece is checked by hand, measured flat and photographed in the shop.",
  "Adidas": "Adidas trainers and terrace classics, from Spezial releases to older favourites. Sizes are UK, and the condition and box are described on each piece.",
};
const brandIntro = (b) => BRAND_INTROS[b] || `Pre-owned and vintage ${b}, picked for the shop in Darwen. Every piece is checked by hand, measured flat and photographed, with any wear described.`;

// what Google needs to show postage and returns with a product
const shippingDetails = {
  "@type": "OfferShippingDetails",
  shippingRate: { "@type": "MonetaryAmount", value: "5.00", currency: "GBP" },
  shippingDestination: { "@type": "DefinedRegion", addressCountry: "GB" },
  deliveryTime: {
    "@type": "ShippingDeliveryTime",
    handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 2, unitCode: "DAY" },
    transitTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 3, unitCode: "DAY" },
  },
};
const returnPolicy = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "GB",
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
  merchantReturnDays: 14,
  returnMethod: "https://schema.org/ReturnByMail",
  returnFees: "https://schema.org/ReturnShippingFees",
};
const condition = (t) => (/deadstock|new with tags|brand new|unworn|never worn/i.test(String(t)) ? "https://schema.org/NewCondition" : "https://schema.org/UsedCondition");

// Google business details (shown on the home and about pages)
const business = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: S.name,
  url: BASE + "/",
  logo: abs("images/logo.png"),
  image: DEFAULT_IMAGE,
  email: S.email,
  description: "Curated vintage and archive clothing in Darwen: Stone Island, C.P. Company, Boneville, Massimo Osti pieces, vintage sportswear and terrace classics.",
  address: (() => {
    const parts = String(S.address || "").split(",").map((s) => s.trim());
    const pc = parts.pop() || "";
    const m = pc.match(/^(.*?)\s*([A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2})$/i);
    return {
      "@type": "PostalAddress",
      streetAddress: parts.slice(0, -1).join(", ") || parts[0] || "",
      addressLocality: m ? (m[1] || parts[parts.length - 1] || "") : parts[parts.length - 1] || "",
      postalCode: m ? m[2] : pc,
      addressCountry: "GB",
    };
  })(),
  sameAs: [S.instagram, S.googleProfile].filter(Boolean),
};
if (S.openingHours) business.openingHours = S.openingHours;

// link-preview tags for a page
const social = ({ title, description, url, image, type = "website", extra = "" }) => `
<meta property="og:site_name" content="${esc(S.name)}">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(image)}">
<meta property="og:locale" content="en_GB">
<meta name="twitter:card" content="summary_large_image">${extra}`;

// ---------- 1. one page per product ----------
const template = read("product.html");
// read before step 2 below adds tags to them
const shopTemplate = read("shop.html");
const postTemplate = read("post.html");
if (!template.includes('<meta charset="utf-8">') || !/<body data-page="product">/.test(template) || !/<section class="product" id="product"><\/section>/.test(template)) {
  throw new Error("product.html has changed shape; the SEO step needs updating");
}
const itemUrls = [];
let made = 0;
for (const p of P) {
  if (!p || !p.slug || !/^[a-z0-9-]+$/.test(p.slug)) { console.warn("Skipping product with a bad slug:", p && p.slug); continue; }
  const name = String(p.title || "").split(",")[0];
  const url = `${BASE}/item/${p.slug}`;
  const n = Array.isArray(p.images) ? p.images.length : p.images || 1;
  const images = Array.from({ length: n }, (_, i) => abs(`images/products/${p.slug}/${i + 1}.jpg`));
  const desc = short(`${p.sold ? "Sold. " : money(p.price) + ". "}${p.size ? "Size " + p.size + ". " : ""}${p.description || ""}`);
  const product = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.title,
    image: images,
    description: p.description || p.title,
    sku: p.slug,
    size: p.size || undefined,
    brand: p.brand ? { "@type": "Brand", name: p.brand } : undefined,
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "GBP",
      price: Number(p.price).toFixed(2),
      availability: p.sold ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
      itemCondition: condition(p.condition),
      shippingDetails,
      hasMerchantReturnPolicy: returnPolicy,
      seller: { "@type": "Organization", name: S.name },
    },
  };
  const head = `<link rel="canonical" href="${url}">${social({
    title: `${name}${p.sold ? "" : " · " + money(p.price)}`,
    description: desc,
    url,
    image: images[0],
    type: "product",
    extra: p.sold ? "" : `\n<meta property="product:price:amount" content="${Number(p.price).toFixed(2)}">\n<meta property="product:price:currency" content="GBP">`,
  })}
<script type="application/ld+json">${json(product)}</script>
<script type="application/ld+json">${json(crumbs([["Shop", BASE + "/shop.html"], ...(BRANDS.includes(p.brand) ? [[p.brand, `${BASE}/brand/${brandSlug(p.brand)}`]] : []), [name, url]]))}</script>`;
  // readable without JavaScript; app.js redraws it in full when the page loads
  const body = `<section class="product" id="product">
      <div class="gallery"><div class="main"><img src="images/products/${p.slug}/1.jpg" alt="${esc(p.title)}"></div></div>
      <div class="info"><p class="label">${esc(p.brand)}</p><h1>${esc(p.title)}</h1>
        <p class="price">${p.sold ? "Sold" : money(p.price)}</p>
        <p class="desc">${esc(p.description)}</p>
        <dl class="spec"><div><dt>Size</dt><dd>${esc(p.size)}</dd></div>${Object.entries(p.measurements || {}).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        <p class="cond">${esc(p.condition)}</p></div></section>`;
  const html = template
    .replace('<meta charset="utf-8">', '<meta charset="utf-8"><base href="/">')
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(name)}${p.size && String(p.size).length <= 12 ? `, size ${esc(p.size)}` : ""}${p.sold ? " (sold)" : ""} | ${esc(S.name)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`)
    .replace("</head>", head + "\n</head>")
    .replace('<body data-page="product">', `<body data-page="product" data-slug="${p.slug}">`)
    .replace('<section class="product" id="product"></section>', body);
  write(`item/${p.slug}.html`, html);
  itemUrls.push({ loc: url, img: images[0] });
  made++;
}

// ---------- 2. link-preview tags + business details on the normal pages ----------
const pages = fs.readdirSync(ROOT).filter((f) => f.endsWith(".html"));
const listed = { "index.html": "", "shop.html": "shop.html", "about.html": "about.html", "sell.html": "sell.html", "blog.html": "blog.html", "policies.html": "policies.html" };
for (const f of pages) {
  let html = read(f);
  if (html.includes('property="og:title"')) continue; // already done
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || S.name;
  const description = (html.match(/<meta name="description" content="([^"]*)">/) || [])[1] || "";
  const url = f in listed ? `${BASE}/${listed[f]}` : `${BASE}/${f}`;
  let add = social({ title: title.replace(/&amp;/g, "&"), description: description.replace(/&amp;/g, "&"), url, image: DEFAULT_IMAGE });
  if (f in listed) add = `\n<link rel="canonical" href="${url}">` + add;
  if (f === "index.html" || f === "about.html") add += `\n<script type="application/ld+json">${json(business)}</script>`;
  if (["order.html", "thanks.html", "product.html", "basket.html", "post.html"].includes(f)) add += `\n<meta name="robots" content="noindex">`;
  html = html.replace("</head>", add + "\n</head>");
  // the shop and blog lists written into the page, so search engines see every link without running app.js
  if (f === "shop.html") html = html.replace('<div class="grid" id="grid"></div>', `<div class="grid" id="grid">${LIVE.map(card).join("")}</div>`);
  if (f === "blog.html") html = html.replace('<div class="posts" id="posts"></div>', `<div class="posts" id="posts">${POSTS.filter((b) => b && b.slug).map((b) => `<a class="post-card" href="/post/${b.slug}"><div><h3>${esc(b.title)}</h3><p>${esc(b.excerpt)}</p></div></a>`).join("")}</div>`);
  write(f, html);
}

// ---------- 3. brand pages: /brand/<slug>, the shop filtered to one brand ----------
if (!/<body data-page="shop">/.test(shopTemplate) || !shopTemplate.includes('<h1 id="title">Shop</h1>') || !shopTemplate.includes('<div class="grid" id="grid"></div>')) {
  throw new Error("shop.html has changed shape; the SEO step needs updating");
}
const brandUrls = [];
for (const b of BRANDS) {
  const slug = brandSlug(b), url = `${BASE}/brand/${slug}`;
  const items = LIVE.filter((p) => p.brand === b);
  const title = `Vintage ${b} for sale | ${S.name}`;
  const description = short(`${items.length} ${b} pieces for sale now. ${brandIntro(b)}`);
  const list = { "@context": "https://schema.org", "@type": "ItemList", name: `${b} at ${S.name}`, itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${BASE}/item/${p.slug}` })) };
  const head = `<link rel="canonical" href="${url}">${social({ title, description, url, image: abs(`images/products/${items[0].slug}/1.jpg`) })}
<script type="application/ld+json">${json(list)}</script>
<script type="application/ld+json">${json(crumbs([["Shop", BASE + "/shop.html"], [b, url]]))}</script>`;
  const html = shopTemplate
    .replace('<meta charset="utf-8">', '<meta charset="utf-8"><base href="/">')
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(description)}">`)
    .replace("</head>", head + "\n</head>")
    .replace('<body data-page="shop">', `<body data-page="shop" data-brand="${esc(b)}">`)
    .replace('<h1 id="title">Shop</h1>', `<h1 id="title">${esc(b)}</h1>`)
    .replace(/<form name="newsletter"[^]*?<\/form>/, "")
    .replace('<div class="filters" id="filters"></div>', `<p class="brand-intro">${esc(brandIntro(b))}</p><div class="filters" id="filters"></div>`)
    .replace('<div class="grid" id="grid"></div>', `<div class="grid" id="grid">${items.map(card).join("")}</div>`);
  write(`brand/${slug}.html`, html);
  brandUrls.push({ loc: url });
}

// ---------- 4. blog posts: /post/<slug> ----------
const postUrls = [];
if (postTemplate.includes('<article class="prose post" id="post"></article>')) {
  for (const b of POSTS) {
    if (!b || !b.slug || !/^[a-z0-9-]+$/.test(b.slug)) continue;
    const url = `${BASE}/post/${b.slug}`, image = abs(b.image || DEFAULT_IMAGE);
    const article = { "@context": "https://schema.org", "@type": "BlogPosting", headline: b.title, datePublished: b.date, image: [image], author: { "@type": "Organization", name: S.name }, publisher: { "@type": "Organization", name: S.name, logo: { "@type": "ImageObject", url: abs("images/logo.png") } }, mainEntityOfPage: url, description: b.excerpt };
    const head = `<link rel="canonical" href="${url}">${social({ title: b.title, description: short(b.excerpt), url, image, type: "article" })}
<script type="application/ld+json">${json(article)}</script>`;
    const body = `<article class="prose post" id="post"><h1>${esc(b.title)}</h1>${(b.body || []).map((t) => String(t).startsWith("## ") ? `<h2>${esc(t.slice(3))}</h2>` : `<p>${esc(t)}</p>`).join("")}</article>`;
    const html = postTemplate
      .replace('<meta charset="utf-8">', '<meta charset="utf-8"><base href="/">')
      .replace(/<title>[^<]*<\/title>/, `<title>${esc(b.title)} | ${esc(S.name)}</title>`)
      .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(short(b.excerpt))}">`)
      .replace("</head>", head + "\n</head>")
      .replace('<body data-page="post">', `<body data-page="post" data-post="${b.slug}">`)
      .replace('<article class="prose post" id="post"></article>', body);
    write(`post/${b.slug}.html`, html);
    postUrls.push({ loc: url, img: image });
  }
}

// ---------- 5. sitemap ----------
const urls = [
  ...Object.values(listed).map((u) => ({ loc: `${BASE}/${u}` })),
  ...brandUrls,
  ...postUrls,
  ...itemUrls,
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map((u) => `  <url><loc>${esc(u.loc)}</loc><lastmod>${today}</lastmod>${u.img ? `<image:image><image:loc>${esc(u.img)}</image:loc></image:image>` : ""}</url>`).join("\n")}
</urlset>
`;
write("sitemap.xml", sitemap);

console.log(`SEO step ${CHECK ? "checked" : "done"}: ${made} product pages, ${brandUrls.length} brand pages, ${postUrls.length} blog posts, ${urls.length} sitemap entries, ${pages.length} pages tagged.`);
